import { FiArrowRight } from "react-icons/fi";
import { featureGroups, plans, type RowId } from "./data";
import LevelTip from "./level-tip";
import { CTA_OUTLINE, displayPrice, isFigure, termLabel } from "./plan-cards";

/** Rows whose levels ("Limited", "Moderate"…) are explained further down. */
const explained: Partial<Record<RowId, true>> = { mediaGallery: true, contentDepth: true, faqs: true };

/* The sheet's whole table: one column per plan, rows grouped as the sheet
   groups them, every cell word for word. From xl up the table fits the page,
   so the plan header sticks under the section strip (53px tall); below xl it
   scrolls sideways with the feature names pinned on the left.

   V1 links its level rows to the guide below the table and sticks under the
   section strip. The inspired layouts have no strip, so the header sticks to
   the top of the window, and they explain levels in place (`inlineLevels`). */
const STICKY_TOP = { strip: "xl:top-[53px]", page: "xl:top-0" } as const;

export default function CompareTable({
    inlineLevels = false,
    stickyTop = "strip",
}: {
    inlineLevels?: boolean;
    stickyTop?: keyof typeof STICKY_TOP;
}) {
    const top = STICKY_TOP[stickyTop];
    // `relative` keeps the cells' absolutely positioned sr-only labels inside the
    // sideways scroll; without it they widen the whole page on phones.
    return (
        <div className="relative overflow-x-auto rounded-xl border border-slate-200 bg-white xl:overflow-visible">
            <table className="w-full min-w-[76rem] table-fixed xl:min-w-0 border-separate border-spacing-0 text-left">
                <caption className="sr-only">Compare every feature across the six plans</caption>
                <colgroup>
                    <col className="w-40 sm:w-48 xl:w-60" />
                    {plans.map((plan) => (
                        <col key={plan.id} />
                    ))}
                </colgroup>

                <thead>
                    <tr>
                        <th
                            scope="col"
                            className={`sticky left-0 z-30 rounded-tl-xl border-b border-slate-200 bg-white px-4 py-5 sm:px-6 align-top ${top}`}
                        >
                            <span className="sr-only">Feature</span>
                        </th>
                        {plans.map((plan) => (
                            <th
                                key={plan.id}
                                scope="col"
                                className={`z-20 border-b border-slate-200 bg-white px-4 py-5 align-top last:rounded-tr-xl xl:sticky ${top}`}
                            >
                                <span className="block text-sm font-semibold text-neutral-800">{plan.name}</span>
                                <span
                                    className={`mt-1 block font-bold tracking-tight text-neutral-900 ${
                                        isFigure(plan) ? "text-2xl" : "text-sm leading-8 whitespace-nowrap"
                                    }`}
                                >
                                    {displayPrice(plan)}
                                </span>
                                <span className="block min-h-4 text-xs leading-4 font-normal text-slate-500">
                                    {termLabel(plan)}
                                </span>
                                <a
                                    href={plan.cta.href}
                                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt-500 hover:text-cobalt-600 hover:underline focus-visible:ring-2 focus-visible:ring-cobalt-500 focus-visible:outline-none"
                                >
                                    {plan.cta.label}
                                    <FiArrowRight aria-hidden="true" className="size-3.5" />
                                </a>
                            </th>
                        ))}
                    </tr>
                </thead>

                {featureGroups.map((group, gi) => (
                    <tbody key={group.title}>
                        <tr>
                            <th
                                colSpan={plans.length + 1}
                                scope="colgroup"
                                className={`bg-slate-50 py-3 text-left ${gi > 0 ? "border-t border-slate-200" : ""}`}
                            >
                                <span className="sticky left-0 px-6 text-xs font-semibold tracking-widest text-cobalt-500 uppercase">
                                    {group.title}
                                </span>
                            </th>
                        </tr>
                        {group.rows.map((row) => (
                            <tr key={row.id}>
                                <th
                                    scope="row"
                                    className="sticky left-0 z-10 border-t border-slate-200 bg-white px-4 py-4 align-top sm:px-6 text-sm font-medium text-neutral-800 xl:static xl:bg-transparent"
                                >
                                    {row.label}
                                    {explained[row.id] && !inlineLevels && (
                                        <a
                                            href={`#level-${row.id}`}
                                            className="mt-1 block text-xs font-normal text-cobalt-500 hover:text-cobalt-600 hover:underline"
                                        >
                                            What each level means
                                        </a>
                                    )}
                                </th>
                                {row.cells.map((cell, i) => (
                                    <td
                                        key={plans[i].id}
                                        className="border-t border-slate-200 px-4 py-4 align-top text-sm leading-relaxed text-slate-600"
                                    >
                                        {cell ? (
                                            inlineLevels ? (
                                                <LevelTip row={row.id} plan={plans[i].id} />
                                            ) : (
                                                cell
                                            )
                                        ) : (
                                            <>
                                                <span aria-hidden="true" className="text-slate-300">
                                                    —
                                                </span>
                                                <span className="sr-only">Not included</span>
                                            </>
                                        )}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                ))}

                <tfoot>
                    <tr>
                        <td className="sticky left-0 z-10 border-t border-slate-200 bg-white px-4 py-5 sm:px-6 xl:static xl:bg-transparent" />
                        {plans.map((plan) => (
                            <td key={plan.id} className="border-t border-slate-200 px-4 py-5">
                                <a href={plan.cta.href} className={`${CTA_OUTLINE} w-full px-3 text-center`}>
                                    {plan.cta.label}
                                </a>
                            </td>
                        ))}
                    </tr>
                </tfoot>
            </table>
        </div>
    );
}
