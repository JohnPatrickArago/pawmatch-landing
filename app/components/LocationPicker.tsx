"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Check, MapPin } from "lucide-react";
import { findLocation, type LagunaLocation } from "../lib/laguna";

type Barangay = { slug: string; name: string };

type Props = {
  /** Form field names for the city/town slug and the barangay slug */
  name?: string;
  barangayName?: string;
  /** Slug or name of a Laguna location to start with */
  defaultValue?: string;
  /** Starting barangay, shown as picked until changed. */
  defaultBarangay?: Barangay;
  /** "hero": segment of the big search bar. "field": bordered input used in regular forms. */
  variant?: "hero" | "field";
  /** Visible label text. In "field" mode pass labelId instead to use an outside label. */
  label?: string;
  labelId?: string;
  /** Called whenever the pick changes (city may be null when cleared). */
  onChange?: (city: LagunaLocation | null, barangay: Barangay | null) => void;
};

/** One row in the list: a city/town, the "whole city" choice, or a barangay. */
type Item =
  | { kind: "city"; key: string; loc: LagunaLocation }
  | { kind: "all"; key: string }
  | { kind: "brgy"; key: string; brgy: Barangay };

/**
 * Laguna-only location combobox, in two steps:
 *   1. pick a city or town  (GET /api/locations?q=…)
 *   2. pick a barangay in it, or keep the whole city  (GET /api/locations/{city}/barangays?q=…)
 * Only picked values count (as slugs, via hidden inputs and onChange), so free text is never used as a place.
 */
