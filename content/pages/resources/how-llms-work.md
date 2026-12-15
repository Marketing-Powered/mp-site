---
title: "How LLMs Work: A Guide for Executives"
url: "/resources/how-llms-work/"
primary_keyword: "how llms work"
author: "mike-hulick"
---

SEO METADATA
Title tag: How LLMs Work: A Guide for Executives
Meta description: Learn how LLMs generate text, use context, and affect data handling decisions in regulated organizations.
H1: How LLMs Work: A Plain-Language Guide for Executives
Hero image alt: An on-premises compute rack with organized cables in a dedicated equipment room.


PAGE COPY

How LLMs Work: A Plain-Language Guide for Executives
Understanding how llms work starts with a simple point: large language models generate text by estimating likely next tokens from learned weights and the current context. They can produce useful language, but they do not replace a database, a data policy, or human review.
[CTA] Request a Free Audit → /get-started/request-an-audit
What a large language model does
Picture a leadership meeting where a marketing director wants a model to summarize location-page feedback, while the IT director asks what information will leave the organization. The useful discussion is not whether the output sounds intelligent. It is what text enters the request, where the calculation occurs, and who can access the resulting records.
A large language model, or LLM, is a neural network trained to generate sequences of text. The Transformer architecture introduced in 2017 processes tokens, applies attention across the sequence, and generates output one token at a time during autoregressive decoding. [Vaswani et al., 2017](https://arxiv.org/html/1706.03762v7)
The model’s learned weights contain patterns from training. Those weights help it estimate a plausible continuation, but they are not a searchable record system. If an operator asks for the current policy, location hours, or approved service description, the model needs access to a controlled source for that request.
That distinction matters for healthcare organizations, hospitals, professional services firms, and other regulated operators. The AI decision is partly a model decision. It is also a decision about data handling, infrastructure, retention, access controls, and accountability.
Tokens set the working context
An LLM does not process a document as a person reads a page. It breaks text into smaller units called tokens. A token may be a whole word, part of a word, punctuation, or a short sequence of characters.
Research on subword tokenization shows how rare or unfamiliar words can be represented as smaller units, including approaches based on byte pair encoding. [Sennrich, Haddow, and Birch, 2016](https://arxiv.org/abs/1508.07909) A location name, clinical term, product label, or legal phrase may therefore consume multiple tokens.
Each token is converted into numbers called embeddings. The model uses those numeric representations, along with information about token position, to evaluate relationships within the text. The original Transformer paper used learned token embeddings and positional encodings because attention alone does not contain a built-in sequence order. [Vaswani et al., 2017](https://arxiv.org/html/1706.03762v7)
The context window is the amount of tokenized information the model can consider in one request. Token count, not page count, determines how much of that window the text occupies and is a key input to processing requirements and usage cost.
For executives, the operating implication is direct: every extra file, transcript, note, or retrieved passage expands the information available to the model during that request. A longer window can allow more text to be included, which may increase processing requirements and the amount of sensitive material exposed to that inference path.
Attention turns context into a prediction
Attention is the mechanism that lets a Transformer weigh which parts of a sequence matter most for the next calculation. In a sentence about a service line, attention can connect a later reference such as “it” back to the service named earlier in the text.
The original Transformer uses self-attention to relate positions in a sequence and replaces the recurrent and convolutional layers used in earlier sequence models. In decoder-based generation, masking prevents the model from looking ahead, so each new token is predicted from the tokens already available. [Vaswani et al., 2017](https://arxiv.org/html/1706.03762v7)
At a high level, the model performs repeated matrix calculations:
* It represents the current tokens as vectors.
* It scores relationships among relevant tokens through attention.
* It transforms those representations through layers of learned weights.
* It produces a probability distribution for the next token.
* It selects or samples a token, then repeats the process.
The original 2017 Transformer used six encoder layers, six decoder layers, and a model dimension of 512. Those figures describe that research implementation, not the size of current commercial or open-weight models. [Vaswani et al., 2017](https://arxiv.org/html/1706.03762v7)
A model can produce confident language even when its answer is incomplete or wrong. Repeatable output also does not make an answer verified. For operational work, connect the model to controlled source material and give staff a clear review process.
Public endpoints require data decisions
Imagine a hypothetical callback note containing a first name, a city, and a reason for the call. A staff member pastes it into a chat interface to improve the wording before the note reaches a marketing or intake queue. That action sends the text to an endpoint the organization does not operate, under product terms and retention settings that must be reviewed.
For covered entities and business associates, electronic protected health information creates HIPAA obligations. HHS states that a cloud service provider creating, receiving, maintaining, or transmitting ePHI on behalf of a covered entity or business associate is a business associate, including when the provider lacks the encryption key. A HIPAA-compliant business associate agreement is required, along with compliance with the HIPAA Rules. [HHS, Guidance on HIPAA & Cloud Computing](https://www.hhs.gov/hipaa/for-professionals/special-topics/health-information-technology/cloud-computing/index.html)
HHS also states that a covered entity or business associate using a cloud provider to maintain ePHI without a business associate agreement violates the HIPAA Rules. Public, hybrid, and private cloud configurations may be used, but the deployment configuration must inform the organization’s risk analysis and risk management. [HHS, Guidance on HIPAA & Cloud Computing](https://www.hhs.gov/hipaa/for-professionals/special-topics/health-information-technology/cloud-computing/index.html)
The contract is only one part of the review. Teams should confirm:
* The exact product and account tier in use
* Whether prompts and outputs are used for model training
* What logging applies to the endpoint
* How long logs and application state remain available
* Which subprocessors may handle the request
* Whether a healthcare addendum or business associate agreement covers that product
For example, OpenAI documents endpoint-specific retention controls, including 30-day abuse-monitoring retention for many API endpoints and application-state retention for certain features. Its documentation also notes that Zero Data Retention eligibility and retention behavior vary by endpoint and account configuration. [OpenAI API data controls](https://developers.openai.com/api/docs/guides/your-data)
A consumer chat product may not be covered by the agreement or healthcare addendum that applies to a separate API or enterprise product. Confirm the specific product and account terms before sending PHI.
Retrieval and fine-tuning solve different problems
Fine-tuning and retrieval-augmented generation, often called RAG, are frequently presented as interchangeable. They are not.
Fine-tuning changes a model’s weights through additional training. It can help a model follow a specialized format, vocabulary, or writing pattern when the training data has been approved for that use.
Retrieval-augmented generation keeps the base model weights unchanged during the request. It retrieves relevant passages from a document index and places them into the context supplied to the model. The model then generates an answer conditioned on those passages.
The RAG paper published by Patrick Lewis and colleagues combines a pretrained sequence-to-sequence model, described as parametric memory, with a dense document index, described as non-parametric memory. Their research used Wikipedia as the retrieval source. [Lewis et al., 2020](https://arxiv.org/abs/2005.11401)
* What changes; Fine-tuning: Model weights; Retrieval at inference: Context for the current request
* Updating source material; Fine-tuning: Requires another training process; Retrieval at inference: Update the source file or index
* Best fit; Fine-tuning: Stable patterns and approved formats; Retrieval at inference: Answers tied to controlled documents
* Review path; Fine-tuning: Harder to trace to one source; Retrieval at inference: Retrieved passages can be reviewed
* Record removal; Fine-tuning: May require model remediation work; Retrieval at inference: Requires index, cache, and log review
For regulated organizations, retrieval can create a narrower operating boundary because the source files remain in a controlled document store rather than being added to a training set. The answer still requires review. A retrieval system can select outdated, incomplete, or incorrect passages if the underlying index is not maintained.
Private inference changes the boundary
For this guide, private inference means running the model calculation on hardware the organization controls or in a dedicated environment governed by reviewed terms. The goal is to define where prompts, retrieved passages, model outputs, and logs may travel.
In a local deployment, an organization loads an open-weight model on infrastructure inside its selected environment. An internal application sends prompts to that inference service rather than to a default external API. That changes the data path, but it does not complete a legal, privacy, or security review.
The operating questions remain practical:
* Who administers the model server and identity controls?
* Where are prompts, outputs, and retrieved passages stored?
* If logs are kept, who controls them, where are they stored, what do they contain, and how long are they retained?
* How are backups, patches, access reviews, and model updates handled?
* Which workflows may use the system, and which must stay outside it?
Marketing Powered uses owned, local AI infrastructure for HIPAA-aware inference and has been AI-native since 2022. The firm is LegitScript-aware and HIPAA-aware in work for sensitive categories. Those capabilities support a defined deployment approach. They do not certify another organization’s environment or replace its own risk analysis.
For marketing operations, the model boundary should connect to the rest of the system. [Conversion optimization systems](/services/conversion-optimization/) need clear rules for form data, call data, location information, and attribution records. Where authorized data supports it, Marketing Powered tracks attribution to admission, not just lead volume.
Choose architecture by workflow
A single AI policy for every department usually creates friction. The better approach is to classify the workflow first, then select the model and deployment pattern that fit its data-handling requirements.
A marketing lead, privacy officer, IT director, and operations owner can map the work together. Public website copy may belong in one lane. Internal pricing, call summaries, referral information, and policy documents may belong in other lanes with different rules.
Use this four-step decision process:
* Map the data. Identify what a workflow can receive, including files, transcripts, pasted text, form submissions, and exports. Classify information as public, confidential business information, or regulated personal information.
* Review the processor. Document the vendor, product, account, retention settings, training controls, subprocessors, and agreement status. For healthcare use cases involving ePHI, confirm whether the required business associate agreement applies to the exact service in use. [HHS, Guidance on HIPAA & Cloud Computing](https://www.hhs.gov/hipaa/for-professionals/special-topics/health-information-technology/cloud-computing/index.html)
* Compare operating cost. Public APIs involve usage charges and vendor terms. Private infrastructure involves capacity planning, software maintenance, monitoring, power, and operational ownership. Compare the full operating model rather than only the per-request price.
* Set the deployment boundary. A contracted API can fit text that is public or has been approved for processing under the organization’s data-handling requirements. Private or dedicated inference may fit workflows where the organization needs tighter control of the inference path.
A practical result is a written boundary that names approved workflows, restricted workflows, allowed model endpoints, data sources available to retrieval, retention expectations, and the owner responsible for review. Connect that work to your broader [AI infrastructure in marketing strategy](/resources/ai-in-marketing/) rather than treating prompts as a separate side project.

FAQ
Q: Does an LLM search a database for answers?
A: No. An LLM predicts likely next tokens from learned weights and the context supplied in the request. A database returns stored records through a query. If an answer must reflect a controlled record, retrieve the relevant source material and make it available to both the model and the reviewer.
Q: Is RAG the same as fine-tuning?
A: No. Fine-tuning changes model weights through additional training. RAG retrieves documents at inference time and adds selected passages to the model’s context. [Lewis et al., 2020](https://arxiv.org/abs/2005.11401) RAG can improve source traceability, but it still depends on current documents, correct retrieval, and review.
Q: Can a healthcare organization use a cloud LLM?
A: A healthcare organization may use a cloud service to process ePHI when it has a HIPAA-compliant business associate agreement with the provider and otherwise complies with the HIPAA Rules. [HHS, Guidance on HIPAA & Cloud Computing](https://www.hhs.gov/hipaa/for-professionals/special-topics/health-information-technology/cloud-computing/index.html) The agreement, product configuration, retention controls, and risk analysis must match the actual workflow.
Q: Does owned hardware complete compliance work?
A: No. Owned hardware can change where an inference request runs, but it does not establish access controls, retention rules, staff permissions, vendor oversight, or organizational risk management. Those decisions remain part of the operating model. [Book a call about private AI architecture](/get-started/book-a-call/)
