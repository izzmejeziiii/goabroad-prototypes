import type { IconType } from "react-icons";
import { PiCrownSimpleFill } from "react-icons/pi";
import type { PlanId } from "../data";

/* ------------------------------------------------------------------ */
/* V4 · GoAbroad feel — one colour per plan                             */
/*                                                                      */
/* Based on the climb Jezi approved in the lead-threshold plan picker   */
/* (lead-threshold/PlanPicker.tsx THEMES): slate → fern → sky → cobalt  */
/* → sun → coral, with the crown on Enterprise only. Enterprise was     */
/* dark cobalt there; here it is coral (roman), because next to         */
/* Standard's cobalt the two bars read as one colour (Jezi, 2026-12-10).*/
/* No plan is featured: the colour only tells the tiers apart. Every    */
/* plan's button is the same cobalt outline (CTA).                      */
/* ------------------------------------------------------------------ */

export type PlanTheme = {
    /** 4px bar over the plan's name, on its card and its table column. */
    bar: string;
    /** Only Enterprise has one (the crown), as in the plan picker. */
    icon?: IconType;
};

/* goabroad.com/advertise's buttons: rounded-md, semibold, a 300ms colour
   change and an arrow that nudges right on hover, ring-4 focus. */
const BASE =
    "group/cta inline-flex w-full items-center justify-center gap-1.5 rounded-md border py-2.5 text-sm font-semibold transition-colors duration-300 focus-visible:ring-4 focus-visible:outline-none";
/** A card's button. */
export const BUTTON = `${BASE} px-5`;
/** A button in a narrow table column: one line. */
export const BUTTON_CELL = `${BASE} px-2 whitespace-nowrap`;
/** Every plan's button colours, on the cards and in the table: cobalt
    outline that fills on hover. */
export const CTA =
    "border-cobalt-500 text-cobalt-500 hover:bg-cobalt-500 hover:text-white focus-visible:ring-primary-100";

/** V5's plan card buttons (Jezi, 2026-12-10): CTA's outline in the
    secondary colour — GoAbroad's coral, the closing band's Contact us —
    that fills with it on hover. */
export const CTA_SECONDARY =
    "border-secondary-500 text-secondary-500 hover:bg-secondary-500 hover:text-white focus-visible:ring-secondary-300/60";
/** In a card that lifts on hover (V5), the button fills as soon as the
    card is hovered or focused, in step with the lift (both 300ms). */
export const CTA_SECONDARY_WITH_CARD =
    "group-hover/card:bg-secondary-500 group-hover/card:text-white group-focus-within/card:bg-secondary-500 group-focus-within/card:text-white";

export const THEMES: Record<PlanId, PlanTheme> = {
    basic: {
        bar: "bg-slate-300",
    },
    trial: {
        bar: "bg-fern-500",
    },
    starter: {
        bar: "bg-cobalt-50",
    },
    standard: {
        bar: "bg-cobalt-500",
    },
    enhanced: {
        bar: "bg-sun-500",
    },
    enterprise: {
        icon: PiCrownSimpleFill,
        bar: "bg-roman-500",
    },
};
