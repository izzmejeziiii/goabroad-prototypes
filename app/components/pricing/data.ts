/* ------------------------------------------------------------------ */
/* Pricing — the 2026 listing packages                                  */
/*                                                                      */
/* Source: "2025 Strategy: Listing Tiers" sheet                         */
/* (1pst-jtfGXeuHFR1vLWUsv3eWi6EDrPOVHWbIBEN5gOs), tab                  */
/* "2026 Package Tiers - Analiza Proposal" (gid 553742921), read        */
/* 2026-12-09. Plan names, prices, feature labels and every cell are    */
/* copied word for word from columns A–G. The sheet's internal columns  */
/* (Manual Process, Technical Needs, Notes, Tech Notes, column H's      */
/* "future" items) stay off the public page.                            */
/*                                                                      */
/* `levels` holds the definitions Analiza left as cell comments on the  */
/* Media Gallery, Content Depth and FAQs rows (D9:G11). The sheet has   */
/* no comments on the Trial column; its cells match Starter's word for  */
/* word, so Trial reuses Starter's definitions.                         */
/*                                                                      */
/* Headings, leads and button labels on the page are prototype copy,   */
/* not from the sheet. They live in page.tsx.                          */
/* ------------------------------------------------------------------ */

export type PlanId = "basic" | "trial" | "starter" | "standard" | "enhanced" | "enterprise";

export type Plan = {
    id: PlanId;
    name: string;
    /** As the sheet writes it: "FREE", "$300", "Contact for Pricing". */
    price: string;
    /** Only Trial has one: "Trial (6 Months)" in the sheet's header row. */
    term?: string;
    cta: { label: string; href: string };
    /** Card list heading: what the plan builds on. */
    builds?: PlanId;
    /** Rows shown on the plan's card, in order. The card shows each row's
        cell for this plan, so the wording is the sheet's. */
    highlights: RowId[];
};

export const GA_URL = "https://www.goabroad.com";
/** The Contact Us button on goabroad.com/advertise. */
export const CONTACT_URL = `${GA_URL}/contact/advertise`;
/** The Book A Demo button on goabroad.com/advertise. */
export const DEMO_URL = "https://sales.goabroad.com/widget/booking/zWN1KGFmuUm1C8Qd0hrh";
/** Partnerships › Create An Account in the site footer. */
export const SIGNUP_URL = `${GA_URL}/account/new`;

export const plans: Plan[] = [
    {
        id: "basic",
        name: "Basic",
        price: "FREE",
        cta: { label: "Sign up for free", href: SIGNUP_URL },
        highlights: ["leadCapture", "clientAdmin", "accountSupport", "onboarding", "reviewsForm", "topRated"],
    },
    {
        id: "trial",
        name: "Trial",
        price: "$300",
        term: "6 Months",
        cta: { label: "Start a trial", href: CONTACT_URL },
        builds: "basic",
        highlights: [
            "premiumListings",
            "leadCapture",
            "accountSupport",
            "mediaGallery",
            "contentDepth",
            "faqs",
            "ctas",
            "newsletter",
        ],
    },
    {
        id: "starter",
        name: "Starter",
        price: "$500",
        cta: { label: "Get Starter", href: CONTACT_URL },
        builds: "basic",
        highlights: [
            "premiumListings",
            "leadCapture",
            "accountSupport",
            "mediaGallery",
            "contentDepth",
            "faqs",
            "ctas",
            "strategyCalls",
            "newsletter",
        ],
    },
    {
        id: "standard",
        name: "Standard",
        price: "$3,000",
        cta: { label: "Get Standard", href: CONTACT_URL },
        builds: "starter",
        highlights: [
            "premiumListings",
            "mediaGallery",
            "contentDepth",
            "faqs",
            "socialLinks",
            "reporting",
            "reviewsForm",
            "reviewResponses",
            "reviewWidget",
        ],
    },
    {
        id: "enhanced",
        name: "Enhanced",
        price: "$10,000",
        cta: { label: "Get Enhanced", href: CONTACT_URL },
        builds: "standard",
        highlights: [
            "premiumListings",
            "leadGeneration",
            "logoBranding",
            "contentDepth",
            "faqs",
            "ctas",
            "strategyCalls",
            "reporting",
            "listingAudit",
            "announcementBanner",
        ],
    },
    {
        id: "enterprise",
        name: "Enterprise",
        price: "Contact for Pricing",
        cta: { label: "Contact us", href: CONTACT_URL },
        builds: "enhanced",
        highlights: [
            "premiumListings",
            "logoBranding",
            "mediaGallery",
            "faqs",
            "aiSearchBot",
            "reporting",
            "reviewsForm",
            "socialCrossPromo",
            "fundraising",
        ],
    },
];

