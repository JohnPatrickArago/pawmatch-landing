"use client";

import Image from "next/image";
import { ArrowRight, Heart, MapPin, MessageCircle, Search, SearchX } from "lucide-react";
import { useMemo, useState } from "react";
import type { LagunaLocation } from "../lib/laguna";
import { LocationPicker } from "./LocationPicker";
import { Reveal } from "./Reveal";

type Group = "young" | "adult" | "pair";
type Pet = {
  id: string;
  src: string;
  name: string;
  age: string;
  breed: string;
  place: string;
  /** Laguna location slug, matches the location picker */
  placeSlug: string;
  barangay: string;
  group: Group;
  traits: string[];
  alt: string;
  /** layout on the full grid */
  tile: string;
};

const PETS: Pet[] = [
  {
    id: "rex",
    src: "/pet-1.jpg",
    name: "Rex",
    age: "4 months",
    breed: "Labrador mix",
    place: "Calamba",
    placeSlug: "calamba",
    barangay: "Real",
    group: "young",
    traits: ["Playful", "Vaccinated", "Good with kids"],
    alt: "Rex, a black Labrador mix puppy, looking up from a wooden floor",
    tile: "col-span-2 row-span-2",
  },
  {
    id: "luna",
    src: "/pet-2.jpg",
    name: "Luna",
    age: "3 years",
    breed: "Pug",
    place: "San Pablo",
    placeSlug: "san-pablo",
    barangay: "San Francisco",
    group: "adult",
    traits: ["Calm", "Loves blankets", "Spayed"],
    alt: "Luna, a pug wrapped in a striped blanket outdoors",
    tile: "col-span-1",
  },
  {
    id: "biscuit",
    src: "/pet-3.jpg",
    name: "Biscuit",
    age: "1 year",
    breed: "Pug mix",
    place: "Los Baños",
    placeSlug: "los-banos",
    barangay: "Batong Malake",
    group: "young",
    traits: ["Cuddly", "House-trained"],
    alt: "Biscuit, a pug mix peeking out from a soft brown blanket",
    tile: "col-span-1",
  },
  {
    id: "max-miso",
    src: "/pet-4.jpg",
    name: "Max & Miso",
    age: "2 years",
    breed: "Dachshund pair",
    place: "Santa Rosa",
    placeSlug: "santa-rosa",
    barangay: "Balibago",
    group: "pair",
    traits: ["Bonded pair", "Adopt together"],
    alt: "Max and Miso, two dachshunds sniffing the grass together",
    tile: "col-span-2",
  },
  {
    id: "koda",
    src: "/pet-5.jpg",
    name: "Koda",
    age: "5 years",
    breed: "Husky mix",
    place: "Biñan",
    placeSlug: "binan",
    barangay: "San Antonio",
    group: "adult",
    traits: ["Active", "Leash-trained", "Needs a yard"],
    alt: "Koda, a husky mix in a harness, looking into the distance",
    tile: "col-span-2 lg:col-span-2",
  },
];

const FILTERS: { id: "all" | Group; label: string }[] = [
  { id: "all", label: "All pets" },
  { id: "young", label: "Puppies & young" },
  { id: "adult", label: "Adults" },
  { id: "pair", label: "Bonded pairs" },
];

const HEADLINE = ["Every", "pet", "deserves", "a", "home."];

