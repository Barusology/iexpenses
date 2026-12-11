import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Wallet, Loader2, ArrowRight, Eye, EyeOff, Check } from "lucide-react";
import { AmbientStage, MaskLine, Fade, EASE_CINEMATIC } from "@/components/motion";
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

const BENEFITS = [
  "Record purchases with amount, date, merchant, and category.",
  "Scan a receipt and verify the extracted details before saving.",
  "Review category totals and monthly trends in one place.",
];

export default function Signup() {
  const { registerWithEmail } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await registerWithEmail(email, password, name);
      toast.success("Account created");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.message || "Sign up failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grain-overlay relative flex flex-col bg-surface-0 text-ink-1">
      <AmbientStage intensity={1.15} />

      <div className="relative z-10 flex flex-1 items-center justify-center p-4 py-10">
        <div className="grid w-full max-w-5xl items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            initial={{ opacity: 0, y: 26, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.85, ease: EASE_CINEMATIC, delay: 0.1 }}
            className="relative z-10 w-full rounded-3xl border border-hairline glass p-8 shadow-key lg:p-10"
          >
            <div className="mb-6 flex items-center gap-3">
              <div
                className="grid h-10 w-10 place-items-center rounded-xl shadow-lift"
                style={{ background: "var(--brand)", color: "var(--brand-fg)" }}
              >
                <Wallet className="h-5 w-5" strokeWidth={2.5} />
              </div>
              <div>
                <div className="font-display text-lg font-bold tracking-tight">iEXPENSES</div>
                <div className="text-[10px] uppercase tracking-widest text-ink-3">/ Create account</div>
              </div>
            </div>

            <h2 className="font-display text-3xl font-bold tracking-tight">
              <MaskLine delay={0.2}>Start your ledger</MaskLine>
            </h2>
            <p className="mb-6 mt-1 text-sm text-ink-2">Free to use. No bank connection required.</p>

            <Button
              type="button"
              onClick={googleLogin}
              data-testid="signup-google-btn"
              className="mb-6 h-11 w-full rounded-full border border-hairline font-semibold"
              style={{ background: "var(--ink-1)", color: "var(--surface-0)" }}
            >
              Continue with Google
            </Button>

            <div className="mb-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-hairline" />
              <div className="font-mono-tab text-[10px] uppercase tracking-widest text-ink-3">or email</div>
              <div className="h-px flex-1 bg-hairline" />
            </div>

            <form onSubmit={submit} className="space-y-4">
              <div>
                <Label className="text-xs uppercase tracking-widest text-ink-3">Full name</Label>
                <Input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ada Lovelace"
                  data-testid="signup-name-input"
                  className="mt-1.5 h-11 border-hairline-strong bg-transparent text-ink-1 placeholder:text-ink-3"
                />
              </div>
              <div>
                <Label className="text-xs uppercase tracking-widest text-ink-3">Email</Label>
                <Input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  data-testid="signup-email-input"
                  className="mt-1.5 h-11 border-hairline-strong bg-transparent text-ink-1 placeholder:text-ink-3"
                />
              </div>
              <div>
                <Label className="text-xs uppercase tracking-widest text-ink-3">Password</Label>
                <div className="relative mt-1.5">
                  <Input
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 6 characters"
                    data-testid="signup-password-input"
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
                data-testid="signup-submit-btn"
                className="h-11 w-full rounded-full border-0 font-semibold"
                style={{ background: "var(--brand)", color: "var(--brand-fg)" }}
              >
                {loading ? <Loader2 className="mr-1 h-4 w-4 animate-spin" /> : <ArrowRight className="mr-1 h-4 w-4" />}
                Create account
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-ink-2">
              Already have an account?{" "}
              <Link
                to="/login"
                data-testid="link-to-login"
                className="font-medium hover:underline"
                style={{ color: "var(--brand)" }}
              >
                Sign in
              </Link>
            </p>

            <p className="mt-5 border-t border-hairline pt-4 text-xs leading-5 text-ink-3">
              By creating an account you agree to the{" "}
              <a className="underline underline-offset-2 hover:text-ink-1" href="/terms">terms of use</a>{" "}
              and acknowledge the{" "}
              <a className="underline underline-offset-2 hover:text-ink-1" href="/privacy">privacy policy</a>.
            </p>
          </motion.div>

          <div className="hidden lg:block">
            <Fade delay={0.25}>
              <p className="kicker mb-3">Before you sign up</p>
              <h1 className="font-display max-w-md text-4xl font-bold leading-tight tracking-tight xl:text-5xl">
                A ledger you can actually keep up with.
              </h1>
              <p className="mt-5 max-w-md text-base leading-8 text-ink-2">
                iEXPENSES turns everyday receipts and purchases into a record you can review. It
                is built for people who want to see where the money went without connecting a
                bank account or maintaining a spreadsheet.
              </p>
            </Fade>

            <div className="mt-7">
              <ProductPreview variant="scan" />
            </div>

            <ul className="mt-6 space-y-3">
              {BENEFITS.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6 text-ink-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--brand)" }} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            <a
              href="/demo"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold"
              style={{ color: "var(--brand)" }}
            >
              Take the product tour first <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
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
