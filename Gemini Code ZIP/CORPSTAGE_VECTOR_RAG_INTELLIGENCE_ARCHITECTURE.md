# CorpStage Vector Intelligence & Retrieval-Augmented Generation (RAG) Architecture
## High-Security, Multi-Tenant Semantic Retrieval, Evidence Grounding, & Cost-Optimized Embedding Governance (v10.0.0-PROD)

This specification defines the architectural blueprint, indexing strategies, embedding pipelines, retrieval policies, semantic access controls, context optimization engines, data models, and audit controls for the **Vector Intelligence and Retrieval-Augmented Generation (RAG)** subsystem of the CorpStage Intelligence Platform.

In enterprise ESG and financial domain processing, raw LLM reasoning is highly susceptible to hallucination, formatting discrepancies, and chronological shifts. The CorpStage platform addresses this by establishing an **evidence-first, audit-grade RAG architecture**. This layer guarantees that every conversational feedback point, automated regulatory alignment, and extracted metadata attribute is securely trace-linked to original source documents, preserving a verifiable path of trust.

PostgreSQL functions as the absolute, bitemporal system of record, while Azure AI Search is integrated purely as a highly isolated, high-performance semantic retrieval sub-index layer.

---

## 1. Overall Vector Intelligence Architecture

The RAG and Vector Intelligence engine strictly decouples **conversational queries** and **retrieval pipelines** from direct database modification. It coordinates data transfers through asynchronous pipeline queues, fine-grained access policies, and isolated caching layers to keep operational performance lag-free and highly secure.

```
       [ INBOUND NATURAL USER QUERY ] (e.g. "European CBAM tariff impact on steel mill")
                        |
                        v
       [ STAGE 1: SEMANTIC ACCESS CONTROL & ROLE FILTERING ]
       - Validates credentials via `semantic_access_policies` and active scopes.
       - Intercepts query to append tenant boundary and user group permission constraints.
                        |
                        v
       [ STAGE 2: RETRIEVAL POLICY ENGINE GATEWAY ]
       - Analyzes active `retrieval_policy_registry` matching the user's role (e.g., Auditor vs Procurement).
       - Modifies index search filters (e.g., restricting retrieval to finance-approved evidence or standard schemas).
                        |
                        v
       [ STAGE 3: HYBRID SEARCH QUERY RUNNERS ]
       - Parallel execution of Keyword Tokenization (BM25) and Cosine Similarity Vectors.
       - Metadata constraints injected: `tenant_id eq 'X' and security_label eq 'Y' and fiscal_year eq '2026'`.
                        |
                        v
       [ STAGE 4: RECIPROCAL RANK FUSION (RRF) & CROSS-RERANKING ]
       - Merges dual matching outputs and processes them through the cross-attention Reranking Model.
       - Logs detailed reranking rationale offsets to `retrieval_reasoning_logs`.
                        |
                        v
       [ STAGE 5: CONTEXT WINDOW OPTIMIZATION ENGINE ]
       - Strips semantic duplication across overlapping chunks utilizing `context_deduplication_registry`.
       - Classifies chunks by materiality and source trust; adjusts context budgets dynamically.
       - Compresses low-value fragments, packing the most authoritative evidence.
                        |
                        v
       [ STAGE 6: GROUNDING SYSTEM PROMPT & AUDIT SNAPSHOTS ]
       - Enforces strict context-formatting rules: "Do NOT reply if text evidence content is missing."
       - Saves point-in-time conversation memory states to `conversation_memory_sessions`.
       - Renders output response containing inline clickable coordinate citations.
```

---

## 2. Ingestion, Chunking, & Cost-Optimized Embedding Pipeline

Instead of applying blind character-count splits (which slice sentences in half and fragment critical financial tables), the system utilizes a **Structural Layout-Aware Chunking Strategy**:

### 2.1 Chunking Logic:
1. **Structural Segmentation**: Documents are parsed by identifying structural elements (headers, tables, paragraphs, page breaks) rather than character limits.
2. **Table-Aware Context Retention**: Raw Markdown tables are extracted as unified, standalone chunks. To ensure searchability, the table title, column headings, and bounding context are prepended directly to the chunk text representation.
3. **Overlapping Sliding Matrix**: Standard text sections use a sliding semantic overlap ($512$-token window length with a $128$-token step boundary) to preserve semantic cohesion across chunk boundaries.

### 2.2 Cost-Optimized Embedding Flow:
To minimize cost-per-embedding overheads under heavy ingestion loads, the system integrates a strict pre-filtering pipeline:

```
[ INCOMING PARSED CHUNK TEXT ]
               |
               v
 [ COMPUTE CRYPTOGRAPHIC TOKEN SHA256 HASH ]
               |
               v
 [ SEMANTIC CACHE LOOKUP ] (Maps query signature against `semantic_cache_registry`)
               |
        +------+------+
        |             |
        v (Cache Hit) v (Cache Miss)
 [ REUSE EMBEDDINGS ]                          [ INVOKE AZURE OPENAI PIPELINE ]
 - Instantly records mapping.                  - Groups chunks into bulk sizes (max 500 lines).
 - Bypasses Azure API execution.               - Executes `text-embedding-3-large`.
 - Saving: 100% token cost optimization.       - Writes output vectors to DB register.
```

