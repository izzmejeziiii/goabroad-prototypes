import { FiGrid, FiTag } from "react-icons/fi";
import { CONTACT_URL, DEMO_URL } from "../data";
import { Breadcrumb, LINK } from "../shared";
import CompareTableV4 from "../v4/compare-table";
import PlanCardsV4 from "../v4/plan-cards";
import { ClosingBandV4, Eyebrow, Head, PANEL_ROUND_BOTTOM } from "../v4/sections";

/* V5 · Soft panels — V4's sections, words, Clean plan cards and table, with
   touches common on Dribbble's pricing pages (Jezi: "a goabroad feel but
   with a touch of other design that you can find in dribbble",
   2026-12-10). Looked at: Untitled UI's pricing shots, framed "Get started
   for free" pages, soft-glow plan cards and travel-app plan screens.
   - Rounded panels: the hero and the plans share one full-width slate
     panel whose bottom corners round off into the white page, and the
     brand-blue closing band rounds its top corners to match. (They were
     set in from the window's edges at first; Jezi asked for no padding
     around the background, and to drop the dot grid behind the heading.)
   - A soft backdrop in the panel: blurred glows behind the cards in the
     brand guide's own colours — the official brand blue #295d82 (brand-500;
     site cobalts at first, swapped at Jezi's request) and accent orange
     #faa929 (sun-500).
   - A white pill label above each heading.
   - The headline's key words in cobalt with a hand-drawn sun underline —
     Dribbble's accent word, drawn like GoAbroad's doodles.
   - Plan cards that lift on hover (v4/plan-cards.tsx `hover`), with
     secondary-coral outline buttons that fill on hover (`filled`); the
     table keeps V4's cobalt outline.
   Everything else is V4's: plan colour bars, cobalt outline buttons, the
   red closing call to action, the words. */

function Backdrop() {
    return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {/* Staggered, not side by side (Jezi): orange up at the far right,
                the big blue lower down on the left behind the second
                row of cards, the small blue at the bottom right. */}
            <div className="absolute -top-16 -right-40 size-[30rem] rounded-full bg-sun-500/20 blur-3xl" />
            <div className="absolute top-[52%] -left-40 size-[36rem] rounded-full bg-brand-500/15 blur-3xl" />
            <div className="absolute right-[12%] -bottom-24 size-[26rem] rounded-full bg-brand-500/10 blur-3xl" />
        </div>
    );
}

/** The hand-drawn underline under the headline's key words. */
function Swash() {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 220 14"
            preserveAspectRatio="none"
            className="absolute -bottom-2 left-0 h-3 w-full text-sun-500"
        >
            <path
                d="M3 10.5C48 4.5 110 2.5 217 6.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
            />
        </svg>
    );
}

/* V4's hero words (shared.tsx CompactHeroText), with the pill and the
   underlined key words. */
function HeroText() {
    return (
        <div className="mx-auto flex max-w-3xl flex-col items-center pt-6 pb-12 text-center md:pt-10 md:pb-16">
            <div className="mb-6">
                <Eyebrow icon={FiTag}>Pricing</Eyebrow>
            </div>
            <h1 className="mb-6 text-4xl leading-tight font-bold text-balance text-neutral-900 md:text-5xl md:leading-tight">
                Choose the{" "}
                <span className="relative inline-block whitespace-nowrap text-cobalt-500">
                    Right Plan
                    <Swash />
                </span>{" "}
                for Your Programs
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-slate-600">
                List your programs on GoAbroad.com for free, or upgrade for premium listings, a dedicated account
                manager, and more ways to reach meaningful travelers.
            </p>
            <p className="mt-4 text-sm text-slate-600">
                Need help choosing?{" "}
                <a href={CONTACT_URL} className={LINK}>
                    Contact us
                </a>{" "}
                or{" "}
                <a href={DEMO_URL} target="_blank" rel="noopener noreferrer" className={LINK}>
                    book a demo
                </a>
                .
            </p>
        </div>
    );
}

export default function PanelsLayout() {
    return (
        <div className="flex w-full flex-col items-center bg-white">
            <div className="w-full">
                <div className={`relative overflow-hidden bg-slate-100 ${PANEL_ROUND_BOTTOM}`}>
                    <Backdrop />
                    <div className="relative mx-auto max-w-7xl px-4 pb-12 md:px-6 md:pb-20 lg:px-8 xl:px-0">
                        <Breadcrumb />
                        <HeroText />
                        <section id="plans" aria-labelledby="plans-title" className="scroll-mt-6">
                            <h2 id="plans-title" className="sr-only">
                                Plans
                            </h2>
                            <PlanCardsV4 hover filled />
                        </section>
                    </div>
                </div>
            </div>

            <section
                id="compare"
                aria-labelledby="compare-title"
                className="flex w-full max-w-7xl scroll-mt-20 flex-col gap-10 px-4 py-16 md:px-6 lg:px-8 xl:px-0 xl:py-24"
            >
                <Head
                    id="compare-title"
                    title="See Every Feature Side by Side"
                    lead="Everything each plan includes, so you know exactly what you're getting."
                    eyebrow={<Eyebrow icon={FiGrid}>Compare plans</Eyebrow>}
                />
                <CompareTableV4 />
            </section>

            <ClosingBandV4 panel />
        </div>
    );
}
