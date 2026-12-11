from fastapi import FastAPI, APIRouter, HTTPException, Depends, Header
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
import os
import re
import json
import uuid
import logging
import httpx
import sentry_sdk
from sentry_sdk.integrations.fastapi import FastApiIntegration
from sentry_sdk.integrations.logging import LoggingIntegration
from pathlib import Path
from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# ---- Config ----
SUPABASE_URL = os.environ.get("SUPABASE_URL", "")
SUPABASE_ANON_KEY = os.environ.get("SUPABASE_ANON_KEY", "")
EMERGENT_LLM_KEY = os.environ.get('EMERGENT_LLM_KEY', '')

# ---- Sentry (initialized before FastAPI so the integration instruments the app) ----
SENTRY_DSN = os.environ.get(
    "SENTRY_DSN",
    "https://98c09eb56803ed56bdd304bbcde1ac13@o4512577117224960.ingest.us.sentry.io/4512577219526656",
)
SENTRY_ENABLED = os.environ.get("SENTRY_ENABLED", "true").strip().lower() not in {
    "0", "false", "no", "off",
}
SENTRY_ENVIRONMENT = os.environ.get(
    "SENTRY_ENVIRONMENT", os.environ.get("VERCEL_ENV", "production"),
)
SENTRY_RELEASE = os.environ.get("SENTRY_RELEASE") or os.environ.get("VERCEL_GIT_COMMIT_SHA") or None
SENTRY_TRACES_SAMPLE_RATE = float(os.environ.get("SENTRY_TRACES_SAMPLE_RATE", "1.0"))
SENTRY_PROFILE_SESSION_SAMPLE_RATE = float(
    os.environ.get("SENTRY_PROFILE_SESSION_SAMPLE_RATE", "0.1")
)
SENTRY_DEBUG_ROUTE = os.environ.get("SENTRY_DEBUG_ROUTE", "").strip().lower() in {
    "1", "true", "yes", "on",
}


def _scrub_sentry_event(event, hint):
    """Keep request bodies and query strings out of Sentry events."""
    request = event.get("request")
    if isinstance(request, dict):
        request.pop("query_string", None)
        request.pop("data", None)
    return event


if SENTRY_DSN and SENTRY_ENABLED:
    sentry_sdk.init(
        dsn=SENTRY_DSN,
        environment=SENTRY_ENVIRONMENT,
        release=SENTRY_RELEASE,
        traces_sample_rate=SENTRY_TRACES_SAMPLE_RATE,
        profile_session_sample_rate=SENTRY_PROFILE_SESSION_SAMPLE_RATE,
        profile_lifecycle="trace",
        # Receipt images and expense fields must never be sent to Sentry.
        data_collection={"user_info": False, "http_bodies": []},
        max_request_body_size="never",
        before_send=_scrub_sentry_event,
        integrations=[
            FastApiIntegration(),
            LoggingIntegration(
                level=logging.WARNING,
                event_level=logging.ERROR,
                breadcrumb_level=logging.INFO,
            ),
        ],
    )

app = FastAPI(title="iEXPENSES – Expense Tracker API (OCR Service)")
api_router = APIRouter(prefix="/api")

logger = logging.getLogger("expense-ocr")
logging.basicConfig(level=logging.INFO)

# ---- Categories ----
CATEGORY_IDS = [
    "food", "transport", "shopping", "bills", "entertainment", 
    "health", "groceries", "travel", "education", "other"
]

# ---- Models ----
class OCRInput(BaseModel):
    image_base64: str

async def get_current_user(authorization: Optional[str] = Header(default=None)) -> dict:
    if not authorization or not authorization.lower().startswith("bearer "):
        raise HTTPException(status_code=401, detail="Not authenticated")
    token = authorization.split(" ", 1)[1].strip()
    
    headers = {
        "Authorization": f"Bearer {token}",
        "apikey": SUPABASE_ANON_KEY
    }
    
    async with httpx.AsyncClient() as client:
        try:
            r = await client.get(f"{SUPABASE_URL}/auth/v1/user", headers=headers, timeout=10)
            if r.status_code != 200:
                raise HTTPException(status_code=401, detail="Invalid token")
            data = r.json()
            return {
                "user_id": data.get("id"),
                "email": data.get("email"),
            }
        except httpx.HTTPError as e:
            logger.exception("Supabase auth check failed")
            raise HTTPException(status_code=502, detail="Auth check failed")

