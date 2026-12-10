/**
 * Barangays of every Laguna city and municipality, keyed by location slug.
 * Source: PSA Philippine Standard Geographic Code (via psgc.gitlab.io), 681 barangays.
 * Kept out of laguna.ts so the client bundle doesn't carry the whole list; the picker fetches it from the API.
 */
import data from "./laguna-barangays.json";
import { normalize } from "./laguna";

export type Barangay = { slug: string; name: string };

const toSlug = (name: string) => normalize(name).replace(/ /g, "-");

const byCity: Record<string, Barangay[]> = Object.fromEntries(
  Object.entries(data as Record<string, string[]>).map(([city, names]) => [city, names.map((name) => ({ slug: toSlug(name), name }))]),
);

/** All barangays of a Laguna location, or undefined if the slug isn't one. */
export function barangaysOf(citySlug: string) {
  return byCity[citySlug];
}

/** Look up one barangay inside a city by slug or name. */
export function findBarangay(citySlug: string | undefined, input: string | undefined | null) {
  if (!citySlug || !input) return undefined;
  const key = toSlug(input);
  return byCity[citySlug]?.find((b) => b.slug === key);
}

/** Names that start with the query (or have a word that does) first, then names that contain it. */
export function searchBarangays(citySlug: string, query: string) {
  const list = byCity[citySlug] ?? [];
  const q = normalize(query);
  if (!q) return list;
  const starts: Barangay[] = [];
  const contains: Barangay[] = [];
  for (const b of list) {
    const n = normalize(b.name);
    if (n.startsWith(q) || n.split(" ").some((w) => w.startsWith(q))) starts.push(b);
    else if (n.includes(q)) contains.push(b);
  }
  return [...starts, ...contains];
}
