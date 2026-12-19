import HubPage from "@/components/site/HubPage";
import { pageMetadata } from "@/lib/pages";
import { LeadForm } from "@/components/site/Forms";
import { LEAD_FORMS } from "@/lib/leadForms";

const FILE = "get-started/index.md";
export const metadata = pageMetadata(FILE);

export default function Page() {
  return (
    <HubPage file={FILE} kicker="Get Started" cardKicker="Choose Your Path" formFirst={{ id: "audit-form", ctaText: "Request a Free Audit" }}>
      <LeadForm {...LEAD_FORMS.audit} formId="audit-form" />
    </HubPage>
  );
}
