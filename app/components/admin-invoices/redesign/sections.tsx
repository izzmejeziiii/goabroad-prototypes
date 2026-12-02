"use client";

import clsx from "clsx";
import { AlertCircle, Percent, Plus, X } from "lucide-react";
import { useState } from "react";
import { providers, productItems } from "../data";
import { money } from "../format";
import { useDraft } from "./DraftContext";
import {
    discountTotal,
    invoiceTotal,
    parseDiscount,
    parseUpcharge,
    problemCount,
    subtotal,
    type DiscountValue,
    type DraftItem,
    type DraftPlacement,
} from "./draft";
import SearchSelect from "./SearchSelect";
import { MoneyInput, Pill, buttonPrimary, iconButton, inputClass, textLink } from "./ui";

/* Small pieces the redesigned editor shares: the client and product
   pickers, the money fields, the totals block with its discount / fee
   tools, and the status and problem notes. */

const MINUS = "−";

/* ── Client & billing ─────────────────────────────────────────────────── */

/** ClientDropdown: every client by name, A to Z, searchable; once one is
    picked it can be changed but not emptied. */
const CLIENT_OPTIONS = [...providers].sort((a, b) => a.name.localeCompare(b.name)).map((p) => ({ value: p.id, label: p.name }));

export const ClientSelect = ({ className }: { className?: string }) => {
    const { draft, setClient, problems, showErrors, can } = useDraft();
    return (
        <SearchSelect
            id="client"
            className={className}
            value={draft.providerId}
            options={CLIENT_OPTIONS}
            placeholder="Type here to choose a client"
            searchLabel="Search clients"
            disabled={!can.client}
            invalid={showErrors && !!problems.client}
            onChange={(v) => v !== null && setClient(v)}
        />
    );
};

/* ── Items ────────────────────────────────────────────────────────────── */

const PRODUCT_OPTIONS = productItems.map((p) => ({ value: p.value, label: p.label }));

/** The product picker: searchable, and a picked product can be swapped but
    not cleared (as the real one). */
export const ProductSelect = ({ item, dense }: { item: DraftItem; dense?: boolean }) => {
    const { setProduct, can } = useDraft();
    return (
        <SearchSelect
            dense={dense}
            aria-label="Product"
            value={item.productId}
            options={PRODUCT_OPTIONS}
            placeholder="Choose a product…"
            searchLabel="Search products"
            disabled={!can.items}
            onChange={(v) => v !== null && setProduct(item.id, v)}
        />
    );
};

export const DiscountInput = ({
    item,
    placement,
    dense,
}: {
    item: DraftItem;
    placement: DraftPlacement;
    dense?: boolean;
}) => {
    const { setPlacementDiscount, can } = useDraft();
    return (
        <MoneyInput
            dense={dense}
            aria-label="Discount"
            disabled={!can.items}
            value={placement.discount}
            onChange={(n) => setPlacementDiscount(item.id, placement.id, n)}
        />
    );
};

export const UnitPriceInput = ({ item, dense }: { item: DraftItem; dense?: boolean }) => {
    const { updateItem, can } = useDraft();
    return (
        <MoneyInput
            dense={dense}
            aria-label="Price per placement"
            disabled={!can.items || !item.productId}
            value={item.unitPrice}
            onChange={(n) => updateItem(item.id, { unitPrice: n })}
        />
    );
};

/* ── Discount and upcharge popovers ───────────────────────────────────── */

const Popover = ({
    title,
    onClose,
    align = "right",
    children,
}: {
    title: string;
    onClose: () => void;
    /** Which edge of the button it lines up with. */
    align?: "left" | "right";
    children: React.ReactNode;
}) => (
    <div
        className={clsx(
            "absolute top-full z-20 mt-2 w-72 rounded-xl border border-slate-200 bg-white p-4 shadow-lg",
            align === "left" ? "left-0" : "right-0",
        )}
    >
        <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-900">{title}</p>
            <button type="button" aria-label="Close" className={iconButton} onClick={onClose}>
                <X className="size-4" />
            </button>
        </div>
        {children}
    </div>
);

