"use client";

import { useEffect, useState } from "react";

export type PricingSection = { id: string; label: string };

/* The last section whose top has passed the strip. Timer-throttled so the spy
   keeps working in background tabs, where rAF never fires. */
function useActiveSection(ids: string[]) {
    const [active, setActive] = useState<string>(ids[0]);

    useEffect(() => {
        let pending = 0;
        const measure = () => {
            pending = 0;
            let current = ids[0];
            for (const id of ids) {
                const el = document.getElementById(id);
                if (el && el.getBoundingClientRect().top <= 140) current = id;
            }
            setActive(current);
        };
        const onScroll = () => {
            if (!pending) pending = window.setTimeout(measure, 80);
        };
        measure();
        const late = [100, 600].map((ms) => window.setTimeout(measure, ms));
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => {
            window.removeEventListener("scroll", onScroll);
            late.forEach(clearTimeout);
            if (pending) clearTimeout(pending);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [ids.join(",")]);

    return active;
}

/* The tab strip under the /mygoabroad hero (gacom-next
   components/mygoabroad/InPageNav.tsx), same classes. The prototypes' site
   header doesn't stick, so the strip sticks at top-0 instead of top-20. */
export default function SectionNav({ sections }: { sections: PricingSection[] }) {
    const active = useActiveSection(sections.map((s) => s.id));

    const onClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
        const target = document.getElementById(id);
        if (!target) return;
        e.preventDefault();
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
        history.pushState(null, "", `#${id}`);
    };

    return (
        <nav
            aria-label="Page sections"
            className="sticky top-0 z-40 hidden w-full border-b border-slate-200 bg-white/85 backdrop-blur md:block"
        >
            <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8 xl:px-0">
                <ul className="-mb-px flex items-center gap-1">
                    {sections.map((section) => {
                        const isActive = active === section.id;
                        return (
                            <li key={section.id}>
                                <a
                                    href={`#${section.id}`}
                                    onClick={(e) => onClick(e, section.id)}
                                    aria-current={isActive ? "true" : undefined}
                                    className={`inline-flex items-center border-b-2 px-4 py-4 text-sm transition-colors focus-visible:ring-2 focus-visible:ring-cobalt-500 focus-visible:outline-none ${
                                        isActive
                                            ? "border-cobalt-500 font-semibold text-cobalt-600"
                                            : "border-transparent text-slate-500 hover:text-neutral-800"
                                    }`}
                                >
                                    {section.label}
                                </a>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </nav>
    );
}
