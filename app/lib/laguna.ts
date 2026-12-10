/**
 * Service area: Laguna only. Its 6 component cities and 24 municipalities.
 * Shared by the /api/locations routes and the location picker.
 */
export type LagunaLocation = {
  slug: string;
  name: string;
  type: "City" | "Municipality";
};

export const PROVINCE = "Laguna";

const cities = ["Biñan", "Cabuyao", "Calamba", "San Pablo", "San Pedro", "Santa Rosa"];

const municipalities = [
  "Alaminos", "Bay", "Calauan", "Cavinti", "Famy", "Kalayaan", "Liliw", "Los Baños",
  "Luisiana", "Lumban", "Mabitac", "Magdalena", "Majayjay", "Nagcarlan", "Paete", "Pagsanjan",
  "Pakil", "Pangil", "Pila", "Rizal", "Santa Cruz", "Santa Maria", "Siniloan", "Victoria",
];

/** Lowercase, strip accents (ñ → n), collapse to letters/digits so "Biñan", "binan" and "BIÑAN" all match. */
export function normalize(s: string) {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

const toSlug = (name: string) => normalize(name).replace(/ /g, "-");

export const lagunaLocations: LagunaLocation[] = [
  ...cities.map((name) => ({ slug: toSlug(name), name, type: "City" as const })),
  ...municipalities.map((name) => ({ slug: toSlug(name), name, type: "Municipality" as const })),
].sort((a, b) => a.name.localeCompare(b.name));

/** Look up by slug or by name, accent- and case-insensitive. Anything outside Laguna returns undefined. */
export function findLocation(input: string | undefined | null) {
  if (!input) return undefined;
  const key = normalize(input);
  return lagunaLocations.find((l) => l.slug === toSlug(input) || normalize(l.name) === key);
}

/** Names that start with the query come first, then names that contain it. */
export function searchLocations(query: string, limit = lagunaLocations.length) {
  const q = normalize(query);
  if (!q) return lagunaLocations.slice(0, limit);
  const starts: LagunaLocation[] = [];
  const contains: LagunaLocation[] = [];
  for (const l of lagunaLocations) {
    const n = normalize(l.name);
    if (n.startsWith(q) || n.split(" ").some((w) => w.startsWith(q))) starts.push(l);
    else if (n.includes(q)) contains.push(l);
  }
  return [...starts, ...contains].slice(0, limit);
}
