"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { PRICING_LAYOUTS, type PricingLayout } from "./layouts";

/* Prototype-only control for flipping /pricing between layouts, in the
   brand-blue pill the other prototypes' version toggles use. Each option is a
   link (?layout=…), so a layout can be shared directly. */

const BRAND_BLUE = "#295d82";
const PILL = "flex max-w-full items-center gap-2 rounded-full p-1 pl-3 shadow-lg";
const PILL_BG = { background: `linear-gradient(90deg, ${BRAND_BLUE} 0%, #1f4d6e 100%)` };
const OPTION = "rounded-full py-1.5 text-xs font-bold whitespace-nowrap no-underline transition-colors";

export default function LayoutSwitcher({ current }: { current: PricingLayout }) {
    const pathname = usePathname();

    return (
        <div className="fixed bottom-5 left-1/2 z-40 flex w-max max-w-[calc(100%-2rem)] -translate-x-1/2 flex-col items-center gap-2 font-inter text-white">
            <nav aria-label="Pricing page layouts" className={PILL} style={PILL_BG}>
                <span className="hidden shrink-0 rounded bg-sun-500 px-2 py-0.5 text-[10px] font-bold tracking-wider text-slate-900 uppercase sm:inline">
                    Prototype
                </span>
                <span className="hidden shrink-0 text-xs font-medium text-white/80 lg:inline">Layout</span>
                <div className="flex min-w-0 items-center gap-0.5 overflow-x-auto rounded-full bg-white/10 p-0.5">
                    {PRICING_LAYOUTS.map(({ id, label }) => {
                        const active = id === current;
                        return (
                            <Link
                                key={id}
                                href={`${pathname}?layout=${id}`}
                                aria-current={active ? "page" : undefined}
                                aria-label={label}
                                className={clsx(
                                    OPTION,
                                    "px-3",
                                    active ? "bg-white shadow-sm" : "text-white/80 hover:text-white",
                                )}
                                style={active ? { color: BRAND_BLUE } : undefined}
                            >
                                {/* Phones get "V1"…; the full label from sm up. */}
                                <span className="sm:hidden">{label.split(" · ")[0]}</span>
                                <span className="hidden sm:inline">{label}</span>
                            </Link>
                        );
                    })}
                </div>
            </nav>
        </div>
    );
}