---

## 3. Azure AI Search Index Strategy & Multi-Tenant Isolation

To guarantee fast queries across large document indexes while preventing cross-entity queries, the vector index applies a strict partitioning structure.

### 3.1 Tenant Isolation Model:
The system implements a **Shared Index with Rigid Metadata Partitioning**. Every search query is constrained by a deterministic security filter. The platform injects tenant-specific context into every vector transaction, blocking cross-tenant data leaks.

### 3.2 Azure AI Search Index Schema Definition (JSON Index Blueprint):
```json
{
  "name": "corpstage-vector-index-prod",
  "fields": [
    { "name": "id", "type": "Edm.String", "key": true, "searchable": false, "filterable": false },
    { "name": "tenant_id", "type": "Edm.String", "key": false, "searchable": false, "filterable": true },
    { "name": "document_id", "type": "Edm.String", "key": false, "searchable": false, "filterable": true },
    { "name": "chunk_id", "type": "Edm.String", "key": false, "searchable": false, "filterable": true },
    { "name": "fiscal_year", "type": "Edm.Int32", "key": false, "searchable": false, "filterable": true },
    
    { "name": "facility_id", "type": "Edm.String", "key": false, "searchable": false, "filterable": true },
    { "name": "framework_standard", "type": "Edm.String", "key": false, "searchable": true, "filterable": true },
    { "name": "ontology_classification", "type": "Edm.String", "key": false, "searchable": true, "filterable": true },
    { "name": "security_classification", "type": "Edm.String", "key": false, "searchable": false, "filterable": true },
    
    { "name": "chunk_text_content", "type": "Edm.String", "searchable": true, "filterable": false, "analyzer": "en.microsoft" },
    { "name": "ocr_confidence_score", "type": "Edm.Double", "searchable": false, "filterable": true },
    
    {
      "name": "vector_content_embedding",
      "type": "Collection(Edm.Single)",
      "dimensions": 3072,
      "vectorSearchProfile": "corpstage-cos-vector-profile"
    }
  ],
  "vectorSearch": {
    "algorithms": [
      {
        "name": "corpstage-hnsw-algorithm",
        "kind": "hnsw",
        "parameters": {
          "m": 4,
          "efConstruction": 400,
          "efSearch": 500,
          "metric": "cosine"
        }
      }
    ],
    "profiles": [
      {
        "name": "corpstage-cos-vector-profile",
        "algorithm": "corpstage-hnsw-algorithm"
      }
    ]
  }
}
```

---

## 4. Multi-Dimensional Hybrid Retrieval & Reranking Architecture

To maximize retrieval precision, the platform integrates structural keyword tokenization (keyword match accuracy) with contextual vector embeddings (semantic comprehension):

```
       [ INBOUND NATURAL USER QUERY ] (e.g. "European CBAM tariff impact on steel mill")
                        |
         +--------------+--------------+
         |                             |
         v (Branch 1: Keyword)         v (Branch 2: Vector Space)
[ FIRST MATCH: BM25 SEARCH ]     [ SECOND MATCH: COSINE VECTOR ]
- Token matches keyword terms.   - Computes embedding of user query text.
- Scores frequency and context.  - Scans vector distance indexes.
         |                             |
         +--------------+--------------+
                        |
                        v
       [ STAGE 3: METADATA & TENANT PURGE ]
       - Applies deterministic filter: `tenant_id eq 'rotterdam-smelting-uuid'`.
       - Strips candidates outside the target scopes.
                        |
                        v
       [ STAGE 4: RECIPROCAL RANK FUSION (RRF) ]
       - Merges keyword order with similarity scores using the Reciprocal Rank formula.
                        |
                        v
       [ STAGE 5: CROSS-ATTENTION COGNITIVE RERANKER ]
       - Invokes dynamic Reranking Models (e.g., Cohere Rerank / Azure AI Search Reranker).
       - Filters top-K elements to match prompt safety margins (Cost Optimization).
                        |
                        v
       [ HIGHEST DENSITY GROUNDED COGNITIVE CONTEXT ] (Sent to LLM Grounding prompt)
```

---

## 5. Model-Based Grounding & Explainability Scoring

To meet regulatory standards for compliance audits, the architecture calculates a **Grounded Retrieval Confidence Score ($S_{\text{ground}}$)** for every retrieved chunk:

$$S_{\text{ground}} = \alpha \cdot \text{Similarity}_{\text{cosine}} + \beta \cdot T_{\text{source\_doc}} + \gamma \cdot C_{\text{ocr\_confidence\_level}}$$

