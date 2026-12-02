"use client";

import clsx from "clsx";
import { Check, Globe, MapPin, Pencil, Plus, Trash2, X } from "lucide-react";
import { useState } from "react";
import { money } from "../format";
import { DIRECTORIES, LOCATIONS, timingsFor, typesFor } from "../staff/editor/catalog";
import { useDraft } from "./DraftContext";
import { isOnline, lineTotal, product, type DraftItem, type DraftPlacement } from "./draft";
import { useCompact } from "./density";
import LocationPicker from "./LocationPicker";
import SearchSelect from "./SearchSelect";
import { DiscountInput } from "./sections";
import { buttonPrimary, errorText, label } from "./ui";

/* The placements of the item being edited.

   Adding: one "Add placements" panel, the real placement drawer's rules:
   Type, Timing and Location all start empty and are all optional, and a
   placement can be added once any one of them is set (or, for a product
   whose Ad Placement is Online, straight away: Location gives way to a
   ticked "Online" box). All three clear after adding. Tick several
   locations to add them in one go ("Add 3 placements"). Like the real
   drawer it doesn't stop a repeat; locations already on the item are marked
   "Added" in the list so a repeat is easy to spot. If the item is ticked in
   the list, its discount is spread over all its placements again.

   The list: each placement is a readable row (where it shows, its amount,
   its discount, its total) with a pencil to change it and a red trash to
   remove it. Changing a row opens its three fields (searchable, clearable);
   ✓ saves it (not while every field is empty), × leaves it as it was.

   Products whose Ad Placement is "None" (e.g. Premier Sponsorship) don't
   use this at all: ItemEdit hides the section and shows their discount
   beside the price. */

const LOCATION_NAMES = LOCATIONS.map((l) => l.name);

const COLS = "grid-cols-[minmax(0,1fr)_6rem_7rem_6.5rem_5rem]";

const options = (list: { name: string }[], current = "") =>
    (current && !list.some((o) => o.name === current) ? [{ name: current }, ...list] : list).map((o) => ({ value: o.name, label: o.name }));

const describe = (p: DraftPlacement) => ({
    // Every field is optional, as in the real editor
    where: p.location || (p.online ? "Online" : "Any location"),
    what: [p.type || "Any type", p.timing || "Any timing"].join(" · "),
});

type Fields = Pick<DraftPlacement, "location" | "type" | "timing">;

/** The row being changed: its three fields, saved with ✓. */
const RowFields = ({ dir, online, value, onChange }: { dir: number; online: boolean; value: Fields; onChange: (v: Fields) => void }) => (
    <div className={clsx("grid min-w-0 gap-1.5", online ? "grid-cols-2" : "grid-cols-3")}>
        {!online && (
            <SearchSelect
                aria-label="Location"
                value={value.location || null}
                options={options(LOCATIONS, value.location)}
                placeholder="Location"
                searchLabel="Search locations"
                clearable
                onChange={(v) => onChange({ ...value, location: v ?? "" })}
            />
        )}
        <SearchSelect
            aria-label="Type"
            value={value.type || null}
            options={options(typesFor(dir), value.type)}
            placeholder="Type"
            searchLabel="Search types"
            clearable
            onChange={(v) => onChange({ ...value, type: v ?? "" })}
        />
        <SearchSelect
            aria-label="Timing"
            value={value.timing || null}
            options={options(timingsFor(dir), value.timing)}
            placeholder="Timing"
            searchLabel="Search timings"
            clearable
            onChange={(v) => onChange({ ...value, timing: v ?? "" })}
        />
    </div>
);

