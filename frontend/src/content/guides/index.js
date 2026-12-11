import expenseCategories from "./expense-categories-that-work.json";
import envelopeBudgeting from "./envelope-budgeting-guide.json";
import zeroBasedBudgeting from "./zero-based-budgeting-guide.json";
import fiftyThirtyTwenty from "./50-30-20-budget-rule.json";
import keepReceiptsForTaxes from "./keep-receipts-for-taxes.json";
import readSpendingTrends from "./how-to-read-spending-trends.json";
import weeklyExpenseReview from "./weekly-expense-review.json";
import trackCashSpending from "./track-cash-spending.json";
import subscriptionAudit from "./subscription-audit.json";
import groceryBudget from "./grocery-budget-guide.json";
import splitSharedExpenses from "./split-shared-expenses.json";
import travelMultiCurrency from "./travel-expenses-multi-currency.json";
import irregularIncome from "./irregular-income-budgeting.json";
import trackingMistakes from "./expense-tracking-mistakes.json";

export const GUIDES = [
  expenseCategories,
  envelopeBudgeting,
  zeroBasedBudgeting,
  fiftyThirtyTwenty,
  keepReceiptsForTaxes,
  readSpendingTrends,
  weeklyExpenseReview,
  trackCashSpending,
  subscriptionAudit,
  groceryBudget,
  splitSharedExpenses,
  travelMultiCurrency,
  irregularIncome,
  trackingMistakes,
].sort((a, b) => a.title.localeCompare(b.title));

export const GUIDE_CATEGORIES = [
  "All",
  ...Array.from(new Set(GUIDES.map((guide) => guide.category))).sort(),
];

export function getGuide(slug) {
  return GUIDES.find((guide) => guide.slug === slug) || null;
}

export function guidePath(slug) {
  return `/guides/${slug}`;
}

export const LEGACY_GUIDES = [
  {
    href: "/guides/track-expenses-without-bank-linking",
    title: "Track expenses without linking your bank",
    description:
      "Build a manual record from receipts and notes, choose a manageable capture rhythm, and understand the privacy tradeoffs.",
    category: "Privacy",
    readMinutes: 8,
  },
  {
    href: "/guides/receipt-organization-tips",
    title: "Organize receipts for monthly budgeting",
    description:
      "Create a simple paper and digital filing routine, verify OCR details, and keep only the records you need.",
    category: "Records and receipts",
    readMinutes: 8,
  },
  {
    href: "/guides/monthly-spending-check-in",
    title: "The 15-minute monthly spending check-in",
    description:
      "Check coverage, review meaningful category changes, and leave the session with one useful next step.",
    category: "Routines",
    readMinutes: 7,
  },
  {
    href: "/expense-tracking-guide",
    title: "Build a practical expense-tracking routine",
    description:
      "Set up consistent categories, record key purchase details, and make a monthly review easier to repeat.",
    category: "Fundamentals",
    readMinutes: 6,
  },
];

export const ALL_GUIDES = [
  ...GUIDES.map((guide) => ({
    href: guidePath(guide.slug),
    title: guide.title,
    description: guide.description,
    category: guide.category,
    readMinutes: guide.readMinutes,
    updated: guide.updated,
  })),
  ...LEGACY_GUIDES,
];

export function relatedGuides(guide, limit = 3) {
  const sameCategory = GUIDES.filter(
    (item) => item.slug !== guide.slug && item.category === guide.category,
  );
  const others = GUIDES.filter(
    (item) => item.slug !== guide.slug && item.category !== guide.category,
  );
  return [...sameCategory, ...others].slice(0, limit);
}
