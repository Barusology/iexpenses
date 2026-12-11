import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, ReceiptText, ScanLine, Sparkles } from "lucide-react";
import { EASE_CINEMATIC } from "@/components/motion";

const BRAND = "#00FF9D";
const ROSE = "#FF3366";

const money = (value) =>
  `$${Number(value).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const WEEK = [
  { day: "M", value: 38 },
  { day: "T", value: 62 },
  { day: "W", value: 44 },
  { day: "T", value: 86 },
  { day: "F", value: 58 },
  { day: "S", value: 72 },
  { day: "S", value: 30 },
];

const DONUT = [
  { label: "Groceries", value: 34, color: BRAND },
  { label: "Eating out", value: 24, color: "#7CFFC9" },
  { label: "Transport", value: 18, color: ROSE },
  { label: "Bills", value: 14, color: "#FFD166" },
  { label: "Other", value: 10, color: "#6B6B74" },
];

const TRANSACTIONS = [
  { merchant: "Green Market", note: "Weekly shop", amount: "-86.40", category: "Groceries" },
  { merchant: "Metro Card", note: "Monthly pass", amount: "-32.00", category: "Transport" },
  { merchant: "Blueprint Cafe", note: "Lunch with Sam", amount: "-24.80", category: "Food" },
  { merchant: "Streamly", note: "Subscription", amount: "-12.99", category: "Bills" },
];

const SCAN_FIELDS = [
  { label: "Merchant", value: "Blueprint Cafe" },
  { label: "Amount", value: "₹248.50" },
  { label: "Date", value: "10 Dec 2026" },
  { label: "Category", value: "Food" },
  { label: "Currency", value: "INR" },
];

function Frame({ children, label, className = "" }) {
  return (
    <figure
      role="img"
      aria-label={label}
      className={
        "relative overflow-hidden rounded-2xl border border-white/10 bg-[#070707] text-white " +
        "shadow-[0_40px_90px_-44px_rgba(0,0,0,0.95)] " +
        className
      }
    >
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="ml-2 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[9px] tracking-wide text-white/45">
          iexpenses.xyz/dashboard
        </span>
        <span className="ml-auto inline-flex items-center gap-1 rounded-full border border-[#00FF9D]/25 bg-[#00FF9D]/10 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.18em] text-[#00FF9D]">
          <span className="mock-pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-[#00FF9D]" />
          live
        </span>
      </div>
      <div className="relative">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)",
            backgroundSize: "34px 34px",
            maskImage: "radial-gradient(120% 80% at 40% 0%, #000 35%, transparent 80%)",
          }}
        />
        <div
          className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(0,255,157,0.16), transparent 68%)" }}
        />
        <div className="relative p-4 sm:p-5">{children}</div>
      </div>
    </figure>
  );
}

function Stat({ label, value, hint, tone = "default" }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.025] p-3">
      <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-white/35">{label}</p>
      <p
        className={
          "mt-1.5 whitespace-nowrap font-mono text-[11px] tabular-nums sm:text-sm " +
          (tone === "negative" ? "text-[#FF3366]" : "text-white")
        }
      >
        {value}
      </p>
      {hint && <p className="mt-1 font-mono text-[8px] text-white/30">{hint}</p>}
    </div>
  );
}

function Donut() {
  const radius = 15.9155;
  const circumference = 100;
  let offset = 0;
  return (
    <div className="relative grid h-[104px] w-[104px] place-items-center">
      <svg viewBox="0 0 42 42" className="h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="21" cy="21" r={radius} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="4" />
        {DONUT.map((segment) => {
          const element = (
            <circle
              key={segment.label}
              cx="21"
              cy="21"
              r={radius}
              fill="none"
              stroke={segment.color}
              strokeWidth="4"
              strokeLinecap="butt"
              strokeDasharray={`${segment.value} ${circumference - segment.value}`}
              strokeDashoffset={-offset}
            />
          );
          offset += segment.value;
          return element;
        })}
      </svg>
      <div className="absolute text-center">
        <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-white/35">spent</p>
        <p className="font-mono text-[13px] tabular-nums text-white">$2,480</p>
      </div>
    </div>
  );
}

function WeeklyBars({ reduce }) {
  return (
    <div className="flex h-[92px] items-end gap-2">
      {WEEK.map((item, index) => (
        <div key={`${item.day}-${index}`} className="flex flex-1 flex-col items-center gap-1.5">
          <div className="flex h-[68px] w-full items-end rounded-sm bg-white/[0.03]">
            <motion.div
              className="w-full rounded-sm"
              style={{
                height: `${item.value}%`,
                transformOrigin: "bottom",
                background:
                  index === 3
                    ? "linear-gradient(180deg, #00FF9D, rgba(0,255,157,0.35))"
                    : "rgba(255,255,255,0.22)",
              }}
              initial={reduce ? false : { scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.7, delay: 0.35 + index * 0.05, ease: EASE_CINEMATIC }}
            />
          </div>
          <span className="font-mono text-[8px] text-white/30">{item.day}</span>
        </div>
      ))}
    </div>
  );
}

function DashboardBody({ reduce }) {
  return (
    <div className="space-y-3">
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-white/35">Overview</p>
          <p className="mt-1 font-display text-base font-semibold tracking-tight text-white">
            December 2026
          </p>
        </div>
        <span className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[8px] text-white/40">
          all accounts
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <Stat label="Spent" value={money(2480.35)} hint="+4.2% vs Nov" />
        <Stat label="Entries" value="68" hint="12 days left" />
        <Stat label="Top category" value={<span className="text-[11px]">Groceries</span>} hint="34% of spend" />
      </div>

      <div className="grid grid-cols-[112px_minmax(0,1fr)] gap-3">
        <div className="grid place-items-center rounded-xl border border-white/10 bg-white/[0.02] p-2">
          <Donut />
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
          <div className="mb-2 flex items-center justify-between">
            <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-white/35">This week</p>
            <p className="font-mono text-[8px] text-[#00FF9D]">+8.4%</p>
          </div>
          <WeeklyBars reduce={reduce} />
        </div>
      </div>

      <div className="rounded-xl border border-white/10 bg-white/[0.02]">
        {TRANSACTIONS.map((item, index) => (
          <div
            key={item.merchant}
            className={
              "flex items-center gap-2.5 px-3 py-2 " +
              (index < TRANSACTIONS.length - 1 ? "border-b border-white/[0.06]" : "")
            }
          >
            <span className="grid h-6 w-6 place-items-center rounded-md bg-white/[0.05] text-white/45">
              <ReceiptText className="h-3 w-3" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[10px] font-medium text-white/85">{item.merchant}</p>
              <p className="truncate font-mono text-[8px] text-white/30">{item.note}</p>
            </div>
            <span className="hidden rounded-full border border-white/10 px-2 py-0.5 font-mono text-[7px] text-white/35 sm:inline">
              {item.category}
            </span>
            <span className="font-mono text-[9px] tabular-nums text-white/70">{item.amount}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ScanBody({ reduce }) {
  return (
    <div className="grid grid-cols-[0.9fr_1.1fr] gap-3">
      <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0B0B0B] p-3">
        <div className="flex items-start justify-between">
          <div>
            <p className="font-mono text-[7px] uppercase tracking-[0.2em] text-white/30">receipt</p>
            <p className="mt-1 font-display text-[11px] font-semibold">BLUEPRINT CAFE</p>
          </div>
          <ReceiptText className="h-3.5 w-3.5 text-white/30" aria-hidden="true" />
        </div>
        <div className="mt-3 space-y-1.5">
          <div className="h-1 w-4/5 rounded-full bg-white/15" />
          <div className="h-1 w-3/5 rounded-full bg-white/10" />
          <div className="h-1 w-2/3 rounded-full bg-white/10" />
          <div className="h-1 w-1/2 rounded-full bg-white/10" />
        </div>
        <div className="mt-3 border-t border-dashed border-white/15 pt-2">
          <p className="font-mono text-[7px] uppercase tracking-[0.16em] text-white/30">total</p>
          <p className="font-mono text-lg tabular-nums text-white">₹248.50</p>
        </div>
        <div className="mt-3 flex gap-[3px]" aria-hidden="true">
          {Array.from({ length: 18 }).map((_, index) => (
            <span
              key={index}
              className="block h-4 rounded-sm bg-white/25"
              style={{ width: index % 3 === 0 ? 2 : 1 }}
            />
          ))}
        </div>
        <div
          className={
            "pointer-events-none absolute inset-x-0 top-0 h-10 " +
            (reduce ? "opacity-40" : "mock-scan-beam")
          }
          style={{
            background: "linear-gradient(180deg, rgba(0,255,157,0), rgba(0,255,157,0.35), rgba(0,255,157,0))",
            borderBottom: "1px solid rgba(0,255,157,0.8)",
            boxShadow: "0 0 24px rgba(0,255,157,0.35)",
          }}
        />
      </div>

      <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
        <div className="mb-2 flex items-center gap-1.5">
          <ScanLine className="h-3 w-3" style={{ color: BRAND }} aria-hidden="true" />
          <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-white/40">Extracted</p>
          <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-[#00FF9D]/10 px-1.5 py-0.5 font-mono text-[7px] text-[#00FF9D]">
            <Check className="h-2.5 w-2.5" aria-hidden="true" /> matched
          </span>
        </div>
        <div className="space-y-1.5">
          {SCAN_FIELDS.map((field, index) => (
            <motion.div
              key={field.label}
              className="flex items-center justify-between gap-2 rounded-md border border-white/[0.07] bg-white/[0.02] px-2 py-1.5"
              initial={reduce ? false : { opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: 0.35 + index * 0.08, ease: EASE_CINEMATIC }}
            >
              <span className="font-mono text-[7px] uppercase tracking-[0.14em] text-white/30">
                {field.label}
              </span>
              <span className="font-mono text-[9px] text-white/85">{field.value}</span>
            </motion.div>
          ))}
        </div>
        <div className="mt-2 flex items-center justify-between rounded-md bg-[#00FF9D] px-2.5 py-1.5">
          <span className="font-mono text-[8px] font-semibold uppercase tracking-[0.12em] text-[#001B10]">
            Save expense
          </span>
          <Check className="h-3 w-3 text-[#001B10]" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

function AnalyticsBody() {
  const points = [18, 24, 21, 32, 29, 40, 36, 48, 44, 57, 52, 64];
  const width = 320;
  const height = 96;
  const step = width / (points.length - 1);
  const max = Math.max(...points);
  const line = points
    .map((value, index) => `${index === 0 ? "M" : "L"} ${(index * step).toFixed(1)} ${(height - (value / max) * height).toFixed(1)}`)
    .join(" ");
  const area = `${line} L ${width} ${height} L 0 ${height} Z`;

  return (
    <div className="space-y-3">
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-white/35">Analytics</p>
          <p className="mt-1 font-display text-base font-semibold tracking-tight text-white">
            Spending pace
          </p>
        </div>
        <div className="flex rounded-full border border-white/10 p-0.5 font-mono text-[7px]">
          <span className="rounded-full px-2 py-1 text-white/35">Day</span>
          <span className="rounded-full px-2 py-1 text-white/35">Week</span>
          <span className="rounded-full bg-[#00FF9D] px-2 py-1 text-[#001B10]">Month</span>
        </div>
      </div>

      <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
        <div className="flex items-baseline justify-between">
          <p className="font-mono text-xl tabular-nums text-white">$2,480.35</p>
          <p className="font-mono text-[8px] text-[#FF3366]">+18% dining</p>
        </div>
        <svg viewBox={`0 0 ${width} ${height}`} className="mt-2 h-24 w-full" aria-hidden="true">
          <defs>
            <linearGradient id="mock-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={BRAND} stopOpacity="0.28" />
              <stop offset="100%" stopColor={BRAND} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={area} fill="url(#mock-area)" />
          <path d={line} fill="none" stroke={BRAND} strokeWidth="1.6" strokeLinecap="round" />
          <circle cx={width} cy={height - (points[points.length - 1] / max) * height} r="2.6" fill={BRAND} />
        </svg>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {[
          { label: "Groceries", value: "$842", width: "78%" },
          { label: "Eating out", value: "$596", width: "62%" },
          { label: "Transport", value: "$447", width: "46%" },
          { label: "Bills", value: "$347", width: "36%" },
        ].map((item) => (
          <div key={item.label} className="rounded-lg border border-white/10 bg-white/[0.02] p-2.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[7px] uppercase tracking-[0.12em] text-white/35">
                {item.label}
              </span>
              <span className="font-mono text-[8px] tabular-nums text-white/70">{item.value}</span>
            </div>
            <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/[0.06]">
              <div
                className="h-full rounded-full"
                style={{ width: item.width, background: "linear-gradient(90deg, #00FF9D, rgba(0,255,157,0.45))" }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProductPreview({ variant = "dashboard", className = "" }) {
  const reduce = useReducedMotion();
  const labels = {
    dashboard: "iExpenses dashboard preview with monthly totals, category donut, weekly bars, and recent transactions",
    scan: "iExpenses receipt scanner preview showing a paper receipt being scanned and extracted fields",
    analytics: "iExpenses analytics preview with a spending trend line and category breakdown",
  };

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24, scale: 0.985, filter: "blur(10px)" }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      transition={{ duration: 0.9, ease: EASE_CINEMATIC, delay: 0.15 }}
    >
      <Frame label={labels[variant] || labels.dashboard}>
        {variant === "scan" && <ScanBody reduce={reduce} />}
        {variant === "analytics" && <AnalyticsBody />}
        {variant === "dashboard" && <DashboardBody reduce={reduce} />}

        <div className="mt-3 flex items-center gap-2">
          <Sparkles className="h-3 w-3" style={{ color: BRAND }} aria-hidden="true" />
          <p className="font-mono text-[8px] tracking-[0.06em] text-white/30">
            Sample records. Your ledger stays private to your account.
          </p>
        </div>
      </Frame>
    </motion.div>
  );
}
