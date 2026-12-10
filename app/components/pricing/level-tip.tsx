"use client";

import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import { cellFor, levels, rowById, type LevelRow, type PlanId, type RowId } from "./data";

const isLevelRow = (row: RowId): row is LevelRow => row in levels;

/* A level word ("Limited", "Rich Content"…) with its definition one click
   away, the way Notion and Mailchimp underline terms in their tables. The
   definitions are Analiza's cell comments (data.ts `levels`). Anything
   without a definition renders as plain text. */
export default function LevelTip({ row, plan }: { row: RowId; plan: PlanId }) {
    const text = cellFor(row, plan);
    const definition = isLevelRow(row) ? levels[row][plan] : undefined;
    if (!definition) return <>{text}</>;

    return (
        <Popover as="span" className="inline">
            <PopoverButton className="cursor-help rounded-sm text-left underline decoration-slate-400 decoration-dotted underline-offset-4 transition-colors hover:decoration-cobalt-500 focus-visible:ring-2 focus-visible:ring-cobalt-500 focus-visible:outline-none data-open:decoration-cobalt-500">
                {text}
                <span className="sr-only">: what this means</span>
            </PopoverButton>
            <PopoverPanel
                anchor={{ to: "bottom start", gap: 6, padding: 12 }}
                className="z-50 w-64 rounded-lg bg-neutral-900 p-3 text-xs leading-relaxed text-white shadow-lg"
            >
                <p className="font-semibold">
                    {rowById[row].label}: {text}
                </p>
                <p className="mt-1 text-white/80">{definition}</p>
            </PopoverPanel>
        </Popover>
    );
}
