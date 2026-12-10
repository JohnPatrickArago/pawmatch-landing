import { PROVINCE, searchLocations } from "../../lib/laguna";

/**
 * GET /api/locations            → every city and municipality in Laguna
 * GET /api/locations?q=san      → matches for "san" (accent-insensitive: "binan" finds Biñan)
 * GET /api/locations?q=s&limit=5
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") ?? "").slice(0, 60);
  const rawLimit = Number(searchParams.get("limit"));
  const limit = Number.isFinite(rawLimit) && rawLimit > 0 ? Math.min(Math.floor(rawLimit), 100) : undefined;

  const locations = searchLocations(q, limit);

  return Response.json(
    { province: PROVINCE, query: q, count: locations.length, locations },
    { headers: { "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400" } },
  );
}