Where:
* $\text{Similarity}_{\text{cosine}} \in [0,1]$: Vector cosine closeness of user query to chunk text.
* $T_{\text{source\_doc}} \in [0,1]$: Static coefficient rating the trustworthiness of document types (e.g., Audited PDF = $0.95$, Internal draft presentation = $0.65$).
* $C_{\text{ocr\_confidence\_level}} \in [0,1]$: Mean character-reading confidence score computed at OCR ingest.
* $\alpha, \beta, \gamma \in [0,1], \quad \alpha + \beta + \gamma = 1$: System weighting coefficients configured in enterprise-level tenants.

Every conversational answer output displays an interactive **Grounding Rationale Card** to keep AI workflows explainable and transparent:

```
+-------------------------------------------------------------+
| COGNITIVE GROUNDING PROVENANCE                              |
+-------------------------------------------------------------+
| ANSWER REFERENCE: "Net zero target is set to Q4 2045"       |
|                                                             |
| - Primary Document Sources:  sustainability_report_2026.pdf |
| - High-Density Chunk Anchor: Page 4, Section 2.1            |
| - Retrieval Confidence:      92.4% (Cosine: 0.94, OCR: 0.98)|
| - Grounding Weighting model: DEFAULT_ESG_V2                 |
+-------------------------------------------------------------+
```

---

## 6. Retrieval Policy Engine & Semantic Access Control

To restrict semantic retrieval scopes dynamically without modifying the underlying vector payload, the system implements a **Decoupled Security Filter & Policy Interpreter Layer**:

```
[ Natural Query ] -> [ Identity Matrix ] -> [ Scope Interceptor ] -> [ Modified Context Filter ]
```

### 6.1 Policy Hierarchy and Inheritance Rules:
* **Tenant Default Policies**: Base rules applying across all tenant files (e.g. "All extractions must target fiscal documents under active standard codes").
* **Role-Specific Exclusions (Row-Level Constraints)**:
  - *Internal ESG Analyst*: Grounding restricted to active public disclosures and certified supplier data. Cannot retrieve historical draft calculations or raw finance templates in the `reference` schema.
  - *Regulatory Lead Auditor*: Unrestricted access. Can query historical, overridden, or superseded models (`vector_embeddings.is_stale = true`) to analyze decision transitions.
  - *Procurement Specialist*: Restricted dynamically to supplier-uploaded evidence files, blocking exposure to central corporate financial reports.
* **Sensitivity-based Redaction filters**: Embedding metadata tags (like `security_classification = 'CONFIDENTIAL_PAYROLL'`) trigger policy-based search rejections before querying Azure AI Search, preventing leakage.

---

## 7. Context Window Optimization Engine

To scale chatbot efficiency, prevent model context saturation, and control token costs (avoiding low-value conversational noise), the platform enforces **Token Budget Optimization Rules**:

### 7.1 Optimization Workflow:
1. **Deduplication Check (`context_deduplication_registry`)**: During parallel chunk retrieval, the engine calculates cosine distances between retrieved chunks. If chunk $A$ has a semantic overlap similarity rating $\ge 0.88$ with chunk $B$, chunk $B$ (representing a lower-trust document source) is suppressed from the payload context.
2. **Prioritization Framework Mappings (`semantic_context_prioritization`)**:
   - Chunks derived from third-party certified auditors (designated `source_trust = 0.95`) bypass standard token limits and are pinned first.
   - Core regulatory parameters (e.g., target CSRD index tags) are assigned priority weights over casual prose blocks.
3. **Adaptive Chunk Sizing and Compression**: For conversational exploration sessions, the optimizer dynamically calculates available tokens based on active model constraints (e.g. reserving exactly $80\%$ of budget for references and $20\%$ for response synthesis). Extra prose content is summarized by GPT-4o-mini inside background tasks prior to final generation.

---

## 8. Conversational Memory Governance & Audited Explorer Threads

Conversational copilot systems require short-term semantic memory to support iterative compliance investigations (e.g. "Check emission factors on the previous supplier invoice"). The system governs these sessions via a **Tenant-Protected Continuity Registry**:

```
 [ USER PROMPT "Show me detail coordinates of that error" ]
                        |
                        v
     [ LOAD ACTIVE CONVERSATION SESSION REGISTER ]
     - Reads the active conversation session map inside `conversation_memory_sessions`.
     - Validates that the active tenant ID matches the user's current session setting.
                        |
                        v
     [ REPLAY CONVERSAL HISTORICAL LINEAGE ]
     - Extracts the previous query, retrieved chunk IDs, and model response.
     - Merges previous evidence context with current query structure using sliding window ratios.
                        |
                        v
     [ APPLY EXPIRED MEMORY DECAY ]
     - Conversational memory elements expire automatically after an inactive period (e.g. 60 minuets).
     - Fully deletes sensitive memory logs to preserve privacy compliance parameters.
```

---

## 9. Comprehensive PostgreSQL Schema DDL Specification (v10.0.0-PROD)

The database schema isolates indexing configurations, model parameters, semantic access policies, context optimization matrices, and retrieval state monitors under the **`ai_governance`** and **`workflow`** namespaces, ensuring clean tenant partitioning via Row-Level Security (RLS).