# ================== OCR ==================
def _sanitize_base64(s: str) -> str:
    if not s:
        return s
    if "," in s and s.strip().startswith("data:"):
        return s.split(",", 1)[1].strip()
    return s.strip()

@api_router.post("/receipts/ocr")
async def ocr_receipt(inp: OCRInput, user: dict = Depends(get_current_user)):
    if not EMERGENT_LLM_KEY:
        raise HTTPException(status_code=500, detail="LLM key not configured")
    image_b64 = _sanitize_base64(inp.image_base64)
    if not image_b64:
        raise HTTPException(status_code=400, detail="image_base64 required")

    # Lazy import to avoid startup failure if pkg missing at boot
    from emergentintegrations.llm.chat import LlmChat, UserMessage, ImageContent

    prompt = (
        "Extract structured data from this receipt image. Respond ONLY with strict JSON, "
        "no markdown fences, exactly matching:\n"
        "{\n"
        "  \"amount\": number,           // total amount paid, numeric only\n"
        "  \"merchant\": string,         // merchant / store name\n"
        "  \"date\": string,             // ISO 'YYYY-MM-DD' if visible else today\n"
        "  \"currency\": string,         // ISO code like 'INR','USD','EUR'\n"
        "  \"suggested_category\": string // one of: food, transport, shopping, bills, entertainment, health, groceries, travel, education, other\n"
        "}\n"
        "Guess reasonably if some fields are missing. Category must be lowercase from list."
    )

    chat = LlmChat(
        api_key=EMERGENT_LLM_KEY,
        session_id=f"ocr-{uuid.uuid4().hex[:8]}",
        system_message="You are an expert receipt OCR extractor. Always output valid JSON only.",
    ).with_model("gemini", "gemini-3-flash-preview")

    try:
        reply = await chat.send_message(UserMessage(
            text=prompt,
            file_contents=[ImageContent(image_base64=image_b64)],
        ))
    except Exception as e:
        logger.exception("OCR call failed")
        raise HTTPException(status_code=502, detail=f"OCR failed: {e}")

    text = reply if isinstance(reply, str) else str(reply)
    cleaned = text.strip()
    if cleaned.startswith("```"):
        cleaned = re.sub(r"^```(?:json)?\s*", "", cleaned)
        cleaned = re.sub(r"\s*```$", "", cleaned)
    try:
        data = json.loads(cleaned)
    except Exception:
        m = re.search(r"\{[\s\S]*\}", cleaned)
        if not m:
            raise HTTPException(status_code=502, detail="OCR returned unparseable output")
        try:
            data = json.loads(m.group(0))
        except Exception:
            raise HTTPException(status_code=502, detail="OCR JSON parse failed")

    cat = str(data.get("suggested_category", "other")).lower().strip()
    if cat not in CATEGORY_IDS:
        cat = "other"

    return {
        "amount": float(data.get("amount") or 0),
        "merchant": str(data.get("merchant") or ""),
        "date": str(data.get("date") or datetime.now(timezone.utc).date().isoformat()),
        "currency": str(data.get("currency") or "INR").upper(),
        "suggested_category": cat,
        "raw": data,
    }

# ================== Health ==================
@api_router.get("/")
async def root():
    return {"service": "expense-tracker-ocr", "ok": True}

# Guarded deliberately: only exposed when SENTRY_DEBUG_ROUTE=1, so production has no
# public endpoint whose job is to raise a 500.
if SENTRY_DEBUG_ROUTE:
    @api_router.get("/sentry-debug")
    async def sentry_debug():
        return 1 / 0

# Include router
app.include_router(api_router)

cors_origins = os.environ.get('CORS_ORIGINS', '*').split(',')
if '*' in cors_origins:
    app.add_middleware(
        CORSMiddleware,
        allow_credentials=True,
        allow_origin_regex=".*",
        allow_methods=["*"],
        allow_headers=["*"],
    )
else:
    app.add_middleware(
        CORSMiddleware,
        allow_credentials=True,
        allow_origins=cors_origins,
        allow_methods=["*"],
        allow_headers=["*"],
    )
