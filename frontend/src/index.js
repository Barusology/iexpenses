import "@/lib/unregisterAdServiceWorkers";
import React from "react";
import ReactDOM from "react-dom/client";
import * as Sentry from "@sentry/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "@/index.css";
import App from "@/App";

const SENTRY_DSN =
  process.env.REACT_APP_SENTRY_DSN ||
  "https://98c09eb56803ed56bdd304bbcde1ac13@o4512577117224960.ingest.us.sentry.io/4512577219526656";
const SENTRY_TRACES_SAMPLE_RATE = Number(
  process.env.REACT_APP_SENTRY_TRACES_SAMPLE_RATE || 0.2,
);

Sentry.init({
  dsn: SENTRY_DSN,
  // Production monitoring only; disable explicitly in dev/automation.
  enabled:
    Boolean(SENTRY_DSN) &&
    (process.env.NODE_ENV === "production" ||
      process.env.REACT_APP_SENTRY_ENABLED === "true") &&
    !navigator.webdriver,
  environment: process.env.REACT_APP_SENTRY_ENVIRONMENT || process.env.NODE_ENV,
  release: process.env.REACT_APP_SENTRY_RELEASE,
  integrations: [
    Sentry.browserTracingIntegration(),
    Sentry.httpClientIntegration(),
  ],
  // Connect browser traces to the FastAPI /api requests, not third-party hosts.
  tracePropagationTargets: [/^https?:\/\/.*\/api/],
  tracesSampleRate: Number.isFinite(SENTRY_TRACES_SAMPLE_RATE)
    ? SENTRY_TRACES_SAMPLE_RATE
    : 0.2,
  sendDefaultPii: false,
  beforeSend(event) {
    // OAuth callbacks can put a code in the query string; keep it out of Sentry.
    if (event.request) {
      delete event.request.query_string;
      delete event.request.data;
      if (event.request.url) {
        event.request.url = event.request.url.split("?")[0];
      }
    }
    if (event.contexts?.response?.data) {
      delete event.contexts.response.data;
    }
    return event;
  },
  beforeBreadcrumb(breadcrumb) {
    if (breadcrumb.data) {
      for (const key of ["url", "from", "to"]) {
        if (typeof breadcrumb.data[key] === "string") {
          breadcrumb.data[key] = breadcrumb.data[key].split("?")[0];
        }
      }
      delete breadcrumb.data.body;
      delete breadcrumb.data.response;
    }
    return breadcrumb;
  },
});

function AppErrorFallback() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#050505",
        color: "#FFFFFF",
        fontFamily: "Manrope, system-ui, sans-serif",
        padding: "24px",
      }}
    >
      <div style={{ maxWidth: "420px" }}>
        <p
          style={{
            color: "#00FF9D",
            fontSize: "11px",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            marginBottom: "10px",
          }}
        >
          iEXPENSES
        </p>
        <h1 style={{ fontSize: "28px", margin: "0 0 10px", letterSpacing: "-0.02em" }}>
          Something went wrong.
        </h1>
        <p style={{ color: "#A1A1AA", lineHeight: 1.6, fontSize: "15px" }}>
          The error was reported automatically. Reload the page to continue.
        </p>
        <button
          onClick={() => window.location.reload()}
          style={{
            marginTop: "18px",
            background: "#00FF9D",
            color: "#001B10",
            border: 0,
            borderRadius: "9999px",
            padding: "10px 18px",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          Reload
        </button>
      </div>
    </div>
  );
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      refetchOnWindowFocus: false,
    },
  },
});

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <Sentry.ErrorBoundary fallback={<AppErrorFallback />} showDialog={false}>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </Sentry.ErrorBoundary>
  </React.StrictMode>,
);
