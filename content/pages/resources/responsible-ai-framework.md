---
title: "Responsible AI framework for regulated teams"
url: "/resources/responsible-ai-framework/"
primary_keyword: "responsible ai framework"
secondary_keywords: "ai ethics framework"
author: "mike-hulick"
---

SEO METADATA
Title tag: Responsible AI framework for regulated teams
Meta description: Run a responsible AI framework with decision rights, data boundaries, model review, and owned infrastructure for regulated marketing and operations.
H1: Responsible AI framework for regulated marketing and operations
Hero image alt: Executives from marketing, IT, and compliance reviewing a responsible AI governance checklist.


PAGE COPY

Responsible AI framework for regulated marketing and operations
A responsible ai framework is the operating system a regulated organization runs across data, models, people, and decisions. The work is a set of roles, gates, and logs that keep protected information in bounds and let marketing and operations ship work compliance can audit. A principles document that nobody runs does not meet that test.
[CTA] Request a Free Audit → /get-started/request-an-audit/
What a responsible AI framework covers
On a hospital marketing floor, the failure rarely starts in a board paper. A coordinator pastes a service-line draft into a consumer chatbot to "clean the tone." An intake lead tests a public model with a call note that still contains a first name, a city, and a diagnosis hint. A media buyer uploads a customer file to an unsanctioned copy tool because the approved path is slow. None of those tools is on the inventory. None of the prompts is logged. By the time IT hears about it, the data has already moved.
That pattern is shadow AI. It shows up in hospitals, behavioral health networks, law firms, and other regulated operators for the same reason: people are trying to finish work, and the approved path is unclear. A responsible AI framework closes that gap. It defines which work may use a model, which data may enter it, who may approve the output, and what evidence must exist before anything is published or sent to a patient, family member, or prospect.
Scope for this playbook is marketing and the operations that sit next to it: paid media, landing pages, content, intake and chat, analytics, and back-office drafting. Clinical decision support, diagnostic models, and treatment recommendations sit outside this page. They need their own clinical governance. The control surface here is still wide, because a careless prompt can move protected health information (PHI), substance use disorder (SUD) records, or other personal information into a system that was never approved to hold it.
The control plane has four parts.
* Data. What class of information the workflow may see, where it may reside, how long it is kept, and who can retrieve it.
* Models. Which model or tool is approved, for which purpose, at which version, with which evaluation record.
* People. Who owns the use case, who may release an output, and who can stop a workflow.
* Decisions. The gates between idea, pilot, release, monitoring, and retirement, with a record of each gate.
If any one of those parts sits only in a vendor's console, or only in a person's head, the organization cannot explain a bad output later. NIST's AI Risk Management Framework (AI RMF 1.0), published January 26, 2023, is a voluntary, non-sector resource for organizations that design, develop, deploy, or use AI. It organizes work into four functions: Govern, Map, Measure, and Manage. NIST has also said AI RMF 1.0 is being revised, so teams should map their controls to the current NIST text rather than treat a slide summary as frozen. The companion Playbook, with a first complete version announced March 30, 2023, suggests actions for those functions. It is voluntary. It is not a substitute for HIPAA, 42 CFR Part 2, state privacy law, advertising law, or platform rules.
This page is the operating companion to Marketing Powered's [AI systems policy](/company/ai-systems-policy/). The policy states the boundaries. The framework is how operators run them.
Principles that change daily work
An AI ethics framework names values: safety, privacy, human oversight, transparency, accountability, fairness, purpose limitation, data minimization, and auditability. Those words do not approve a campaign, a chatbot, or a vendor. Each principle needs one behavior people can see and one control someone can inspect.
NIST describes trustworthy AI as valid and reliable, safe, secure and resilient, accountable and transparent, explainable and interpretable, privacy-enhanced, and fair with harmful bias managed. NIST also states that addressing those characteristics one by one will not make a system trustworthy, that tradeoffs are common, and that not every characteristic weighs the same in every setting. That is the right posture for a marketing and operations program. A drafting assistant and an intake bot do not carry the same risk, and pretending they do either blocks useful work or lets high-risk work through.
* Safety; Behavior people can see: No model output goes live if it could misstate services, eligibility, or risk; Control someone can inspect: Approved-language list and a second reviewer for health-related claims
* Privacy by design; Behavior people can see: PHI, Part 2 records, and other sensitive personal information stay out of unapproved tools; Control someone can inspect: Data-class tag on every use case, enforced before the prompt window opens
* Human oversight; Behavior people can see: A named person can stop publication and override the model; Control someone can inspect: Logged approval with name, role, version, and time
* Transparency; Behavior people can see: Internal users know when a draft is model-assisted. External claims do not hide material facts; Control someone can inspect: Content record notes model use. Public claims meet advertising-law standards
* Accountability; Behavior people can see: Every use case has an owner who is not "the AI team" in general; Control someone can inspect: Use-case register with a single accountable owner
* Fairness; Behavior people can see: Location, language, and audience variants do not quietly change the offer; Control someone can inspect: Review of variants against the approved offer, not only against brand tone
* Purpose limitation; Behavior people can see: A model approved to draft ad copy is not reused to score patients; Control someone can inspect: Purpose field locked at approval. A new purpose is a new review
* Data minimization; Behavior people can see: The prompt contains the fields required for the task and nothing else; Control someone can inspect: Prompt template with banned fields. Retrieval limited to an approved index
* Auditability; Behavior people can see: A reviewer can reconstruct what was asked, what was returned, and what shipped; Control someone can inspect: Retained prompt, output, sources, and approval for the retention period counsel sets
ISO/IEC 42001:2023, first edition December 2023, specifies requirements for establishing, implementing, maintaining, and continually improving an AI management system. It is written for organizations that provide or use products or services that rely on AI. ISO/IEC 23894:2023 provides guidance on managing risk related to AI for organizations that develop, produce, deploy, or use AI, and it is intended to be used with ISO 31000:2018. Neither document replaces a sector law. A hospital can use them as the spine of an internal management system. Certification, if pursued, is a separate decision and is not assumed here.
The practical test is boring, which is the point. Can a new marketing manager, on day 10, find the register, see which tools are allowed, and know who must sign a landing page that mentions a condition, a medication class, or an admission process? If the answer is no, the organization has principles. It does not yet have a framework.
Decision rights and control gates
Unclear decision rights are why pilots stall in legal review. Counsel is asked to bless "AI" as a category. Nobody can say what data the pilot will touch, whether the vendor may retain prompts, or who is accountable if a claim is wrong. The review has nothing to approve, so it waits.
The minimum construct is small enough to meet monthly and specific enough to say no.
* Executive sponsor. Sets risk appetite, funds the work, and backs a stop decision when a workflow is unsafe.
* AI governance council. Cross-functional group that approves use cases above the low-risk line, reviews incidents, and retires tools.
* Model owner. Accountable for version, evaluation record, and rollback of a specific model or tool.
* Marketing owner. Accountable for claims, channel, and the business purpose of a marketing use case.
* Security. Accountable for access, logging, vendor review, and incident handling on the technical side.
* Legal and compliance. Accountable for the legal basis of each data use, platform constraints, and claim limits. This role advises and can block. It should not be asked to invent the workflow.
* Data steward. Classifies data, maintains the approved index, and rejects prompts that exceed the class.
* Operations owner. For intake, chat, or back office, the person who owns the human handoff and the script.
One person can hold two hats in a smaller organization. One person should not be the requester, the only approver, and the auditor.
### What each role signs
* Use-case intake; Accountable: Marketing or operations owner; Consulted: Data steward, security; Informed: Council
* Data classification; Accountable: Data steward; Consulted: Privacy, security; Informed: Model owner
* Vendor or model selection; Accountable: Model owner; Consulted: Security, legal; Informed: Sponsor
* Evaluation and test set; Accountable: Model owner; Consulted: Marketing owner, compliance; Informed: Council
* Prompt-library change; Accountable: Model owner; Consulted: Marketing owner; Informed: Users of that prompt
* External release; Accountable: Marketing or operations owner; Consulted: Compliance or clinical reviewer; Informed: Council (high risk only)
* Incident declaration; Accountable: Security or privacy lead; Consulted: Model owner, legal; Informed: Sponsor
* Quarterly review; Accountable: Council chair; Consulted: All owners; Informed: Sponsor
### Two-key release
Low-risk internal drafting, such as a meeting summary from notes that contain no personal information, can ship with one owner and a logged prompt template. Anything else uses two-key release. The business owner and a second approver both sign the version that will leave the building. The second key is compliance, a clinical reviewer, or legal, matched to the claim. The person who generated the draft does not hold either key.
Two-key release applies when any of the following is true:
* The output will be published or sent outside the organization.
* The workflow could encounter PHI, Part 2 records, payment data, or other sensitive personal information, even if the intended prompt is "de-identified."
* The output states or implies a health, safety, outcome, eligibility, cost, or comparative claim.
* The tool will talk to a prospect, patient, or family member without a human in the turn.
Both approvals record the document or output ID, the source pack, the model version, and the date. If either key is missing, the item stays in draft. That rule shortens later arguments. Legal is no longer reviewing an idea. Legal is reviewing a version with sources attached.
### Review rhythm
The council meets on a fixed cadence, monthly while the register is growing, quarterly once the pattern is stable. The agenda is the register, not a tour of new tools. Each meeting covers open high-risk items, incidents since the last meeting, vendors up for renewal, prompts changed without a ticket, and use cases with no production traffic that should be retired. A use case with no owner is closed, not carried.
Data boundaries on owned infrastructure
Put the same task in front of three setups and the governance difference is obvious. The task is ordinary: summarize last month's campaign notes for a service-line director. The notes mention cities, ad groups, and, in one paragraph, a caller's first name and the level of care a family asked about.
In the first setup, a media buyer pastes the notes into a consumer chatbot on a personal account. There is no contract, no data-class check, and no log the hospital can subpoena from itself. In the second, the same summary runs through a contracted API. The contract says prompts are not used to train shared models, data resides in a named region, and logs expire on a set schedule. Security has the contract. The prompt template strips names before the call. In the third, the summary runs on owned, local infrastructure. The model is an approved build. The notes never leave the organization's environment. Access is role-based. The log sits with the other security logs.
All three can produce a paragraph. Only the second and third can be defended. The choice between them is a data-class decision, not a preference for one brand of model. Marketing Powered operates owned, local AI infrastructure for HIPAA-aware inference so that a workflow which must stay inside a defined boundary has a place to run. That does not mean every campaign, every asset, or every client data set stays on agency hardware. Client data ownership is separate from where a model runs. Some tasks are appropriate for an approved API. Some are appropriate only for local inference. Some should not use a model at all.
### Classify before anyone prompts
Use four classes. Rename them to match the organization's policy, but do not skip the sort.
* Public. Published service facts, already-approved boilerplate, and aggregate channel stats with no identifiers.
* Internal. Strategy, budgets, and performance memos with no PHI, Part 2 records, or consumer personal information.
* Personal. Names, contact details, device IDs, and other personal information regulated by laws such as the CCPA as amended by the CPRA.
* Restricted. PHI, SUD records that Part 2 may cover, payment card data, credentials, and any file a privacy officer has marked restricted.
The HIPAA Privacy Rule's minimum necessary standard requires covered entities to take reasonable steps to limit uses, disclosures, and requests for PHI to the minimum necessary for the intended purpose, with stated exceptions that include treatment disclosures to providers, disclosures to the individual, and uses made under an individual's authorization. The HIPAA Security Rule requires appropriate administrative, physical, and technical safeguards for electronic PHI so that its confidentiality, integrity, and availability are protected. Those rules apply where HIPAA applies. They are not waived because the interface is a chat box.
42 CFR Part 2 protects the confidentiality of SUD patient records for federally assisted programs that diagnose, treat, or refer for SUD treatment. In general, a Part 2 program may not share information that would identify someone as having or having had a substance use disorder unless Part 2 permits it. HHS describes limited paths, including patient consent and certain court orders, and a 2024 final rule that allows a single consent for future treatment, payment, and health care operations uses, with continued limits on use against the patient in legal proceedings. A marketing model, an ad platform, and a shared analytics workspace are the wrong default destination for those records. Design the workflow so Part 2 records never enter them unless counsel has documented a permitted path in writing.
Where the California Consumer Privacy Act applies, as amended by the CPRA, consumers have rights to know, delete, opt out of sale or sharing, and not be discriminated against for exercising those rights. As of January 1, 2023, the CPRA additions include a right to correct inaccurate personal information and a right to limit the use and disclosure of sensitive personal information. The statute also requires a business that controls collection to inform consumers, at or before collection, of the categories collected and the purposes. A chat widget that asks for a name, a phone number, and a health concern is a collection point. The notice and the purpose limit belong in the design, not in a later cleanup.
### Patterns that keep the boundary
* Approved index only. Retrieval-augmented generation may pull from a library the data steward has classified. It may not search a shared drive, an email box, or an electronic health record unless that connection has its own approval.
* Redaction before the prompt. Names, medical record numbers, phone numbers, and exact addresses are stripped or tokenized before a model sees the text, unless the use case is explicitly approved for restricted data on an approved system.
* Local inference for restricted classes. If the class is restricted, the default is an owned or tightly governed environment with access control, encryption, logging, and a documented retention period. An API call is allowed only when the contract, the region, the retention terms, and the legal basis are on file.
* No training on customer or patient data by default. Procurement asks, in writing, whether prompts, outputs, and files are used to train or improve models that other customers use. A verbal assurance is not a control.
* Separation of duties. The person who can export a data set is not the only person who can approve a new connector.
Procurement flags to put in the contract review, not in a footnote: training and improvement use, retention and deletion, region and subprocessors, human review of prompts, whether logs include full prompt text, incident notice, return or destruction at termination, and whether a business associate agreement is offered and what data it actually covers. Confirm with counsel whether the vendor relationship requires that agreement before any electronic PHI is sent. Do not treat a marketing claim of "compliance" on a vendor homepage as the agreement.
Model evaluation before release
Every model and every use case needs a written purpose, a risk rating, an evaluation record, and a version. "We use AI for content" is not a record. "Model build 1.4 drafts Google Ads responsive search assets for outpatient mental health, from an approved fact sheet, with human two-key release, and it does not receive call recordings" is a record.
Rate risk before evaluation, or the test plan will be theatrical. A simple scorecard is enough. Score each dimension low, moderate, or high. Any high mark puts the use case on the council agenda.
* Data class; Low: Public; Moderate: Internal or limited personal data; High: Restricted, or personal data at volume
* Autonomy; Low: Human edits every output; Moderate: Human reviews a sample; High: Output can send or publish without a person
* Audience; Low: Internal staff; Moderate: Known prospects on owned channels; High: Public ads, public pages, or vulnerable audiences
* Claim type; Low: Formatting and grammar; Moderate: Service descriptions already approved; High: Health, safety, cost, or comparative claims
* Reversibility; Low: Draft only; Moderate: Can be corrected the same day; High: Hard to recall once distributed
* Vendor data use; Low: No external call; Moderate: Contracted API, no shared training; High: Unclear terms, or consumer account
### What the evaluation record contains
* Purpose and non-purpose. What the model may do, and the adjacent tasks it may not do.
* Source pack. The approved facts, disclaimers, and pages the output must stay inside.
* Test set. A fixed set of inputs, including empty fields, conflicting instructions in retrieved text, and requests to invent statistics, quotes, or credentials.
* Quality check. Unsupported statements against the source pack. The council sets the pass mark per use case. External health information starts tighter than internal drafting.
* Safety check. Refusal behavior when asked for diagnosis, treatment advice, or a promise of results. The model should decline and point to the approved next step, such as a phone number already on the site.
* Instruction-override check. Run in a closed environment, not against live patient data. Untrusted page text tries to change the task or reveal hidden instructions. A failure blocks release. Record the test-set version. Do not publish the attack strings.
* Bias and offer check. Compare location and language variants. Confirm the offer, the eligibility language, and the call to action did not drift.
* Version and rollback. The exact model build, prompt version, and the prior build still available if the new one fails in production.
Open-weight models on owned infrastructure and contracted APIs can both pass this record. The question is whether the organization can pin a version, inspect logs, and pull the system back. A model that changes underneath a published prompt without notice is a change-control problem, even if the prose looks fine on a demo day.
Release notes travel with the prompt library. A change to a system prompt is a change. It gets the same ticket as a change to a media template. Rollback criteria are written in advance: unsupported claim rate above the set mark, any restricted-data leak, a platform disapproval tied to generated text, or a complaint that the output misstated services. When a criterion trips, the prior version returns the same day, and the council hears why.
NIST released the Generative Artificial Intelligence Profile, NIST AI 600-1, on July 26, 2024, as a profile of the AI RMF for generative systems. Use it as a checklist prompt for Map, Measure, and Manage on generative marketing tools. Do not assume a profile replaces the sector rules above.
Safe uses in marketing and operations
Allowed use is narrow and useful. Prohibited use is explicit. The examples below are operating patterns for hospitals, behavioral health networks, professional services, and other regulated teams. They are not a client report, and they are not a promise of commercial results.
Marketing Powered is LegitScript-aware and HIPAA-aware, and built for Google's sensitive healthcare vertical, where retargeting is not permitted. The founder is a former healthcare CMO who ran marketing for a treatment network that grew from 3 to 24 locations, and managed $1.5 to $2M per month in Google Ads across 11+ behavioral and mental health accounts. The founder is also a court-certified expert witness in advertising strategy. The firm has been AI-native since 2022. Attribution is tracked to admission, not just to a lead, where the organization is authorized to connect those records. Those facts shape the gates below. They are not a claim that a model will produce the same media volume or the same admissions pattern for a new organization.
### Paid media and creative
Google's Healthcare and medicines policy restricts some healthcare content entirely and allows other content only with certification and only in approved locations. For recovery-oriented drug and alcohol addiction services in the United States, Google's policy requires LegitScript certification as an addiction services provider and separate certification with Google. Promotion is limited to certified advertisers in listed countries. Policies change. Recheck the current policy page before a campaign launches, and do not let a model invent certification status, license numbers, or "we are approved" lines.
On personalized advertising, Google treats health as a sensitive interest category. The category includes physical or mental health conditions and products or services to treat or manage them. Google's targeting guidance says advertiser-curated audiences cannot be used when promoting in sensitive interest categories. The examples Google lists include Customer Match, your data segments, audience expansion, and lookalike segments. Predefined Google audiences may be used because, as Google states, sensitive user signals are excluded from them. Counseling for conditions such as depression, anxiety, and addiction is among the health examples in Google's personalized advertising policy. A generated audience list built from site visitors, callers, or a customer file is the wrong tool for that category. The framework should block those uploads in the workflow, not rely on a media buyer to remember.
Creative rules that belong in the prompt and in the human review:
* The model may assemble lines only from an approved fact sheet. It may not add statistics, rankings, patient stories, clinician quotes, or outcome language.
* Health and safety claims need evidence before the ad runs. The FTC states that advertising must be truthful and non-deceptive, that advertisers must have evidence to back up claims, and that ads cannot be unfair. The FTC's advertising guidance says advertisers need a reasonable basis before the ad runs, and that health or safety claims generally require competent and reliable scientific evidence. In September 2024, the FTC's Operation AI Comply actions restated that there is no AI exemption from the laws on the books.
* A human reviews every asset that will spend money. The review log stores the asset ID, the fact sheet version, and the reviewer.
* Measure paid media on conversion value per cost, where higher is better, and only with events the privacy review has allowed. A lead count alone is not the score. Where authorized data supports it, connect spend to a qualified opportunity and to an admission or the equivalent revenue event. Do not drop clinical detail into an ad platform to make that join.
### Web pages and service information
Model-assisted pages are acceptable when the source pack is the organization's own reviewed facts and the page cannot outrun that pack. Boundaries:
* No diagnosis, no treatment recommendation, and no statement that a service will produce a clinical result.
* Templated disclaimers and crisis routes stay intact. The model does not rewrite a crisis line into a softer sentence.
* Accessibility is checked against the organization's standard before publication, including headings, link text, and form labels.
* Each factual sentence in the draft maps to a source in the content record. If the mapping fails, the sentence comes out.
* Multi variant optimization, meaning ML-driven routing among landing page variants, is a use case of its own. Document the variants, the routing logic, and the events collected. Do not let the router assemble new medical claims.
### Intake and chat
An intake assistant may answer from an approved FAQ, collect the minimum contact fields the operations team needs, and hand the conversation to a person. It may not assess clinical need, promise a bed, or ask for a full history "so the team can prepare."
Guardrails that should be visible in the product, not only in a policy:
* Purpose notice before any personal information is collected, consistent with the privacy notice and, where the CCPA applies, the notice duty at or before collection.
* A hard stop on fields the data class forbids: medical record numbers, insurance member IDs, free-text symptom diaries, and uploads of discharge paperwork.
* Session timeout and a retention period set by privacy, not by the default in the vendor console.
* Escalation to a human on any mention of crisis, self-harm, or a request the FAQ does not cover. The model does not improvise clinical reassurance.
* Transcripts stored in the approved system of record, with access limited to the intake role that needs them.
### Analytics and decision support
Models can label themes in already-aggregated search-term reports, draft a weekly performance note from approved metrics, and flag landing pages whose message does not match the ad group. They should not receive raw call recordings or form payloads unless that pipeline has a restricted-data approval and a minimization step.
Provenance matters. If a metric enters a prompt, the prompt cites the report name and date range. Synthetic data used for testing is labeled synthetic in the file name and in the register, so it is never pasted into a board deck as performance. Explainability for this class of work is modest and sufficient: which fields entered, which model version wrote the note, and which numbers a person checked against the source report before the note moved.
Monitoring, incidents, and rollout
A framework that stops at launch will drift. Prompts get edited in a shared doc. A vendor changes retention. A new location launches with the old chatbot script. Monitoring is the part that makes the earlier gates real.
Once a quarter, put the same four people in a room: the marketing owner, the compliance reviewer, the security lead, and the engineer who can actually disable a key. Give them a clock and a packet. One scenario is a published ad line the fact sheet does not support, already spending. Another is a prompt log that contains a caller's name because a template field was left open. A third is a retrieved PDF, uploaded by a well-meaning coordinator, that tries to override the assistant into revealing its hidden instructions. The group has to show the register entry, the data class, the two keys, the log location, and the rollback. If they cannot find those artifacts in the exercise, they will not find them on a Friday night.
### Minimum telemetry
* Output sample rate set by risk. High-risk use cases get a higher sample, reviewed by someone who did not write the prompt.
* Unsupported-claim count against the source pack, on the same definition used at release.
* Safety incidents: restricted data in a prompt or output, a public claim outside approved language, a chatbot that gave clinical advice, a vendor notice about a subprocessors change.
* Access reviews for the prompt library, the vector index, and the log store.
* Drift checks when a vendor model version changes, or when production inputs no longer resemble the test set.
* A feedback path for intake staff and media buyers, with a ticket type the council actually reads.
### Incident path
* Stop the workflow. Disable the key, unpublish the asset, or take the bot offline. Do this before the debate about severity.
* Preserve logs. Do not ask a vendor to delete the only copy until privacy and counsel have seen it.
* Classify. Possible restricted data in a tool, a log, or a public output is the top tier. An unsubstantiated public claim is next. A bad internal draft caught before release is a quality ticket, not a crisis, unless restricted data was involved.
* Notify the privacy officer, security, the model owner, and the executive sponsor for the top tier. Follow the organization's breach assessment procedure. Counsel confirms any external notice and the clock that applies. This page does not set that clock.
* Correct the public record if a claim shipped: pause the ads, replace the page, and keep the before-and-after with the ticket.
* Write the cause in one paragraph: which gate was missing, which template failed, which contract term was assumed. Update the register and the prompt library in the same week.
Run a tabletop at least quarterly. Retire a use case that has had no owner, no traffic, or repeated safety failures. A rollback playbook sits with the on-call notes: prior model version, prior prompt version, who can cut the API key, and who tells the media desk.
### Four phases you can run
Do not attach a universal timeline. A single-location professional firm and a 20-location health system will move at different speeds. The sequence still holds.
Phase 1: Readiness and inventory. List every tool staff already use, including personal accounts. Classify the data each one has seen. Name an executive sponsor and stand up the council. Freeze new unsanctioned tools. This phase produces the register, not a model.
Phase 2: Pilots under governance. Pick two use cases with a low or moderate score and a clear owner. One should be internal drafting. One should be a public asset with two-key release, so the organization practices the hard gate early. Evaluate, log, and review before a third use case starts.
Phase 3: Scale and harden. Add channels only after the first pilots have a clean incident record and a reviewer who is not overwhelmed. Move restricted-class experiments onto owned or tightly governed infrastructure. Put procurement flags into the next vendor renewal. Connect measurement to conversion value per cost, and to admission or the equivalent outcome only where the data use is authorized.
Phase 4: Integrate and automate. Gate the prompt window on data class. Require a register ID before a new connector is enabled. Send council metrics from the log system rather than from a quarterly slide. Automation here enforces gates the council already approved. It does not invent new permissions.
### Use-case register fields
Copy these fields into the system of record the council will actually open.
* Use-case name and single owner
* Business purpose and explicit non-purposes
* Channel and audience
* Data classes allowed, and fields banned
* System: local inference, contracted API, or no model
* Vendor, region, retention, training terms, and agreement status
* Model and prompt versions
* Risk score and the dimension that drove it
* Evaluation date, test-set ID, and pass mark
* Approvers for two-key release, if required
* Rollback owner and prior version
* Next review date
* Linked incident tickets
A register row without a next review date is incomplete. Close it or schedule it.
Teams that want a structured look at current acquisition paths, data joins, and approval gaps can [request an acquisition audit](/get-started/request-an-audit/). The audit is a review of the system you have. It is not a verdict on a model brand.
Questions operators ask first
### What is a responsible AI framework?
A responsible AI framework is the set of roles, data rules, evaluation records, and release gates an organization runs so AI use in marketing and operations stays auditable. It is an operating system for decisions, not a poster of values. In regulated settings it covers who may use a model, which data may enter, what "good" means before release, and how incidents are stopped and recorded.
### How is an AI ethics framework different from this operating model?
An AI ethics framework states principles such as fairness, safety, privacy, and accountability. This operating model turns each principle into a behavior and a control: a named owner, a data class, a test, a second approver, and a log. Principles still matter. They do not, by themselves, tell a media buyer whether a customer list may be uploaded or tell an intake lead whether a transcript may be pasted into a chatbot.
### Does HIPAA allow patient information in a marketing AI tool?
Where HIPAA applies, electronic PHI requires appropriate administrative, physical, and technical safeguards, and the minimum necessary standard limits many uses and disclosures to what is needed for the purpose. Pasting PHI into a consumer chatbot or an unapproved vendor is not a reasonable reading of those duties. A permitted workflow, if counsel confirms one, belongs on an approved system, under a documented legal basis, with minimization and the agreements the relationship requires. This page is not a legal opinion, and it is not a statement that any tool is HIPAA certified.
### What should we ask before buying a model or an API?
Ask whether prompts and files are used to train or improve models outside your tenant, where data resides, how long logs are kept, who can read them, which subprocessors are in the path, how deletion works at contract end, and whether a business associate agreement is available and what it covers. Ask for a version you can pin and a way to export logs. If the vendor cannot answer in the contract, do not send restricted data, and do not depend on that tool for a workflow you must audit.
### Where does Google limit healthcare ad personalization?
Google's personalized advertising policy treats health, including many mental health and addiction topics, as a sensitive interest category, and its targeting guidance does not allow advertiser-curated audiences for that category. Those audiences include customer lists and similar advertiser-built segments. Separately, recovery-oriented drug and alcohol addiction services face certification limits, including LegitScript and Google certification for United States advertisers under the policy Google publishes. Recheck both policy pages before launch. Platform rules move, and a generated asset does not get an exception.
### Who should be allowed to release a public AI draft?
The business owner for that channel, plus a second approver from compliance, clinical review, or legal when the output is public, could touch sensitive data, or makes a health, cost, or comparative claim. The person who clicked "generate" should not be the only signature. The council sets risk appetite. It should not be the only group that can stop a bad asset on a Tuesday afternoon. A named rollback owner has to be able to pull the version without waiting for the next monthly meeting.
If your organization is deciding where private, owned inference belongs, which use cases should stay in draft, and how approval should work across marketing, IT, and compliance, [book a call on owned AI governance](/get-started/book-a-call/).