export const planById = Object.fromEntries(plans.map((p) => [p.id, p])) as Record<PlanId, Plan>;

/* ------------------------------------------------------------------ */
/* Feature rows, grouped the way the sheet groups them                  */
/* ------------------------------------------------------------------ */

export type RowId =
    | "premiumListings"
    | "leadCapture"
    | "leadGeneration"
    | "logoBranding"
    | "mediaGallery"
    | "contentDepth"
    | "faqs"
    | "ctas"
    | "socialLinks"
    | "aiSearchBot"
    | "clientAdmin"
    | "accountSupport"
    | "onboarding"
    | "strategyCalls"
    | "reporting"
    | "newsletter"
    | "reviewsForm"
    | "reviewResponses"
    | "reviewWidget"
    | "listingAudit"
    | "socialCrossPromo"
    | "topRated"
    | "fundraising"
    | "announcementBanner";

export type FeatureRow = {
    id: RowId;
    label: string;
    /** One cell per plan, in `plans` order. "" = the sheet's cell is empty. */
    cells: [string, string, string, string, string, string];
    /** The cell only makes sense next to its label ("Limited", "Eligible",
        "Access"), so plan cards print "Label: cell". */
    needsLabel?: boolean;
};

export type FeatureGroup = { title: string; rows: FeatureRow[] };

