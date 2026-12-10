import type { PlanId } from "./data";

/* ------------------------------------------------------------------ */
/* Prototype copy for the V2 and V3 layouts — NOT from the sheet.       */
/*                                                                      */
/* Every line restates sheet cells in GoAbroad's voice; nothing here    */
/* adds a feature, limit or policy the sheet doesn't have. Needs        */
/* sign-off before it goes anywhere near production.                    */
/* ------------------------------------------------------------------ */

/** The one-line "who it's for" under each plan name — every pricing page in
    the research has one (Go Overseas, Notion, HubSpot, Mailchimp). */
export const planSummaries: Record<PlanId, string> = {
    basic: "List your programs and start collecting inquiries for free.",
    trial: "Try premium listings and a dedicated account manager for 6 months.",
    starter: "Premium listings on one results page, plus a mid-campaign strategy call.",
    standard: "List across multiple results pages, with reporting and review tools.",
    enhanced: "Add your logo, the Online Advisor and quarterly strategy calls.",
    enterprise: "Unlimited listings, quarterly reports and social media collaborations.",
};

/** V2 groups the paid plans into two tracks, the way Notion splits its plans
    into two panels. The split follows the sheet's Premium Listings row: Trial
    and Starter list on the same results page, Standard and up on multiple. */
export const tracks: { id: string; title: string; lead: string; plans: PlanId[] }[] = [
    {
        id: "start",
        title: "Get started",
        lead: "Premium listings on one results page, with your own account manager.",
        plans: ["trial", "starter"],
    },
    {
        id: "grow",
        title: "Grow your reach",
        lead: "More listings across results pages, plus reporting and review tools.",
        plans: ["standard", "enhanced", "enterprise"],
    },
];

/** Answers only restate sheet cells. Questions the sheet can't answer yet
    (billing periods, how to upgrade, review limits on Trial/Starter, the
    Enterprise media limit) are left out until they're settled. */
export const faqs: { q: string; a: string }[] = [
    {
        q: "What's included in every plan?",
        a: "Every plan, including the free Basic plan, comes with Client Admin access, an onboarding call with a set-up kit, an inquiry form on your listings, and eligibility for GoAbroad's Top Rated awards.",
    },
    {
        q: "What's the difference between Trial and Starter?",
        a: "They share the same listing features: up to 10 listings on the same results page, a dedicated account manager, and the same media, content and FAQ levels. Trial runs for 6 months for $300. Starter is $500 and adds a mid-campaign strategy call.",
    },
    {
        q: "Which plans come with a dedicated account manager?",
        a: "Every paid plan, from Trial to Enterprise. You can reach them by chat, email or voice. On the free Basic plan, you get email and chat support through our ticketing system.",
    },
    {
        q: "Can I list programs on more than one results page?",
        a: "Yes, from Standard up. Trial and Starter let you create up to 10 listings on the same results page. Standard lets you create up to 30 listings on multiple results pages, Enhanced up to 50, and Enterprise as many as you like.",
    },
    {
        q: "When does my logo show on GoAbroad?",
        a: "Enhanced puts your logo on your provider page and on up to 5 results. Enterprise shows it on your provider page and on up to 10 results.",
    },
];
