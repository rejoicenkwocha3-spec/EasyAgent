export const SITE = {
  name: "EasyAgent",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  email: "support@easyagent.ai",
  tagline: "Hire an AI employee that gets work done.",
};

export type PlanId = "starter" | "growth" | "pro";
export const PLANS: { id: PlanId; name: string; price: number; credits: number; blurb: string; link: string }[] = [
  { id: "starter", name: "Starter", price: 47, credits: 5000, blurb: "One teammate, the essentials running.", link: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER || "https://buy.stripe.com/test_bJe9AT7cYdBH3Fx5NE2Ji00" },
  { id: "growth", name: "Growth", price: 57, credits: 7500, blurb: "More routines, more headroom.", link: process.env.NEXT_PUBLIC_STRIPE_LINK_GROWTH || "https://buy.stripe.com/test_aFa8wP7cYdBHgsjgsi2Ji01" },
  { id: "pro", name: "Pro", price: 97, credits: 15000, blurb: "Heavy workflows and big builds.", link: process.env.NEXT_PUBLIC_STRIPE_LINK_PRO || "https://buy.stripe.com/test_3cIeVdgNyeFL2Bt4JA2Ji02" },
];
export const FREE_CREDITS = 500;
export const FREE_DAYS = 7;
export const planById = (id?: string | null) => PLANS.find((p) => p.id === id);
