import { FiCheck } from "react-icons/fi";
import { cellFor, planById, plans, rowById, type Plan } from "./data";

/** "FREE" reads as shouting at 36px; every other price shows as the sheet has it. */
export const displayPrice = (plan: Plan) => (plan.price === "FREE" ? "Free" : plan.price);

/** Prices are figures; Enterprise's "Contact for Pricing" is a phrase and
    gets a smaller size so it doesn't wrap. */
export const isFigure = (plan: Plan) => plan.price === "FREE" || plan.price.startsWith("$");

export const termLabel = (plan: Plan) => (plan.term ? `for ${plan.term.toLowerCase()}` : null);

export const CTA_OUTLINE =
    "inline-flex items-center justify-center rounded-lg border border-cobalt-500 px-5 py-2.5 text-sm font-semibold text-cobalt-600 transition-colors hover:bg-cobalt-500 hover:text-white focus-visible:ring-2 focus-visible:ring-cobalt-500 focus-visible:ring-offset-2 focus-visible:outline-none";

/* One card per plan, in the sheet's column order. Each card is a subgrid of
   four rows (name, price, button, list) so names, prices and buttons line up
   across a row of cards whatever the lists' lengths. */
export default function PlanCards() {
    return (
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {plans.map((plan) => (
                <li
                    key={plan.id}
                    className="row-span-4 grid grid-rows-subgrid gap-0 rounded-xl border border-slate-200 bg-white p-6"
                >
                    <h3 className="text-lg font-semibold text-neutral-800">{plan.name}</h3>

                    <p className="mt-2 flex flex-wrap items-baseline gap-x-2">
                        <span
                            className={`font-bold tracking-tight text-neutral-900 ${
                                isFigure(plan) ? "text-4xl" : "text-2xl leading-10"
                            }`}
                        >
                            {displayPrice(plan)}
                        </span>
                        {termLabel(plan) && (
                            <span className="text-sm text-slate-500">{termLabel(plan)}</span>
                        )}
                    </p>

                    <a href={plan.cta.href} className={`${CTA_OUTLINE} mt-6 w-full`}>
                        {plan.cta.label}
                    </a>

                    <div className="mt-6 border-t border-slate-200 pt-6">
                        <p className="text-sm font-semibold text-neutral-800">
                            {plan.builds
                                ? `Everything in ${planById[plan.builds].name}, plus:`
                                : "Includes:"}
                        </p>
                        <ul className="mt-4 flex flex-col gap-3">
                            {plan.highlights.map((rowId) => {
                                const row = rowById[rowId];
                                return (
                                    <li key={rowId} className="flex gap-3 text-sm leading-relaxed text-slate-600">
                                        <FiCheck
                                            aria-hidden="true"
                                            className="mt-1 size-4 shrink-0 text-cobalt-500"
                                        />
                                        <span>
                                            {row.needsLabel && (
                                                <span className="font-medium text-neutral-800">
                                                    {row.label}:{" "}
                                                </span>
                                            )}
                                            {cellFor(rowId, plan.id)}
                                        </span>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </li>
            ))}
        </ul>
    );
}
