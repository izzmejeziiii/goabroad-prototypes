"use client";

import clsx from "clsx";
import { Check, ChevronDown, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cellInput, inputClass } from "./ui";

/* A dropdown you can type in, like the real editor's react-select pickers
   (client, product, a placement's location / type / timing): the list
   filters as you type (any part of the name). Clearable only where the
   original is (placement fields); the client and product pickers can't be
   emptied once set, as in the original. */

export type Option<V> = { value: V; label: string };

const SearchSelect = <V extends string | number>({
    value,
    options,
    onChange,
    placeholder = "Choose…",
    searchLabel = "Search",
    clearable,
    disabled,
    invalid,
    dense,
    className,
    id,
    "aria-label": ariaLabel,
}: {
    value: V | null;
    options: Option<V>[];
    onChange: (v: V | null) => void;
    placeholder?: string;
    searchLabel?: string;
    clearable?: boolean;
    disabled?: boolean;
    invalid?: boolean;
    dense?: boolean;
    className?: string;
    id?: string;
    "aria-label"?: string;
}) => {
    const [open, setOpen] = useState(false);
    const [q, setQ] = useState("");
    const [hi, setHi] = useState(0);
    const search = useRef<HTMLInputElement>(null);
    const listRef = useRef<HTMLUListElement>(null);
    const current = options.find((o) => o.value === value);
    const list = options.filter((o) => o.label.toLowerCase().includes(q.trim().toLowerCase()));

    useEffect(() => {
        if (!open) return;
        setQ("");
        setHi(Math.max(0, options.findIndex((o) => o.value === value)));
        search.current?.focus();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [open]);

    useEffect(() => {
        listRef.current?.querySelector<HTMLElement>(`[data-i="${hi}"]`)?.scrollIntoView({ block: "nearest" });
    }, [hi]);

    const pick = (v: V) => {
        onChange(v);
        setOpen(false);
    };

    return (
        <div className={clsx("relative", className)}>
            <button
                id={id}
                type="button"
                disabled={disabled}
                aria-haspopup="listbox"
                aria-expanded={open}
                aria-label={ariaLabel}
                onClick={() => setOpen(!open)}
                className={clsx(
                    dense ? cellInput : inputClass,
                    "flex items-center justify-between gap-2 pr-2.5 text-left",
                    !current && "!text-slate-400",
                    invalid && "!border-red-600 focus:!ring-red-300",
                )}
            >
                <span className="truncate">{current?.label ?? placeholder}</span>
                <span className="flex shrink-0 items-center gap-1">
                    {clearable && current && !disabled && (
                        <span
                            role="button"
                            tabIndex={-1}
                            aria-label="Clear"
                            onClick={(e) => {
                                e.stopPropagation();
                                onChange(null);
                            }}
                            className="grid size-5 place-items-center rounded text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                        >
                            <X className="size-3.5" />
                        </span>
                    )}
                    <ChevronDown className="size-4 text-slate-400" />
                </span>
            </button>

            {open && (
                <>
                    <div className="fixed inset-0 z-30" aria-hidden onClick={() => setOpen(false)} />
                    <div className="absolute left-0 top-full z-40 mt-1.5 w-full min-w-64 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg">
                        <div className="relative border-b border-slate-200 p-2">
                            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                            <input
                                ref={search}
                                aria-label={searchLabel}
                                className={clsx(inputClass, "pl-8")}
                                placeholder={searchLabel}
                                value={q}
                                onChange={(e) => {
                                    setQ(e.target.value);
                                    setHi(0);
                                }}
                                onKeyDown={(e) => {
                                    if (e.key === "ArrowDown") {
                                        e.preventDefault();
                                        setHi((h) => Math.min(h + 1, list.length - 1));
                                    } else if (e.key === "ArrowUp") {
                                        e.preventDefault();
                                        setHi((h) => Math.max(h - 1, 0));
                                    } else if (e.key === "Enter") {
                                        e.preventDefault();
                                        if (list[hi]) pick(list[hi].value);
                                    } else if (e.key === "Escape") {
                                        setOpen(false);
                                    }
                                }}
                            />
                        </div>
                        <ul ref={listRef} role="listbox" className="max-h-64 overflow-y-auto py-1">
                            {list.map((o, i) => (
                                <li key={String(o.value)}>
                                    <button
                                        type="button"
                                        role="option"
                                        data-i={i}
                                        aria-selected={o.value === value}
                                        onMouseEnter={() => setHi(i)}
                                        onClick={() => pick(o.value)}
                                        className={clsx(
                                            "flex w-full items-center justify-between gap-3 px-3 py-2 text-left text-sm text-slate-800",
                                            i === hi && "bg-slate-50",
                                        )}
                                    >
                                        <span>{o.label}</span>
                                        {o.value === value && <Check className="size-4 shrink-0 text-cobalt-500" />}
                                    </button>
                                </li>
                            ))}
                            {list.length === 0 && <li className="px-3 py-2 text-sm text-slate-500">No matches.</li>}
                        </ul>
                    </div>
                </>
            )}
        </div>
    );
};

export default SearchSelect;