```sql
-- CORPSTAGE ENTERPRISE COMPLETE VECTOR & RAG INTELLIGENCE SCHEMA (v10.0.0-PROD)
-- Target Platform: PostgreSQL 16+ with Row-Level Security enabled.

CREATE SCHEMA IF NOT EXISTS reference;
CREATE SCHEMA IF NOT EXISTS ontology;
CREATE SCHEMA IF NOT EXISTS hierarchy;
CREATE SCHEMA IF NOT EXISTS evidence;
CREATE SCHEMA IF NOT EXISTS ai_governance;
CREATE SCHEMA IF NOT EXISTS transactional;
CREATE SCHEMA IF NOT EXISTS workflow;

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ==============================================================================
-- 1. BASE EMBEDDING MODELS & REGISTRY SYSTEMS
-- ==============================================================================

CREATE TABLE IF NOT EXISTS ai_governance.embedding_models (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    provider_name VARCHAR(100) NOT NULL,            -- e.g., 'Azure OpenAI', 'HuggingFace'
    model_name VARCHAR(150) NOT NULL,               -- e.g., 'text-embedding-3-large', 'text-embedding-3-small'
    embedding_dimension INT NOT NULL,               -- e.g., 1536, 3072
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    cost_per_1m_tokens NUMERIC(10, 6) NOT NULL,     -- Pricing metrics for financial calculations
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.embedding_batches (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    model_id UUID NOT NULL REFERENCES ai_governance.embedding_models(id) ON DELETE RESTRICT,
    
    batch_status VARCHAR(50) DEFAULT 'queued' NOT NULL CHECK (batch_status IN ('queued', 'generating', 'syncing_vector_store', 'completed', 'failed')),
    total_chunks_count INT DEFAULT 0 NOT NULL,
    processed_chunks_count INT DEFAULT 0 NOT NULL,
    total_token_count INT DEFAULT 0 NOT NULL,
    
    started_at TIMESTAMP WITH TIME ZONE,
    completed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 2. VECTOR EMBEDDINGS DATA LEDGER & CHUNKS REFERENCE
-- ==============================================================================

CREATE TABLE IF NOT EXISTS ai_governance.vector_embeddings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    batch_id UUID NOT NULL REFERENCES ai_governance.embedding_batches(id) ON DELETE CASCADE,
    document_id UUID NOT NULL,                       -- Maps back to primary files
    chunk_id UUID NOT NULL,                          -- Maps back to primary layout partitions
    
    chunk_hash CHAR(64) NOT NULL,                   -- SHA256 of text to handle deduplication
    original_text_length INT NOT NULL,               -- Length metrics for tokens calculation
    model_version_tag VARCHAR(100) NOT NULL,        -- Locked model identifier
    
    -- Coordinate bounds mapped for UI overlays
    page_number INT NOT NULL,
    bounding_box_coordinates JSONB NOT NULL,         -- Coordinates JSON: {"top": 12.2, "left": 34.5, "width": 10.0, "height": 4.5}
    
    floats_vector REAL[],                           -- Stores raw dimension floats array for local recovery
    is_stale BOOLEAN DEFAULT FALSE NOT NULL,         -- Flagged if chunk content was updated
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_tenant_chunk_hash UNIQUE (tenant_id, chunk_hash, model_version_tag)
);

-- ==============================================================================
-- 3. THE COST-EFFECTIVE SEMANTIC CACHE REPOSITORY
-- ==============================================================================

CREATE TABLE IF NOT EXISTS ai_governance.semantic_cache_registry (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    text_content_hash CHAR(64) NOT NULL,            -- Index hash to match chunk text
    referenced_embedding_id UUID NOT NULL REFERENCES ai_governance.vector_embeddings(id) ON DELETE CASCADE,
    
    hit_frequency_count INT DEFAULT 1 NOT NULL,      -- Evaluates cache reuse rate
    tokens_saved_estimate INT DEFAULT 0 NOT NULL,   -- Calculates saved token expenses
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    last_accessed_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_tenant_cache_hash UNIQUE (tenant_id, text_content_hash)
);

-- ==============================================================================
-- 4. ENTERPRISE RETRIEVAL POLICY ENGINE
-- ==============================================================================

CREATE TABLE IF NOT EXISTS ai_governance.retrieval_policy_registry (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    policy_name VARCHAR(150) UNIQUE NOT NULL,       -- e.g. 'FINANCE_RESTRICTED_EMERGENCY', 'AUDITOR_TRACE_ALL'
    description TEXT NOT NULL,
    is_version_locked BOOLEAN DEFAULT TRUE NOT NULL,
    version_tag VARCHAR(50) DEFAULT 'v1.0.0' NOT NULL,
    
    policy_definition JSONB NOT NULL,               -- Rules structure: {"allow_stale_retrieval": false, "schema_restrictions": ["reference"]}
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.tenant_retrieval_policies (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    policy_id UUID NOT NULL REFERENCES ai_governance.retrieval_policy_registry(id) ON DELETE RESTRICT,
    
    enforcement_status VARCHAR(50) DEFAULT 'ACTIVE' NOT NULL CHECK (enforcement_status IN ('ACTIVE', 'DRY_RUN_MONITOR', 'DISABLED')),
    is_inherited_by_sub_tenants BOOLEAN DEFAULT TRUE NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_tenant_policy_binding UNIQUE (tenant_id, policy_id)
);

CREATE TABLE IF NOT EXISTS ai_governance.retrieval_policy_assignments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    role_name VARCHAR(100) NOT NULL,                -- e.g., 'Lead Financial Auditor', 'Junior Operations Analyst'
    policy_id UUID NOT NULL REFERENCES ai_governance.retrieval_policy_registry(id) ON DELETE CASCADE,
    
    priority_order INT DEFAULT 1 NOT NULL,           -- Direct ordering to resolve matching overlaps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 5. FINE-GRAINED SEMANTIC ACCESS CONTROLS
-- ==============================================================================

CREATE TABLE IF NOT EXISTS ai_governance.semantic_access_policies (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    policy_label VARCHAR(150) NOT NULL,             -- e.g. 'ROTTERDAM_SENSITIVE_REDACTION'
    
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.semantic_visibility_rules (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    policy_id UUID NOT NULL REFERENCES ai_governance.semantic_access_policies(id) ON DELETE CASCADE,
    
    user_group_identifier VARCHAR(100) NOT NULL,    -- e.g. 'FINANCE_ADMINS', 'LEGAL_COMPLIANCE'
    permitted_security_classification VARCHAR(100) NOT NULL CHECK (permitted_security_classification IN ('PUBLIC', 'INTERNAL', 'RESTRICTED_FINANCE', 'CONFIDENTIAL_PAYROLL')),
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.entity_level_vector_permissions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    user_group_identifier VARCHAR(100) NOT NULL,
    authorized_facility_id VARCHAR(100) NOT NULL,   -- Maps entity facilities e.g. 'ROTTERDAM_SMELTING'
    
    is_read_authorized BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.retrieval_scope_constraints (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    policy_assignment_id UUID NOT NULL REFERENCES ai_governance.retrieval_policy_assignments(id) ON DELETE CASCADE,
    
    constraint_type VARCHAR(50) NOT NULL CHECK (constraint_type IN ('FISCAL_YEAR_LIMIT', 'GEOGRAPHIC_REGION_LOCK', 'FRAMEWORK_STANDARD_RESTRICTION')),
    constraint_operator VARCHAR(20) NOT NULL CHECK (constraint_operator IN ('EQUALS', 'ARRAY_INCLUDES', 'LESS_THAN_OR_EQUAL')),
    constraint_parameter_values VARCHAR(255)[] NOT NULL, -- list filter limits e.g., ["2026", "2025"]
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 6. CONTEXT WINDOW OPTIMIZATION ENGINE
-- ==============================================================================

CREATE TABLE IF NOT EXISTS ai_governance.context_optimization_profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    profile_name VARCHAR(150) UNIQUE NOT NULL,      -- e.g. 'EXTRACTION_DENSE_GROUNDING', 'CONVERSATIONAL_BUDGET_RECOMPUTE'
    
    max_context_token_limit INT NOT NULL,           -- e.g. 128000
    evidence_reserve_ratio NUMERIC(3,2) NOT NULL,    -- e.g., 0.85 (85% coordinates/quotes, 15% system prompting)
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.context_budget_rules (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    profile_id UUID NOT NULL REFERENCES ai_governance.context_optimization_profiles(id) ON DELETE CASCADE,
    
    rule_priority_index INT NOT NULL,
    target_taxonomy_code VARCHAR(150),              -- Specific standard code target if matching
    custom_relevance_threshold NUMERIC(4,3) NOT NULL,-- e.g. 0.72 minimum cosine similarity score
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.semantic_context_prioritization (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    profile_id UUID NOT NULL REFERENCES ai_governance.context_optimization_profiles(id) ON DELETE CASCADE,
    
    document_source_type VARCHAR(100) NOT NULL,     -- e.g., 'Audited ESG report', 'Unsigned internal spreadsheet'
    priority_adjustment_modifier NUMERIC(4,3) NOT NULL, -- Added to score during retrieval filtering e.g. +0.150
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.context_deduplication_registry (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    profile_id UUID NOT NULL REFERENCES ai_governance.context_optimization_profiles(id) ON DELETE CASCADE,
    
    deduplication_method VARCHAR(50) DEFAULT 'COSINE_DISTANCE' NOT NULL,
    similarity_ceiling_threshold NUMERIC(4,3) NOT NULL, -- Blocks elements with scores higher than this (e.g. 0.880)
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 7. RETRIEVAL SESSIONS & AUDITOR EXPLANATIONS COGNITIVE TRACES
-- ==============================================================================

CREATE TABLE IF NOT EXISTS ai_governance.retrieval_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    user_id UUID NOT NULL,                           -- Main security actor
    
    session_type VARCHAR(50) DEFAULT 'AUDITOR_COPILOT' NOT NULL CHECK (session_type IN ('EXTRACTION_GROUNDING', 'AUDITOR_COPILOT', 'REGULATORY_FRAME_MAPPING')),
    user_query TEXT NOT NULL,
    query_tokens_count INT DEFAULT 0 NOT NULL,
    
    retrieval_method VARCHAR(50) NOT NULL CHECK (retrieval_method IN ('VECTOR_ONLY', 'KEYWORD_BM25', 'HYBRID_RRF_RERANKED')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.retrieval_results (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id UUID NOT NULL REFERENCES ai_governance.retrieval_sessions(id) ON DELETE CASCADE,
    embedding_id UUID NOT NULL REFERENCES ai_governance.vector_embeddings(id) ON DELETE CASCADE,
    
    retrieval_rank_order INT NOT NULL,               -- Rank index order in final grounding prompt
    similarity_score NUMERIC(5,4) NOT NULL,         -- Vector match accuracy value
    is_used_in_llm_generation BOOLEAN DEFAULT TRUE NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.retrieval_confidence_scores (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    result_id UUID NOT NULL REFERENCES ai_governance.retrieval_results(id) ON DELETE CASCADE,
    
    aggregated_trust_index NUMERIC(5,4) NOT NULL,   -- Composite weighting score (0.0000 to 1.0000)
    cosine_weight NUMERIC(4,3) NOT NULL,
    source_trust_weight NUMERIC(4,3) NOT NULL,
    ocr_confidence_weight NUMERIC(4,3) NOT NULL,
    
    explanation_rationale_trace TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.retrieval_reasoning_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id UUID NOT NULL REFERENCES ai_governance.retrieval_sessions(id) ON DELETE CASCADE,
    
    overall_retrieval_match_count INT NOT NULL,
    keyword_hit_total INT NOT NULL,
    vector_hit_total INT NOT NULL,
    
    analysis_findings_summary TEXT NOT NULL,         -- Explanation why standard terms mapped to target nodes
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.retrieval_explanations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    reasoning_log_id UUID NOT NULL REFERENCES ai_governance.retrieval_reasoning_logs(id) ON DELETE CASCADE,
    target_embedding_id UUID NOT NULL REFERENCES ai_governance.vector_embeddings(id) ON DELETE CASCADE,
    
    local_relevance_notes TEXT NOT NULL,            -- e.g. "Authoritative match on Scope 2 standard definitions"
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.reranking_explanations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    reasoning_log_id UUID NOT NULL REFERENCES ai_governance.retrieval_reasoning_logs(id) ON DELETE CASCADE,
    target_embedding_id UUID NOT NULL REFERENCES ai_governance.vector_embeddings(id) ON DELETE CASCADE,
    
    pre_rerank_position INT NOT NULL,
    post_rerank_position INT NOT NULL,
    rerank_evaluation_shift INT NOT NULL,            -- Rank change offset (e.g. +3, -2)
    reranker_confidence_score NUMERIC(5,4) NOT NULL,
    
    rerank_reason_code TEXT NOT NULL,               -- e.g., 'SEMANTIC_TENSOR_MATCH_CONFIRMED'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.retrieval_path_lineage (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id UUID NOT NULL REFERENCES ai_governance.retrieval_sessions(id) ON DELETE CASCADE,
    
    originating_source_registry VARCHAR(100) NOT NULL, -- e.g. 'Azure AI Search index: corpstage-vector-index-prod'
    retrieval_execution_pipeline VARCHAR(150) NOT NULL, -- Code function pathway trace details
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 8. VECTOR LIFECYCLE GOVERNANCE & DRIFT REGISTRIES
-- ==============================================================================

CREATE TABLE IF NOT EXISTS ai_governance.embedding_lifecycle_registry (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    target_model_id UUID NOT NULL REFERENCES ai_governance.embedding_models(id) ON DELETE RESTRICT,
    
    active_lifecycle_status VARCHAR(50) DEFAULT 'ACTIVE' NOT NULL CHECK (active_lifecycle_status IN ('ACTIVE', 'STALE_WARNING', 'ARCHIVED_READ_ONLY', 'RETIRED')),
    stale_vector_percentage NUMERIC(5,4) DEFAULT 0.0000 NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.vector_retirement_policies (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    lifecycle_id UUID NOT NULL REFERENCES ai_governance.embedding_lifecycle_registry(id) ON DELETE CASCADE,
    
    policy_term_months INT DEFAULT 36 NOT NULL,      -- Vector retirement timeline bounds
    stale_threshold_percentage NUMERIC(4,3) DEFAULT 0.350 NOT NULL, 
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.reindexing_policies (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    lifecycle_id UUID NOT NULL REFERENCES ai_governance.embedding_lifecycle_registry(id) ON DELETE CASCADE,
    
    reindex_schedule_cron VARCHAR(100) DEFAULT '0 0 1 * *' NOT NULL, -- Scheduled index reviews
    auto_trigger_reembedding BOOLEAN DEFAULT TRUE NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.stale_embedding_tracking (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    lifecycle_id UUID NOT NULL REFERENCES ai_governance.embedding_lifecycle_registry(id) ON DELETE CASCADE,
    target_embedding_id UUID NOT NULL REFERENCES ai_governance.vector_embeddings(id) ON DELETE CASCADE,
    
    reason_flag VARCHAR(100) NOT NULL,              -- e.g. 'ONTOLOGY_SUPERSEDED', 'FISCAL_YEAR_RETIRED'
    stale_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 9. CONVERSATIONAL MEMORY GOVERNANCE
-- ==============================================================================

CREATE TABLE IF NOT EXISTS ai_governance.conversation_memory_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    user_id UUID NOT NULL,
    
    is_session_active BOOLEAN DEFAULT TRUE NOT NULL,
    memory_decay_duration_minutes INT DEFAULT 60 NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    last_interaction_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.grounded_memory_contexts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    memory_session_id UUID NOT NULL REFERENCES ai_governance.conversation_memory_sessions(id) ON DELETE CASCADE,
    
    raw_markdown_memory_payload TEXT NOT NULL,       -- Parsed text thread contexts
    tokens_allocated_size INT NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.conversational_retrieval_history (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    memory_session_id UUID NOT NULL REFERENCES ai_governance.conversation_memory_sessions(id) ON DELETE CASCADE,
    retrieval_session_id UUID NOT NULL REFERENCES ai_governance.retrieval_sessions(id) ON DELETE CASCADE,
    
    relevance_consecutive_index INT NOT NULL,        -- Index tracks dialog progress
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.memory_governance_rules (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    profile_role VARCHAR(100) NOT NULL,
    
    block_previous_context_replay BOOLEAN DEFAULT FALSE NOT NULL, -- Limits historical trace tracking if security is high
    max_history_turns_count INT DEFAULT 5 NOT NULL,  -- Memory window width bounds
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 10. SYSTEM TELEMETRY & VECTOR COHERENCE INDEXES
-- ==============================================================================

CREATE TABLE IF NOT EXISTS ai_governance.vector_index_registry (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    index_name VARCHAR(150) UNIQUE NOT NULL,        -- Name matching Azure Target
    model_id UUID NOT NULL REFERENCES ai_governance.embedding_models(id) ON DELETE RESTRICT,
    
    total_allocated_document_vectors INT DEFAULT 0 NOT NULL,
    active_dimensions_used INT NOT NULL,            -- e.g., 3072
    sync_status VARCHAR(50) DEFAULT 'coherent' NOT NULL CHECK (sync_status IN ('coherent', 'sync_syncing_background', 'reindexing_staged', 'stale_mismatch')),
    
    last_synced_at TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.embedding_drift_metrics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    recorded_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    
    sample_size_count INT NOT NULL,
    centroid_distance_shift NUMERIC(6,5) NOT NULL,  -- Measures semantic vector drift
    outlier_count INT DEFAULT 0 NOT NULL,
    drift_alert_level VARCHAR(20) DEFAULT 'LOW' NOT NULL CHECK (drift_alert_level IN ('LOW', 'MEDIUM', 'HIGH_REINDEX_REQUIRED'))
);

CREATE TABLE IF NOT EXISTS ai_governance.retrieval_observability_metrics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    logged_date DATE NOT NULL,
    
    total_queries_served INT DEFAULT 0 NOT NULL,
    p95_retrieval_latency_ms INT NOT NULL,
    hallucination_correlation_index NUMERIC(5,4) NOT NULL,
    mean_retrieval_relevance_score NUMERIC(5,4) NOT NULL,
    
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_daily_rag_observability UNIQUE (tenant_id, logged_date)
);

-- ==============================================================================
-- COMPOSITE INDEXES FOR HIGH-THROUGHPUT TUNING
-- ==============================================================================

CREATE INDEX idx_vector_embeddings_doc_chunk ON ai_governance.vector_embeddings(tenant_id, document_id, chunk_id);
CREATE INDEX idx_vector_embeddings_hash ON ai_governance.vector_embeddings(tenant_id, chunk_hash, is_stale);
CREATE INDEX idx_cache_registry_hash ON ai_governance.semantic_cache_registry(tenant_id, text_content_hash);
CREATE INDEX idx_retrieval_sessions_user ON ai_governance.retrieval_sessions(tenant_id, user_id, session_type);
CREATE INDEX idx_retrieval_results_session ON ai_governance.retrieval_results(session_id, similarity_score DESC);
CREATE INDEX idx_confidence_scores_result ON ai_governance.retrieval_confidence_scores(result_id);
CREATE INDEX idx_drift_metrics_tenant ON ai_governance.embedding_drift_metrics(tenant_id, recorded_at);

-- Performance tuning indices for added tables
CREATE INDEX idx_retrieval_policy_user ON ai_governance.retrieval_policy_assignments(tenant_id, role_name);
CREATE INDEX idx_semantic_vis_rules ON ai_governance.semantic_visibility_rules(policy_id);
CREATE INDEX idx_entity_permissions ON ai_governance.entity_level_vector_permissions(tenant_id, user_group_identifier);
CREATE INDEX idx_reasoning_logs_session ON ai_governance.retrieval_reasoning_logs(session_id);
CREATE INDEX idx_rerank_exp_reasoning ON ai_governance.reranking_explanations(reasoning_log_id);
CREATE INDEX idx_conversation_session_usr ON ai_governance.conversation_memory_sessions(tenant_id, user_id, is_session_active);
CREATE INDEX idx_stale_embed_tracking ON ai_governance.stale_embedding_tracking(lifecycle_id);
```

