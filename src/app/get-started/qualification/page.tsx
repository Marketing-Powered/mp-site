import MarkdownPage from "@/components/site/MarkdownPage";
import { LeadForm } from "@/components/site/Forms";
import { pageMetadata } from "@/lib/pages";
import { LEAD_FORMS } from "@/lib/leadForms";

const FILE = "get-started/qualification.md";
export const metadata = pageMetadata(FILE);

export default function Page() {
  return (
    <MarkdownPage file={FILE} kicker="Get Started" hideCta formFirst={{ id: "qualification-form", ctaText: "Check My Fit" }}>
      {/* shared with the popup lead modal — see src/lib/leadForms.ts */}
      <LeadForm {...LEAD_FORMS.qualification} formId="qualification-form" />
    </MarkdownPage>
  );
}
