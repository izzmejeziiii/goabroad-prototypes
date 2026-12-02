"use client";

import clsx from "clsx";
import { History } from "lucide-react";
import { useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { toCurrency } from "../format";
import { distanceToNow, formatMDY, toDate } from "../staff/editor/utils";
import { useDraft } from "./DraftContext";
import { buttonSecondary, iconButton, label } from "./ui";

/* What the real editor shows about a saved invoice, beyond the form:
   - Activity Log (ActivityLogCTA): a button beside the client picker that
     opens the invoice's log, newest first, with a Close button.
   - Payment History (PaymentsDetail): under the payment terms, each payment's
     date and amount, once the invoice has payments.
   - Comments (Comments.js): at the bottom, read only, oldest first ("No
     comments found." when there are none); the editor can't add one.
   None of them show on a new invoice. The demo's log has one line per entry
   (no field-by-field changes). */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const pad = (n: number) => String(n).padStart(2, "0");

/** 'MMM dd, yyyy hh:mm a' */
const absolute = (value: string) => {
    const d = toDate(value);
    if (!d) return "";
    const h = d.getHours() % 12 || 12;
    return `${MONTHS[d.getMonth()]} ${pad(d.getDate())}, ${d.getFullYear()} ${pad(h)}:${pad(d.getMinutes())} ${d.getHours() < 12 ? "AM" : "PM"}`;
};

/** Relative under a week old, the date after (relativeDateFormatter). */
const relative = (value: string) => {
    const d = toDate(value);
    if (!d) return "";
    return Date.now() - d.getTime() >= 7 * 86400000 ? absolute(value) : distanceToNow(d);
};

const initials = (name: string) =>
    name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0].toUpperCase())
        .join("");

const Avatar = ({ name }: { name: string }) => (
    <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-slate-200 text-[11px] font-bold text-slate-700">
        {name === "System" ? "?" : initials(name)}
    </span>
);

export const ActivityLogButton = () => {
    const { base } = useDraft();
    const [open, setOpen] = useState(false);
    if (!base) return null;
    const logs = [...base.activities].sort((a, b) => b.date_created.localeCompare(a.date_created));
    return (
        <>
            <button type="button" className={clsx(buttonSecondary, "!px-3 !py-1.5")} onClick={() => setOpen(true)}>
                <History className="size-4" /> Activity Log
            </button>
            {open &&
                createPortal(
                    <div className="fixed inset-0 z-[1300] flex items-center justify-center p-4 font-inter text-slate-700 antialiased" role="presentation">
                        <div className="absolute inset-0 bg-slate-900/30" aria-hidden onClick={() => setOpen(false)} />
                        <div
                            role="dialog"
                            aria-modal="true"
                            aria-label="Activity Log"
                            className="relative flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
                        >
                            <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-6 py-4">
                                <h2 className="text-lg font-semibold text-slate-900">Activity Log</h2>
                                <button type="button" aria-label="Close" className={iconButton} onClick={() => setOpen(false)}>
                                    <X className="size-4" />
                                </button>
                            </div>
                            <div className="overflow-y-auto px-6 py-4">
                                {logs.length === 0 ? (
                                    <p className="text-sm text-slate-500">No activity yet.</p>
                                ) : (
                                    <ul className="flex flex-col divide-y divide-slate-100">
                                        {logs.map((entry) => (
                                            <li key={entry.id} className="flex items-start gap-3 py-3">
                                                <Avatar name={entry.user} />
                                                <div className="min-w-0 flex-1">
                                                    <p className="text-sm text-slate-900">
                                                        <span className="font-semibold">{entry.user}</span> · {entry.action}
                                                    </p>
                                                    <p className="text-xs text-slate-500" title={absolute(entry.date_created)}>
                                                        {relative(entry.date_created)}
                                                    </p>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                            <div className="flex justify-end border-t border-slate-200 px-6 py-3">
                                <button type="button" className={clsx(buttonSecondary, "!px-4 !py-2")} onClick={() => setOpen(false)}>
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>,
                    document.body,
                )}
        </>
    );
};

export const PaymentHistory = () => {
    const { base } = useDraft();
    const payments = base?.payments ?? [];
    if (!base || payments.reduce((s, p) => s + p.amount, 0) === 0) return null;
    return (
        <div className="mt-6">
            <h3 className={clsx(label, "mb-2")}>Payment history</h3>
            <div className="overflow-hidden rounded-xl border border-slate-200">
                <table className="w-full text-sm">
                    <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-600">
                        <tr>
                            <th className="px-4 py-2.5 font-semibold">Payment date</th>
                            <th className="px-4 py-2.5 text-right font-semibold">Payment amount</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {payments.map((p) => (
                            <tr key={p.id}>
                                <td className="px-4 py-2.5 tabular-nums text-slate-700">{formatMDY(p.date_created)}</td>
                                <td className="px-4 py-2.5 text-right tabular-nums text-slate-900">{toCurrency(p.amount)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export const Comments = () => {
    const { base } = useDraft();
    if (!base) return null;
    // sort=+id
    const comments = [...base.comments].sort((a, b) => a.id - b.id);
    return comments.length === 0 ? (
        <p className="text-sm text-slate-500">No comments found.</p>
    ) : (
        <ul className="flex flex-col gap-3">
            {comments.map((c) => {
                const name = `${c.first_name} ${c.last_name}`;
                return (
                    <li key={c.id} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                        <Avatar name={name} />
                        <div className="min-w-0 flex-1">
                            <p className="text-sm">
                                <span className="font-semibold text-slate-900">{name}</span>
                                <span className="ml-2 text-xs text-slate-500">{distanceToNow(c.timestamp)}</span>
                            </p>
                            <p className="mt-1 whitespace-pre-line text-sm text-slate-700">{c.message}</p>
                        </div>
                    </li>
                );
            })}
        </ul>
    );
};