/** ManageDiscount's field: "$" and an amount, or a percent. */
export const DiscountPopover = ({
    title,
    onApply,
    onClose,
    align,
}: {
    title: string;
    onApply: (disc: DiscountValue) => void;
    onClose: () => void;
    align?: "left" | "right";
}) => {
    const [raw, setRaw] = useState("");
    const disc = parseDiscount(raw);
    const invalid = raw !== "" && !disc;
    return (
        <Popover title={title} onClose={onClose} align={align}>
            <input
                autoFocus
                className={inputClass}
                placeholder="$100 or 10%"
                value={raw}
                aria-invalid={invalid || undefined}
                onChange={(e) => setRaw(e.target.value)}
            />
            <p className={clsx("mt-1.5 text-xs", invalid ? "text-red-600" : "text-slate-500")}>
                {invalid
                    ? "Start with $ for an amount (e.g. $100), or end with % (e.g. 10%)."
                    : "A $ amount is shared across the items by price, then evenly over each item's placements. A % comes off every placement."}
            </p>
            <button type="button" disabled={!disc} className={clsx(buttonPrimary, "mt-3 w-full !py-2")} onClick={() => disc && onApply(disc)}>
                Apply
            </button>
        </Popover>
    );
};

/** ApplyUpCharge's field: "$" and an amount, or a percent of the subtotal;
    no more than the subtotal. A saved invoice opens with its fee in it. */
export const UpchargePopover = ({
    subtotal: sub,
    onApply,
    onClose,
}: {
    subtotal: number;
    onApply: (amount: number) => void;
    onClose: () => void;
}) => {
    const { draft, isNew } = useDraft();
    const [raw, setRaw] = useState(isNew ? "" : `$${draft.fee}`);
    const parsed = parseUpcharge(raw, sub);
    const tooMuch = parsed !== null && parsed > sub;
    const amount = tooMuch ? null : parsed;
    const invalid = raw !== "" && amount === null;
    return (
        <Popover title="Apply upcharge" onClose={onClose}>
            <input
                autoFocus
                className={inputClass}
                placeholder="$100 or 10%"
                value={raw}
                aria-invalid={invalid || undefined}
                onChange={(e) => setRaw(e.target.value)}
            />
            <p className={clsx("mt-1.5 text-xs", invalid ? "text-red-600" : "text-slate-500")}>
                {tooMuch
                    ? `Can't be more than the subtotal (${money(sub)}).`
                    : invalid
                      ? "Start with $ for an amount (e.g. $100), or end with % (e.g. 10%)."
                      : amount !== null
                        ? `${money(amount)} · added once to the invoice`
                        : "Added once to the invoice"}
            </p>
            <button
                type="button"
                disabled={amount === null}
                className={clsx(buttonPrimary, "mt-3 w-full !py-2")}
                onClick={() => amount !== null && onApply(amount)}
            >
                Apply
            </button>
        </Popover>
    );
};

/* ── Totals, with the discount and fee tools ──────────────────────────── */

