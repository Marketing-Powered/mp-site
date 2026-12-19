---
title: "n8n Self-Hosted AI Starter Kit Production Guide"
url: "/resources/n8n-self-hosted-ai-starter-kit/"
primary_keyword: "n8n self hosted ai starter kit"
secondary_keywords: "self hosted ai starter kit, n8n self-hosted ai starter kit"
author: "mike-hulick"
---

SEO METADATA
Title tag: n8n Self-Hosted AI Starter Kit Production Guide
Meta description: Build a private n8n AI workflow stack with local models, persistent storage, TLS, logging, and controlled data boundaries.
H1: n8n self hosted ai starter kit: a production walkthrough
Hero image alt: An empty hospital intake desk with a network cabinet visible through an interior doorway.


PAGE COPY

n8n self hosted ai starter kit: a production walkthrough
An n8n self hosted ai starter kit can move workflow logic, model inference, and workflow data onto infrastructure your organization administers. For regulated teams, the work is not installing a demo stack. It is defining what data may enter each service, keeping state persistent, limiting network exposure, and making each workflow reviewable.
[CTA] Request a Free Audit → /get-started/request-an-audit
Why regulated teams choose owned automation
A hospital marketing team, behavioral health network, or regulated professional-services firm can have the same operational issue: automation becomes valuable at the point where its inputs become sensitive.
A web form may include a location request, callback time, consent state, and free-text explanation. A CRM workflow may receive referral details, signed documents, or notes that should not move through an unreviewed chain of third-party services. A public model endpoint may process prompts and attachments outside your environment, subject to the provider’s contract, configuration, and retention policy.
That does not mean external services are always inappropriate. It means the organization needs an explicit decision for every workflow step:
* What fields may leave the internal network?
* Which system is allowed to retain the input?
* Who can inspect execution history?
* What is the approved retention period?
* Can the team reconstruct a failed workflow without copying sensitive text into email or chat?
Those questions matter in marketing operations as much as in IT. Marketing teams often need to route inquiries by location, check consent, classify broad service-interest categories, update CRM records, notify staff, and preserve a source identifier for later reporting. Each action can be useful without requiring an AI system to receive every field collected during intake.
Marketing Powered operates owned, local AI infrastructure for HIPAA-aware inference. The firm has been AI-native since 2022 and is LegitScript-aware and HIPAA-aware. Its founder previously served as a healthcare CMO for a treatment network that grew from 3 to 24 locations, managed $1.5 to $2M per month in Google Ads across 11+ behavioral and mental health accounts, and is a court-certified expert witness in advertising strategy.
That operating background matters because healthcare acquisition systems do not have unlimited targeting options. Google classifies health-related content, including mental health and addiction counseling, as a sensitive interest category. For those categories, advertiser-curated audiences are not supported. [Google Ads health policy](https://support.google.com/adspolicy/answer/16701855?hl=en) First-party intake records, consent state, accurate routing, and governed attribution become more important when retargeting is restricted.
Owned infrastructure does not make a workflow compliant by itself. It gives the organization more direct control over where a workflow runs, which services it calls, and how its data stores are administered. The remaining work includes risk analysis, access management, vendor review, backup procedures, workforce policy, and oversight by the organization’s privacy and security leaders.
What the starter kit includes
n8n describes its Self-hosted AI Starter Kit as an open Docker Compose template for a local AI and low-code development environment. It combines self-hosted n8n, Ollama, Qdrant, and PostgreSQL. n8n also states that the kit is intended for testing and proof-of-concept work, not as a finished production deployment. [n8n AI Starter Kit documentation](https://docs.n8n.io/deploy/host-n8n/deploy-with-the-ai-starter-kit)
The four services have distinct jobs:
* n8n; Function in the stack: Workflow editor, scheduler, credentials, execution logic; Production question: Who can create, edit, activate, and inspect workflows?
* PostgreSQL; Function in the stack: Stores workflows, credentials, and execution history; Production question: Where is the database volume, and how is it backed up?
* Ollama; Function in the stack: Runs local language models; Production question: Which models are approved, and what data can they receive?
* Qdrant; Function in the stack: Stores vectors for retrieval workflows; Production question: Which records can be embedded, retrieved, or retained?
The upstream Compose file defines a demo network, named volumes for n8n, PostgreSQL, Ollama, and Qdrant, and services for all four components. It also publishes n8n on port 5678, Ollama on port 11434, and Qdrant on port 6333. [Upstream n8n starter-kit Compose file](https://raw.githubusercontent.com/n8n-io/self-hosted-ai-starter-kit/main/docker-compose.yml)
That is useful for a controlled lab. It is not the network design most regulated organizations should carry into daily use.
The starter kit’s core pattern is still sound:
* n8n receives an approved workflow input.
* n8n reads or writes state in PostgreSQL.
* An AI node calls Ollama over the internal container network.
* A retrieval workflow stores or queries approved content in Qdrant.
* n8n sends a limited, approved output to a CRM, internal queue, or staff member.
Internal service names matter. A workflow node that calls http://ollama:11434 on a private container network does not need a public model endpoint. A workflow node that reaches Qdrant at http://qdrant:6333 does not need to send embedding queries to a hosted vector database.
The upstream starter kit also mounts a shared host directory into the n8n container at /data/shared for nodes that interact with files. [n8n starter-kit README](https://github.com/n8n-io/self-hosted-ai-starter-kit/blob/main/README.md) Treat that directory as a data store, not as a casual file-drop folder. If a workflow can read it, the permissions, backup policy, retention schedule, and encryption approach need to be defined.
For a broader view of private inference, data boundaries, and owned compute, see the [self-hosted AI resource hub](/resources/self-hosted-ai/). This guide stays focused on turning the n8n starter kit into a reviewed operating pattern.
Prepare the host and access model
n8n recommends a 64-bit Linux host for production deployments. Its current documentation also states that, from n8n 3.0 onward, self-hosted installations require a Docker-based deployment because npm installations are no longer supported. [n8n production requirements](https://docs.n8n.io/deploy/host-n8n/install-options/production-requirements)
Start with the host decision, not the workflow canvas.
The workflow engine, database, model runtime, vector store, backup process, and reverse proxy all need an accountable owner. That can be an internal infrastructure team, a managed IT partner, or a defined shared responsibility model. What should not happen is a marketing department running a sensitive intake workflow from an untracked desktop machine.
### Define the data classes first
Before you install containers, create a short field inventory for the first workflow.
* Routing field; Example: Location ID, service line, callback window; Decision to document: Can this field enter the model prompt?
* Consent field; Example: Contact permission, communication preference; Decision to document: What action occurs if consent is absent?
* Identifier; Example: CRM ID, referral ID, source ID; Decision to document: Which system is the system of record?
* Free text; Example: Form message, call summary, document text; Decision to document: Is storage, retrieval, or inference approved?
* Credential; Example: CRM token, database password, webhook secret; Decision to document: Where is the secret stored and who can rotate it?
The free-text field carries the highest data-handling risk because its contents are less predictable. A location code is easy to classify. A free-text message may contain personal details, medical information, a document excerpt, or details that do not belong in a workflow log.
This classification should lead to workflow rules. For example:
* Drop free text when consent is missing.
* Send only location, service-interest category, and source ID to a routing process.
* Keep any approved local free-text store separate from a broad operational audit log.
* Prevent workflow error notifications from including the input payload.
* Do not embed free text for retrieval until the access model and retention policy are approved.
### Set resource expectations honestly
The starter kit supports CPU, NVIDIA GPU, and AMD GPU profiles in its upstream Compose file. [Upstream n8n starter-kit Compose file](https://raw.githubusercontent.com/n8n-io/self-hosted-ai-starter-kit/main/docker-compose.yml) A CPU profile is available, but response time depends on the host, model, prompt size, and workload. Benchmark with synthetic records before using it in an operational routing flow.
The model runtime usually drives resource planning. PostgreSQL and n8n need reliable storage and memory, but a local language model may need considerably more compute depending on the model selected. Model choice should follow the job. A workflow that maps a form to one of six approved routing labels has a different requirement from a workflow that summarizes a long internal document.
For Apple Silicon users, the starter-kit README documents a separate path: run the stack on CPU, or run Ollama on the Mac host and connect n8n to it through host.docker.internal:11434. [n8n starter-kit README](https://github.com/n8n-io/self-hosted-ai-starter-kit/blob/main/README.md)
Persistent storage is not optional. n8n states that its database stores workflows, credentials, and execution history, and recommends PostgreSQL for production. It does not recommend SQLite for multi-user production use or support it in queue mode. [n8n production requirements](https://docs.n8n.io/deploy/host-n8n/install-options/production-requirements)
Plan persistent locations for:
* PostgreSQL data
* n8n application data
* Ollama model files
* Qdrant storage
* Approved binary files, if workflows handle them
* Backup copies stored separately from the host
The starter-kit .env.example sets N8N_DEFAULT_BINARY_DATA_MODE=filesystem. [Starter-kit environment example](https://raw.githubusercontent.com/n8n-io/self-hosted-ai-starter-kit/main/.env.example) If a workflow processes uploaded files, decide where that filesystem path lives and who can access it before activating the workflow.
Deploy the stack without demo defaults
The upstream installation path is intentionally short:
The repository documents separate commands for CPU, NVIDIA GPU, AMD GPU, and Mac or Apple Silicon paths. [n8n starter-kit README](https://github.com/n8n-io/self-hosted-ai-starter-kit/blob/main/README.md)
For a test host, those commands are appropriate. For a production host, use the upstream stack as a reference architecture, then maintain a reviewed deployment configuration in a private repository.
Do not treat the example environment file as a secret source. The current file includes example database values plus placeholder values for N8N_ENCRYPTION_KEY and N8N_USER_MANAGEMENT_JWT_SECRET. [Starter-kit environment example](https://raw.githubusercontent.com/n8n-io/self-hosted-ai-starter-kit/main/.env.example) Replace every one before starting the stack.
n8n uses the encryption key to encrypt credentials in its database. If no key is provided, n8n creates one on first launch. In deployments where multiple n8n processes share a database, each process needs the same encryption key. [n8n encryption-key documentation](https://docs.n8n.io/deploy/host-n8n/configure-n8n/basic-configuration/configuration-examples/set-a-custom-encryption-key)
Use this deployment sequence:
* Create deployment-specific secrets. Generate a unique PostgreSQL password, N8N_ENCRYPTION_KEY, and N8N_USER_MANAGEMENT_JWT_SECRET. Store them outside source control.
* Create persistent storage. Confirm that PostgreSQL, n8n, Ollama, and Qdrant each have persistent storage paths or named volumes. Document the backup method for each.
* Remove unnecessary public port mappings. PostgreSQL, Qdrant, Ollama, and future Redis services should not be published to the public internet. The n8n editor should also be restricted behind a private network path, VPN, identity layer, or approved allowlist.
* Pin and test deployment images. The upstream starter-kit file uses moving image tags such as latest. [Upstream n8n starter-kit Compose file](https://raw.githubusercontent.com/n8n-io/self-hosted-ai-starter-kit/main/docker-compose.yml) A production deployment should use a version or image digest that the organization has tested, reviewed, and scheduled for update.
* Start PostgreSQL before n8n. n8n documents that the database user must be able to connect, create and use objects in the configured schema, and alter or drop n8n tables during migrations. [n8n production requirements](https://docs.n8n.io/deploy/host-n8n/install-options/production-requirements)
* Create the initial owner account from an approved internal session. Record ownership and recovery procedures with the application inventory.
* Validate internal connectivity. Confirm n8n can reach PostgreSQL, Ollama, and Qdrant through internal service names. Confirm that external scans cannot reach their service ports.
The upstream Compose file imports demonstration credentials and workflows, publishes several service ports, and includes an initialization step that pulls llama3.2. [Upstream n8n starter-kit Compose file](https://raw.githubusercontent.com/n8n-io/self-hosted-ai-starter-kit/main/docker-compose.yml) Do not import demonstration workflows into a production environment without reviewing their node settings, credentials, destination services, and data paths.
A simple readiness test is more useful than a generic “it works” check:
* The n8n editor loads only through the intended internal or protected URL.
* PostgreSQL has persistent storage and a tested backup path.
* No database or model service is exposed publicly.
* n8n credentials encrypt and decrypt after a controlled restart.
* An approved test workflow calls the local Ollama endpoint.
* Error notifications include execution IDs and status, not the complete input payload.
Connect local models and retrieval
The starter-kit README states that teams can keep model and vector-store activity local by using the Ollama node for language models and Qdrant as the vector store. [n8n starter-kit README](https://github.com/n8n-io/self-hosted-ai-starter-kit/blob/main/README.md)
That statement describes network placement, not data governance. A local endpoint can still receive data that should not have entered the workflow. The workflow must control the input before the model node sees it.
### Build narrow AI tasks first
Start with tasks that have clear boundaries and measurable review criteria:
* Normalize a location identifier.
* Classify a selected service-interest option into an approved label list.
* Draft an internal handoff summary from approved, non-sensitive fields.
* Extract document metadata from a controlled internal library.
* Route a workflow based on consent state, source, region, or business hours.
Avoid beginning with an unrestricted agent that can read an entire intake record, search multiple systems, and create messages without human review. That design makes it hard to explain where a fact came from, what system supplied it, and which permissions the workflow used.
Use a constrained prompt and a tested model configuration. If you set temperature, document the selected value and validate it against synthetic records. Require structured outputs where possible, such as a defined label, confidence state, and reason code. Route uncertain cases to a staff queue rather than asking the model to infer beyond its approved role.
### Build retrieval as a governed process
A retrieval-augmented workflow generally has four stages:
* Ingest: n8n receives an approved document, form field, or internal record.
* Prepare: The workflow splits text into manageable chunks and retains a document ID, source location, and policy-approved metadata.
* Embed and store: A local embedding endpoint creates vectors, which are stored in Qdrant.
* Retrieve and answer: n8n retrieves relevant chunks and passes them to the local model with instructions on scope and response format.
Do not place multiple facilities’ free-text records in one collection unless the approved design enforces facility-level authorization at retrieval time. If that control is not tested, do not embed the free text.
Collection design should reflect the organization’s operating structure. A marketing-content library, internal policy library, location-routing table, and clinical documentation repository are not interchangeable. They may require different access rules, retention periods, owners, and retrieval controls.
### A practical intake-routing pattern
This example is for marketing operations. It does not diagnose, assess risk, make a clinical decision, or determine admission eligibility.
Input fields: location ID, selected service interest, callback window, consent state, source ID, and optional free text.
* Check consent state before processing the optional free-text field.
* Route the workflow to a human queue if consent is absent or the input is incomplete.
* Send only the location ID and selected service-interest value to a local model if classification is needed.
* Restrict the output to a fixed list of approved routing labels plus other.
* Send other and low-confidence outcomes to a human operator.
* Look up business hours, CRM destination, and staff queue from a maintained internal table rather than asking the model to determine them.
* Send only the CRM fields required for follow-up.
* Record workflow ID, timestamp, source ID, routing label, and human-review status in the audit trail. Do not copy optional free text into the general audit record.
Marketing Powered’s approved operating approach tracks attribution to admission, not just to lead, where the organization authorizes that data. This starter-kit pattern does not perform that match. It preserves a source ID that can support a separately governed reporting process.
That distinction matters. A workflow can route a qualified inquiry without becoming the system that joins marketing touchpoints, CRM outcomes, call records, and admissions data. Those joins need their own governance, approved identifiers, retention rules, and access controls.
Secure the network and workflows
The HIPAA Security Rule requires covered entities and business associates to implement administrative, physical, and technical safeguards for electronic protected health information. HHS describes the rule as flexible, scalable, and technology neutral. [HHS summary of the HIPAA Security Rule](https://www.hhs.gov/hipaa/for-professionals/security/laws-regulations/index.html)
Docker, n8n, Ollama, and Qdrant are not named compliance controls. They are technical components that must operate inside a broader security and privacy program.
### Put n8n behind a reverse proxy
n8n recommends using a reverse proxy or network load balancer in front of a self-hosted instance for TLS and certificate renewal. [n8n SSL documentation](https://docs.n8n.io/deploy/host-n8n/configure-n8n/security/set-up-ssl/)
For a single reverse proxy, n8n documents these configuration requirements:
* Set N8N_WEBHOOK_URL to the public HTTPS address used for webhooks.
* Set N8N_PROXY_HOPS=1.
* Forward the original request headers, including X-Forwarded-For, X-Forwarded-Host, and X-Forwarded-Proto. [n8n reverse-proxy documentation](https://docs.n8n.io/deploy/host-n8n/configure-n8n/basic-configuration/configuration-examples/configure-webhook-urls-with-reverse-proxy.md)
Without an explicit webhook URL, n8n may continue to display and register http webhook URLs even when the reverse proxy exposes HTTPS publicly. [n8n SSL documentation](https://docs.n8n.io/deploy/host-n8n/configure-n8n/security/set-up-ssl/)
Separate the editor from public workflow endpoints where practical. Staff need controlled access to create and review workflows. External systems may need access to a limited webhook endpoint. These are different security paths and should not share the same broad access rules.
### Restrict dangerous workflow capabilities
A self-hosted workflow tool can access systems that a public SaaS workflow cannot. That is useful and requires discipline.
Review access to:
* Credential creation and editing
* Community nodes
* HTTP request nodes
* File-system nodes
* Execute Command nodes
* Database connections
* Webhook endpoints
* Shared local directories
The starter kit’s shared folder is mounted into n8n at /data/shared. [n8n starter-kit README](https://github.com/n8n-io/self-hosted-ai-starter-kit/blob/main/README.md) A node with file access can read what the container can see. Limit the mount to the smallest required path and review workflows that use local-file or command-execution features.
The upstream template sets N8N_DIAGNOSTICS_ENABLED=false and N8N_PERSONALIZATION_ENABLED=false. Confirm whether your organization wants to retain those settings after reviewing current n8n documentation and internal telemetry policy. [Upstream n8n starter-kit Compose file](https://raw.githubusercontent.com/n8n-io/self-hosted-ai-starter-kit/main/docker-compose.yml)
Security also includes physical and operational controls. HHS identifies administrative, physical, and technical safeguards as part of the Security Rule. [HHS summary of the HIPAA Security Rule](https://www.hhs.gov/hipaa/for-professionals/security/laws-regulations/index.html) A well-configured container stack does not address an unlocked server room, shared administrator credentials, an unreviewed vendor connection, or a workforce member who retains access after changing roles.
Operate, log, and scale responsibly
A workflow is not ready because it completed one test run. It is ready when an operator can tell what happened after a timeout, failed database call, model error, CRM rejection, or incorrect routing result.
n8n uses its database to store workflows, credentials, and execution history. [n8n production requirements](https://docs.n8n.io/deploy/host-n8n/install-options/production-requirements) Decide what the organization needs to retain before setting execution pruning. Retention periods should balance operational review, storage capacity, and the organization’s record-management policy.
For workflow-level failure handling:
* Add an error path for every call to a CRM, local model, vector store, or external endpoint.
* Use bounded retries for transient failures.
* Route unresolved failures to a human queue with workflow ID, execution ID, location ID, and error type.
* Keep sensitive input fields out of notification messages.
* Test timeout behavior using synthetic records.
* Document the owner for each workflow and the escalation route when it fails.
Queue mode becomes relevant when workflow volume or execution time requires separate workers. n8n documents that queue mode uses Redis for queue state, while PostgreSQL stores workflows and execution data. It also notes that jobs lost from Redis are marked as crashed and are not rebuilt from PostgreSQL. [n8n production requirements](https://docs.n8n.io/deploy/host-n8n/install-options/production-requirements)
In queue mode, all processes using filesystem binary storage must access the same shared volume at the same path. n8n also documents external storage options that may depend on the organization’s n8n license. [n8n production requirements](https://docs.n8n.io/deploy/host-n8n/install-options/production-requirements)
Scale deliberately:
* Start with one controlled deployment and a small group of approved workflows.
* Establish backup, restore, logging, and access-review procedures.
* Measure execution time, error rate, and queue depth using synthetic and approved operational tests.
* Add workers when execution demand supports the change.
* Keep the same encryption key available to all n8n processes that share the database. [n8n encryption-key documentation](https://docs.n8n.io/deploy/host-n8n/configure-n8n/basic-configuration/configuration-examples/set-a-custom-encryption-key)
* Separate credentials, retrieval collections, and routing tables by facility or business unit where the access model requires it.
* Review image updates, model changes, workflow changes, and vendor connections through a documented change process.
For multi-location organizations, the workflow definition can remain shared while the data model distinguishes locations. Use controlled routing tables for location hours, CRM destinations, callback queues, consent rules, and reporting identifiers. Avoid copying a workflow for every location unless the process truly differs. Copies create configuration drift and make audit review harder.
Backups should cover PostgreSQL, n8n application data, Qdrant storage, approved binary-file storage, and the n8n encryption key. A restore exercise should prove that the organization can recover workflows and credentials on a separate host. A backup that has never been restored is only an assumption.
If the current question is where intake notes, form text, workflow logs, or model prompts are going today, start with an [infrastructure audit](/get-started/request-an-audit/).
[CTA] Book a working session on owned AI infrastructure → /get-started/request-an-audit
