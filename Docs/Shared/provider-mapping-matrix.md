# CORPSTAGE PROVIDER MAPPING MATRIX & PORTABILITY STRATEGY

Version: v1.0.0
Status: AUTHORITATIVE PROVIDER PORTABILITY DOCUMENT
Classification: Enterprise Internal Infrastructure Governance

---

# 1. PURPOSE

This document defines the provider abstraction mappings, cloud portability strategies, AI provider equivalencies, infrastructure substitution models, and migration governance principles governing the CorpStage platform.

The purpose of this document is to ensure:

* cloud portability
* AI portability
* infrastructure portability
* vendor abstraction
* migration readiness
* operational flexibility

across the platform architecture.

This document complements:

* platform-abstraction.md
* deployment-standards.md
* ai-governance.md
* database-governance.md

---

# 2. CORE PORTABILITY PRINCIPLE

CorpStage business logic must remain independent from:

* cloud providers
* AI providers
* storage providers
* vector providers
* queue providers

Provider-specific logic must remain isolated behind:

* adapters
* abstraction layers
* orchestration layers
* governance layers

---

# 3. CLOUD PROVIDER MAPPING

| Capability         | Azure              | AWS                 | GCP               |
| ------------------ | ------------------ | ------------------- | ----------------- |
| CDN/WAF            | Azure Front Door   | CloudFront          | Cloud CDN         |
| Secrets            | Azure Key Vault    | AWS Secrets Manager | Secret Manager    |
| Object Storage     | Azure Blob Storage | S3                  | GCS               |
| Queue System       | Azure Service Bus  | SQS/SNS             | Pub/Sub           |
| Monitoring         | Azure Monitor      | CloudWatch          | Cloud Monitoring  |
| Logging            | Log Analytics      | CloudWatch Logs     | Cloud Logging     |
| Identity           | Azure Entra ID     | IAM/Cognito         | IAM               |
| Kubernetes         | AKS                | EKS                 | GKE               |
| PostgreSQL         | Azure PostgreSQL   | RDS PostgreSQL      | Cloud SQL         |
| Container Registry | ACR                | ECR                 | Artifact Registry |

---

# 4. AI PROVIDER MAPPING

| Capability        | Azure OpenAI           | OpenAI                 | Claude              | Gemini            |
| ----------------- | ---------------------- | ---------------------- | ------------------- | ----------------- |
| Primary LLM       | GPT-4o                 | GPT-4o                 | Claude Sonnet       | Gemini 1.5        |
| Lightweight LLM   | GPT-4o-mini            | GPT-4o-mini            | Claude Haiku        | Gemini Flash      |
| Embeddings        | text-embedding-3-large | text-embedding-3-large | External embeddings | Gemini embeddings |
| Function Calling  | Yes                    | Yes                    | Partial             | Yes               |
| Structured Output | Yes                    | Yes                    | Partial             | Yes               |
| Vision            | Yes                    | Yes                    | Limited             | Yes               |

---

# 5. VECTOR PROVIDER MAPPING

| Capability             | Azure AI Search | OpenSearch | Pinecone | Weaviate |
| ---------------------- | --------------- | ---------- | -------- | -------- |
| Vector Search          | Yes             | Yes        | Yes      | Yes      |
| Hybrid Search          | Yes             | Yes        | Partial  | Yes      |
| BM25                   | Yes             | Yes        | No       | Partial  |
| Managed Service        | Yes             | Partial    | Yes      | Yes      |
| Multi-Tenant Filtering | Yes             | Yes        | Yes      | Yes      |

---

# 6. OCR PROVIDER MAPPING

| Capability        | Azure Document Intelligence | AWS Textract | Google Document AI |
| ----------------- | --------------------------- | ------------ | ------------------ |
| OCR               | Yes                         | Yes          | Yes                |
| Table Extraction  | Yes                         | Yes          | Yes                |
| Layout Parsing    | Yes                         | Partial      | Yes                |
| Bounding Boxes    | Yes                         | Yes          | Yes                |
| Confidence Scores | Yes                         | Yes          | Yes                |

---

# 7. DATABASE PORTABILITY PRINCIPLE

CorpStage must maintain portability across:

* PostgreSQL
* MSSQL
* Oracle

The platform must avoid:

* provider-specific SQL lock-in
* vendor-specific procedural dependencies
* non-portable extensions where avoidable

Business logic portability is mandatory.

---

# 8. STORAGE PORTABILITY PRINCIPLE

Object storage logic must remain abstracted behind:

* storage adapters
* repository layers
* provider-neutral interfaces

Application logic must never directly depend on:

* Azure Blob APIs
* S3 APIs

---

# 9. QUEUE PORTABILITY PRINCIPLE

Async orchestration must remain provider-agnostic.

The platform must support abstraction across:

* Azure Service Bus
* Kafka
* RabbitMQ
* AWS SQS

Queue-specific implementation logic must remain isolated.

---

# 10. OBSERVABILITY PORTABILITY PRINCIPLE

Telemetry systems should standardize on:

```yaml id="l5g1zs"
OpenTelemetry
```

This enables portability across:

* Azure Monitor
* CloudWatch
* Datadog
* Grafana
* Elastic

---

# 11. SECRETS PORTABILITY PRINCIPLE

Secrets management must support abstraction across:

* Azure Key Vault
* AWS Secrets Manager
* HashiCorp Vault

Secrets retrieval must remain externalized.

---

# 12. AI MODEL FALLBACK PRINCIPLE

The platform must support:

* provider failover
* fallback models
* degraded AI modes
* low-cost routing
* region-aware routing

AI resiliency is mandatory.

---

# 13. PROVIDER LOCK-IN PRINCIPLE

The platform must actively minimize:

* infrastructure lock-in
* AI lock-in
* queue lock-in
* storage lock-in
* telemetry lock-in

Portable architecture is mandatory.

---

# 14. MIGRATION STRATEGY PRINCIPLE

Provider migrations must support:

* phased rollout
* side-by-side validation
* rollback pathways
* observability validation
* compatibility testing

Unsafe provider swaps are prohibited.

---

# 15. FINAL PORTABILITY PRINCIPLE

CorpStage architecture is fundamentally:

* provider-portable
* cloud-portable
* AI-portable
* infrastructure-portable

All future engineering systems must preserve these principles.

---

END OF DOCUMENT