---

## 10. PostgreSQL Row-Level Security (RLS) Isolation Policies

To ensure complete multi-tenant boundaries (guaranteeing engineers at `Gary Indiana Works` cannot read embeddings, retrieval policies, or query context from `Rotterdam Smelting HQ`), PostgreSQL RLS policies are applied directly to the vector tables:

```sql
-- Enable Row Level Security globally on structural vector domains
ALTER TABLE ai_governance.embedding_batches ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_governance.vector_embeddings ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_governance.semantic_cache_registry ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_governance.tenant_retrieval_policies ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_governance.retrieval_policy_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_governance.semantic_access_policies ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_governance.entity_level_vector_permissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_governance.context_optimization_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_governance.retrieval_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_governance.embedding_lifecycle_registry ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_governance.conversation_memory_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_governance.memory_governance_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_governance.embedding_drift_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_governance.retrieval_observability_metrics ENABLE ROW LEVEL SECURITY;

-- Creating Tenant RLS Gateway Policies matching Transaction session UUID parameters
CREATE POLICY isolation_embedding_batches ON ai_governance.embedding_batches
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY isolation_vector_embeddings ON ai_governance.vector_embeddings
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY isolation_semantic_cache ON ai_governance.semantic_cache_registry
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY isolation_retrieval_policy ON ai_governance.tenant_retrieval_policies
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY isolation_retrieval_assignments ON ai_governance.retrieval_policy_assignments
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY isolation_semantic_access ON ai_governance.semantic_access_policies
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY isolation_entity_permissions ON ai_governance.entity_level_vector_permissions
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY isolation_optimization_profiles ON ai_governance.context_optimization_profiles
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY isolation_retrieval_sessions ON ai_governance.retrieval_sessions
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY isolation_embedding_lifecycle ON ai_governance.embedding_lifecycle_registry
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY isolation_conversation_memory ON ai_governance.conversation_memory_sessions
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY isolation_memory_rules ON ai_governance.memory_governance_rules
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY isolation_embedding_drift ON ai_governance.embedding_drift_metrics
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY isolation_retrieval_obs ON ai_governance.retrieval_observability_metrics
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);
```

