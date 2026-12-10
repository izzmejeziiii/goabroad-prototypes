import { Breadcrumb, CompactHeroText } from "../shared";
import CompareTableV4 from "../v4/compare-table";
import PlanCardsV4 from "../v4/plan-cards";
import { ClosingBandV4, Head } from "../v4/sections";

/* V4 · GoAbroad feel — V1's sections (plan cards, comparison table, closing
   band) with the same words, in a looser GoAbroad style instead of strict
   /mygoabroad. No level guide: Jezi dropped "What Each Level Means"
   (2026-12-10); the table explains each level in place, as V2's does.
   - V3's hero (Jezi's pick, 2026-12-10): centred, no photo, its grey band
     running on behind the plan cards as it does behind V3's board; no
     stats ("this is a plans page, not about us") and no section strip, so
     the table's header sticks to the top of the window;
   - goabroad.com/advertise's look: centred 28px section heads, rounded-md
     buttons with the arrow that nudges on hover, and its travel-doodle
     pattern (5%, in white) on the closing band;
   - a colour per plan, as a short bar over each name (slate → fern → sky →
     cobalt → sun → coral, the crown on Enterprise; v4/theme.ts);
   - GoAbroad's red (the brand coral, roman-500) for the closing "Contact
     us" on brand blue (Jezi, 2026-12-10), white text as on the live site's
     coral buttons. */

export default function BrandLayout() {
    return (
        <div className="flex w-full flex-col items-center bg-white">
            {/* Hero — V3's: slate-100 band, breadcrumb, centred text. Its
                bottom runs on behind the first row of plan cards, the way
                V3's board rises out of the band. */}
            <section className="w-full bg-slate-100">
                <div className="mx-auto max-w-7xl px-4 pb-28 md:px-6 md:pb-40 lg:px-8 xl:px-0">
                    <Breadcrumb />
                    <CompactHeroText />
                </div>
            </section>

            <section
                id="plans"
                aria-labelledby="plans-title"
                className="relative -mt-20 w-full max-w-7xl scroll-mt-6 px-4 md:-mt-32 md:px-6 lg:px-8 xl:px-0"
            >
                <h2 id="plans-title" className="sr-only">
                    Plans
                </h2>
                <PlanCardsV4 />
            </section>

            <section
                id="compare"
                aria-labelledby="compare-title"
                className="flex w-full max-w-7xl scroll-mt-20 flex-col gap-10 px-4 py-16 md:px-6 lg:px-8 xl:px-0 xl:py-24"
            >
                <Head
                    id="compare-title"
                    title="See Every Feature Side by Side"
                    lead="Everything each plan includes, so you know exactly what you're getting."
                />
                <CompareTableV4 />
            </section>

            <ClosingBandV4 />
        </div>
    );
}