export const Totals = ({
    className,
    size = "md",
    readOnly,
}: {
    className?: string;
    size?: "md" | "lg";
    /** The client preview: no add / clear / remove links. */
    readOnly?: boolean;
}) => {
    const { draft, applyDiscount, clearDiscounts, set, can } = useDraft();
    // Discounts follow the items' rule, the fee the upcharge's
    const canDiscount = can.items && !readOnly;
    const canFee = can.upcharge && !readOnly;
    const [open, setOpen] = useState<"discount" | "fee" | null>(null);
    const disc = discountTotal(draft);
    const sub = subtotal(draft);
    const row = "flex items-baseline justify-between gap-4";
    return (
        <dl className={clsx("flex flex-col gap-2.5 text-sm tabular-nums", className)}>
            <div className={row}>
                <dt className="text-slate-600">Subtotal</dt>
                <dd className="text-slate-900">{money(sub)}</dd>
            </div>
            <div className={clsx(row, "relative")}>
                <dt className="flex items-center gap-2 text-slate-600">
                    Discounts
                    {canDiscount &&
                        (disc !== 0 ? (
                            <button type="button" className={clsx(textLink, "text-xs")} onClick={clearDiscounts}>
                                Clear
                            </button>
                        ) : (
                            <button type="button" className={clsx(textLink, "text-xs")} onClick={() => setOpen("discount")}>
                                <Percent className="size-3" /> Add
                            </button>
                        ))}
                </dt>
                <dd className={disc !== 0 ? "text-fern-700" : "text-slate-400"}>
                    {/* A negative discount (allowed, as in the original) adds */}
                    {disc > 0 ? `${MINUS} ${money(disc)}` : disc < 0 ? `+ ${money(-disc)}` : money(0)}
                </dd>
                {open === "discount" && (
                    // Every item, as if all were ticked and Add discount used
                    <DiscountPopover
                        title="Discount every item"
                        onClose={() => setOpen(null)}
                        onApply={(d) => {
                            applyDiscount(
                                d,
                                draft.items.map((i) => i.id),
                            );
                            setOpen(null);
                        }}
                    />
                )}
            </div>
            <div className={clsx(row, "relative")}>
                <dt className="flex items-center gap-2 text-slate-600">
                    Fees
                    {canFee &&
                        sub > 0 &&
                        (draft.fee > 0 ? (
                            <button type="button" className={clsx(textLink, "text-xs")} onClick={() => set("fee", 0)}>
                                Remove
                            </button>
                        ) : (
                            <button type="button" className={clsx(textLink, "text-xs")} onClick={() => setOpen("fee")}>
                                <Plus className="size-3" /> Add
                            </button>
                        ))}
                </dt>
                <dd className={draft.fee > 0 ? "text-roman-700" : "text-slate-400"}>
                    {draft.fee > 0 ? `+ ${money(draft.fee)}` : money(0)}
                </dd>
                {open === "fee" && (
                    <UpchargePopover
                        subtotal={sub}
                        onClose={() => setOpen(null)}
                        onApply={(amount) => {
                            set("fee", amount);
                            setOpen(null);
                        }}
                    />
                )}
            </div>
            <div className={clsx(row, "mt-1 border-t border-slate-200 pt-3")}>
                <dt className={clsx("font-semibold text-slate-900", size === "lg" ? "text-base" : "text-sm")}>Invoice total</dt>
                <dd className={clsx("font-bold text-slate-900", size === "lg" ? "text-2xl" : "text-lg")}>{money(invoiceTotal(draft))}</dd>
            </div>
        </dl>
    );
};

/* ── Save ─────────────────────────────────────────────────────────────── */

export const ProblemSummary = () => {
    const { problems, showErrors } = useDraft();
    const n = problemCount(problems);
    if (!showErrors || n === 0) return null;
    return (
        <p role="alert" className="flex items-start gap-2 rounded-lg bg-roman-200/35 px-3 py-2 text-sm text-roman-700">
            <AlertCircle className="mt-0.5 size-4 shrink-0" />
            {n === 1 ? "One thing to fix before this invoice can be saved." : `${n} things to fix before this invoice can be saved.`}
        </p>
    );
};

/* ── Misc ─────────────────────────────────────────────────────────────── */

export const StatusPill = () => {
    const { isNew, status } = useDraft();
    if (isNew) return <Pill tone="draft">New · not saved</Pill>;
    const pills: Record<number, [string, "draft" | "neutral" | "fern" | "roman"]> = {
        0: ["Draft", "draft"],
        1: ["Pending", "neutral"],
        2: ["Unpaid", "neutral"],
        3: ["Partially paid", "neutral"],
        4: ["Overdue", "roman"],
        5: ["Paid", "fern"],
        6: ["Void", "draft"],
    };
    const [text, tone] = pills[status] ?? pills[2];
    return <Pill tone={tone}>{text}</Pill>;
};

/** What this invoice's status locks, in the real editor's rules. */
export const LockedNotice = () => {
    const { status } = useDraft();
    const text =
        status === 6
            ? "This invoice is void, so its items and bulk actions are disabled. Duplicate the invoice from the invoices list to bill these items again."
            : status === 5
              ? "This invoice is paid. Items can still be corrected; the client, invoice date, fee, payment option and installments are locked."
              : status === 3 || status === 4
                ? "Payments are due on this invoice, so the client and invoice date are locked and the terms can only be installments. Unpaid installments can still be rescheduled."
                : null;
    if (!text) return null;
    return <p className="rounded-lg bg-slate-100 px-4 py-3 text-sm text-slate-700">{text}</p>;
};
