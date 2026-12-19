import { NextRequest } from "next/server";

export const runtime = "nodejs";

/** Keep CSP diagnostics free of full page URLs, queries, and script samples. */
export async function POST(request: NextRequest) {
  const length = Number(request.headers.get("content-length") || 0);
  if (length > 16_384) return new Response(null, { status: 413 });

  try {
    const body = await request.json();
    const report = body?.["csp-report"] || body;
    const rawDirective = String(report?.["effective-directive"] || "");
    const directive = /^[a-z-]{1,80}$/.test(rawDirective) ? rawDirective : "";
    const blocked = String(report?.["blocked-uri"] || "");
    let origin = ["inline", "eval", "data", "blob"].includes(blocked) ? blocked : "other";
    if (/^https?:\/\//i.test(blocked)) origin = new URL(blocked).origin.slice(0, 120);
    if (directive) console.warn("CSP report-only violation", { directive, origin });
  } catch {
    // Malformed browser reports are ignored.
  }

  return new Response(null, { status: 204 });
}
