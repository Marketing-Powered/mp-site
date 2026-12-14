import HubPage from "@/components/site/HubPage";
import { pageMetadata, HUB_CHILDREN, shortTitle, cardBlurb } from "@/lib/pages";

const FILE = "resources/index.md";
export const metadata = pageMetadata(FILE);

export default function Page() {
  const cards = [
    {
      href: "/top-10-open-source-ai-models-of-2026/",
      title: "Top 10 Open-Source AI Models of 2026",
      description: "Compare leading open-weight models by capability, licenses, API economics, and local hardware requirements.",
      tag: "Latest article",
    },
    ...(HUB_CHILDREN[FILE] || []).map((c) => ({
      href: `${c.href}/`,
      title: shortTitle(c.file),
      description: cardBlurb(c.file),
      tag: c.tag,
    })),
  ];
  return <HubPage file={FILE} kicker="Resources" cardKicker="Browse" cards={cards} />;
}
