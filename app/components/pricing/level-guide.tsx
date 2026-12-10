import { levelEntries, levelRows, rowById } from "./data";

/* The sheet's own definitions of "Limited", "Moderate", "Rich Content" and so
   on (cell comments on Media Gallery, Content Depth and FAQs), laid out in the
   /mygoabroad FAQ block: slate-50 panel, heading column left, divided list
   right. Always open, so the table's "What each level means" links land on
   text, not a closed accordion. */
export default function LevelGuide({ kicker, title, lead }: { kicker: string; title: string; lead: string }) {
    return (
        <div id="levels" className="w-full scroll-mt-20 rounded-2xl bg-slate-50 p-6 md:p-12">
            <div className="flex flex-col gap-10 md:flex-row md:gap-20">
                <div className="max-w-xs flex-1">
                    <p className="mb-3 text-sm font-semibold tracking-widest text-cobalt-500 uppercase">{kicker}</p>
                    <h2 className="text-3xl leading-tight font-bold tracking-tight text-neutral-800">{title}</h2>
                    <p className="mt-4 text-base leading-relaxed text-slate-600">{lead}</p>
                </div>
                <div className="flex-1 divide-y divide-slate-200">
                    {levelRows.map((rowId) => (
                        <section key={rowId} id={`level-${rowId}`} className="scroll-mt-20 py-6 first:pt-0 last:pb-0">
                            <h3 className="text-base font-semibold text-neutral-800">{rowById[rowId].label}</h3>
                            <dl className="mt-4 flex flex-col gap-4">
                                {levelEntries(rowId).map((entry) => (
                                    <div
                                        key={entry.plans.map((p) => p.id).join("-")}
                                        className="grid gap-1 sm:grid-cols-[11rem_1fr] sm:gap-6"
                                    >
                                        <dt>
                                            <span className="block text-sm font-semibold text-neutral-800">
                                                {entry.level}
                                            </span>
                                            <span className="block text-xs text-slate-500">
                                                {entry.plans.map((p) => p.name).join(", ")}
                                            </span>
                                        </dt>
                                        <dd className="text-sm leading-relaxed text-slate-600">{entry.definition}</dd>
                                    </div>
                                ))}
                            </dl>
                        </section>
                    ))}
                </div>
            </div>
        </div>
    );
}