export const featureGroups: FeatureGroup[] = [
    {
        title: "Frontend Features",
        rows: [
            {
                id: "premiumListings",
                label: "Premium Listings",
                needsLabel: false,
                cells: [
                    "None",
                    "Create up to 10 Listings on Same Results Page",
                    "Create up to 10 Listings on Same Results Page",
                    "Create up to 30 listings on multiple results pages",
                    "Create up to 50 listings on multiple results pages",
                    "Create unlimited listings",
                ],
            },
            {
                id: "leadCapture",
                label: "Lead Capture",
                cells: [
                    "Basic inquiry form",
                    "Basic inquiry form or Custom inquiry form",
                    "Basic inquiry form or Custom inquiry form",
                    "Basic inquiry form or Custom inquiry form",
                    "Basic inquiry form or Custom inquiry form",
                    "Basic inquiry form or Custom inquiry form",
                ],
            },
            {
                id: "leadGeneration",
                label: "Lead Generation Support",
                cells: [
                    "",
                    "Excluded from Online Advisor",
                    "Excluded from Online Advisor",
                    "Excluded from Online Advisor",
                    "Inclusion in Online Advisor & not in MyGoAbroad Deals",
                    "Inclusion in Online Advisor & not in MyGoAbroad Deals",
                ],
            },
            {
                id: "logoBranding",
                label: "Logo Branding",
                cells: [
                    "",
                    "No Logo on Provider Page",
                    "No Logo on Provider Page",
                    "No Logo on Provider Page",
                    "Logo on Provider Page and on Up to 5 Results",
                    "Logo on Provider Page and on Up to 10 Results",
                ],
            },
            {
                id: "mediaGallery",
                label: "Media Gallery",
                needsLabel: true,
                cells: ["", "Limited", "Limited", "Moderate", "Moderate", "Unlimited"],
            },
            {
                id: "contentDepth",
                label: "Content Depth",
                needsLabel: true,
                cells: ["", "Basic", "Basic", "Enhanced", "Rich Content", "Rich Content"],
            },
            {
                id: "faqs",
                label: "FAQs",
                needsLabel: true,
                cells: ["", "Basic", "Basic", "Essential", "Enhanced", "Comprehensive"],
            },
            {
                id: "ctas",
                label: "Call to Actions",
                needsLabel: true,
                cells: [
                    "",
                    "Inquire Here & Visit Website",
                    "Inquire Here & Visit Website",
                    "Inquire Here & Visit Website",
                    "Inquire Here & Visit Website and Customized Third CTA",
                    "Inquire Here & Visit Website and Customized Third CTA",
                ],
            },
            {
                id: "socialLinks",
                label: "Social Media Profile Links",
                needsLabel: true,
                cells: [
                    "",
                    "",
                    "",
                    "Included on Provider Page",
                    "Included on Provider Page",
                    "Included on Provider Page",
                ],
            },
            {
                id: "aiSearchBot",
                label: "AI Search Bot",
                cells: ["", "", "", "", "", "AI Search Bot on Listings"],
            },
        ],
    },
    {
        title: "Account Features",
        rows: [
            {
                id: "clientAdmin",
                label: "Client Admin",
                cells: [
                    "Client Admin Access",
                    "Client Admin Access",
                    "Client Admin Access",
                    "Client Admin Access",
                    "Client Admin Access",
                    "Client Admin Access",
                ],
            },
            {
                id: "accountSupport",
                label: "Account Support",
                cells: [
                    "Email & Chat Support (Ticketing)",
                    "Dedicated Account Manager (chat / email support / voice)",
                    "Dedicated Account Manager (chat / email support / voice)",
                    "Dedicated Account Manager (chat / email support / voice)",
                    "Dedicated Account Manager (chat / email support / voice)",
                    "Dedicated Account Manager (chat / email support / voice)",
                ],
            },
            {
                id: "onboarding",
                label: "Onboarding",
                cells: [
                    "Onboarding call with Set Up Kit",
                    "Onboarding call with Set Up Kit",
                    "Onboarding call with Set Up Kit",
                    "Onboarding call with Set Up Kit",
                    "Onboarding call with Set Up Kit",
                    "Onboarding call with Set Up Kit",
                ],
            },
            {
                id: "strategyCalls",
                label: "Strategy Calls",
                cells: [
                    "",
                    "",
                    "Mid-Campaign Strategy Call Only",
                    "Mid-Campaign Strategy Call Only",
                    "Quarterly Strategy Calls",
                    "Quarterly Strategy Calls",
                ],
            },
            {
                id: "reporting",
                label: "Reporting",
                cells: [
                    "",
                    "",
                    "",
                    "Basic Performance Report Annually",
                    "Comprehensive Performance Report Annually",
                    "Quarterly Performance Reports",
                ],
            },
        ],
    },
    {
        title: "Reputation & Content Support",
        rows: [
            {
                id: "newsletter",
                label: "Monthly Resources & Industry Trends (B2B Newsletter)",
                needsLabel: true,
                cells: [
                    "",
                    "Subscription Access",
                    "Subscription Access",
                    "Subscription Access",
                    "Subscription Access",
                    "Subscription Access",
                ],
            },
            {
                id: "reviewsForm",
                label: "Reviews Form Access",
                needsLabel: true,
                cells: [
                    "Ability to gather up to 20 reviews per year",
                    "Limited",
                    "Limited",
                    "Moderate",
                    "Moderate",
                    "Unlimited",
                ],
            },
            {
                id: "reviewResponses",
                label: "Review Responses",
                cells: [
                    "",
                    "",
                    "",
                    "Review comment functionality",
                    "Review comment functionality",
                    "Review comment functionality",
                ],
            },
            {
                id: "reviewWidget",
                label: "Review Widget",
                cells: ["", "", "", "Review Widget access", "Review Widget access", "Review Widget access"],
            },
            {
                id: "listingAudit",
                label: "Listing Audit & Recommendation",
                cells: ["", "", "", "", "Annual Listing Audit", "Annual Listing Audit"],
            },
            {
                id: "socialCrossPromo",
                label: "Social Media Cross-Promotion",
                cells: ["", "", "", "", "", "Social Media Mentions & Collaborations"],
            },
        ],
    },
    {
        title: "Other",
        rows: [
            {
                id: "topRated",
                label: "Top Rated",
                needsLabel: true,
                cells: ["Eligible", "Eligible", "Eligible", "Eligible", "Eligible", "Eligible"],
            },
            {
                id: "fundraising",
                label: "Fundraising Tools",
                cells: ["", "", "", "", "", "FundMyTravel Partner Page included"],
            },
            {
                id: "announcementBanner",
                label: "Announcement Banner",
                needsLabel: true,
                cells: ["", "", "", "", "Access", "Access"],
            },
        ],
    },
];

