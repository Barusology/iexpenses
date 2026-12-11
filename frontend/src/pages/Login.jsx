import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Wallet, Loader2, ArrowRight, Eye, EyeOff } from "lucide-react";
import { AmbientStage, MaskLine, Fade, Stagger, Reveal, EASE_CINEMATIC } from "@/components/motion";
import ProductPreview from "@/components/ProductPreview";

import { supabase } from "@/lib/supabase";

async function googleLogin() {
  const { error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: window.location.origin + "/dashboard",
    },
  });
  if (error) {
    toast.error(error.message);
  }
}

const PROOF = [
  { k: "Receipts", v: "AI OCR" },
  { k: "Charts", v: "Pie / Bar / Line" },
  { k: "Currency", v: "9 supported" },
];

const TRACK = [
  "Record a purchase with amount, date, merchant, and category.",
  "Scan a receipt and verify the suggested details before saving.",
  "Review category totals and monthly trends in one place.",
];

export default function Login() {
  const { loginWithEmail } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await loginWithEmail(email, password);
      toast.success("Welcome back");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grain-overlay relative flex flex-col bg-surface-0 text-ink-1">
      <AmbientStage intensity={1.15} />

      <div className="relative z-10 flex flex-1 items-center justify-center p-4 py-10">
        <div className="grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Left brand pane: cinematic product preview */}
          <div className="hidden lg:block">
            <Fade>
              <div className="mb-6 flex items-center gap-3">
                <div
                  className="grid h-11 w-11 place-items-center rounded-xl shadow-lift"
                  style={{ background: "var(--brand)", color: "var(--brand-fg)" }}
                >
                  <Wallet className="h-6 w-6" strokeWidth={2.5} />
                </div>
                <div>
                  <div className="font-display text-2xl font-bold tracking-tight">iEXPENSES</div>
                  <div className="font-mono-tab text-[10px] uppercase tracking-[0.2em] text-ink-3">
                    personal expense tracker
                  </div>
                </div>
              </div>
            </Fade>

            <h1 className="font-display text-5xl font-bold leading-[1.02] xl:text-6xl">
              <MaskLine delay={0.12}>Your money,</MaskLine>
              <MaskLine delay={0.24}>
                <span style={{ color: "var(--brand)" }}>observed.</span>
              </MaskLine>
            </h1>

            <Fade delay={0.36}>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-2">
                High-signal expense tracking with receipt OCR, precise analytics, and
                multi-currency support. Record purchases yourself or scan a receipt, then review
                the month without linking your bank.
              </p>
            </Fade>

            <div className="mt-7">
              <ProductPreview variant="dashboard" />
            </div>

            <Stagger className="mt-5 grid grid-cols-3 gap-3" delay={0.1}>
              {PROOF.map((s) => (
                <Reveal key={s.k}>
                  <div className="rounded-xl border border-hairline bg-surface-1/40 p-3 backdrop-blur-sm theme-fade">
                    <div className="text-[10px] uppercase tracking-widest text-ink-3">{s.k}</div>
                    <div className="mt-1 font-mono-tab text-sm text-ink-1">{s.v}</div>
                  </div>
                </Reveal>
              ))}
            </Stagger>

            <div className="mt-6 rounded-2xl border border-hairline bg-surface-1/50 p-5">
              <p className="kicker mb-2">What you can do</p>
              <ul className="space-y-2 text-sm leading-6 text-ink-2">
                {TRACK.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ background: "var(--brand)" }}
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href="/demo"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold"
                style={{ color: "var(--brand)" }}
              >
                See the full product tour <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right form pane */}
          <motion.div
            initial={{ opacity: 0, y: 26, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.85, ease: EASE_CINEMATIC, delay: 0.15 }}
            className="rounded-3xl border border-hairline glass p-8 shadow-key lg:p-10"
          >
            <div className="mb-6">
              <div className="kicker mb-2">/ Sign in</div>
              <h2 className="font-display text-3xl font-bold tracking-tight">Access your ledger</h2>
              <p className="mt-1 text-sm text-ink-2">Continue with Google or use your email.</p>
            </div>

            <Button
              type="button"
              onClick={googleLogin}
              data-testid="login-google-btn"
              className="h-11 w-full rounded-full font-semibold border border-hairline"
              style={{ background: "var(--ink-1)", color: "var(--surface-0)" }}
            >
              <svg viewBox="0 0 24 24" className="mr-2 h-4 w-4" aria-hidden>
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.75h3.57c2.08-1.92 3.28-4.74 3.28-8.07z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.75c-.99.66-2.25 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.12A6.98 6.98 0 0 1 5.46 12c0-.74.13-1.45.36-2.12V7.04H2.18A11 11 0 0 0 1 12c0 1.77.42 3.44 1.18 4.96l3.66-2.84z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.12 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.04l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"/>
              </svg>
              Continue with Google
            </Button>

            <div className="my-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-hairline" />
              <div className="font-mono-tab text-[10px] uppercase tracking-widest text-ink-3">or email</div>
              <div className="h-px flex-1 bg-hairline" />
            </div>

            <form onSubmit={submit} className="space-y-4">
              <div>
                <Label className="text-xs uppercase tracking-widest text-ink-3">Email</Label>
                <Input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  data-testid="login-email-input"
                  className="mt-1.5 h-11 border-hairline-strong bg-transparent text-ink-1 placeholder:text-ink-3"
                />
              </div>
              <div>
                <Label className="text-xs uppercase tracking-widest text-ink-3">Password</Label>
                <div className="relative mt-1.5">
                  <Input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    data-testid="login-password-input"
                    className="h-11 border-hairline-strong bg-transparent pr-11 text-ink-1 placeholder:text-ink-3"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    aria-pressed={showPassword}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-sm text-ink-3 hover:text-ink-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
                  </button>
                </div>
              </div>
              <Button
                type="submit"
                disabled={loading}
                data-testid="login-submit-btn"
                className="h-11 w-full rounded-full border-0 font-semibold"
                style={{ background: "var(--brand)", color: "var(--brand-fg)" }}
              >
                {loading ? <Loader2 className="mr-1 h-4 w-4 animate-spin" /> : <ArrowRight className="mr-1 h-4 w-4" />}
                Sign in
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-ink-2">
              New here?{" "}
              <Link
                to="/signup"
                data-testid="link-to-signup"
                className="font-medium hover:underline"
                style={{ color: "var(--brand)" }}
              >
                Create an account
              </Link>
            </p>

            <div className="mt-7 border-t border-hairline pt-5 text-xs leading-5 text-ink-3">
              <p>
                iEXPENSES is a personal recordkeeping tool. It does not connect to your bank and
                does not provide financial, tax, or investment advice. Read the{" "}
                <a className="underline underline-offset-2 hover:text-ink-1" href="/privacy">privacy policy</a>{" "}
                to see how account and expense data are handled.
              </p>
              <p className="mt-2">
                New to expense tracking? Start with the{" "}
                <a className="underline underline-offset-2 hover:text-ink-1" href="/expense-tracking-guide">
                  monthly expense tracking guide
                </a>{" "}
                or browse the{" "}
                <a className="underline underline-offset-2 hover:text-ink-1" href="/guides">guide library</a>.
              </p>
            </div>
          </motion.div>

          <div className="lg:hidden">
            <ProductPreview variant="dashboard" />
            <div className="mt-4 rounded-2xl border border-hairline bg-surface-1/60 p-5">
              <p className="kicker mb-2">What you can do</p>
              <ul className="space-y-2 text-sm leading-6 text-ink-2">
                {TRACK.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ background: "var(--brand)" }}
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href="/demo"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold"
                style={{ color: "var(--brand)" }}
              >
                See the full product tour <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <footer className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-20 pt-3">
        <div className="flex flex-col gap-3 border-t border-hairline pt-5 text-xs text-ink-3 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 iEXPENSES · Powered by Barusology INITIATIVE</p>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            <a className="hover:text-ink-1" href="/guides">Guides</a>
            <a className="hover:text-ink-1" href="/demo">Product tour</a>
            <a className="hover:text-ink-1" href="/about">About</a>
            <a className="hover:text-ink-1" href="/contact">Contact</a>
            <a className="hover:text-ink-1" href="/privacy">Privacy</a>
            <a className="hover:text-ink-1" href="/terms">Terms</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
