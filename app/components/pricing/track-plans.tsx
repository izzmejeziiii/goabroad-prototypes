import clsx from "clsx";
import { FiCheck } from "react-icons/fi";
import { planSummaries, tracks } from "./copy";
import { planById, rowById, type Plan, type RowId } from "./data";
import LevelTip from "./level-tip";
import { CTA_OUTLINE, displayPrice, isFigure, termLabel } from "./plan-cards";
import { CTA_FILLED } from "./shared";

/* V2's plans, after two patterns from the research:
   - the free plan gets a slim strip of its own instead of a full card
     competing with the paid ones (Mailchimp's "It's free" column, Linear's
     "Free for everyone");
   - the paid plans sit in two grouped panels with a heading each (Notion's
     two-panel pricing), split by the sheet's Premium Listings row.
   From xl the panels share one 5-column grid through subgrid, so plan names,
   prices and buttons line up across both panels. */

function Feature({ row, plan }: { row: RowId; plan: Plan }) {
    const r = rowById[row];
    return (
        <li className="flex gap-3 text-sm leading-relaxed text-slate-600">
            <FiCheck aria-hidden="true" className="mt-1 size-4 shrink-0 text-cobalt-500" />
            <span>
                {r.needsLabel && <span className="font-medium text-neutral-800">{r.label}: </span>}
                <LevelTip row={row} plan={plan.id} />
            </span>
        </li>
    );
}

function FreeStrip() {
    const plan = planById.basic;
    return (
        <section
            aria-labelledby="plan-basic"
            className="grid gap-6 rounded-2xl border border-slate-200 bg-white p-6 md:p-8 lg:grid-cols-[15rem_1fr_auto] lg:items-center lg:gap-10"
        >
            <div>
                <h3 id="plan-basic" className="text-lg font-semibold text-neutral-800">
                    {plan.name}
                </h3>
                <p className="mt-1 text-4xl font-bold tracking-tight text-neutral-900">{displayPrice(plan)}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{planSummaries.basic}</p>
            </div>
            <div>
                <p className="text-sm font-semibold text-neutral-800">Includes:</p>
                <ul className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                    {plan.highlights.map((row) => (
                        <Feature key={row} row={row} plan={plan} />
                    ))}
                </ul>
            </div>
            <a href={plan.cta.href} className={`${CTA_OUTLINE} w-full lg:w-auto`}>
                {plan.cta.label}
            </a>
        </section>
    );
}

function PlanColumn({ plan }: { plan: Plan }) {
    const term = termLabel(plan);
    return (
        <div className="row-span-5 grid grid-rows-subgrid gap-0">
            <h4 className="text-lg font-semibold text-neutral-800">{plan.name}</h4>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">{planSummaries[plan.id]}</p>
            <p className="mt-5 flex flex-wrap items-baseline gap-x-2">
                <span
                    className={clsx(
                        "font-bold tracking-tight text-neutral-900",
                        isFigure(plan) ? "text-4xl" : "text-xl leading-10",
                    )}
                >
                    {displayPrice(plan)}
                </span>
                {term && <span className="text-sm text-slate-500">{term}</span>}
            </p>
            <a href={plan.cta.href} className={`${CTA_FILLED} mt-5`}>
                {plan.cta.label}
            </a>
            <div className="mt-6 border-t border-slate-200 pt-6">
                <p className="text-sm font-semibold text-neutral-800">
                    {plan.builds ? `Everything in ${planById[plan.builds].name}, plus:` : "Includes:"}
                </p>
                <ul className="mt-4 flex flex-col gap-3">
                    {plan.highlights.map((row) => (
                        <Feature key={row} row={row} plan={plan} />
                    ))}
                </ul>
            </div>
        </div>
    );
}

export default function TrackPlans() {
    return (
        <div className="flex flex-col gap-6">
            <FreeStrip />

            <div className="grid gap-6 xl:grid-cols-5 xl:gap-y-0">
                {tracks.map((track) => (
                    <section
                        key={track.id}
                        aria-labelledby={`track-${track.id}`}
                        className={clsx(
                            "grid gap-x-6 gap-y-10 rounded-2xl border p-6 md:p-8",
                            "xl:row-span-6 xl:grid-cols-subgrid xl:grid-rows-subgrid xl:gap-y-0",
                            track.plans.length === 2
                                ? "border-slate-200 bg-white sm:grid-cols-2 xl:col-span-2"
                                : "border-[#cfe0ea] bg-[#edf4f8] md:grid-cols-3 xl:col-span-3",
                        )}
                    >
                        <div className="col-span-full xl:mb-8">
                            <h3 id={`track-${track.id}`} className="text-xl font-bold text-neutral-900">
                                {track.title}
                            </h3>
                            <p className="mt-1 text-sm leading-relaxed text-slate-600">{track.lead}</p>
                        </div>
                        {track.plans.map((id) => (
                            <PlanColumn key={id} plan={planById[id]} />
                        ))}
                    </section>
                ))}
            </div>
        </div>
    );
}