export const rowById = Object.fromEntries(
    featureGroups.flatMap((g) => g.rows).map((r) => [r.id, r]),
) as Record<RowId, FeatureRow>;

export const planIndex = (id: PlanId) => plans.findIndex((p) => p.id === id);

export const cellFor = (row: RowId, plan: PlanId) => rowById[row].cells[planIndex(plan)];

/* ------------------------------------------------------------------ */
/* What each level means — the sheet's cell comments (D9:G11)          */
/* ------------------------------------------------------------------ */

export type LevelRow = "mediaGallery" | "contentDepth" | "faqs";

/** One definition per plan that has the feature, keyed by plan. Text is the
    comment's, with only the first letter capitalised. */
export const levels: Record<LevelRow, Partial<Record<PlanId, string>>> = {
    mediaGallery: {
        trial: "Can add up to 3 photos",
        starter: "Can add up to 3 photos",
        standard: "Can add up to 3 photos & 1 video",
        enhanced: "Can add up to 5 Photos & 2 Videos",
        enterprise: "Upload up to 10 media files (photos or videos) per listing",
    },
    contentDepth: {
        trial: "Basic program information is shown, but some details or section will not be included.",
        starter: "Basic program information is shown, but some details or section will not be included.",
        standard:
            "Most key information is shown, with additional details, though some information may still be missing. Some of the newer sections introduced in the listing redesign may also not be shown.",
        enhanced:
            "All available sections, including the new listing page redesign sections, are completed and displayed.",
        enterprise:
            "All available sections, including the new listing page redesign sections, are completed and displayed.",
    },
    faqs: {
        trial: "Covers only the most common questions users are likely to ask.",
        starter: "Covers only the most common questions users are likely to ask.",
        standard:
            "Includes Basic FAQs plus additional questions about key program details, requirements, and participant expectations.",
        enhanced:
            "Includes Essential FAQs with more detailed answers, scenario-based questions, and guidance that helps users make informed decisions.",
        enterprise:
            "An extensive FAQ guide covering all anticipated questions, including detailed explanations, exceptions, processes, and supplementary guidance to minimize the need for additional inquiries.",
    },
};

export const levelRows: LevelRow[] = ["mediaGallery", "contentDepth", "faqs"];

export type LevelEntry = { level: string; plans: Plan[]; definition: string };

/** Neighbouring plans with the same level and definition share one entry
    ("Trial, Starter — Limited"); Standard and Enhanced are both "Moderate"
    for media but with different limits, so they stay apart. */
export function levelEntries(row: LevelRow): LevelEntry[] {
    const entries: LevelEntry[] = [];
    plans.forEach((plan) => {
        const definition = levels[row][plan.id];
        if (!definition) return;
        const level = cellFor(row, plan.id);
        const last = entries[entries.length - 1];
        if (last && last.level === level && last.definition === definition) {
            last.plans.push(plan);
        } else {
            entries.push({ level, plans: [plan], definition });
        }
    });
    return entries;
}
