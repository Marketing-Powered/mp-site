import { HUB_CHILDREN, cardBlurb, shortTitle } from "@/lib/pages";

export const dynamic = "force-static";

export function generateStaticParams() {
  return [{ kind: "resources" }, { kind: "services" }];
}

export async function GET(_request: Request, { params }: { params: Promise<{ kind: string }> }) {
  const { kind } = await params;
  if (kind !== "resources" && kind !== "services") {
    return Response.json({ error: "Unknown hub" }, { status: 404 });
  }
  const cards = (HUB_CHILDREN[`${kind}/index.md`] || []).map((card) => ({
    href: kind === "resources" ? `${card.href}/` : card.href,
    title: shortTitle(card.file),
    description: cardBlurb(card.file),
    tag: card.tag,
  }));
  if (kind === "resources") {
    cards.unshift({
      href: "/top-10-open-source-ai-models-of-2026/",
      title: "Top 10 Open-Source AI Models of 2026",
      description: "Compare leading open-weight models by capability, licenses, API economics, and local hardware requirements.",
      tag: "Latest article",
    });
  }
  return Response.json(cards, { headers: { "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400" } });
}
