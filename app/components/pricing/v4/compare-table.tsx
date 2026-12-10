import clsx from "clsx";
import type { IconType } from "react-icons";
import { FiLayout, FiMessageCircle, FiMoreHorizontal, FiUser } from "react-icons/fi";
import { PiCrownSimpleFill } from "react-icons/pi";
import { featureGroups, plans } from "../data";
import LevelTip from "../level-tip";
import { displayPrice, isFigure, termLabel } from "../plan-cards";
import { BUTTON_CELL, CTA, THEMES } from "./theme";

/** An icon per sheet group, for the group rows. */
const GROUP_ICONS: Record<string, IconType> = {
    "Frontend Features": FiLayout,
    "Account Features": FiUser,
    "Reputation & Content Support": FiMessageCircle,
    Other: FiMoreHorizontal,
};

/* V1's table — same rows, same cells word for word, same behaviour (fits the
   page and sticks its plan header from xl — to the top of the window, as V4
   has no section strip; scrolls sideways with the feature names pinned below
   xl) — restyled: each plan's colour as a short bar over its name, the
   cards' cobalt outline button under each price and again at the foot
   (Jezi asked for buttons in the header, 2026-12-10), and group rows with
   an icon on a light cobalt tint.

   Levels ("Limited", "Rich Content"…) explain themselves in place, as on
   V2: the word is underlined and a click shows Analiza's definition. Jezi
   dropped V4's "What Each Level Means" section for this (2026-12-10) — it
   sat below the table and repeated which plan gets which level. */
export default function CompareTableV4() {
    // `relative` keeps the cells' absolutely positioned sr-only labels inside the
    // sideways scroll; without it they widen the whole page on phones.
    return (
        <div className="relative overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm xl:overflow-visible">
            <table className="w-full min-w-[76rem] table-fixed border-separate border-spacing-0 text-left xl:min-w-0">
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
                            className="sticky left-0 z-30 rounded-tl-2xl border-b border-slate-200 bg-white px-4 py-5 align-top sm:px-6 xl:top-0"
                        >
                            <span className="sr-only">Feature</span>
                        </th>
                        {plans.map((plan) => {
                            const t = THEMES[plan.id];
                            return (
                                <th
                                    key={plan.id}
                                    scope="col"
                                    className="z-20 border-b border-slate-200 bg-white px-4 py-5 align-top last:rounded-tr-2xl xl:sticky xl:top-0"
                                >
                                    <span
                                        aria-hidden="true"
                                        className={clsx("mb-3 block h-1 w-8 rounded-full", t.bar)}
                                    />
                                    <span className="flex items-center gap-1.5 text-sm font-bold text-slate-800">
                                        {t.icon && (
                                            <PiCrownSimpleFill aria-hidden="true" className="size-4 text-sun-500" />
                                        )}
                                        {plan.name}
                                    </span>
                                    <span
                                        className={clsx(
                                            "mt-1 block font-bold tracking-tight text-slate-900",
                                            isFigure(plan) ? "text-2xl" : "text-sm leading-8 whitespace-nowrap",
                                        )}
                                    >
                                        {displayPrice(plan)}
                                    </span>
                                    <span className="block min-h-4 text-xs leading-4 font-normal text-slate-500">
                                        {termLabel(plan)}
                                    </span>
                                    <a href={plan.cta.href} className={clsx(BUTTON_CELL, CTA, "mt-4")}>
                                        {plan.cta.label}
                                    </a>
                                </th>
                            );
                        })}
                    </tr>
                </thead>

                {featureGroups.map((group) => {
                    const Icon = GROUP_ICONS[group.title] ?? FiMoreHorizontal;
                    return (
                        <tbody key={group.title}>
                            <tr>
                                <th
                                    colSpan={plans.length + 1}
                                    scope="colgroup"
                                    className="border-t border-slate-200 bg-cobalt-500/[0.06] py-3 text-left"
                                >
                                    <span className="sticky left-0 flex items-center gap-2.5 px-4 text-sm font-bold text-cobalt-700 sm:px-6">
                                        <span
                                            aria-hidden="true"
                                            className="grid size-7 place-items-center rounded-lg bg-cobalt-500 text-white"
                                        >
                                            <Icon className="size-3.5" />
                                        </span>
                                        {group.title}
                                    </span>
                                </th>
                            </tr>
                            {group.rows.map((row) => (
                                <tr key={row.id} className="hover:bg-slate-50">
                                    <th
                                        scope="row"
                                        className="sticky left-0 z-10 border-t border-slate-100 bg-white px-4 py-4 align-top text-sm font-semibold text-slate-800 sm:px-6 xl:static xl:bg-transparent"
                                    >
                                        {row.label}
                                    </th>
                                    {row.cells.map((cell, i) => (
                                        <td
                                            key={plans[i].id}
                                            className="border-t border-slate-100 px-4 py-4 align-top text-sm leading-relaxed text-slate-600"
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
                    );
                })}

                <tfoot>
                    <tr>
                        <td className="sticky left-0 z-10 rounded-bl-2xl border-t border-slate-200 bg-white px-4 py-5 sm:px-6 xl:static" />
                        {plans.map((plan) => (
                            <td key={plan.id} className="border-t border-slate-200 px-4 py-5 last:rounded-br-2xl">
                                <a href={plan.cta.href} className={clsx(BUTTON_CELL, CTA)}>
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
