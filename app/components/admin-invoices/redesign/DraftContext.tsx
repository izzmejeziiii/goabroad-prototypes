"use client";

import { useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { BASE } from "../data";
import { nowStamp } from "../format";
import { useInvoices } from "../store";
import type { Invoice, InvoiceStatus } from "../types";
import Dialog from "./Dialog";
import ErrorToast from "./ErrorToast";
import {
    buildTerms,
    clientBilling,
    newItem,
    newPlacement,
    plusYear,
    problemCount,
    recomputeTerms,
    respreadDiscount,
    savedStatus,
    simpleDueDate,
    spreadDiscount,
    toInvoice,
    uid,
    validate,
    withClient,
    withProduct,
    withStartDate,
    type Check,
    type DiscountValue,
    type Draft,
    type DraftItem,
    type DraftPlacement,
    type DraftTerm,
    type Problems,
    type TermsOption,
} from "./draft";

/* The redesigned editor's state. Its rules are the real editor's
   (AddEditInvoice and its parts), only the layout is new:
   - what can change follows the invoice's status, field by field;
   - installments re-split whenever the items or the fee change, whichever
     payment option is picked (the real terms are always kept up to date);
   - saving checks what the real buttons check, per status, and sets the
     status they set;
   - leaving with unsaved changes asks first (links, Back, reload), and
     Cancel asks Save or Discard. */

/** What can be changed, by the invoice's status (0 draft, 1 pending,
    2 unpaid, 3 partial, 4 overdue, 5 paid, 6 void). */
export type Can = {
    /** Items, placements, discounts, Add item / Duplicate / Delete: all but void. */
    items: boolean;
    /** Dragging items into a new order: drafts, pending and unpaid. */
    reorder: boolean;
    /** The fee (upcharge): not once paid or void. */
    upcharge: boolean;
    /** Client and invoice date: drafts, pending and unpaid only. */
    client: boolean;
    /** Upon receipt / 30 days: drafts, pending and unpaid only. */
    simpleTerms: boolean;
    /** Installments: also partial and overdue. */
    customTerms: boolean;
    /** Installment dates and amounts: not once paid or void. */
    editTerms: boolean;
    /** Void invoices have no save buttons. */
    save: boolean;
};

export type SaveAction = "draft" | "send" | "save";

type Api = {
    draft: Draft;
    /** The stored invoice being edited (none when new). */
    base?: Invoice;
    problems: Problems;
    /** Errors only show after the first save attempt. */
    showErrors: boolean;
    can: Can;
    /** The status the rules key on ("near due" counts as unpaid). */
    status: InvoiceStatus;
    isNew: boolean;
    /** Payments recorded on the invoice. */
    paidTotal: number;
    /** Items ticked in the list (the bulk actions and discounts use them). */
    selected: string[];
    setSelected: (ids: string[] | ((ids: string[]) => string[])) => void;
    set: <K extends keyof Draft>(key: K, value: Draft[K]) => void;
    /** Sets the invoice date and moves the renewal date to a year after it. */
    setInvoiceDate: (date: string) => void;
    setClient: (providerId: number | null) => void;
    /** Adds a blank item and returns its id (the page opens it for editing). */
    addItem: () => string;
    removeItem: (id: string) => void;
    duplicateItem: (id: string) => void;
    /** Bulk actions on selected items, as the real editor's bar does them. */
    duplicateItems: (ids: string[]) => void;
    voidItems: (ids: string[]) => void;
    removeItems: (ids: string[]) => void;
    /** Drag and drop: the two items swap places (InvoiceBody's onDrop). */
    swapItems: (a: string, b: string) => void;
    updateItem: (id: string, patch: Partial<DraftItem>) => void;
    setProduct: (id: string, productId: number | null) => void;
    setStartDate: (id: string, date: string) => void;
    /** Adds placements (one per entry); a selected item's discount is then
        spread over all its placements again. */
    addPlacements: (itemId: string, values: Partial<DraftPlacement>[]) => void;
    removePlacement: (itemId: string, pid: string) => void;
    /** Saves a placement's location / type / timing (the drawer's Save). */
    editPlacement: (itemId: string, pid: string, fields: Pick<DraftPlacement, "location" | "type" | "timing">) => void;
    /** A placement's own discount field. */
    setPlacementDiscount: (itemId: string, pid: string, discount: number) => void;
    /** ManageDiscount: "$" or "%" on these items. */
    applyDiscount: (disc: DiscountValue, itemIds: string[]) => void;
    clearDiscounts: () => void;
    setTerms: (option: TermsOption) => void;
    setInstallments: (count: number) => void;
    setTermDate: (id: string, date: string) => void;
    /** What's left to pay on the term (its amount less what's been paid). */
    setTermAmount: (id: string, remaining: number) => void;
    addTerm: () => void;
    removeTerm: (id: string) => void;
    recomputeTerms: () => void;
    save: (action: SaveAction, opts?: { notify?: boolean }) => boolean;
    /** Opens the "Are you sure you want to exit?" dialog. */
    cancel: () => void;
};

const Ctx = createContext<Api | null>(null);

/** The check each status's main save runs. */
const checkFor = (status: InvoiceStatus): Check =>
    status === 0 ? "send" : status <= 2 ? "unpaid" : status === 3 ? "partial" : status === 4 ? "overdue" : status === 5 ? "paid" : "draft";

const LEAVE = "Are you sure you want to exit the Create an Invoice Tool? Your changes will not be saved";

export const DraftProvider = ({
    initial,
    base,
    children,
}: {
    initial: Draft;
    base?: Invoice;
    children: ReactNode;
}) => {
    const router = useRouter();
    const { invoices, createInvoice, updateInvoice } = useInvoices();
    const [draft, setDraft] = useState<Draft>(initial);
    const [snapshot] = useState(() => JSON.stringify(initial));
    const [showErrors, setShowErrors] = useState(false);
    const [selected, setSelected] = useState<string[]>([]);

    const status: InvoiceStatus = base ? (base.status === 7 ? 2 : base.status) : 0;
    const [check, setCheck] = useState<Check>(checkFor(status));
    const paidTotal = (base?.payments ?? []).reduce((s, p) => (p.amount > 0 ? s + p.amount : s), 0);
    const problems = useMemo(() => validate(draft, check, { paidTotal, status }), [draft, check, paidTotal, status]);
    const can: Can = {
        items: status !== 6,
        reorder: status < 3,
        upcharge: status < 5,
        client: status <= 2,
        simpleTerms: status <= 2,
        customTerms: status <= 4,
        editTerms: status < 5,
        save: status !== 6,
    };

    /* Every change goes through here. Like the real editor (its terms
       panel is always mounted), the installments re-split, keeping paid and
       hand-typed ones, when the items or the fee change, whichever option
       is picked. */
    const update = useCallback(
        (fn: (d: Draft) => Draft) =>
            setDraft((prev) => {
                const next = fn(prev);
                return next.customTerms.length && (next.items !== prev.items || next.fee !== prev.fee)
                    ? { ...next, customTerms: buildTerms(next, next.customTerms.length) }
                    : next;
            }),
        [],
    );
    const patchItems = useCallback((fn: (items: DraftItem[]) => DraftItem[]) => update((d) => ({ ...d, items: fn(d.items) })), [update]);
    const mapItem = useCallback(
        (id: string, fn: (i: DraftItem) => DraftItem) => patchItems((items) => items.map((i) => (i.id === id ? fn(i) : i))),
        [patchItems],
    );
    const patchTerms = (fn: (d: Draft) => DraftTerm[]) => update((d) => ({ ...d, customTerms: fn(d) }));
    /** updatePlacementDiscount runs on the selected items only. */
    const respreadIfSelected = (itemId: string, item: DraftItem) => (selected.includes(itemId) ? respreadDiscount(item) : item);

    /* ── Leaving ──────────────────────────────────────────────────────── */

    const dirty = JSON.stringify(draft) !== snapshot;
    const dirtyRef = useRef(dirty);
    useEffect(() => {
        dirtyRef.current = dirty;
    }, [dirty]);
    const leaving = useRef(false);
    const [leaveTo, setLeaveTo] = useState<string | null>(null);
    const [exitOpen, setExitOpen] = useState(false);
    const [saving, setSaving] = useState(false);
    // A save that fails also flags it at the top right (the inline errors
    // say what to fix); a new key restarts it on every try
    const [toast, setToast] = useState<{ key: number; count: number } | null>(null);
    const closeToast = useCallback(() => setToast(null), []);
    const go = useCallback(
        (path: string) => {
            leaving.current = true;
            router.push(path);
        },
        [router],
    );

    // In-app links (sidebar, header, switchers) ask "Leave Invoice Tool?"
    useEffect(() => {
        if (!dirty) return;
        const onClick = (e: MouseEvent) => {
            if (leaving.current || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
            if (!a || a.target === "_blank" || a.origin !== window.location.origin) return;
            e.preventDefault();
            e.stopPropagation();
            setLeaveTo(a.pathname + a.search + a.hash);
        };
        // A reload or tab close gets the browser's own prompt
        const onBeforeUnload = (e: BeforeUnloadEvent) => {
            if (leaving.current) return;
            e.preventDefault();
            e.returnValue = "";
        };
        document.addEventListener("click", onClick, true);
        window.addEventListener("beforeunload", onBeforeUnload);
        return () => {
            document.removeEventListener("click", onClick, true);
            window.removeEventListener("beforeunload", onBeforeUnload);
        };
    }, [dirty]);

    // The browser's Back button asks too (the real editor blocks every
    // route change). Once there are changes, a copy of this page goes on the
    // history; Back lands on it, and the prompt opens. Leaving goes back
    // past it; staying puts the copy back.
    const guarded = useRef(false);
    // The address the editor is on (it changes when a new invoice's client
    // is picked), put back when staying
    const here = useRef("");
    useEffect(() => {
        if (!dirty || guarded.current) return;
        guarded.current = true;
        here.current = window.location.href;
        window.history.pushState(window.history.state, "", here.current);
    }, [dirty]);
    useEffect(() => {
        const onPop = () => {
            if (!guarded.current || leaving.current) return;
            if (!dirtyRef.current) {
                // Nothing to lose any more: carry on back past the copy
                guarded.current = false;
                window.history.back();
                return;
            }
            window.history.pushState(window.history.state, "", here.current || window.location.href);
            setLeaveTo("back");
        };
        window.addEventListener("popstate", onPop);
        return () => window.removeEventListener("popstate", onPop);
    }, []);
    const mounted = useRef(true);
    useEffect(
        () => () => {
            mounted.current = false;
        },
        [],
    );
    const leave = (to: string) => {
        if (to !== "back") return go(to);
        leaving.current = true;
        window.history.go(-2);
        // Opened straight on the editor, with nowhere to go back to: the list
        window.setTimeout(() => mounted.current && router.push(BASE), 600);
    };

    /* ── Saving ───────────────────────────────────────────────────────── */

    const write = (nextStatus: InvoiceStatus, notify: boolean) => {
        // A Billed to name or address left empty prints the client's, as
        // the real editor saves it
        const fromClient = clientBilling(draft.providerId, invoices);
        const data = toInvoice(
            {
                ...draft,
                billingName: draft.billingName.trim() || fromClient.billingName,
                billingAddress: draft.billingAddress.trim() || fromClient.billingAddress,
            },
            nextStatus,
            base,
        );
        const activity = (action: string) => ({ id: Date.now() + Math.random(), date_created: nowStamp(), user: "Sam Rivera", action });
        const activities = [
            ...data.activities,
            activity(base ? "Updated invoice" : nextStatus === 0 ? "Created invoice as draft" : "Created invoice"),
            ...(notify ? [activity(`Sent invoice to ${draft.contactEmail}`)] : []),
        ];
        // The real editor shows "Saving..." / "Updating..." while it saves
        setSaving(true);
        if (base) updateInvoice(base.id, { ...data, activities });
        else createInvoice({ ...data, activities });
        go(BASE);
    };

    const api: Api = {
        draft,
        base,
        problems,
        showErrors,
        can,
        status,
        isNew: draft.id === null,
        paidTotal,
        selected,
        setSelected,
        set: (key, value) => update((d) => ({ ...d, [key]: value })),
        setInvoiceDate: (date) => update((d) => ({ ...d, invoiceDate: date, renewalDate: plusYear(date) || d.renewalDate })),
        setClient: (providerId) => {
            update((d) => withClient(d, providerId, invoices));
            // The real editor puts the client in the address on a new invoice
            if (!base && providerId) {
                window.history.replaceState(window.history.state, "", `${window.location.pathname}?provider_id=${providerId}`);
                if (guarded.current) here.current = window.location.href;
            }
        },
        addItem: () => {
            const item = newItem();
            patchItems((items) => [...items, item]);
            return item.id;
        },
        removeItem: (id) => api.removeItems([id]),
        duplicateItem: (id) => api.duplicateItems([id]),
        // Copies go to the end with no discounts and no dates (BulkCTAHeader)
        duplicateItems: (ids) =>
            patchItems((items) => [
                ...items,
                ...items
                    .filter((i) => ids.includes(i.id))
                    .map((i) => ({
                        ...i,
                        id: uid("i"),
                        startDate: "",
                        endDate: "",
                        placements: i.placements.map((p) => ({ ...p, id: uid("p"), discount: 0 })),
                    })),
            ]),
        // Voided items stay on the invoice at $0
        voidItems: (ids) =>
            patchItems((items) =>
                items.map((i) =>
                    ids.includes(i.id) ? { ...i, unitPrice: 0, placements: i.placements.map((p) => ({ ...p, discount: 0 })) } : i,
                ),
            ),
        // Deleting clears the selection; deleting every item also clears
        // the fee
        removeItems: (ids) => {
            update((d) => {
                const items = d.items.filter((i) => !ids.includes(i.id));
                return { ...d, items, ...(items.length === 0 && { fee: 0 }) };
            });
            setSelected([]);
        },
        swapItems: (a, b) =>
            patchItems((items) => {
                const ia = items.findIndex((i) => i.id === a);
                const ib = items.findIndex((i) => i.id === b);
                if (ia < 0 || ib < 0 || ia === ib) return items;
                const next = [...items];
                [next[ia], next[ib]] = [next[ib], next[ia]];
                return next;
            }),
        updateItem: (id, patch) => mapItem(id, (i) => ({ ...i, ...patch })),
        setProduct: (id, productId) => mapItem(id, (i) => withProduct(i, productId)),
        setStartDate: (id, date) => mapItem(id, (i) => withStartDate(i, date)),
        addPlacements: (itemId, values) =>
            mapItem(itemId, (i) =>
                respreadIfSelected(itemId, { ...i, placements: [...i.placements, ...values.map((v) => ({ ...newPlacement(), ...v }))] }),
            ),
        removePlacement: (itemId, pid) => mapItem(itemId, (i) => ({ ...i, placements: i.placements.filter((p) => p.id !== pid) })),
        editPlacement: (itemId, pid, fields) =>
            mapItem(itemId, (i) =>
                respreadIfSelected(itemId, { ...i, placements: i.placements.map((p) => (p.id === pid ? { ...p, ...fields } : p)) }),
            ),
        setPlacementDiscount: (itemId, pid, discount) =>
            mapItem(itemId, (i) => ({ ...i, placements: i.placements.map((p) => (p.id === pid ? { ...p, discount } : p)) })),
        applyDiscount: (disc, itemIds) => update((d) => ({ ...d, items: spreadDiscount(d, disc, itemIds) })),
        clearDiscounts: () =>
            patchItems((items) => items.map((i) => ({ ...i, placements: i.placements.map((p) => ({ ...p, discount: 0 })) }))),
        // Upon receipt / 30 days set their due date from the invoice date;
        // Installments start from the terms there are, or one for the total
        setTerms: (option) =>
            update((d) =>
                option === "custom"
                    ? { ...d, terms: option, customTerms: d.customTerms.length ? d.customTerms : buildTerms({ ...d, customTerms: [] }, 1) }
                    : { ...d, terms: option, dueDate: simpleDueDate(option, d.invoiceDate) },
            ),
        setInstallments: (count) => patchTerms((d) => buildTerms(d, count)),
        setTermDate: (id, date) => patchTerms((d) => d.customTerms.map((t) => (t.id === id ? { ...t, dueDate: date } : t))),
        setTermAmount: (id, remaining) =>
            patchTerms((d) => {
                const typed = d.customTerms.map((t) => (t.id === id ? { ...t, amount: remaining + t.paid, edited: true } : t));
                return buildTerms({ ...d, customTerms: typed }, typed.length);
            }),
        addTerm: () => patchTerms((d) => buildTerms(d, d.customTerms.length + 1)),
        removeTerm: (id) =>
            patchTerms((d) => {
                const left = d.customTerms.filter((t) => t.id !== id);
                return buildTerms({ ...d, customTerms: left }, left.length);
            }),
        recomputeTerms: () => patchTerms((d) => recomputeTerms(d)),
        save: (action, opts) => {
            const run: Check = action === "draft" ? "draft" : action === "send" ? (status === 0 ? "send" : "unpaid") : checkFor(status);
            const found = validate(draft, run, { paidTotal, status });
            if (problemCount(found) > 0) {
                setCheck(run);
                setShowErrors(true);
                setToast({ key: Date.now(), count: problemCount(found) });
                return false;
            }
            const notify = action === "send" && !!opts?.notify;
            write(savedStatus(action, status, draft, paidTotal), notify);
            return true;
        },
        cancel: () => setExitOpen(true),
    };

    return (
        <Ctx.Provider value={api}>
            {children}
            {exitOpen && (
                <Dialog
                    title="Are you sure you want to exit?"
                    body={status === 0 || status === 5 ? "Before exiting choose what will happen to your recent changes" : LEAVE}
                    // The real Save here saves as it is, with the current status
                    primary={{
                        label: "Save",
                        onClick: () => {
                            setExitOpen(false);
                            if (!draft.providerId) {
                                setCheck("draft");
                                setShowErrors(true);
                                setToast({ key: Date.now(), count: problemCount(validate(draft, "draft", { paidTotal, status })) });
                                return;
                            }
                            write(status, false);
                        },
                    }}
                    // Discard leaves without saving, so with changes it asks
                    // "Leave Invoice Tool?" next, as the real editor's route
                    // guard does
                    secondary={{
                        label: "Discard",
                        onClick: () => {
                            setExitOpen(false);
                            if (dirty) setLeaveTo(BASE);
                            else go(BASE);
                        },
                    }}
                    onClose={() => setExitOpen(false)}
                />
            )}
            {leaveTo !== null && (
                <Dialog
                    title="Leave Invoice Tool?"
                    body="Leave Invoice Tool? Your changes will not be saved."
                    primary={{ label: "Leave", onClick: () => leave(leaveTo) }}
                    onClose={() => setLeaveTo(null)}
                />
            )}
            {toast && <ErrorToast key={toast.key} count={toast.count} onClose={closeToast} />}
            {saving &&
                createPortal(
                    <div className="fixed inset-0 z-[1300] grid place-items-center bg-slate-900/30 p-4 font-inter antialiased" role="status">
                        <div className="flex items-center gap-3 rounded-2xl bg-white px-6 py-5 text-sm font-semibold text-slate-800 shadow-2xl">
                            <span className="size-5 animate-spin rounded-full border-2 border-slate-200 border-t-cobalt-500" aria-hidden />
                            {base ? "Updating..." : "Saving..."}
                        </div>
                    </div>,
                    document.body,
                )}
        </Ctx.Provider>
    );
};

export const useDraft = () => {
    const ctx = useContext(Ctx);
    if (!ctx) throw new Error("useDraft needs <DraftProvider>");
    return ctx;
};
