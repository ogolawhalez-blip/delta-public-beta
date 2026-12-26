// This public build does not expose operational diagnostics.
export const dynamic = "force-dynamic";

function unavailable() {
  return new Response(null, {
    status: 404,
    headers: {
      "Cache-Control": "private, no-store, max-age=0",
      "CDN-Cache-Control": "no-store",
      "Vercel-CDN-Cache-Control": "no-store",
    },
  });
}

export { unavailable as GET, unavailable as HEAD };
