import clsx from "clsx";
import { FiArrowRight } from "react-icons/fi";
import { IoIosCheckmarkCircleOutline } from "react-icons/io";
import { PiCrownSimpleFill } from "react-icons/pi";
import { cellFor, planById, plans, rowById, type Plan } from "../data";
import { displayPrice, isFigure, termLabel } from "../plan-cards";
import { BUTTON, CTA, CTA_SECONDARY, CTA_SECONDARY_WITH_CARD, THEMES } from "./theme";

/* V1's six plans, same order and content (name, price, button, "Everything
   in X, plus:" list), as the "Clean" card Jezi picked of eight designs:
   white, a short bar in the plan's colour above the name (picked of twelve
   tag positions; the same bar heads the plan's column in the table), a
   rule under the price, one cobalt outline button, /advertise's
   check-circle bullets, and the table's sun crown before Enterprise (Jezi
   asked for it before the name, 2026-12-10). Each
   card is a subgrid of four rows, so names, prices, buttons and lists line
   up across a row.

   `hover` (V5, Jezi asked for it, 2026-12-10): the card lifts 4px, its
   shadow deepens, its border takes a light brand-blue tint and the plan's
   colour bar stretches. The same happens while its button has keyboard
   focus; with reduced motion the card doesn't move.

   `filled` (V5): the buttons are a secondary-coral outline that fills on
   hover (CTA_SECONDARY) instead of the cobalt one. With `hover` too, the
   button fills and its arrow nudges as soon as the card is hovered, in
   step with the lift (Jezi, 2026-12-10). */

export default function PlanCardsV4({ hover = false, filled = false }: { hover?: boolean; filled?: boolean }) {
    return (
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {plans.map((plan) => (
                <PlanCardV4 key={plan.id} plan={plan} hover={hover} filled={filled} />
            ))}
        </ul>
    );
}

function PlanCardV4({ plan, hover, filled }: { plan: Plan; hover: boolean; filled: boolean }) {
    const t = THEMES[plan.id];
    const term = termLabel(plan);
    return (
        <li
            className={clsx(
                "row-span-4 grid grid-cols-[minmax(0,1fr)] grid-rows-subgrid gap-0 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:p-8",
                hover &&
                    "group/card transition duration-300 ease-out hover:border-cobalt-500/30 hover:shadow-xl hover:shadow-cobalt-500/10 focus-within:border-cobalt-500/30 focus-within:shadow-xl focus-within:shadow-cobalt-500/10 motion-safe:hover:-translate-y-1 motion-safe:focus-within:-translate-y-1 motion-reduce:transition-none",
            )}
        >
            <div>
                <span
                    aria-hidden="true"
                    className={clsx(
                        "mb-4 block h-1 w-8 rounded-full",
                        t.bar,
                        hover &&
                            "transition-[width] duration-300 ease-out group-focus-within/card:w-14 group-hover/card:w-14 motion-reduce:transition-none",
                    )}
                />
                <h3 className="flex items-center gap-1.5 text-lg font-bold tracking-tight text-slate-800">
                    {t.icon && <PiCrownSimpleFill aria-hidden="true" className="size-4 text-sun-500" />}
                    {plan.name}
                </h3>
            </div>

            <p className="mt-2 flex flex-wrap items-baseline gap-x-2 border-b border-slate-200 pb-6">
                <span
                    className={clsx(
                        "font-bold tracking-tight text-slate-900",
                        isFigure(plan) ? "text-4xl" : "text-2xl leading-10",
                    )}
                >
                    {displayPrice(plan)}
                </span>
                {term && <span className="text-sm text-slate-600">{term}</span>}
            </p>

            <a
                href={plan.cta.href}
                className={clsx(
                    BUTTON,
                    filled ? CTA_SECONDARY : CTA,
                    filled && hover && CTA_SECONDARY_WITH_CARD,
                    "mt-6",
                )}
            >
                {plan.cta.label}
                <FiArrowRight
                    aria-hidden="true"
                    className={clsx(
                        "size-4 transition-transform duration-300 group-hover/cta:translate-x-1",
                        hover && "group-focus-within/card:translate-x-1 group-hover/card:translate-x-1",
                    )}
                />
            </a>

            <div className="mt-6">
                <p className="text-sm font-semibold text-slate-800">
                    {plan.builds ? `Everything in ${planById[plan.builds].name}, plus:` : "Includes:"}
                </p>
                <ul className="mt-4 flex flex-col gap-3">
                    {plan.highlights.map((rowId) => {
                        const row = rowById[rowId];
                        return (
                            <li key={rowId} className="flex gap-2.5 text-sm leading-relaxed text-slate-600">
                                <IoIosCheckmarkCircleOutline
                                    aria-hidden="true"
                                    className="mt-0.5 size-5 shrink-0 text-cobalt-500"
                                />
                                <span>
                                    {row.needsLabel && (
                                        <span className="font-medium text-slate-800">{row.label}: </span>
                                    )}
                                    {cellFor(rowId, plan.id)}
                                </span>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </li>
    );
}