export function HeroAndGallery() {
  const [query, setQuery] = useState("");
  const [area, setArea] = useState<{ city: LagunaLocation | null; brgy: string | null }>({ city: null, brgy: null });
  const [filter, setFilter] = useState<"all" | Group>("all");
  const [saved, setSaved] = useState<string[]>([]);
  const [run, setRun] = useState(0);
  const [pickerKey, setPickerKey] = useState(0); // bumps on each search / filter to replay the entrance

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PETS.filter((p) => {
      if (filter !== "all" && p.group !== filter) return false;
      if (area.city && p.placeSlug !== area.city.slug) return false;
      if (!q) return true;
      return [p.name, p.breed, p.place, ...p.traits].join(" ").toLowerCase().includes(q);
    });
  }, [query, area, filter]);

  const fullGrid = filter === "all" && !query.trim() && !area.city;

  const search = (e: React.FormEvent) => {
    e.preventDefault();
    setRun((r) => r + 1);
    document.getElementById("pets")?.scrollIntoView({ behavior: "smooth" });
  };
  const clear = () => {
    setQuery("");
    setFilter("all");
    setPickerKey((k) => k + 1); // remount the picker to clear it
    setRun((r) => r + 1);
  };
  const toggleSave = (id: string) => setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  return (
    <>
      {/* hero: full-bleed photo */}
      <section className="relative flex min-h-[640px] w-full items-end overflow-hidden h-[92svh] sm:min-h-[680px]">
        <Image
          src="/pet-1.jpg"
          alt="Rex, a black Labrador mix puppy, looking up curiously"
          fill
          priority
          sizes="100vw"
          className="hero-zoom object-cover object-[50%_30%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-transparent to-transparent" />

        <div className="relative z-10 mx-auto grid w-full max-w-6xl items-end gap-10 px-5 pb-12 sm:px-6 sm:pb-16 lg:grid-cols-[1fr_auto] lg:pb-20">
          <div>
            <h1 className="max-w-5xl text-balance font-display text-[clamp(2.6rem,7vw,5rem)] font-bold leading-[1.02] tracking-[-0.025em] text-white">
              {HEADLINE.map((w, i) => (
                <span key={i} className="rise inline-block" style={{ animationDelay: `${150 + i * 80}ms` }}>
                  {w}&nbsp;
                </span>
              ))}
              <span className="rise block text-accent" style={{ animationDelay: "600ms" }}>
                Find yours near you.
              </span>
            </h1>
            <p className="rise mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg" style={{ animationDelay: "750ms" }}>
              Browse adoptable pets from local shelters, message them directly, and follow a clear adoption process from
              first hello to bringing them home.
            </p>

            {/* search */}
            <form
              onSubmit={search}
              className="rise mt-8 flex w-full max-w-2xl flex-col gap-2 rounded-3xl bg-white p-2 shadow-2xl shadow-black/30 sm:flex-row sm:items-center sm:rounded-full"
              style={{ animationDelay: "900ms" }}
              role="search"
            >
              <label className="flex flex-1 items-center gap-2 px-3">
                <Search className="h-5 w-5 shrink-0 text-muted" aria-hidden />
                <span className="sr-only">Search by name, breed or trait</span>
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  type="search"
                  placeholder="Breed, name or trait, e.g. calm"
                  className="w-full min-w-0 bg-transparent py-2.5 text-[15px] text-foreground placeholder:text-muted focus:outline-none"
                />
              </label>
              <span aria-hidden className="hidden h-7 w-px bg-line sm:block" />
              <LocationPicker
                key={pickerKey}
                variant="hero"
                label="Where in Laguna"
                onChange={(city, brgy) => {
                  setArea({ city, brgy: brgy?.name ?? null });
                  setRun((n) => n + 1);
                }}
              />
              <button
                type="submit"
                className="flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-[15px] font-semibold text-foreground transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-amber-400 active:translate-y-0"
              >
                Find pets
                <ArrowRight className="h-4 w-4" aria-hidden />
              </button>
            </form>
          </div>

          {/* example profile, floating */}
          <aside className="rise hidden w-[21rem] lg:block" style={{ animationDelay: "1100ms" }} aria-label="Example pet profile">
            <div className="float rounded-3xl bg-white/95 p-5 shadow-2xl shadow-black/30 backdrop-blur">
              <div className="flex items-center gap-3">
                <div className="relative h-14 w-14 overflow-hidden rounded-2xl">
                  <Image src="/pet-1.jpg" alt="" fill sizes="56px" className="object-cover" />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-lg font-bold leading-tight">Rex</p>
                  <p className="text-sm text-muted">Labrador mix · 4 months</p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleSave("rex")}
                  aria-pressed={saved.includes("rex")}
                  aria-label={saved.includes("rex") ? "Remove Rex from saved" : "Save Rex"}
                  className="ml-auto flex h-10 w-10 items-center justify-center rounded-full bg-cream transition-colors hover:bg-amber-100"
                >
                  <Heart
                    key={saved.includes("rex") ? "on" : "off"}
                    className={`h-5 w-5 ${saved.includes("rex") ? "pop fill-rose-500 text-rose-500" : "text-foreground"}`}
                  />
                </button>
              </div>
              <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-foreground/80">
                {["Vaccinated", "Good with kids", "Playful"].map((t) => (
                  <li key={t} className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-4 flex items-center gap-1.5 text-sm text-muted">
                <MapPin className="h-4 w-4" aria-hidden /> Example shelter, Calamba
              </p>
              <a
                href="#process"
                className="mt-4 flex items-center justify-center gap-2 rounded-full bg-foreground py-2.5 text-sm font-semibold text-white transition-colors hover:bg-black"
              >
                <MessageCircle className="h-4 w-4" aria-hidden /> Message the shelter
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* gallery */}
      <section id="pets" className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-28">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <Reveal className="lg:max-w-[30rem]">
            <h2 className="font-display text-[clamp(2rem,4.5vw,3rem)] font-bold leading-[1.05] tracking-[-0.02em]">
              Meet some pets looking for a home
            </h2>
            <p className="mt-3 text-muted">
              {area.city ? (
                <>
                  Showing pets in <span className="font-medium text-foreground">{area.city.name}</span>
                  {area.brgy ? <> (near {area.brgy})</> : null}.
                </>
              ) : (
                "Example listings from shelters around Laguna."
              )}
              {saved.length > 0 && (
                <span className="ml-2 font-medium text-foreground">
                  · {saved.length} saved
                </span>
              )}
            </p>
          </Reveal>

          <Reveal delay={120}>
            <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 lg:justify-end" role="group" aria-label="Filter pets">
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    setFilter(f.id);
                    setRun((r) => r + 1);
                  }}
                  aria-pressed={filter === f.id}
                  className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                    filter === f.id ? "border-foreground bg-foreground text-white" : "border-line bg-white text-foreground hover:border-foreground/40"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        {shown.length === 0 ? (
          <div className="settle mt-12 flex flex-col items-center rounded-3xl border border-dashed border-line px-6 py-16 text-center">
            <SearchX className="h-10 w-10 text-muted" aria-hidden />
            <p className="mt-4 font-display text-xl font-semibold">No pets match that search</p>
            <p className="mt-2 max-w-sm text-muted">
              {area.city ? `No example pets in ${area.city.name} yet. ` : ""}Try another breed or trait, or look anywhere in Laguna.
            </p>
            <button type="button" onClick={clear} className="mt-6 rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-white">
              Show all pets
            </button>
          </div>
        ) : (
          <div
            key={run}
            className={`mt-10 grid gap-3 sm:gap-4 ${
              fullGrid ? "auto-rows-[170px] grid-cols-2 sm:auto-rows-[230px] lg:grid-cols-4" : "auto-rows-[230px] grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
            }`}
          >
            {shown.map((pet, i) => {
              const isSaved = saved.includes(pet.id);
              return (
                <article
                  key={pet.id}
                  className={`settle group relative overflow-hidden rounded-3xl bg-black/5 shadow-sm transition-[box-shadow,transform] duration-500 ease-out-soft hover:-translate-y-1 hover:shadow-xl hover:shadow-black/15 ${
                    fullGrid ? pet.tile : ""
                  }`}
                  style={{ animationDelay: `${i * 70}ms` }}
                >
                  <Image
                    src={pet.src}
                    alt={pet.alt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                  <button
                    type="button"
                    onClick={() => toggleSave(pet.id)}
                    aria-pressed={isSaved}
                    aria-label={isSaved ? `Remove ${pet.name} from saved` : `Save ${pet.name}`}
                    className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-md backdrop-blur transition-transform duration-300 hover:scale-110"
                  >
                    <Heart key={isSaved ? "on" : "off"} className={`h-5 w-5 ${isSaved ? "pop fill-rose-500 text-rose-500" : "text-foreground"}`} />
                  </button>

                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <p className="font-display text-lg font-bold leading-tight text-white sm:text-xl">{pet.name}</p>
                    <p className="mt-0.5 text-sm text-white/80">
                      {pet.breed} · {pet.age}
                    </p>
                    <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-out-soft sm:group-hover:grid-rows-[1fr] sm:group-focus-within:grid-rows-[1fr]">
                      <div className="overflow-hidden">
                        <p className="mt-2 hidden items-center gap-1 text-sm text-white/80 sm:flex">
                          <MapPin className="h-3.5 w-3.5" aria-hidden /> Brgy. {pet.barangay}, {pet.place}
                        </p>
                        <p className="mt-1 hidden text-sm font-medium text-white sm:block">{pet.traits.join(" · ")}</p>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}

            {fullGrid && (
              <a
                href="#process"
                className="settle group col-span-2 flex flex-col justify-between rounded-3xl bg-accent p-6 transition-[transform,box-shadow] duration-500 ease-out-soft hover:-translate-y-1 hover:shadow-xl hover:shadow-amber-900/20 sm:p-7"
                style={{ animationDelay: `${shown.length * 70}ms` }}
              >
                <p className="font-display text-2xl font-bold leading-tight tracking-[-0.01em] sm:text-3xl">
                  Found one you like? Here’s how adoption works.
                </p>
                <span className="mt-4 inline-flex items-center gap-2 font-semibold">
                  See the six steps
                  <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden />
                </span>
              </a>
            )}
          </div>
        )}
      </section>
    </>
  );
}
