---
title: "SOC 2 for AI Platforms: What It Covers"
url: "/resources/soc-2-for-ai-platforms/"
primary_keyword: "soc 2 ai platform"
author: "mike-hulick"
---

SEO METADATA
Title tag: SOC 2 for AI Platforms: What It Covers
Meta description: See what SOC 2 covers for AI platforms, where its scope stops, and how to assess data, model, vendor, and legal risk.
H1: SOC 2 and AI Platforms: What It Covers and What It Does Not
Hero image alt: IT and compliance leaders reviewing AI platform architecture diagrams in a regulated setting conference room.


PAGE COPY

SOC 2 and AI Platforms: What It Covers and What It Does Not
A soc 2 ai platform review should start with one question: what system did the report actually examine? SOC 2 can provide useful control evidence, but it does not answer every question about data use, model behavior, subcontractors, or legal duties.
[CTA] Request a Free Audit → /get-started/request-an-audit
SOC 2 starts with system boundaries
A SOC 2 report evaluates controls for a defined service organization system against selected Trust Services Criteria: security, availability, processing integrity, confidentiality, and privacy. It is an independent attestation over the system described by management, not a regulator’s approval of an entire product or vendor. [AICPA SOC Suite of Services](https://www.aicpa-cima.com/resources/landing/system-and-organization-controls-soc-suite-of-services)
For an AI platform, the system description matters as much as the auditor’s opinion. AICPA description criteria call for management to explain the system’s infrastructure, software, people, procedures, and data. The report therefore has a boundary. It can cover a hosted application, its prompt-processing service, a storage layer, and stated access controls. It may not cover every tool, model endpoint, support process, or customer configuration connected to the product. [AICPA 2018 Description Criteria](https://assets.ctfassets.net/rb9cdnjh59cm/1vCduR1U2OnhIvFFaDBjMv/836050054707e9afb65adeb30d2e95d8/92317096_dc_section_200_clean_version.pdf)
A useful review puts three documents side by side:
* The current SOC 2 report
* A production data-flow diagram
* The contract, including data-processing and subprocessor terms
The report tells you how stated controls were assessed. The diagram identifies where data moves. The contract defines permitted uses and responsibilities. A security page alone cannot replace that review.
What SOC 2 leaves for you
SOC 2 can include controls related to data handling, but it does not automatically settle how an AI vendor may retain, train on, transfer, or delete your content. Those details must be clear in the system description, product settings, data terms, and any agreements that govern the relationship.
Ask the vendor to answer these questions against a real production workflow:
* Which data classes enter the platform?
* Where are prompts, files, embeddings, outputs, and logs processed or stored?
* Can customer content be used for model training, fine-tuning, evaluation, or product improvement?
* Which settings control retention, deletion, logging, and administrator access?
* What external services receive copies of content or metadata?
* What records can the vendor provide after an incident, deletion request, or access review?
This is where buyers often confuse encryption with containment. A platform can encrypt data and still send content to another region, a model provider, an observability service, or a support system. The important issue is not whether a vendor has one control. It is whether the full data path matches your organization’s policy and contract terms.
Model behavior also requires a separate review. SOC 2 criteria assess controls over information and systems. They do not independently establish that an AI model is appropriate for a particular regulated decision, retrieval task, or workflow. NIST describes its AI Risk Management Framework as voluntary guidance for incorporating trustworthiness considerations into the design, development, use, and evaluation of AI systems. [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
Type I versus Type II evidence
Type I and Type II reports answer different questions. A Type I report addresses control design at a stated point in time. A Type II report covers a stated period and includes an opinion on operating effectiveness, plus the auditor’s tests and results. [AICPA Trust Services Criteria](https://assets.ctfassets.net/rb9cdnjh59cm/2sK6Ih6dzy6t7aU6RQvoeD/d97a2a14609e74a1af1ce9ab0b142b69/92317096_trust_services_criteria_red-lined_version.pdf)
* What period is covered?; Type I: A stated date; Type II: A stated period
* Is control design assessed?; Type I: Yes; Type II: Yes
* Is operating effectiveness assessed?; Type I: No; Type II: Yes
* Are control tests and results included?; Type I: No; Type II: Yes
* What does it provide?; Type I: Evidence that a control set was designed; Type II: Evidence that controls operated during the review period
For an AI platform handling regulated or sensitive information, Type II is usually more useful because buyers can review the period, tests, exceptions, and management responses. That does not make Type I irrelevant. It may be appropriate for an early-stage vendor or a limited pilot where data is restricted and the buyer has additional safeguards in place.
Read the report end date against the intended deployment date. If the report period ended months ago, ask whether the vendor changed its model host, logging service, storage provider, region, or access model afterward. Material architecture changes can alter the relevance of older evidence.
Follow every subservice organization
An AI workflow often involves more than the application vendor. One request may pass through the application, a model host, vector database, file store, identity provider, telemetry tool, and cloud infrastructure. Each dependency may affect data handling, availability, access, or incident response.
AICPA criteria allow two ways to address a subservice organization. Under the inclusive method, relevant components and controls at that party are included in the system description and examination. Under the carve-out method, the subservice organization’s components are excluded from the described system, while the report identifies the nature of its services, applicable criteria, and assumed complementary subservice organization controls. [AICPA 2018 Description Criteria](https://assets.ctfassets.net/rb9cdnjh59cm/1vCduR1U2OnhIvFFaDBjMv/836050054707e9afb65adeb30d2e95d8/92317096_dc_section_200_clean_version.pdf)
That distinction changes the buyer’s work.
If a model provider or cloud provider is carved out, request its evidence separately where appropriate. Then confirm how the primary vendor monitors that dependency. The Trust Services Criteria state that an organization assesses and manages risks associated with vendors and business partners. [AICPA Trust Services Criteria](https://assets.ctfassets.net/rb9cdnjh59cm/2sK6Ih6dzy6t7aU6RQvoeD/d97a2a14609e74a1af1ce9ab0b142b69/92317096_trust_services_criteria_red-lined_version.pdf)
Use a dependency register with four columns:
* Model provider; Data or service received: Prompts, outputs, tokens; SOC 2 treatment: Inclusive or carve-out; Evidence still needed: Data terms and report
* Storage provider; Data or service received: Files, embeddings, backups; SOC 2 treatment: Inclusive or carve-out; Evidence still needed: Region and retention terms
* Observability tool; Data or service received: Logs, traces, metadata; SOC 2 treatment: Inclusive or carve-out; Evidence still needed: Access and deletion controls
* Identity provider; Data or service received: User identity and access events; SOC 2 treatment: Inclusive or carve-out; Evidence still needed: Configuration ownership
Do not treat an unnamed dependency as harmless. It may be inside the examined boundary, outside it, or simply missing from the material you received. Get a direct answer.
SOC 2 is not legal alignment
SOC 2 can support vendor diligence, but it does not replace privacy, security, procurement, or sector-specific obligations. A control report, contract, business associate agreement, privacy assessment, and internal policy each address different parts of the risk.
For organizations subject to HIPAA, HHS states that covered entities need satisfactory assurances in the form of a contract or other written arrangement with a business associate when protected health information is involved. HHS also states that business associates must establish agreements with subcontractors before disclosing PHI to them for work performed on behalf of a covered entity. [HHS business associate guidance](https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/business-associates/index.html)
For GDPR-scoped processing, Article 35 requires a data protection impact assessment before processing that is likely to create a high risk to individuals’ rights and freedoms. A SOC 2 privacy category does not replace that assessment. [GDPR, Article 35](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32016R0679)
Keep legal conclusions with counsel. The operational lesson is straightforward: map the applicable rules to the actual data flow, contract chain, retention policy, and user permissions before deployment.
Architecture changes your control burden
SaaS AI and owned, private AI create different operating responsibilities. Neither model removes the need for governance. The choice determines which controls you can inspect directly and which must be supported by vendor evidence.
Cloud providers describe this as shared responsibility. AWS states that it operates infrastructure from the host operating system and virtualization layer to physical facilities, while customers remain responsible for areas such as guest operating systems, application software, configuration, data classification, encryption options, and access permissions depending on the service used. [AWS shared responsibility model](https://docs.aws.amazon.com/wellarchitected/latest/framework/shared-responsibility.html)
* System boundary; Vendor-hosted AI: Vendor defines most of it; Owned, private AI: Your team defines it
* Data path; Vendor-hosted AI: Vendor environment and dependencies; Owned, private AI: Infrastructure and services you select
* Direct evidence; Vendor-hosted AI: Report, contract, settings, exports; Owned, private AI: Access records, logs, keys, change records
* Remaining shared duties; Vendor-hosted AI: Identity, user access, configuration, legal review; Owned, private AI: External APIs, libraries, support tools, legal review
* Common failure; Vendor-hosted AI: A dependency outside the buyer’s review; Owned, private AI: A control that was documented but not operated
Owned infrastructure can reduce reliance on external inference paths, but it does not create isolation by itself. A private deployment that sends prompts to a public API, external logging platform, or unmanaged backup destination still has an external data path.
Marketing Powered operates owned, local AI infrastructure for HIPAA-aware inference. That is an operating approach to controllable inference boundaries, not a certification or a claim that every workload remains local. See our approach to [security and data handling](/company/security/).
Use this AI vendor review checklist
A useful SOC 2 review ends with a written decision, not a folder of PDFs. Bring security, privacy, procurement, and the technical owner into the same review, then assign each open item to a named person.
* Confirm the report type and period. Record whether it is Type I or Type II, the report end date, criteria in scope, auditor, and any exceptions.
* Define the system boundary. Match the report description to the proposed production architecture, including prompts, files, embeddings, outputs, logs, backups, and support access.
* Identify every subservice organization. Mark each as inclusive, carved out, or not addressed in the supplied materials.
* Review customer responsibilities. Find complementary user entity controls and assign ownership for identity, configuration, monitoring, and incident reporting.
* Compare policy to contract. Check that model-training, retention, deletion, regional processing, and subprocessor terms match what the vendor has represented.
* Test administrative evidence. Confirm you can review access, export records, retention settings, and deletion workflows before a production launch.
* Document the decision. State whether the organization can proceed, what conditions remain, and when evidence must be refreshed.
If that review uncovers unclear data paths or missing evidence, [request a readiness audit](/get-started/request-an-audit/).
Controls for owned AI infrastructure
When you operate an AI platform yourself, your organization becomes responsible for producing and maintaining much of the evidence it once requested from a vendor. SOC 2 remains useful for outsourced components, but your own records must show how access, changes, retention, and dependencies are controlled.
Start with the data, not the model name:
* Classify information before it enters an AI workflow.
* Separate production, development, and testing environments.
* Set a written policy for prompt and output logging, access, retention, and deletion.
* Limit who can change system prompts, retrieval sources, tool permissions, and model settings.
* Maintain access reviews, secrets management, change records, and outbound data monitoring.
* Reassess the boundary whenever a new API, storage location, or support tool is added.
* Keep model evaluation and human review proportionate to the use case and decision risk.
The value of private infrastructure is controllability. The trade-off is operational responsibility. Treat the system description, data-flow diagram, contracts, and control records as working documents, not one-time compliance artifacts.
[CTA] Book a security consult → /get-started/request-an-audit