const PlacementsEditor = ({ item }: { item: DraftItem }) => {
    const { addPlacements, editPlacement, removePlacement, problems, showErrors } = useDraft();
    const dir = product(item.productId)?.directory_id ?? DIRECTORIES[0].id;
    const online = isOnline(item.productId);
    // The drawer's fields start empty
    const [type, setType] = useState("");
    const [timing, setTiming] = useState("");
    const [locations, setLocations] = useState<string[]>([]);
    const [editing, setEditing] = useState<{ id: string; fields: Fields } | null>(null);
    const compact = useCompact();

    const taken = new Set(item.placements.filter((p) => p.type === type && p.timing === timing).map((p) => p.location));
    // Ticked locations become one placement each; none ticked adds one
    // placement without a location (the real drawer's Location is optional)
    const toAdd = !online && locations.length ? locations : [""];
    // The real "Save Placement" needs any one of location, timing, type or online
    const anything = online || locations.length > 0 || !!timing || !!type;
    const canAdd = !!item.productId && anything;
    const addLabel = locations.length > 1 ? `Add ${locations.length} placements` : "Add placement";

    const add = () => {
        if (!canAdd) return;
        addPlacements(
            item.id,
            toAdd.map((location) => ({ location, type, timing, online })),
        );
        setType("");
        setTiming("");
        setLocations([]);
    };

    return (
        <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
                <h3 className={label}>
                    Placements <span className="font-normal normal-case tracking-normal text-slate-400">· {item.placements.length}</span>
                </h3>
                <p className="text-xs text-slate-500">{item.placements.length > 0 && `${money(item.unitPrice)} per placement`}</p>
            </div>

            {/* Add placements */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                {item.productId ? (
                    // One row; compact: Type | Timing over Locations, then Add
                    <div
                        className={clsx(
                            "grid items-end gap-3",
                            compact ? "grid-cols-2" : "lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)_minmax(0,1.4fr)_auto]",
                        )}
                    >
                        <div className="flex flex-col gap-1.5">
                            <span className="text-xs font-medium text-slate-600">Type</span>
                            <SearchSelect
                                aria-label="Type"
                                value={type || null}
                                options={options(typesFor(dir))}
                                placeholder="Any type"
                                searchLabel="Search types"
                                clearable
                                onChange={(v) => setType(v ?? "")}
                            />
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <span className="text-xs font-medium text-slate-600">Timing</span>
                            <SearchSelect
                                aria-label="Timing"
                                value={timing || null}
                                options={options(timingsFor(dir))}
                                placeholder="Any timing"
                                searchLabel="Search timings"
                                clearable
                                onChange={(v) => setTiming(v ?? "")}
                            />
                        </div>
                        <div className={clsx("flex flex-col gap-1.5", compact && "col-span-2")}>
                            {online ? (
                                <>
                                    <span className="text-xs font-medium text-slate-600">Location</span>
                                    {/* The real drawer: a ticked, disabled "Online" box, no list */}
                                    <label className="flex h-[38px] items-center gap-2 rounded-md border border-gray-300 bg-gray-100 px-3 text-sm text-slate-600">
                                        <input type="checkbox" checked disabled readOnly className="size-4 accent-cobalt-500" />
                                        Online
                                    </label>
                                </>
                            ) : (
                                <>
                                    <span className="text-xs font-medium text-slate-600">
                                        Locations <span className="font-normal text-slate-500">· optional, pick one or more</span>
                                    </span>
                                    <LocationPicker options={LOCATION_NAMES} value={locations} onChange={setLocations} taken={taken} />
                                </>
                            )}
                        </div>
                        <button
                            type="button"
                            className={clsx(
                                buttonPrimary,
                                "!bg-cobalt-500 !px-4 !py-2 hover:!bg-cobalt-600",
                                compact && "col-span-2 justify-self-end",
                            )}
                            disabled={!canAdd}
                            onClick={add}
                            title={!anything ? "Choose a type, timing or location" : undefined}
                        >
                            <Plus className="size-4" /> {addLabel}
                        </button>
                    </div>
                ) : (
                    <p className="text-sm text-slate-500">Choose a product first, then add where it shows.</p>
                )}
            </div>

            {/* The list, once the first placement is added */}
            {item.placements.length > 0 && (
                <div>
                    <div className={clsx("grid items-center gap-3 border-b border-slate-200 pb-2", COLS)}>
                        <span className={label}>Where it shows</span>
                        <span className={clsx(label, "text-right")}>Amount</span>
                        <span className={clsx(label, "text-right")}>Discount</span>
                        <span className={clsx(label, "text-right")}>Total</span>
                        <span />
                    </div>

                    <ul className="flex flex-col divide-y divide-slate-100">
                        {item.placements.map((p) => {
                            const isEditing = editing?.id === p.id;
                            const { where, what } = describe(p);
                            const error = showErrors ? problems.placements[p.id] : undefined;
                            const fields = isEditing ? editing.fields : null;
                            // The drawer's Save needs one of its fields (or online)
                            const canSave = !!fields && (!!p.online || !!fields.location || !!fields.type || !!fields.timing);
                            return (
                                <li key={p.id} className={clsx("grid items-center gap-3 py-2.5", COLS, isEditing && "bg-cobalt-500/[0.03]")}>
                                    {fields ? (
                                        <RowFields
                                            dir={dir}
                                            online={!!p.online}
                                            value={fields}
                                            onChange={(v) => setEditing({ id: p.id, fields: v })}
                                        />
                                    ) : (
                                        <div className="flex min-w-0 items-center gap-3">
                                            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-slate-100 text-slate-500">
                                                {p.online ? <Globe className="size-4" /> : <MapPin className="size-4" />}
                                            </span>
                                            <span className="min-w-0">
                                                <span className="block truncate text-sm font-medium text-slate-900">{where}</span>
                                                <span className="block truncate text-xs text-slate-500">{what}</span>
                                                {error && <span className={clsx(errorText, "block")}>{error}</span>}
                                            </span>
                                        </div>
                                    )}
                                    <span className="text-right text-sm tabular-nums text-slate-500">{money(item.unitPrice)}</span>
                                    <DiscountInput item={item} placement={p} />
                                    <span className="text-right text-sm font-semibold tabular-nums text-slate-900">{money(lineTotal(item, p))}</span>
                                    <div className="flex justify-end gap-1">
                                        {fields ? (
                                            <>
                                                <button
                                                    type="button"
                                                    aria-label="Save placement"
                                                    title={canSave ? "Save" : "Choose a type, timing or location"}
                                                    disabled={!canSave}
                                                    onClick={() => {
                                                        editPlacement(item.id, p.id, fields);
                                                        setEditing(null);
                                                    }}
                                                    className="inline-flex size-8 items-center justify-center rounded-md text-fern-700 transition-colors hover:bg-fern-200/40 disabled:cursor-not-allowed disabled:opacity-40"
                                                >
                                                    <Check className="size-4" />
                                                </button>
                                                <button
                                                    type="button"
                                                    aria-label="Cancel changes"
                                                    title="Cancel"
                                                    onClick={() => setEditing(null)}
                                                    className="inline-flex size-8 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-slate-100"
                                                >
                                                    <X className="size-4" />
                                                </button>
                                            </>
                                        ) : (
                                            <>
                                                <button
                                                    type="button"
                                                    aria-label={`Change ${where}`}
                                                    title="Change placement"
                                                    onClick={() =>
                                                        setEditing({ id: p.id, fields: { location: p.location, type: p.type, timing: p.timing } })
                                                    }
                                                    className="inline-flex size-8 items-center justify-center rounded-md text-cobalt-500 transition-colors hover:bg-cobalt-500/10"
                                                >
                                                    <Pencil className="size-4" />
                                                </button>
                                                <button
                                                    type="button"
                                                    aria-label={`Remove ${where}`}
                                                    title="Remove placement"
                                                    onClick={() => removePlacement(item.id, p.id)}
                                                    className="inline-flex size-8 items-center justify-center rounded-md text-red-600 transition-colors hover:bg-red-50"
                                                >
                                                    <Trash2 className="size-4" />
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default PlacementsEditor;
