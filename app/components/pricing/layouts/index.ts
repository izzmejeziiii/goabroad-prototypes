/* Five takes on /pricing, switchable with ?layout=:

   goabroad  V1: /mygoabroad's layout section for section (the default).
   tracks    V2: plans in the first screen; Basic as a free strip, paid
             plans in two grouped panels; a partner quote; FAQ.
   board     V3: plans in the first screen; one board that's both the plan
             cards and the full comparison; partner quotes; FAQ.
   brand     V4: V3's hero, then V1's sections and words in a looser
             GoAbroad style (goabroad.com/advertise's buttons and pattern,
             a colour per plan from the lead-threshold plan picker); no
             section strip.
   panels    V5: V4's sections and words with touches from Dribbble's
             pricing pages: full-width hero and closing panels with rounded
             corners where they meet the page, soft glows, pill labels and
             a hand-drawn underline in the headline.

   V2 and V3 come from researching other pricing pages (Go Overseas,
   Notion, HubSpot, Linear, Mailchimp). Each layout file says which idea
   came from where. */

export const PRICING_LAYOUTS = [
    { id: "goabroad", label: "V1 · GoAbroad" },
    { id: "tracks", label: "V2 · Two tracks" },
    { id: "board", label: "V3 · One board" },
    { id: "brand", label: "V4 · GoAbroad feel" },
    { id: "panels", label: "V5 · Soft panels" },
] as const;

export type PricingLayout = (typeof PRICING_LAYOUTS)[number]["id"];

export const toPricingLayout = (value?: string): PricingLayout =>
    PRICING_LAYOUTS.find((l) => l.id === value)?.id ?? "goabroad";
