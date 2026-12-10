import { barangaysOf, searchBarangays } from "../../../../lib/laguna-barangays";
import { findLocation } from "../../../../lib/laguna";

/**
 * GET /api/locations/calamba/barangays          → every barangay in Calamba
 * GET /api/locations/calamba/barangays?q=real   → matches for "real"
 * 404 for anything that isn't a Laguna city or municipality.
 */
export async function GET(request: Request, { params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  const location = findLocation(city);
  if (!location || !barangaysOf(location.slug)) {
    return Response.json({ error: "Not a city or municipality in Laguna." }, { status: 404 });
  }

  const q = (new URL(request.url).searchParams.get("q") ?? "").slice(0, 60);
  const barangays = searchBarangays(location.slug, q);

  return Response.json(
    { location, query: q, count: barangays.length, total: barangaysOf(location.slug).length, barangays },
    { headers: { "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400" } },
  );
}
