import { createHash, timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";

const TAG = /^content:[A-Za-z]+$/;

/** Constant-time string compare (hashing first so different lengths don't short-circuit). */
function safeEqual(a: string, b: string) {
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
}

/**
 * Called by the backend after an admin edit: POST { tag: "content:<collection>" } with the
 * `x-revalidate-secret` header. Expires the tagged "use cache" entries immediately ({ expire: 0 }), so the next
 * visit renders fresh content instead of being served the stale copy once.
 */
export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret) return Response.json({ error: "Revalidation is not configured" }, { status: 503 });

  const given = request.headers.get("x-revalidate-secret") ?? "";
  if (!safeEqual(given, secret)) return Response.json({ error: "Unauthorized" }, { status: 401 });

  let tag: unknown;
  try {
    ({ tag } = (await request.json()) as { tag?: unknown });
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }
  if (typeof tag !== "string" || !TAG.test(tag)) {
    return Response.json({ error: "Invalid tag" }, { status: 400 });
  }

  revalidateTag(tag, { expire: 0 });
  return Response.json({ revalidated: true, tag });
}
