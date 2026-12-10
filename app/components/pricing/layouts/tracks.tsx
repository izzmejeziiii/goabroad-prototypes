import CompareTable from "../compare-table";
import PricingFaq from "../faq";
import { BODY, Breadcrumb, ClosingBand, CompactHeroText, SectionHead } from "../shared";
import { QuoteFeature } from "../testimonials";
import TrackPlans from "../track-plans";

/* V2 · Two tracks — what the research added on top of /mygoabroad:
   - plans in the first screen: a centred hero without a photo, the plans
     on the same grey band (Go Overseas, Notion, Linear);
   - Basic as a slim free strip, paid plans in two grouped panels (Mailchimp,
     Notion), each plan with a one-line summary;
   - one partner quote between the plans and the table (Notion);
   - level words explained where you read them (Notion, Mailchimp);
   - an FAQ (Go Overseas). */
export default function TracksLayout() {
    return (
        <div className="flex w-full flex-col items-center bg-white">
            <section aria-labelledby="plans-heading" className="w-full bg-slate-100">
                <div className="mx-auto max-w-7xl px-4 pb-12 md:px-6 md:pb-16 lg:px-8 xl:px-0 xl:pb-24">
                    <Breadcrumb />
                    <CompactHeroText />
                    <h2 id="plans-heading" className="sr-only">
                        Plans
                    </h2>
                    <TrackPlans />
                </div>
            </section>

            <div className={BODY}>
                <QuoteFeature />

                <section
                    id="compare"
                    aria-labelledby="compare-title"
                    className="flex w-full scroll-mt-4 flex-col gap-10"
                >
                    <SectionHead
                        id="compare-title"
                        kicker="Compare plans"
                        title="See Every Feature Side by Side"
                        lead="Click an underlined level to see what it includes."
                    />
                    <CompareTable inlineLevels stickyTop="page" />
                </section>

                <PricingFaq />
            </div>

            <ClosingBand />
        </div>
    );
}
