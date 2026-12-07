import MarkdownPage from "@/components/site/MarkdownPage";
import { pageMetadata } from "@/lib/pages";
import TcoCalculator from "./TcoCalculator";

const FILE = "tools/ai-server-tco-calculator.md";
export const metadata = pageMetadata(FILE);

export default function Page() {
  return (
    <MarkdownPage file={FILE} kicker="Tools" formFirst={{ id: "calculator", ctaText: "Use the calculator" }}>
      <TcoCalculator />
    </MarkdownPage>
  );
}