---

## 11. Progressive Re-Embedding & Vector Lifecycle Policies

Vector spaces deteriorate under continuous schema extensions, nomenclature changes, or when outdated guidelines are retired (e.g. CSRD update iterations). The platform mitigates this through a structured **Selective Re-Embedding & Retirement Strategy**:

```
 [ DETECT EXTENSION SCHEDULE OR VERSION SHIFT ]
                       |
                       v
 [ SCAN STALE OR RETIRED VECTOR CRITERIA ]
 - Checks `ai_governance.stale_embedding_tracking` for affected chunk records.
 - Sets lifecycle state to `STALE_WARNING` or `RETIRED`.
                       |
                       v
 [ TRIGGER Selective REINDEXING BATCH WORKER ]
 - Background job retrieves target chunks requiring updates.
 - Calls Azure OpenAI APIs to generate fresh `text-embedding-3-large` outputs.
 - Bypasses untouched elements via hashes check, preventing unnecessary token usage.
                       |
                       v
 [ ASYNC SYNC PLANE REPLAY ]
 - Stream updates to overwrite old document indexing vectors in Azure AI Search.
 - Transitions index registry status to `coherent` without downtime.
```

---

## 12. Hallucination Prevention & Audit Defensibility Guidelines

To keep conversational search and semantic exploration completely aligned with original source documents, the RAG prompt assembler enforces strict compliance rules:

1. **Explicit Grounding Enforcement**: Prompts contain high-integrity system directives:
   ```
   "You are an objective auditor. Answer the user query using *only* the facts listed below.
    If the context does not contain sufficient details config, reject compilation. Do not use external facts."
   ```
2. **Dynamic Quote Assertion Loops**:
   - The conversational generator outputs verbatim source quotes alongside its explanatory text.
   - Post-extraction validation threads check the generated quote string against the raw character layout of the matching chunk stored in PostgreSQL.
   - If the quote text fails comparison checks (e.g., matching coordinates yield empty or unaligned text strings), the response is flagged as a hallucination event. It is blocked from output view, and logged to `retrieval_observability_metrics` for engineering team review.
3. **Immutable Retrieval Logging**: Every conversational copilot transaction logs its exact retrieval steps, similarity parameters, and active model versions to `retrieval_results` and `retrieval_confidence_scores`, providing complete audit defensibility.
