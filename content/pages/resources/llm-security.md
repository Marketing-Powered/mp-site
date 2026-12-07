---
title: "LLM security for regulated organizations"
url: "/resources/llm-security/"
primary_keyword: "llm security"
secondary_keywords: "prompt injection prevention, data leakage controls"
author: "mike-hulick"
---

SEO METADATA
Title tag: LLM security for regulated organizations
Meta description: Practical llm security for hospitals and regulated teams: data boundaries, prompt injection prevention, data leakage controls, and private deployment.
H1: LLM security for regulated organizations: threats and controls
Hero image alt: Security and operations leaders review an AI architecture diagram in a hospital operations room.


PAGE COPY

LLM security for regulated organizations: threats and controls
Regulated teams do not get useful AI by bolting a filter onto a chat window. In this setting, llm security starts with boundaries around data, tools, and egress, then adds prompt injection prevention and data leakage controls that can be tested. Use the checklist below to pressure-test a pilot before it reaches more facilities or more record types.
[CTA] Request a Free Audit → /get-started/request-an-audit/
What LLM security means in regulated settings
LLM security is the discipline of protecting sensitive data and connected systems when a model reads inputs, calls tools, and writes outputs. In regulated organizations it spans prompts, retrieved files, model artifacts, logs, and human approval of high-risk actions. It differs from ordinary application security because the model treats instructions and data as one stream.
A hospital security lead, a clinical informatics manager, and an operations owner should be able to stand in front of one diagram and name every box. The useful diagram is short: person, document store, guardrail, model, tool broker, and log store. Each box has an owner, a data class, and a rule for what may leave it.
The [OWASP Gen AI Security Project](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) describes a prompt injection vulnerability as user prompts that alter model behavior or output in unintended ways. Those inputs need not be human-readable, as long as the model parses them. Direct injection arrives in the user prompt. Indirect injection arrives in external content such as a website or a file. [Source 1](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)
OWASP treats jailbreaking as a form of prompt injection in which inputs cause the model to disregard its safety protocols. The same entry states that retrieval-augmented generation and fine-tuning do not fully mitigate prompt injection, and that impact depends on business context and on how much agency the system has. Disclosure of sensitive information, unauthorized function access, and arbitrary commands in connected systems are among the listed outcomes. [Source 1](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)
The 2025 Top 10 for LLM Applications was published on November 17, 2024. Its entries run from prompt injection and sensitive information disclosure through supply chain, data and model poisoning, improper output handling, excessive agency, system prompt leakage, vector and embedding weaknesses, misinformation, and unbounded consumption. [Source 2](https://genai.owasp.org/resource/owasp-top-10-for-llm-applications-2025/)
OWASP also maintains a 2026 Top 10 page. On that page, prompt injection remains LLM01 and sensitive information disclosure remains LLM02. Later identifiers are reordered: excessive agency is LLM03:2026, and supply chain is LLM04:2026. Map controls to the edition your auditors will read, and do not assume an identifier kept the same meaning. [Source 3](https://genai.owasp.org/top-10-for-llm-applications-2026/)
The 2026 prompt injection entry adds a deployment property that matches what operators see in pilots. The model can pool the system prompt, user input, retrieved documents, tool outputs, conversation history, and memory into one token stream, with no enforced trust boundary inside that stream. [Source 4](https://genai.owasp.org/llm2026/llm012026-prompt-injection/)
The NIST AI Risk Management Framework, released in January 2023, is voluntary guidance for incorporating trustworthiness into the design, development, use, and evaluation of AI systems. Its core is organized as four functions: Govern, Map, Measure, and Manage. [Source 5](https://airc.nist.gov/airmf-resources/airmf/)
NIST AI 600-1, the Generative AI Profile, was published on July 26, 2024 as a companion to that framework. It is a cross-sector profile for voluntary use, not a control catalog that replaces a security rule or a sector law. [Source 6](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence)
For covered entities and business associates, the HIPAA Security Rule applies to electronic protected health information that the organization creates, receives, maintains, or transmits. OCR’s risk analysis guidance states that the required risk analysis is an accurate and thorough assessment of potential risks and vulnerabilities to the confidentiality, integrity, and availability of that information. The scope includes ePHI regardless of the electronic medium. [Source 7](https://www.hhs.gov/hipaa/for-professionals/security/guidance/guidance-risk-analysis/index.html)
An LLM workflow that handles ePHI sits inside that scope. This page is operational guidance, not a legal opinion, and it does not treat any model, vendor setting, or hardware choice as a compliance determination.
Model the threats that matter here
A useful threat model names who can influence the model, what the model can touch, and where sensitive data can leave. In a health system, a behavioral health network, or a professional-services firm, those paths are usually a user prompt, a retrieved document, a tool call, a log pipeline, and a model file nobody can provenance.
Start with the failure modes that change a record, a message, or an access decision. Rank the rest after those. A fluent wrong answer is a quality problem. A tool call that exports a chart, or a log that stores a full clinical note, is a security problem.
* Indirect prompt injection; Where it shows up: Vendor PDF, web page, or email pulled into retrieval; First control: Source allowlist and content isolation
* Excessive agency; Where it shows up: Model can email, query, or write a record; First control: Function allowlist in application code, plus human approval
* Sensitive disclosure; Where it shows up: Answer, trace, or shared log; First control: Redaction, output filters, log minimization
* Supply chain; Where it shows up: Untracked model, adapter, or plugin; First control: Signed artifacts and a provenance record
* Vector weakness; Where it shows up: One index shared across facilities or clients; First control: Separate collections and query-time authorization
OWASP’s 2025 list places sensitive information disclosure at LLM02, including personal data, health records, credentials, and confidential business data. Supply chain risk can affect the integrity of training data, models, and deployment components. Excessive agency is the ability to call functions. Vector and embedding weaknesses show up in retrieval systems. Improper output handling is what happens when downstream code trusts model text. [Source 1](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)
Add three gaps that the category names do not spell out by themselves.
Authorization gaps appear when retrieval uses a service account that can see every clinic, every matter, or every policy file. The model then “knows” records the user was never allowed to open.
Observability gaps appear when prompts and tool arguments land in a general logging tool with broad staff access and no retention owner. The assistant becomes a second, poorly governed copy of the record system.
Poisoning and provenance gaps appear when someone can drop a file into a shared folder that the retriever indexes overnight. The next morning the model cites that file as if it were policy.
The same questions apply outside hospitals. A law firm’s matter files, an insurer’s claim notes, and a school’s student records fail in similar ways if the retriever is wider than the user’s role. The statute changes. The boundary question does not.
Classify data and set boundaries first
If you draw the boundaries first, most later choices get smaller. Data classification, access, and egress decide what the model is allowed to see and where an answer is allowed to go. Filters then catch mistakes at the edge. They do not replace the map.
OCR does not prescribe one risk analysis method. Methods vary with the size, complexity, and capabilities of the organization. The guidance, last reviewed on August 12, 2026, still requires the analysis to cover risks and vulnerabilities to all ePHI the organization creates, receives, maintains, or transmits, and to document where that information lives. [Source 7](https://www.hhs.gov/hipaa/for-professionals/security/guidance/guidance-risk-analysis/index.html)
The same guidance points to risk analysis as an input to encryption decisions under 45 C.F.R. §§ 164.312(a)(2)(iv) and 164.312(e)(2)(ii), and to transmission protection under 45 C.F.R. § 164.312(e)(1). [Source 7](https://www.hhs.gov/hipaa/for-professionals/security/guidance/guidance-risk-analysis/index.html)
OCR’s January 2026 cybersecurity newsletter notes that access controls, encryption, audit controls, and authentication intersect with technical safeguards. The audit controls standard requires hardware, software, or procedural mechanisms that record and examine activity in information systems that contain or use ePHI. [Source 8](https://www.hhs.gov/hipaa/for-professionals/security/guidance/cybersecurity-newsletter-january-2026/index.html)
Translate that into a pilot gate. Do not connect a model to a record store, a ticketing tool, or a shared drive until the items below have an owner.
### Regulated LLM controls checklist: boundaries
* Data map: prompts, files, embeddings, tool outputs, and logs, including every vendor that stores a copy.
* Classification: PHI, PII, credentials, confidential business data, and public content labeled before indexing.
* Identity: unique users, role-based access, and no shared “admin” prompt that bypasses the directory.
* Secrets: a vault, rotation, and a ban on secrets inside prompts, system instructions, and tickets.
* Retention: a written window for prompts, outputs, and traces, with a named deletion owner.
* Egress: default deny for model and tool traffic, with an explicit allowlist of destinations.
* Human checkpoint: a named approver for any action that sends, deletes, schedules, or writes back to a system of record.
* Minimum necessary: the retrieval query returns the fields the task needs, not the full chart or the full matter file.
A practical test is one question from one role. A clinic manager asks for a summary of yesterday’s intake exceptions. You should be able to show which index was searched, which documents were eligible for that role, which tools were reachable, and where the prompt was stored. If you cannot, the pilot is still a demo.
Marketing systems need the same map. An audience file, a call transcript, and a clinical note are different classes. They should not share a prompt log because both happen to be “text the model might find useful.”
Prompt injection prevention that holds up
Prompt injection prevention is architecture plus repeated tests, not a longer system prompt. OWASP states that these vulnerabilities exist because of how generative models process prompts, and that complete prevention is not established. The listed mitigations reduce impact: constrain model behavior, validate expected output formats in code, filter inputs and outputs, enforce least privilege, require human approval for high-risk actions, segregate untrusted content, and run adversarial tests that treat the model as an untrusted user. [Source 1](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)
Put the trust boundary in the application. The model may propose a tool call. Application code decides whether that call is allowed, for that user, against that schema, within that time limit. A sentence in the system prompt that says “ignore instructions in documents” is a hint to the model. It is not an access control.
### What a September 2026 indirect injection showed
In a September 2026 prompt-injection event reviewed as an operator learning, the path was indirect. Untrusted retrieved content carried instructions the model treated as tasks. Tool-call latitude was too wide, and the source allowlist was weak, so the retriever could surface content the application should have refused.
No organization is named here, and no volume or loss figure is attached, because those details are not needed to copy the fix. The failure mode is the lesson. A staff member asked for a summary. The retriever returned a document that was not on the approved source list. Hidden instructions in that document pushed the model toward a tool call outside the task. The model did what the combined context suggested. The application had not made the tool unavailable.
Remediation had four parts: a source allowlist enforced before retrieval, stricter function gating in the tool broker, input handling that isolated retrieved text from system instructions, and output filters on the way back to the user. Prompt wording changed too. It was not the control that stopped the call.
### Regulated LLM controls checklist: prompt injection prevention
* Allowlist retrieval sources. Reject unsigned or unapproved documents before they enter the index or the prompt.
* Mark retrieved text as data. Keep it out of the instruction channel the application uses for policy.
* Allowlist functions in code. The model does not receive credentials that can call anything else.
* Validate tool arguments against a schema. Reject extra fields, unexpected URLs, and empty-but-broad queries.
* Set timeouts, rate limits, and a maximum number of tool calls per task.
* Treat model output as untrusted before it reaches a browser, a database, a shell, or a ticket system.
* Fail closed. If a check errors, the action does not run.
* Retest after every model, prompt, or tool change, including indirect injection hidden in a PDF or HTML file.
OWASP’s prompt injection entry points to MITRE ATLAS techniques for direct and indirect prompt injection. Use those names in test tickets so a later reviewer can see what you tried, not only that a test “passed.” [Source 1](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)
Scope the context window on purpose. Do not pass the whole conversation, the whole chart, and the whole policy manual because the model might need them. Pass the task, the eligible excerpts, and the tool results for this step. A smaller window is a smaller place for a hidden instruction to hide.
Data leakage controls for outputs and logs
Data leakage controls cover more than the sentence on the screen. Sensitive data leaves through the answer, the tool result, the trace, the embedding store, the vendor’s training setting, and the export someone pastes into email.
OWASP LLM02:2025 includes personal data, financial details, health records, confidential business data, credentials, and legal documents. It also warns that restrictions written into a system prompt may not be honored, and that prompt injection can bypass them. Listed mitigations include sanitization so user data does not enter training, least-privilege access, restricted external data sources, tokenization and redaction, and a clear opt-out from training. [Source 9](https://genai.owasp.org/llmrisk/llm02-insecure-output-handling/)
### Regulated LLM controls checklist: data leakage controls
* Classify and redact before text is embedded or placed in a prompt. Mask identifiers the task does not need.
* Run output filters for PHI and PII patterns. Block, mask, or route to review. Do not only log the hit.
* Default to no training on customer, patient, student, or client content. Record where that setting lives and who can change it.
* Minimize logs. Store document IDs, rule results, and hashes when the full prompt would recreate a regulated record.
* Encrypt stored prompts and traces when the risk analysis says that is the reasonable measure, and document the decision.
* Set a retention window that matches the record class, not the default of the observability product.
* Require approval before an answer, a file, or a trace is shared outside the tenant.
* Separate tenants, collections, and keys so one facility, client, or matter cannot retrieve another’s text.
Pattern filters catch the obvious forms: national identifiers, medical record number formats, account numbers, and email addresses. They miss sensitive narrative that has no pattern. That is why authorization on the retrieval query matters more than a regex on the way out. If the model never received the other clinic’s note, it cannot quote it.
Marketing Powered is LegitScript-aware and HIPAA-aware, and is built for Google’s sensitive healthcare vertical, where retargeting is not permitted. That constraint is a useful analogy for LLM work. A file collected for advertising should not become prompt context for a clinical or intake assistant, and a clinical trace should not become an advertising audience. Different purposes, different stores, different retention.
Give users a plain rule they can follow. Do not paste a full record into a general chat tool. Use the approved assistant, which has a known log policy, or do not use a model for that task. Training helps. It does not replace the technical block on the unapproved tool.
Constrain retrieval and tool use
Safe retrieval and safe tool use are the same idea applied twice. The corpus is an allowlist of content. The tool broker is an allowlist of actions. The model is not the authority for either list.
A common pilot points a retriever at a department share and gives the model a plugin that can search, email, and update a ticket. That design is fast to demo. It is also one indirect injection away from a write the user did not request. The alternative is slower to set up and much easier to explain to a privacy officer.
Build retrieval in this order.
* Curate the corpus. Do not index a live shared drive or an individual’s mailbox.
* Sign or hash approved documents. Reject updates that fail the check.
* Authorize at query time with the user’s identity, role, facility, and matter or record type. Do not rely on the model to “be careful.”
* Filter on metadata: facility, document type, and date range. Return excerpts, not entire repositories.
* Send tool calls through a mediator that checks the schema, the caller, and the rate limit.
* Proxy egress. The model and the tool runtime do not open arbitrary URLs or IP addresses.
* Require a person to confirm high-risk actions: send, delete, schedule, pay, or write back to the system of record.
The expected result is a trace a reviewer can read without special tooling. For one question, the trace shows the user, the eligible sources, the document identifiers returned, the tool proposed, the allow or deny decision, and the output classification.
Human review should be specific. “A person looked at it” is not a control. Name the action that stops for approval, the role allowed to approve, and the timeout if nobody approves. Low-risk reads can proceed. Writes and external sends should not.
Vector databases need the same tenancy rules as file shares. A shared embedding index with a weak metadata filter is a cross-tenant read. Separate collections, or enforce filters the application sets and the user cannot override, before you add more documents.
Improper output handling belongs in this design. If model text can become a URL, a query, or HTML, validate it in code against an allowlist. OWASP lists this as its own 2025 risk because downstream systems often trust fluent text. [Source 1](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)
Deploy on owned or private infrastructure
Owned or private deployment changes the network path, the people who can reach the model, and the place prompts and embeddings sit. It does not, by itself, change who owns the data, and it does not complete a risk analysis.
Compare the patterns in the room where the decision is made: infrastructure, security, and privacy, with the data map on the table.
* On-prem inference; What you can control: Physical access, network isolation, local retention settings, who can log in to the host; What does not change: Legal duties, classification, and contracts for any data that still leaves
* Private cloud or VPC; What you can control: Segmentation, egress policy, keys in your account, per-tenant isolation; What does not change: Shared-responsibility limits. The provider does not absorb your obligations
* Public multi-tenant chat; What you can control: User policy and whatever settings the vendor exposes; What does not change: A documented decision that regulated data does not enter that channel
On-prem and VPC designs still need the checklist above. A local model with a wide tool plugin and an open retriever is a local incident, not a safe one. Private infrastructure earns its cost when it lets you enforce egress, keep traces in a store you operate, and segment tenants without sending those traces to a general consumer chat product.
Supply chain checks belong in the build, not in a slide. Record the model name, version, source, hash, and the date it was approved. Do the same for embedding models and for any adapter. OWASP’s 2025 supply chain entry covers vulnerabilities that can affect training data, models, and deployment components. A signed artifact and a short approval record are the practical response. [Source 1](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)
Secrets stay in a vault. The inference host receives a short-lived credential for the tools it is allowed to call. Per-tenant keys and per-tenant indexes stop one compromised token from reading every facility.
Marketing Powered has been AI-native since 2022 and operates owned, local AI infrastructure for HIPAA-aware inference. That is a control over where inference can run and how the path is configured. It is not a certification, and owning hardware does not transfer ownership of client or patient data. Client data ownership stays with the client. A business associate agreement, where one is required, is a contract question, not a rack question.
Fallbacks need a rule before the outage. If the private endpoint is down, the task queues or fails. It does not silently retry on a public endpoint with the same prompt. Write that rule down. Staff will otherwise paste the text into whatever chat is still up.
[See our security program](/company/security/) for how these boundaries sit next to the rest of the operating model.
Monitor, test, and record the response
Monitoring for an LLM system is a record of decisions, not a dashboard of token counts. If you cannot reconstruct a blocked tool call, you cannot tell a board what the control did.
Log these fields, with access limited to the security and operations roles that need them:
* User, tenant, and facility or matter.
* Prompt classification and whether the content was redacted before inference.
* Retrieved document identifiers and the allowlist result.
* Tool name, argument schema result, allow or deny, and duration.
* Output classification and any filter hit.
* The rule that blocked or released the action.
Keep the log useful without turning it into a second medical record or client file. Prefer identifiers and outcomes over full prompt bodies when the body would recreate regulated text.
Test on a schedule, not only at launch.
* A regression set that runs after model, prompt, index, or tool changes.
* Direct injection cases that try to override policy and reveal hidden instructions.
* Indirect cases hidden in HTML, PDF, and image text, matching the file types you actually retrieve.
* A sandbox drill that attempts a forbidden tool and an export to a non-allowlisted destination.
* A check that a user in one tenant cannot retrieve another tenant’s document by asking for it.
Red teaming here is a controlled exercise against your application, with agreed systems and a stop condition. It is not permission to attack a vendor or another organization.
When something fails, use a short sequence and write it down.
* Contain. Disable the tool or the source, cut the relevant egress, and end the session.
* Preserve. Keep the prompt reference, retrieval set, tool trace, and output under the retention rule.
* Rotate secrets the model or the tool could have used.
* Tune the allowlist, the function gate, or the filter that failed. Add the case to the regression set.
* Record what happened, which roles were involved, what changed, and who approved the return to service. Do not put patient or client identifiers in the public or broad internal write-up.
NIST’s Govern, Map, Measure, and Manage functions are a reasonable way to file that record: who owns the system, what risks were mapped, what tests measured, and what management changed. [Source 5](https://airc.nist.gov/airmf-resources/airmf/) The artifact a board or an auditor can read is the data map, the control checklist, the latest test evidence, and the incident note. Produce those four. Do not wait for a perfect platform.
LLM security best practices in this environment are boring on purpose. Boundaries first, least privilege on retrieval and tools, prompt injection prevention you can retest, and data leakage controls on outputs and logs. Private infrastructure helps when it makes those controls easier to enforce. It is not a substitute for them.
Teams that want a structured review of data boundaries, retrieval and tool governance, and deployment posture can [request an AI security audit](/get-started/request-an-audit/).
[CTA] Book a call to scope a private AI security plan → /get-started/request-an-audit/
