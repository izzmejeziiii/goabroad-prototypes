import BoardTable from "../board-table";
import PricingFaq from "../faq";
import { BODY, Breadcrumb, ClosingBand, CompactHeroText, SectionHead } from "../shared";
import { StatStrip, TestimonialRow } from "../testimonials";

/* V3 · One board — what the research added on top of /mygoabroad:
   - plans in the first screen: a centred hero without a photo, with
     GoAbroad's own numbers where Notion and Linear put their customer logos;
   - one board that's both the plan cards and the full comparison, rising
     out of the grey band (Mailchimp, HubSpot, Linear);
   - level words explained where you read them (Notion, Mailchimp);
   - partner quotes (Go Overseas), then an FAQ (Go Overseas). */
export default function BoardLayout() {
    return (
        <div className="flex w-full flex-col items-center bg-white">
            <section className="w-full bg-slate-100">
                <div className="mx-auto max-w-7xl px-4 pb-36 md:px-6 md:pb-40 lg:px-8 xl:px-0">
                    <Breadcrumb />
                    <CompactHeroText />
                    <StatStrip />
                </div>
            </section>

            <section
                id="plans"
                aria-label="Plans and features"
                className="relative -mt-24 w-full max-w-7xl px-4 md:-mt-28 md:px-6 lg:px-8 xl:px-0"
            >
                <BoardTable />
            </section>

            <div className={BODY}>
                <section aria-labelledby="partners-title" className="flex w-full flex-col gap-10">
                    <SectionHead
                        id="partners-title"
                        kicker="Partners"
                        title="What Our Current Partners Have to Say"
                        lead="With thousands of partners spanning the globe, we’re happy to build new relationships every month while continuing to build on partnerships that are multiple decades in the making."
                    />
                    <TestimonialRow />
                </section>

                <PricingFaq />
            </div>

            <ClosingBand />
        </div>
    );
}