export function LocationPicker({
  name = "area",
  barangayName = "brgy",
  defaultValue = "",
  defaultBarangay,
  variant = "hero",
  label = "Where in Laguna",
  labelId,
  onChange,
}: Props) {
  const initialCity = findLocation(defaultValue) ?? null;
  const [city, setCity] = useState<LagunaLocation | null>(initialCity);
  const [brgy, setBrgy] = useState<Barangay | null>(initialCity ? (defaultBarangay ?? null) : null);
  const [step, setStep] = useState<"city" | "brgy">("city");
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<Item[]>([]);
  const [total, setTotal] = useState(0);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const uid = useId();
  const ownLabelId = labelId ?? `${uid}-label`;
  const listId = `${uid}-list`;
  const optId = (i: number) => `${uid}-opt-${i}`;
  const hero = variant === "hero";

  const display = city ? (brgy ? `${brgy.name}, ${city.name}` : city.name) : "";

  // Tell the parent about the current pick.
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  useEffect(() => {
    onChangeRef.current?.(city, city ? brgy : null);
  }, [city, brgy]);

  // Ask the API whenever the list is open and the step or query changes (debounced, stale requests aborted).
  useEffect(() => {
    if (!open) return;
    const ctrl = new AbortController();
    const t = setTimeout(async () => {
      setLoading(true);
      try {
        const q = encodeURIComponent(query);
        const url = step === "brgy" && city ? `/api/locations/${city.slug}/barangays?q=${q}` : `/api/locations?q=${q}`;
        const res = await fetch(url, { signal: ctrl.signal });
        if (!res.ok) throw new Error(String(res.status));
        let next: Item[];
        if (step === "brgy" && city) {
          const data: { barangays: Barangay[]; total: number } = await res.json();
          next = [
            ...(query ? [] : [{ kind: "all" as const, key: "all" }]),
            ...data.barangays.map((b) => ({ kind: "brgy" as const, key: b.slug, brgy: b })),
          ];
          setTotal(data.total);
        } else {
          const data: { locations: LagunaLocation[] } = await res.json();
          next = data.locations.map((l) => ({ kind: "city" as const, key: l.slug, loc: l }));
          setTotal(data.locations.length);
        }
        setItems(next);
        setFailed(false);
        const sel = next.findIndex((it) =>
          it.kind === "city" ? it.loc.slug === city?.slug : it.kind === "brgy" ? it.brgy.slug === brgy?.slug : !brgy,
        );
        setActive(sel >= 0 ? sel : 0);
      } catch (err) {
        if ((err as Error).name !== "AbortError") setFailed(true);
      } finally {
        if (!ctrl.signal.aborted) setLoading(false);
      }
    }, 120);
    return () => {
      clearTimeout(t);
      ctrl.abort();
    };
    // brgy is read only to pre-highlight the current pick; it shouldn't refetch.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, open, step, city]);

  useEffect(() => {
    if (open) document.getElementById(optId(active))?.scrollIntoView({ block: "nearest" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, open]);

  // Click outside: close and show the current pick again.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  });

  function openList() {
    if (open) return;
    setStep(city ? "brgy" : "city");
    setQuery("");
    setItems([]);
    setOpen(true);
  }

  /** Close the panel; pass refocus to send focus back to the field (keyboard closes). */
  function close(refocus = false) {
    setOpen(false);
    setQuery("");
    if (refocus) triggerRef.current?.focus();
  }

  function goTo(nextStep: "city" | "brgy") {
    setStep(nextStep);
    setQuery("");
    setItems([]);
    setActive(0);
    inputRef.current?.focus();
  }

  // The search box gets focus as soon as the panel opens.
  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  function choose(it: Item) {
    if (it.kind === "city") {
      // Step 1 done: keep the panel open and show this city's barangays.
      if (it.loc.slug !== city?.slug) setBrgy(null);
      setCity(it.loc);
      goTo("brgy");
      return;
    }
    setBrgy(it.kind === "brgy" ? it.brgy : null);
    close(true);
  }

  function clear() {
    setCity(null);
    setBrgy(null);
    setStep("city");
    setQuery("");
    setItems([]);
    setOpen(true);
  }

  function onTriggerKey(e: KeyboardEvent<HTMLButtonElement>) {
    if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
      e.preventDefault();
      openList();
    }
  }

  function onSearchKey(e: KeyboardEvent<HTMLInputElement>) {
    const last = items.length - 1;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(last, a + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(0, a - 1));
    } else if (e.key === "Enter") {
      // Pick the highlighted row instead of submitting the form.
      e.preventDefault();
      if (items[active]) choose(items[active]);
    } else if (e.key === "Backspace" && step === "brgy" && query === "") {
      e.preventDefault();
      goTo("city");
    } else if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      close(true);
    } else if (e.key === "Tab") {
      close();
    }
  }

  const searchPlaceholder = step === "brgy" && city ? `Search barangays in ${city.name}` : "Search a city or town";
  const count = loading ? "Searching…" : failed ? "" : step === "brgy" ? `${total} barangays` : `${total} ${total === 1 ? "place" : "places"}`;

  const xIcon = (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );

  return (
    <div ref={rootRef} className={hero ? "relative min-w-0 flex-[1.25]" : "relative"}>
      <input type="hidden" name={name} value={city?.slug ?? ""} />
      <input type="hidden" name={barangayName} value={city && brgy ? brgy.slug : ""} />

      {/* The field: a button that opens the panel */}
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={`${ownLabelId} ${uid}-value`}
        onClick={() => (open ? close() : openList())}
        onKeyDown={onTriggerKey}
        className={
          hero
            ? `flex h-full w-full items-center rounded-2xl py-2.5 pr-11 pl-3 text-left transition-colors hover:bg-cream sm:rounded-full ${open ? "bg-cream" : ""}`
            : `flex h-12 w-full items-center rounded-xl border bg-white pr-10 pl-10 text-left text-base transition-[border-color,box-shadow] duration-200 hover:border-muted/60 focus:border-accent focus:ring-3 focus:ring-accent/20 focus:outline-none ${open ? "border-accent" : "border-line"}`
        }
      >
        {hero ? (
          <>
            <span id={ownLabelId} className="sr-only">
              {label}
            </span>
            <span className="flex min-w-0 items-center gap-2">
              <MapPin className={`h-5 w-5 shrink-0 ${city ? "text-accent-deep" : "text-muted"}`} aria-hidden />
              <span id={`${uid}-value`} className={`truncate text-[15px] ${city ? "font-semibold text-foreground" : "text-foreground"}`}>
                {display || "Anywhere in Laguna"}
              </span>
            </span>
          </>
        ) : (
          <>
            <MapPin className="pointer-events-none absolute top-1/2 left-3.5 h-[18px] w-[18px] -translate-y-1/2 text-muted" />
            <span id={`${uid}-value`} className={`truncate ${city ? "text-foreground" : "text-muted"}`}>
              {display || "Choose your city or town"}
            </span>
          </>
        )}
      </button>

      {city ? (
        <button
          type="button"
          onClick={clear}
          aria-label="Clear location"
          className={`absolute top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:bg-line hover:text-foreground ${hero ? "right-3" : "right-2.5"}`}
        >
          {xIcon}
        </button>
      ) : (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-muted transition-transform duration-300 ease-out-soft ${open ? "rotate-180" : ""} ${hero ? "right-4" : "right-3.5"}`}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      )}

      {open && (
        <div
          className={`absolute z-40 overflow-hidden rounded-3xl border border-line bg-white text-left text-foreground shadow-[0_2px_4px_rgb(28_22_18/0.05),0_30px_60px_-20px_rgb(28_22_18/0.35)] settle ${
            hero ? "bottom-[calc(100%+0.75rem)] right-0 w-[min(22rem,calc(100vw-2.5rem))] max-sm:left-0" : "top-full left-0 mt-2 w-full min-w-[16rem]"
          }`}
        >
          {/* Header: step 1 says "Laguna only"; step 2 shows the city with a way back */}
          <div className="flex items-center justify-between gap-3 px-2 pt-2 text-[0.8125rem] text-muted">
            {step === "brgy" && city ? (
              <button
                type="button"
                onClick={() => goTo("city")}
                className="flex min-w-0 items-center gap-1.5 rounded-xl px-2 py-1 font-semibold text-foreground hover:bg-cream"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 6l-6 6 6 6" />
                </svg>
                <span className="truncate">{city.name}</span>
                <span className="sr-only">, change city</span>
              </button>
            ) : (
              <span className="px-2 py-1 font-semibold text-foreground">Laguna only</span>
            )}
            <span aria-live="polite" className="shrink-0 px-2 font-display font-medium">
              {count}
            </span>
          </div>

          {/* Search box */}
          <div className="border-b border-line p-2">
            <div className="relative">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none absolute top-1/2 left-3 h-[18px] w-[18px] -translate-y-1/2 text-muted" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <circle cx="11" cy="11" r="6.5" />
                <path d="M20 20l-4.2-4.2" />
              </svg>
              <input
                ref={inputRef}
                type="text"
                role="combobox"
                aria-autocomplete="list"
                aria-expanded="true"
                aria-controls={listId}
                aria-label={searchPlaceholder}
                aria-activedescendant={items[active] ? optId(active) : undefined}
                autoComplete="off"
                spellCheck={false}
                placeholder={searchPlaceholder}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onSearchKey}
                className="h-11 w-full text-foreground rounded-xl border border-line bg-cream pr-9 pl-10 text-base text-foreground placeholder:text-muted transition-[border-color,background-color,box-shadow] duration-200 focus:border-accent focus:bg-white focus:ring-3 focus:ring-accent/20 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    inputRef.current?.focus();
                  }}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:bg-line hover:text-foreground"
                >
                  {xIcon}
                </button>
              )}
            </div>
          </div>

          <ul
            id={listId}
            role="listbox"
            aria-labelledby={ownLabelId}
            onPointerDown={(e) => e.preventDefault()}
            className="max-h-64 overflow-auto overscroll-contain p-1.5"
          >
            {items.map((it, i) => {
              const isActive = i === active;
              const isSel =
                it.kind === "city" ? it.loc.slug === city?.slug : it.kind === "brgy" ? it.brgy.slug === brgy?.slug : !brgy;
              const title = it.kind === "city" ? it.loc.name : it.kind === "brgy" ? it.brgy.name : `All of ${city?.name}`;
              const sub = it.kind === "city" ? `${it.loc.type}, Laguna` : it.kind === "all" ? "Any barangay" : null;
              return (
                <li
                  key={`${it.kind}-${it.key}`}
                  id={optId(i)}
                  role="option"
                  aria-selected={isSel}
                  onPointerMove={() => setActive(i)}
                  onClick={() => choose(it)}
                  className={`flex cursor-pointer items-center gap-3 rounded-[0.75rem] px-3 ${sub ? "py-2.5" : "py-2"} ${isActive ? "bg-amber-50" : ""} ${
                    it.kind === "all" ? "mb-1 border-b border-line" : ""
                  }`}
                >
                  {it.kind !== "brgy" && <MapPin className={`h-4 w-4 shrink-0 ${isActive || isSel ? "text-accent-deep" : "text-muted"}`} />}
                  <span className="min-w-0 flex-1">
                    <span className={`block ${it.kind === "brgy" ? "" : "font-semibold"} ${isSel ? "font-semibold text-accent-deep" : "text-foreground"}`}>{title}</span>
                    {sub && <span className="block text-[0.8125rem] text-muted">{sub}</span>}
                  </span>
                  {it.kind === "city" ? (
                    <svg aria-hidden="true" viewBox="0 0 24 24" className={`h-4 w-4 shrink-0 ${isActive ? "text-accent-deep" : "text-muted/60"}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 6l6 6-6 6" />
                    </svg>
                  ) : (
                    isSel && <Check className="h-4 w-4 shrink-0 text-accent-deep" strokeWidth={2.75} />
                  )}
                </li>
              );
            })}
          </ul>

          {!loading && (failed || items.length === 0) && (
            <p className="px-4 pt-1 pb-4 text-sm text-muted">
              {failed ? (
                "Couldn't load places. Check your connection and try again."
              ) : step === "brgy" ? (
                <>No barangay in {city?.name} matches &ldquo;{query}&rdquo;.</>
              ) : (
                <>
                  PawMatch only covers <span className="font-semibold text-foreground">Laguna</span> for now. Try a city or town like
                  Calamba or Santa Cruz.
                </>
              )}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
