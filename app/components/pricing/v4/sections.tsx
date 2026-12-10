import clsx from "clsx";
import Image from "next/image";
import type { IconType } from "react-icons";
import { FiArrowRight } from "react-icons/fi";
import { LuCalendarDays } from "react-icons/lu";
import { CONTACT_URL, DEMO_URL, SIGNUP_URL } from "../data";

/* Section pieces V4 and V5 share. */

/** The doodle pattern behind goabroad.com/advertise's hero. */
const PATTERN = "https://images.goabroad.com/image/upload/v1/images2/advertisePage/advertise-travel-pattern.webp";

/** V5's panels run the full width of the window (Jezi: no padding around
    the background) and keep Dribbble's large rounded corners only where
    they meet the white page: the hero's bottom, the closing band's top. */
export const PANEL_ROUND_BOTTOM = "rounded-b-[1.75rem] lg:rounded-b-[2.5rem]";
export const PANEL_ROUND_TOP = "rounded-t-[1.75rem] lg:rounded-t-[2.5rem]";

const Nudge = () => (
    <FiArrowRight
        aria-hidden="true"
        className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-focus-visible:translate-x-1"
    />
);

/** V5's small label above a heading: a white pill with an icon, as on
    most Dribbble pricing pages. */
export function Eyebrow({ icon: Icon, children }: { icon: IconType; children: React.ReactNode }) {
    return (
        <p className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-semibold text-cobalt-500 shadow-sm">
            <Icon aria-hidden="true" className="size-4" />
            {children}
        </p>
    );
}

/* /advertise's section head: centred, 28px bold slate-800, slate-700 lead.
   V5 adds an eyebrow pill above it. */
export function Head({
    id,
    title,
    lead,
    eyebrow,
}: {
    id: string;
    title: string;
    lead: string;
    eyebrow?: React.ReactNode;
}) {
    return (
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-3 text-center">
            {eyebrow && <div className="mb-2">{eyebrow}</div>}
            <h2 id={id} className="text-[28px] leading-tight font-bold text-slate-800">
                {title}
            </h2>
            <p className="text-slate-700">{lead}</p>
        </div>
    );
}

function Pattern({ className }: { className: string }) {
    return (
        <Image
            src={PATTERN}
            alt=""
            aria-hidden="true"
            fill
            sizes="100vw"
            className={`pointer-events-none object-cover ${className}`}
        />
    );
}

/* Closing band — V1's words on brand blue with the pattern in white, a
   GoAbroad-red call to action and /advertise's white Book A Demo button.
   `panel` (V5) rounds its top corners, matching the hero panel's bottom. */
export function ClosingBandV4({ panel = false }: { panel?: boolean }) {
    const band = (
        <section
            className={clsx(
                "relative w-full overflow-hidden bg-cobalt-700 px-4 py-24 sm:px-6 md:px-12 md:py-32 lg:px-20",
                panel && PANEL_ROUND_TOP,
            )}
        >
            <Pattern className="opacity-[0.05] invert" />
            <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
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
                            className="group inline-flex items-center justify-center gap-1.5 rounded-md bg-roman-500 px-6 py-3 font-semibold text-white transition-colors duration-300 hover:bg-roman-600 focus-visible:ring-4 focus-visible:ring-roman-300/60 focus-visible:outline-none"
                        >
                            Contact us
                            <Nudge />
                        </a>
                        <a
                            href={DEMO_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2.5 rounded-md bg-white px-6 py-3 font-semibold text-cobalt-500 transition-colors duration-300 hover:bg-cobalt-500 hover:text-white focus-visible:ring-4 focus-visible:ring-primary-100 focus-visible:outline-none"
                        >
                            Book a demo
                            <LuCalendarDays aria-hidden="true" className="size-4" />
                        </a>
                    </div>
                    <p className="text-sm text-white/90">
                        Just getting started?{" "}
                        <a href={SIGNUP_URL} className="text-white underline underline-offset-2 hover:text-sun-300">
                            Create a free account
                        </a>
                        .
                    </p>
                </div>
            </div>
        </section>
    );
    return band;
}
