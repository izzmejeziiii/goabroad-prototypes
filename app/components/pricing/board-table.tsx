import clsx from "clsx";
import { FiArrowRight } from "react-icons/fi";
import { planSummaries } from "./copy";
import { DEMO_URL, featureGroups, plans } from "./data";
import LevelTip from "./level-tip";
import { displayPrice, isFigure, termLabel } from "./plan-cards";
import { CTA_FILLED, CTA_OUTLINE_CELL, LINK } from "./shared";

/* V3's "one board": the plans ARE the comparison table, with no separate cards
   above it. Patterns from the research:
   - Mailchimp builds its plan cards into the top of its feature table;
   - HubSpot and Linear join the plans into one panel split by hairlines;
   - Mailchimp sets its free plan apart as a lighter column (Basic here is
     slate-50 from top to bottom);
   - Notion keeps plan names and prices stuck to the top while you scan
     the rows, so only that short row sticks. The summaries and buttons
     scroll away.
   Every cell is the sheet's, word for word. Below xl it scrolls sideways
   with the feature names pinned, like V1's table. */

const FREE = 0; // Basic's column
const tint = (i: number) => (i === FREE ? "bg-slate-50" : "bg-white");

/** First column, pinned while the table scrolls sideways below xl. */
const LABEL_CELL = "sticky left-0 z-10 bg-white px-4 sm:px-6 xl:static";

export default function BoardTable() {
    // `relative` keeps the cells' absolutely positioned sr-only labels inside the
    // sideways scroll; without it they widen the whole page on phones.
    return (
        <div className="relative overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm xl:overflow-visible">
            <table className="w-full min-w-[76rem] table-fixed border-separate border-spacing-0 text-left xl:min-w-0">
                <caption className="sr-only">Every plan, its price and every feature it includes</caption>
                <colgroup>
                    <col className="w-44 sm:w-52 xl:w-60" />
                    {plans.map((plan) => (
                        <col key={plan.id} />
                    ))}
                </colgroup>

                <thead>
                    <tr>
                        <th
                            scope="col"
                            className="sticky left-0 z-30 rounded-tl-2xl border-b border-slate-200 bg-white px-4 pt-6 pb-4 align-bottom sm:px-6 xl:top-0"
                        >
                            <span className="sr-only">Plans</span>
                        </th>
                        {plans.map((plan, i) => (
                            <th
                                key={plan.id}
                                scope="col"
                                className={clsx(
                                    "z-20 border-b border-slate-200 px-4 pt-6 pb-4 align-top last:rounded-tr-2xl xl:sticky xl:top-0",
                                    tint(i),
                                )}
                            >
                                <span className="block text-base font-semibold text-neutral-800">{plan.name}</span>
                                <span
                                    className={clsx(
                                        "mt-1 block font-bold tracking-tight text-neutral-900",
                                        isFigure(plan) ? "text-3xl" : "text-sm leading-9 whitespace-nowrap",
                                    )}
                                >
                                    {displayPrice(plan)}
                                </span>
                                <span className="block min-h-4 text-xs leading-4 font-normal text-slate-500">
                                    {termLabel(plan)}
                                </span>
                            </th>
                        ))}
                    </tr>
                </thead>

                {/* The "card" part of each column: who it's for, then the button.
                    Two rows, so the buttons line up whatever the summary's length. */}
                <tbody>
                    <tr>
                        <td rowSpan={2} className={`${LABEL_CELL} py-5 align-top`}>
                            <p className="text-sm leading-relaxed text-slate-600">Need help choosing?</p>
                            <a
                                href={DEMO_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`${LINK} mt-1 inline-flex items-center gap-1.5 text-sm`}
                            >
                                Book a demo
                                <FiArrowRight aria-hidden="true" className="size-3.5" />
                            </a>
                        </td>
                        {plans.map((plan, i) => (
                            <td key={plan.id} className={clsx("px-4 pt-5 align-top", tint(i))}>
                                <p className="text-sm leading-relaxed text-slate-600">{planSummaries[plan.id]}</p>
                            </td>
                        ))}
                    </tr>
                    <tr>
                        {plans.map((plan, i) => (
                            <td key={plan.id} className={clsx("px-4 pt-4 pb-6 align-bottom", tint(i))}>
                                <a href={plan.cta.href} className={i === FREE ? CTA_OUTLINE_CELL : CTA_FILLED}>
                                    {plan.cta.label}
                                </a>
                            </td>
                        ))}
                    </tr>
                </tbody>

                {featureGroups.map((group) => (
                    <tbody key={group.title}>
                        <tr>
                            <th
                                scope="colgroup"
                                className={`${LABEL_CELL} border-t border-slate-200 pt-8 pb-3 align-bottom text-sm font-bold text-neutral-900`}
                            >
                                {group.title}
                            </th>
                            {plans.map((plan, i) => (
                                <td key={plan.id} className={clsx("border-t border-slate-200", tint(i))} />
                            ))}
                        </tr>
                        {group.rows.map((row) => (
                            <tr key={row.id}>
                                <th
                                    scope="row"
                                    className={`${LABEL_CELL} border-t border-slate-100 py-3.5 align-top text-sm font-medium text-neutral-800`}
                                >
                                    {row.label}
                                </th>
                                {row.cells.map((cell, i) => (
                                    <td
                                        key={plans[i].id}
                                        className={clsx(
                                            "border-t border-slate-100 px-4 py-3.5 align-top text-sm leading-relaxed text-slate-600",
                                            tint(i),
                                        )}
                                    >
                                        {cell ? (
                                            <LevelTip row={row.id} plan={plans[i].id} />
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
                        <td className={`${LABEL_CELL} rounded-bl-2xl border-t border-slate-200 py-6`} />
                        {plans.map((plan, i) => (
                            <td
                                key={plan.id}
                                className={clsx("border-t border-slate-200 px-4 py-6 last:rounded-br-2xl", tint(i))}
                            >
                                <a href={plan.cta.href} className={CTA_OUTLINE_CELL}>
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
