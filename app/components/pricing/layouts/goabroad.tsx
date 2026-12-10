import Image from "next/image";
import { FiArrowRight } from "react-icons/fi";
import CompareTable from "../compare-table";
import { CONTACT_URL, SIGNUP_URL } from "../data";
import LevelGuide from "../level-guide";
import PlanCards from "../plan-cards";
import SectionNav from "../section-nav";
import { BODY, BTN_PRIMARY, BTN_SECONDARY, Breadcrumb, ClosingBand, Kicker } from "../shared";

/* V1 · GoAbroad — the page as first built: /mygoabroad's layout section for
   section (photo hero, tab strip, slate-50 blocks, FAQ-style guide, closing
   band). */

const HERO_IMAGE = "https://images.goabroad.com/image/upload/v1/images2/advertisePage/amplify-brand.webp";

const sections = [
    { id: "plans", label: "Plans" },
    { id: "compare", label: "Compare plans" },
    { id: "levels", label: "Listing content" },
];

export default function GoAbroadLayout() {
    return (
        <div className="flex w-full flex-col items-center bg-white">
            {/* Hero — /mygoabroad's: slate-100 band, breadcrumb, kicker, dark
                H1, lead, button pair, photo column at 45%. */}
            <section className="w-full overflow-hidden bg-slate-100">
                <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8 xl:px-0">
                    <Breadcrumb />

                    <div className="flex flex-col-reverse md:flex-row md:items-stretch">
                        <div className="flex flex-1 flex-col items-start pt-6 pb-10 text-left md:py-12 md:pr-12">
                            <p className="mb-5 text-sm font-semibold tracking-widest text-cobalt-500 uppercase">
                                Pricing
                            </p>
                            <h1 className="mb-5 max-w-3xl text-4xl leading-tight font-bold text-neutral-900 md:text-5xl">
                                Choose the Right Plan for Your Programs
                            </h1>
                            <p className="mb-10 max-w-xl text-lg leading-relaxed text-slate-600">
                                List your programs on GoAbroad.com for free, or upgrade for premium listings, a
                                dedicated account manager, and more ways to reach meaningful travelers.
                            </p>
                            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                                <a href={SIGNUP_URL} className={BTN_PRIMARY}>
                                    Sign up for free
                                    <FiArrowRight aria-hidden="true" />
                                </a>
                                <a href={CONTACT_URL} className={BTN_SECONDARY}>
                                    Contact us
                                </a>
                            </div>
                        </div>
                        <div className="w-full shrink-0 md:w-[45%] md:self-stretch md:py-8">
                            <div className="relative h-[240px] w-full overflow-hidden rounded-lg md:h-full md:min-h-[340px]">
                                <Image
                                    src={HERO_IMAGE}
                                    alt="A GoAbroad.com provider page open on a laptop"
                                    fill
                                    sizes="(min-width: 768px) 45vw, 100vw"
                                    className="object-cover"
                                    priority
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <SectionNav sections={sections} />

            {/* Body — /mygoabroad's column of rounded slate-50 blocks. */}
            <div className={BODY}>
                <section
                    id="plans"
                    aria-labelledby="plans-title"
                    className="flex w-full scroll-mt-20 flex-col gap-10 rounded-2xl bg-slate-50 p-6 md:p-12"
                >
                    <div className="max-w-3xl">
                        <Kicker>Plans</Kicker>
                        <h2 id="plans-title" className="text-3xl font-bold tracking-tight text-neutral-800">
                            Start Free, Upgrade When You&apos;re Ready
                        </h2>
                        <p className="mt-3 text-lg leading-relaxed text-slate-600">
                            Every plan comes with Client Admin access, an onboarding call with a set-up kit, and
                            eligibility for GoAbroad&apos;s Top Rated awards.
                        </p>
                    </div>
                    <PlanCards />
                </section>

                <section
                    id="compare"
                    aria-labelledby="compare-title"
                    className="flex w-full scroll-mt-20 flex-col gap-10"
                >
                    <div className="mx-auto max-w-3xl text-center">
                        <Kicker>Compare plans</Kicker>
                        <h2 id="compare-title" className="text-3xl font-bold tracking-tight text-neutral-800">
                            See Every Feature Side by Side
                        </h2>
                        <p className="mt-3 text-lg leading-relaxed text-slate-600">
                            Everything each plan includes, so you know exactly what you&apos;re getting.
                        </p>
                    </div>
                    <CompareTable />
                </section>

                <LevelGuide
                    kicker="Listing content"
                    title="What Each Level Means"
                    lead="Your media gallery, content depth and FAQs grow with your plan. Here's what each level includes."
                />
            </div>

            <ClosingBand />
        </div>
    );
}
