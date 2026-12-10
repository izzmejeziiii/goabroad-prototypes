import Link from "next/link";
import { FaChevronRight } from "react-icons/fa";
import { CONTACT_URL, DEMO_URL, SIGNUP_URL } from "./data";

/* Pieces every /pricing layout shares, all in /mygoabroad's classes
   (gacom-next components/mygoabroad). */

/* /mygoabroad's button pair (gacom-next HeroSection.tsx). */
export const BTN_PRIMARY =
    "inline-flex w-full items-center justify-center gap-2 rounded-lg bg-cobalt-500 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-cobalt-600 focus-visible:ring-2 focus-visible:ring-cobalt-500 focus-visible:outline-none sm:w-auto";
export const BTN_SECONDARY =
    "inline-flex w-full items-center justify-center rounded-lg border border-slate-300 px-7 py-3 text-sm font-semibold text-neutral-800 transition-colors hover:border-slate-400 hover:bg-white focus-visible:ring-2 focus-visible:ring-cobalt-500 focus-visible:outline-none sm:w-auto";

/** A plan's own button in the inspired layouts: filled, full width. */
export const CTA_FILLED =
    "inline-flex w-full items-center justify-center rounded-lg border border-transparent bg-cobalt-500 px-3 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-cobalt-600 focus-visible:ring-2 focus-visible:ring-cobalt-500 focus-visible:ring-offset-2 focus-visible:outline-none";

/** A plan's outline button inside a narrow table column: full width, one line. */
export const CTA_OUTLINE_CELL =
    "inline-flex w-full items-center justify-center rounded-lg border border-cobalt-500 px-2 py-2.5 text-sm font-semibold whitespace-nowrap text-cobalt-600 transition-colors hover:bg-cobalt-500 hover:text-white focus-visible:ring-2 focus-visible:ring-cobalt-500 focus-visible:ring-offset-2 focus-visible:outline-none";

export const LINK =
    "font-semibold text-cobalt-500 underline-offset-2 hover:text-cobalt-600 hover:underline focus-visible:ring-2 focus-visible:ring-cobalt-500 focus-visible:outline-none";

export function Kicker({ children, className = "" }: { children: React.ReactNode; className?: string }) {
    return (
        <p className={`mb-2 text-sm font-semibold tracking-widest text-cobalt-500 uppercase ${className}`}>
            {children}
        </p>
    );
}

/* Production Breadcrumbs: Home in bold cobalt, chevron, current page. */
export function Breadcrumb() {
    return (
        <nav aria-label="Breadcrumb" className="pt-6 pb-2">
            <ol className="flex items-center gap-2 text-xs leading-6 uppercase">
                <li>
                    <Link href="/" className="font-bold text-cobalt-500 hover:underline">
                        Home
                    </Link>
                </li>
                <li aria-hidden="true">
                    <FaChevronRight className="text-xs text-neutral-500" />
                </li>
                <li aria-current="page" className="font-bold text-slate-700">
                    Pricing
                </li>
            </ol>
        </nav>
    );
}

/* The inspired layouts' hero: no photo, centred, so the plans start in the
   first screen (every pricing page in the research does this). Same type as
   /mygoabroad's hero. */
export function CompactHeroText() {
    return (
        <div className="mx-auto flex max-w-3xl flex-col items-center pt-6 pb-10 text-center md:pt-10 md:pb-12">
            <p className="mb-5 text-sm font-semibold tracking-widest text-cobalt-500 uppercase">Pricing</p>
            <h1 className="mb-5 text-4xl leading-tight font-bold text-balance text-neutral-900 md:text-5xl">
                Choose the Right Plan for Your Programs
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

/* Centred section head used above the comparison table and testimonials. */
export function SectionHead({ id, kicker, title, lead }: { id: string; kicker: string; title: string; lead?: string }) {
    return (
        <div className="mx-auto max-w-3xl text-center">
            <Kicker>{kicker}</Kicker>
            <h2 id={id} className="text-3xl font-bold tracking-tight text-neutral-800">
                {title}
            </h2>
            {lead && <p className="mt-3 text-lg leading-relaxed text-slate-600">{lead}</p>}
        </div>
    );
}

/* Closing band — /mygoabroad's "Create a MyGoAbroad account now!"
   (gacom-next MyGLogin.tsx), pointed at sales. */
export function ClosingBand() {
    return (
        <section className="w-full bg-cobalt-700 px-4 py-24 sm:px-6 md:px-12 md:py-36 lg:px-20">
            <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
                <h2 className="text-3xl leading-tight font-bold tracking-tight text-white md:text-4xl">
                    Not sure which plan is right for you?
                </h2>
                <p className="text-lg leading-relaxed text-white/90">
                    Tell us about your programs and goals, and we&apos;ll help you find the right fit. Or book a demo to
                    see how GoAbroad works for providers like you.
                </p>
                <div className="flex flex-col items-center gap-4">
                    <div className="flex flex-col gap-3 sm:flex-row">
                        <a
                            href={CONTACT_URL}
                            className="inline-flex items-center justify-center rounded-lg bg-white px-7 py-3 font-semibold text-cobalt-700 ring-1 ring-white/30 transition-colors hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                        >
                            Contact us
                        </a>
                        <a
                            href={DEMO_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center rounded-lg border border-white/40 px-7 py-3 font-semibold text-white transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                        >
                            Book a demo
                        </a>
                    </div>
                    <p className="text-sm text-white/90">
                        Just getting started?{" "}
                        <a href={SIGNUP_URL} className="text-white underline underline-offset-2">
                            Create a free account
                        </a>
                        .
                    </p>
                </div>
            </div>
        </section>
    );
}

/* /mygoabroad's body column. */
export const BODY = "flex w-full max-w-7xl flex-col gap-12 px-4 py-12 md:px-6 lg:px-8 xl:gap-24 xl:px-0 xl:py-24";
