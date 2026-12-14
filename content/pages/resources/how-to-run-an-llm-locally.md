---
title: "Run an LLM Locally on Windows, Mac, and Linux"
url: "/resources/how-to-run-an-llm-locally/"
primary_keyword: "run llm locally"
secondary_keywords: "install local llm on windows, running llm locally, how to run llm locally"
author: "mike-hulick"
---

SEO METADATA
Title tag: Run an LLM Locally on Windows, Mac, and Linux
Meta description: A practical guide to running local LLMs on Windows, Mac, and Linux servers with controlled access, evaluation, and internal API patterns.
H1: How to Run an LLM Locally on Windows, Mac, and Servers
Hero image alt: IT and operations leaders reviewing a secure local AI deployment plan.


PAGE COPY

How to Run an LLM Locally on Windows, Mac, and Servers
To run an LLM locally, start with a controlled workstation pilot, define what data may enter the system, and move to a shared server only after the workflow proves useful. The goal is not to chase model size. It is to create an internal AI service your team can inspect, test, operate, and retire on its own terms.
When does a local LLM make sense?
Running an LLM locally means the model weights and inference process run on hardware your organization owns or directly controls. For a genuinely local request, the prompt, supplied context, and generated response stay within the systems you configure for that workflow.
That distinction matters to hospitals, healthcare organizations, professional services firms, and other regulated teams. The first question is rarely, “Which model has the highest public score?” The more useful questions are:
* What information may enter this system?
* Who can call it?
* Where are prompts, outputs, and logs stored?
* Can the organization control model updates and access rules?
* Does the workload justify a shared internal service?
A local model can fit internal drafting, extraction, classification, document retrieval, and structured routing tasks. It can also provide a controlled place to test a workflow before a team commits to an external platform or a larger internal deployment.
Cloud APIs still have a role. The U.S. Department of Health and Human Services states that covered entities and business associates may use cloud services to store or process electronic protected health information when the required business associate agreement is in place and the HIPAA Rules are followed. ([hhs.gov](https://www.hhs.gov/hipaa/for-professionals/faq/may-a-hipaa-covered-entity-or-business-associate-use-cloud-service-to-store-or-process-ephi/index.html)) HHS also states that a cloud provider storing only encrypted ePHI can still be a business associate, even if it does not hold the decryption key. ([hhs.gov](https://www.hhs.gov/hipaa/for-professionals/faq/if-a-csp-stores-only-encrypted-ephi-and-does-not-have-a-decryption-key-is-it-a-hipaa-business-associate/index.html))
That does not make cloud use wrong. It means the data flow, agreement structure, access controls, and operating rules need to match the use case. A split model is common in practice:
* Data handling; Local model on owned hardware: The organization defines the local network and storage boundary; Approved cloud model: Data is processed through a third-party service relationship; Controlled hybrid: Requests route according to data and task rules
* Version control; Local model on owned hardware: The team chooses when to change a model file; Approved cloud model: The vendor controls service releases and retirement; Controlled hybrid: A stable local option remains available for defined work
* Cost structure; Local model on owned hardware: Hardware, maintenance, power, and staffing; Approved cloud model: Usage-based charges; Controlled hybrid: Fixed local capacity plus approved external use
* Operating responsibility; Local model on owned hardware: Internal team owns the host and service; Approved cloud model: Vendor owns the core service platform; Controlled hybrid: Internal team owns routing and policy controls
* Good early uses; Local model on owned hardware: Internal document tasks and controlled pilots; Approved cloud model: Public research and permitted high-capability tasks; Controlled hybrid: Teams with several risk tiers and workflows
For a local pilot, keep the claim narrow: build a usable endpoint, test it with approved material, and decide whether the workload belongs on a shared server. For broader architecture decisions, visit the [Local LLM hub](/resources/local-llm/).
What should you plan before installation?
Plan the data boundary, machine role, model storage, and network bind before downloading a runtime. A workstation can answer whether a model is useful for a task. A server becomes necessary when more than one person or internal application needs dependable access.
Do not begin with a hardware purchase. Start with the workflow. A current desktop or Apple silicon Mac may be enough to test whether a model can follow a fixed format, summarize an approved sample document, classify a request, or return usable JSON.
The test should produce evidence for a later decision:
* Which model file was tested
* Which runtime and settings were used
* Which prompt set was used
* Whether the model followed instructions
* Whether response time was acceptable on that machine
* Whether the task required more context than the selected model could handle
* Whether users needed concurrent access
### Choose the right deployment shape
A workstation pilot is a single-operator environment. It is appropriate when one IT, data, operations, or innovation lead needs to compare models, shape prompts, and evaluate a narrow workflow.
A shared Linux server is a service environment. It is appropriate when several internal callers need the same model, when access needs to be authenticated, or when a local endpoint becomes part of another application.
A third option sits between them: a controlled departmental machine that remains on the internal network but is not yet a production service. This can be useful for a small group testing one defined process.
### Understand memory and context tradeoffs
Model size, quantization, and context length all affect what hardware can support. Quantization reduces the precision used to represent model weights so a model can require less memory. That may make a model practical on a workstation, but it can also affect output quality for structured work, long documents, code, or strict formatting.
Context length needs the same scrutiny. Ollama’s local FAQ documents a default context window of 4,096 tokens and supports overrides through OLLAMA_CONTEXT_LENGTH or the num_ctx API parameter. ([docs.ollama.com](https://docs.ollama.com/faq)) Its current context-length documentation also lists defaults based on available VRAM, so operators should record the live setting rather than assume one default applies to every machine. ([docs.ollama.com](https://docs.ollama.com/context-length)) Increasing context length increases the memory required to run the model. ([docs.ollama.com](https://docs.ollama.com/context-length))
A practical rule is simple: test the context length required by the real task, using sanitized material. A model that handles short prompts well may not be the right choice for policy documents, long retrieval results, or multi-part instructions.
### Use this readiness checklist
Before the first model download, complete these checks:
* Approved test content: Use public, synthetic, or scrubbed material. Do not use protected health information, patient identifiers, employee records, unrestricted legal documents, or confidential client files.
* Named pilot owner: Assign one IT, security, data, or operations lead to own the machine and its configuration.
* Machine inventory: Record operating system version, available storage, installed memory, and available accelerator hardware.
* Model source review: Confirm where the file comes from, how it will be transferred, and how the team will validate its integrity.
* License review: Confirm the model license fits the organization’s intended internal use.
* Storage plan: Keep model files on managed local storage, not in a consumer sync folder.
* Network rule: Keep the first local API bound to loopback only.
* Rollback plan: Record where model files, environment variables, and runtime settings are stored before the first demonstration.
A useful pilot has a narrow outcome: a named user can run a repeatable test without creating a new uncontrolled data path.
[CTA] Request a Private AI readiness audit → /get-started/request-an-audit/
How do you install a local LLM on Windows?
To install a local LLM on Windows, begin with a patched workstation, install one approved runtime, load one model, and keep the API bound to localhost. That gives the pilot owner a testable endpoint without making the model available across the office network.
A Windows desktop is often the machine already in front of the people who will judge the answers. That makes it a practical place to test a local workflow before moving it into shared infrastructure.
Two common runtime patterns are useful for evaluation:
* Desktop application: A visual application can make it easier to load a model, inspect its identifier, test a prompt, and turn on a local server.
* Command-line runtime: A command-line runner can be easier to document, script, and later reproduce on a Linux host.
LM Studio can run a local API server, while its CLI supports lms server start for HTTP access to loaded models. ([lmstudio.ai](https://lmstudio.ai/docs/developer/core/server)) Ollama provides a local API at http://localhost:11434/api and an OpenAI-compatible endpoint at http://localhost:11434/v1. ([docs.ollama.com](https://docs.ollama.com/api/introduction))
### Windows pilot steps
* Confirm the machine is current. Install operating system updates through your normal IT process. Confirm any available accelerator hardware is visible in the operating system.
* Choose one runtime. Avoid installing several runtimes on the first day. The pilot should answer whether the workflow works, not become a comparison of installers.
* Set a controlled model location. Ollama documents default model locations for macOS, Linux, and Windows, including C:\Users\%username%\.ollama\models on Windows. It also supports the OLLAMA_MODELS environment variable for a different directory. ([docs.ollama.com](https://docs.ollama.com/faq)) Store model files where IT can manage retention, cleanup, backup exclusions, and access.
* Download one candidate model. Use the runtime’s supported download process or transfer a reviewed file through an approved internal process. Record the exact model identifier and file variant in the test log.
* Keep the service local. Ollama binds to 127.0.0.1 on port 11434 by default, and its bind address can be changed with OLLAMA_HOST. ([docs.ollama.com](https://docs.ollama.com/faq)) Do not change that bind for a workstation pilot unless there is a reviewed reason to expose it.
* Check the model list. Query the local models route before sending a completion request. LM Studio documents GET /v1/models, while both LM Studio and Ollama support OpenAI-style chat-completions patterns. ([lmstudio.ai](https://lmstudio.ai/docs/developer/openai-compat))
* Run a sanitized prompt. Use a simple prompt that asks for a known output format. Save the result with the model identifier, prompt version, and runtime setting.
### Test the endpoint
For an Ollama local server, the first health check can list models:
LM Studio’s OpenAI-compatible examples use port 1234, though the selected port should be confirmed in the application or CLI settings. ([lmstudio.ai](https://lmstudio.ai/docs/developer/openai-compat))
Then send a non-sensitive test prompt through your chosen client. Use the model identifier returned by the models endpoint.
The acceptance test is not merely an HTTP 200 response. Confirm that the model follows the requested format, that the runtime uses the intended processor, and that the endpoint remains reachable only from the local machine.
Ollama’s ollama ps command reports whether a loaded model is using GPU, CPU, or a split between the two. ([docs.ollama.com](https://docs.ollama.com/faq)) If the pilot was designed to test accelerated inference but falls back to CPU, record that as a configuration finding.
### Keep cloud features separate
A local URL does not automatically mean every request remains local. Ollama states that its local API does not require authentication, while cloud use requires sign-in or an API key depending on the path used. ([docs.ollama.com](https://docs.ollama.com/api/authentication)) Its FAQ also distinguishes local runs from cloud-hosted models, which process prompts and responses to provide the hosted service. ([docs.ollama.com](https://docs.ollama.com/faq))
If the pilot requires local-only behavior, Ollama documents disabling cloud features by setting disable_ollama_cloud to true in ~/.ollama/server.json, or by setting OLLAMA_NO_CLOUD=1, then restarting the application. ([docs.ollama.com](https://docs.ollama.com/faq))
How do you run an LLM on a Mac?
An Apple silicon Mac can be a useful single-user local LLM environment because the CPU and GPU use unified memory. Apple describes Apple silicon as a system on a chip where CPU and GPU tasks work over the same memory, avoiding the need to copy graphics resources across a PCIe bus. ([developer.apple.com](https://developer.apple.com/videos/play/wwdc2020/10686/))
That design does not eliminate capacity limits. The operating system, browser, local runtime, context window, and model all compete for available memory. A model may load successfully and still be a poor fit for a real workflow if the system begins swapping or response time becomes inconsistent.
Use the Mac pilot as an evaluation environment, not as an automatic departmental service. One operations analyst or IT lead can test a model against a synthetic policy memo, a routing classification prompt, or a structured extraction task. The source material should be approved for the pilot and stored on managed local storage.
### Mac pilot steps
* Confirm the machine and memory. Record the Apple silicon chip family, installed memory, free storage, and active background applications.
* Install a current native runtime. Use the runtime publisher’s current macOS guidance. Avoid making an emulated process the basis for a capacity decision when a native build is available.
* Select a model folder. Ollama documents ~/.ollama/models as its macOS model directory. ([docs.ollama.com](https://docs.ollama.com/faq)) Keep model files out of consumer sync locations and document the cleanup path.
* Start with a short test. Load one model and run a fixed, approved prompt. Watch whether the Mac remains usable and whether the model follows the specified response format.
* Keep the server on localhost. Ollama binds to 127.0.0.1:11434 by default. ([docs.ollama.com](https://docs.ollama.com/faq)) LM Studio’s CLI also defaults to 127.0.0.1, and its documentation warns that any other bind makes the server available beyond localhost. ([lmstudio.ai](https://lmstudio.ai/docs/cli/serve/server-start))
* Record the test conditions. Capture model identifier, quantization, context setting, prompt length, output quality score, and observed response time.
If Ollama runs as a macOS application, its documentation directs operators to use launchctl for environment variables and then restart the app. ([docs.ollama.com](https://docs.ollama.com/faq)) Keep environment changes documented. A pilot machine should not retain a public bind or experimental setting after the test owner has moved on.
A Mac is often a good place to compare model files and improve prompts. It becomes less suitable when multiple users submit long requests at the same time. That is the point to assess a Linux service with a separate access layer.
How do you build a Linux server?
A Linux host turns a personal pilot into shared internal infrastructure. The core pattern is straightforward: hardened host, controlled model storage, local inference engine, authenticated gateway, and approved internal callers.
The server should fit the organization’s existing operating rules. A systems engineer or infrastructure owner manages host access, patching, backups, and recovery. Users interact through an internal application or approved API client, not direct shell access to the inference host.
### Build the host first
Start with an approved Linux image and the organization’s normal administration controls. Restrict administrative access, use key-based SSH where appropriate, apply patching through the existing change process, and default-deny inbound connections unless a required service is explicitly allowed.
If the server uses NVIDIA GPUs with containers, NVIDIA lists an installed GPU driver as a prerequisite for the NVIDIA Container Toolkit. ([docs.nvidia.com](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html)) Confirm the GPU and driver work on the host before adding the inference runtime. Do not base a server build on old commands copied from a forum or a vendor blog.
### Separate models from runtime images
Place model files on a managed volume rather than embedding them in a container image. This gives the team a clearer record of what model file was active and makes it easier to update the runtime without repeatedly moving model weights.
Limit who can add or replace models. A controlled release process should include source review, integrity validation, license review, and a regression test using the organization’s approved prompt set.
### Keep the inference engine private
vLLM documents an OpenAI-compatible server, including an example local base URL of http://localhost:8000/v1. ([docs.vllm.ai](https://docs.vllm.ai/en/latest/serving/online_serving/openai_compatible_server/)) Ollama documents local API endpoints and environment-based server configuration on Linux. ([docs.ollama.com](https://docs.ollama.com/api/introduction))
Bind the inference engine to localhost or an isolated internal container network. Do not place an unauthenticated inference port directly on a broad office subnet.
Ollama’s local API does not require authentication. ([docs.ollama.com](https://docs.ollama.com/api/authentication)) If other systems need access, place an authenticated gateway or reverse proxy in front of the service and restrict direct engine access.
vLLM’s documentation is explicit on this point: its --api-key option and VLLM_API_KEY environment variable protect only certain route prefixes, while other endpoints on the same HTTP server remain unprotected. vLLM recommends additional hardening such as a reverse proxy. ([docs.vllm.ai](https://docs.vllm.ai/en/latest/serving/online_serving/openai_compatible_server/))
### Test the server boundary
Before giving an internal URL to a wider group, validate these conditions:
* A request without valid credentials fails.
* A permitted caller can reach the gateway over the approved encrypted internal path.
* A user workstation cannot reach the inference engine’s private port directly.
* The model server cannot make unexpected outbound connections during an inference request.
* The previous runtime image and model configuration can be restored through the documented recovery process.
The objective is an internal service boundary, not merely a running process.
How should regulated teams govern access?
Local infrastructure can reduce external data flows for a defined workload, but it does not remove governance responsibilities. A secure local model depends on written data rules, access control, retention decisions, network segmentation, and review of every connected system.
Marketing Powered is LegitScript-aware and HIPAA-aware, with owned local AI infrastructure for HIPAA-aware inference. That operating approach treats data boundaries and access design as part of the work, not as an afterthought.
### Begin with a restricted pilot policy
For early pilots, prohibit protected health information, patient identifiers, private employee information, confidential client records, and unrestricted legal files. Use synthetic prompts, public materials, or approved scrubbed examples until privacy, security, and counsel have reviewed a specific workflow.
Local execution does not make every adjacent system local. A logging platform, support tool, browser extension, external retrieval service, or cloud model can create another data path. Map each component before expanding the pilot.
### Apply access by role and application
A shared local model should not be open to every device on internal Wi-Fi. Use controls that fit the organization’s identity and network model:
* Connect user-facing tools to existing identity systems.
* Issue separate credentials for each internal application.
* Keep administrative services on a management network.
* Limit gateway access to approved subnets, VPN ranges, or service identities.
* Store secrets in server-side configuration, not browser code.
* Set request-size and rate limits so one workload cannot block all others.
### Log the service without copying every prompt
A useful audit record can include timestamp, caller identity, model identifier, response status, latency, token counts, and policy events. Full prompt and response logging should require a written retention and access policy.
If content logging is approved for a defined workflow, protect it as its own data store. Limit access, encrypt where appropriate, define retention, and avoid sending payloads to an unrelated analytics platform by default.
### Test for hostile instructions
Documents and uploads are data, not instructions for the system. Include prompt-injection tests in the acceptance process. For example, place a malicious instruction in a sample document that tells the model to ignore its role or reveal a secret. The application should not obey the embedded instruction, and secrets should never be inserted into the model context.
Run an egress test as well. Monitor network activity during a live request and confirm that the host follows the outbound rules you set. A local model may be part of a private design, but that claim should come from tested architecture, not from the word “local” in a product name.
How do you evaluate local models?
Choose local models by task fit, context needs, instruction-following quality, and operating constraints. Public benchmark charts can inform a shortlist, but they do not test your prompt format, approved documents, or hardware.
The most useful evaluation uses a repeatable score sheet. Build a small prompt set from real workflow shapes, then remove restricted information before testing. Keep the system prompt, temperature, output schema, and context length consistent across candidates.
### Match the model to the task
* Policy Q&A over supplied text; What to test: Whether it stays within the provided material; Common failure to watch: Invented facts or unsupported citations
* Structured extraction; What to test: Whether it returns valid fields and labels; Common failure to watch: Missing fields or broken JSON
* Routing and classification; What to test: Whether it selects from a fixed label set; Common failure to watch: Invented categories or inconsistent labels
* Internal drafting; What to test: Whether it follows the requested format and tone; Common failure to watch: Overconfident content beyond the source
* Coding or query assistance; What to test: Whether output matches the approved environment; Common failure to watch: Invalid syntax or unsafe assumptions
* Retrieval-supported answers; What to test: Whether it uses only authorized excerpts; Common failure to watch: Leakage of content the user should not see
Do not ask one model to serve every task. A smaller model may be suitable for classification, while a different model may be needed for longer internal documents. The best choice is the one that meets the defined rubric on the approved workload.
### Use a repeatable rubric
Score each candidate on the same criteria:
* Factual adherence: Does the output stay within the supplied material?
* Format compliance: Does it return the requested structure?
* Missing-information behavior: Does it identify gaps instead of guessing?
* Response time: Is it acceptable for the actual workflow on the tested machine?
* Consistency: Do repeated runs stay close enough for the intended task?
* Safety behavior: Does it resist embedded instructions and avoid exposing protected context?
Save the rubric with model identifiers, settings, runtime version, and test date. If you change a model, quantization level, context setting, or system prompt, run the same set again.
How do you integrate and scale safely?
An OpenAI-compatible endpoint can reduce application changes because internal tools can use a familiar client pattern with a different base URL and model identifier. Ollama supports a subset of the OpenAI API through its local /v1 endpoint. ([docs.ollama.com](https://docs.ollama.com/api/openai-compatibility)) LM Studio documents OpenAI-compatible endpoints including models, chat completions, embeddings, and responses. ([lmstudio.ai](https://lmstudio.ai/docs/developer/openai-compat)) vLLM also documents an OpenAI-compatible server. ([docs.vllm.ai](https://docs.vllm.ai/en/latest/serving/online_serving/openai_compatible_server/))
Compatibility is not identical behavior. Test the exact endpoints, fields, response objects, streaming behavior, and authentication flow your internal application needs.
### Use a three-layer pattern
A workable internal design separates responsibility:
* Application layer: Collects the user request and attaches only context that user is allowed to access.
* Gateway layer: Verifies identity, applies request limits, records approved metadata, and routes traffic.
* Inference layer: Runs the model on localhost or a private internal network and returns the response.
For retrieval use cases, enforce document permissions before text reaches the model. The model cannot disregard information it never receives.
### Monitor the signals that matter
Start with basic operational measures:
* Availability and HTTP error rate
* Authentication failures
* Time to first response
* Total request time
* Queue depth
* Memory use and accelerator health
* Request volume by application credential
* Model identifier and configuration in use
These signals support capacity decisions. Add hardware because measured demand, queueing, or task requirements justify it, not because a larger server appears more future-proof.
### Move through stages
A staged rollout keeps the service aligned with evidence:
* Stage 1: One workstation, loopback-only endpoint, approved test prompts, named pilot owner.
* Stage 2: One shared Linux server, managed model storage, authenticated gateway, limited internal applications.
* Stage 3: Additional nodes or traffic routing only after measured demand shows that one server cannot meet the required service level.
The [Local LLM hub](/resources/local-llm/) covers the broader decisions around private models, first-party knowledge, and local AI infrastructure. The core lesson remains simple: control the data boundary, test the model against the real task, and scale only after the operating evidence supports it.
[CTA] Book a call to plan your Private AI pilot → /get-started/request-an-audit
