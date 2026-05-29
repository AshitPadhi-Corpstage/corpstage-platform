# CorpStage AI Extraction & Intelligence Engine
## Enterprise-Grade AI-Native ESG & Financial Intelligence Pipeline (v5.0.0-PROD)

This document specifies the architecture, data structures, workflows, and algorithmic governance modules for the **AI Extraction & Intelligence Engine** of the CorpStage Platform.

This engine processes structured document chunks (OCR'd text, tables, and page coordinate schemas) and extracts precise, auditable corporate ESG metrics and financial indicators, compiling evidence chains that map back to global compliance frameworks (CSRD/ESRS, GRI, ISSB, BRSR, SEC).

---

## 1. Overall AI Extraction Architecture

The processing architecture follows an **Evidence-First, Asynchronous, Multi-Stage Pipeline**. To prevent hallucination and secure auditability, the Large Language Model (LLM) is *never* allowed to execute raw reasoning over a full document. Instead, it operates over semantic page chunks, generating a strict verifiable trace linking every metric back to its original bounding box coordinates.

```
+---------------------------------------------------------------------------------------------------+
|                              AZURE BLOB STORAGE & POSTGRESQL STAGE                                |
|  - Raw PDF Document Chunks   - Page-Level Normalized coordinate charts   - Ingestion Job Telemetry|
+---------------------------------------------------------------------------------------------------+
                                                  |
                                                  | Trigger: 'documents.processed' event
                                                  v
+---------------------------------------------------------------------------------------------------+
|                               AZURE SERVICE BUS ROUTING GATEWAY                                   |
|  - Queue Name: 'corpstage-intelligence-extraction'                                               |
+---------------------------------------------------------------------------------------------------+
                                                  |
                                                  | Consume Event (Worker Thread)
                                                  v
+---------------------------------------------------------------------------------------------------+
|                         STAGE 1: DOCUMENT CLASSIFICATION & INTENT ROUTER                           |
|  - Model: GPT-4o-mini (Cost-Optimized)                                                            |
|  - Task: Analyzes document metadata to classify origin (e.g. Utility Bills vs Corporate Report)   |
|  - Maps source trust coordinates based on Document Classification Type                           |
+---------------------------------------------------------------------------------------------------+
                                                  |
                                                  | Route with Target Ontologies
                                                  v
+---------------------------------------------------------------------------------------------------+
|                         STAGE 2: HYBRID VECTOR & TEXT GROUNDING SEARCH                            |
|  - Search Core: Azure AI Search / BM25 Retrievor                                                   |
|  - Task: Matches compliance target metrics (e.g., Scope 1, fuel spend) with top 5 relevant chunks  |
+---------------------------------------------------------------------------------------------------+
                                                  |
                                                  | Grounded Chunks + Prompt Templates (Prompt Version)
                                                  v
+---------------------------------------------------------------------------------------------------+
|                         STAGE 3: PARALLEL STRUCTURED EXTRACTION HARVEST                           |
|  - Model: GPT-4o (Deep Reasoning / Strict JSON Output Schema Mode)                               |
|  - Task: Extracts raw numerical values, units, bounding boxes, and quote snippets                 |
+---------------------------------------------------------------------------------------------------+
                                                  |
                                                  | Raw Extractions Payload
                                                  v
+---------------------------------------------------------------------------------------------------+
|                         STAGE 4: DETERMINISTIC VERFICATION & CONFLICT FILTER                      |
|  - Task: Performs cross-unit normalizations, checksum calculations, and trust evaluations         |
|  - Flags extraction conflicts (such as overlapping statements or values contradicting ERP)     |
+---------------------------------------------------------------------------------------------------+
                                                  |
                                                  | Grounded Metadata Packages
                                                  v
+---------------------------------------------------------------------------------------------------+
|                                  RELATIONAL COGNITIVE DATABASE                                    |
|  - Schema: 'ai_governance' and 'transactional' in PostgreSQL                                      |
|  - Triggers workflow assignments: human in the loop reviews populate dynamically                  |
+---------------------------------------------------------------------------------------------------+
```

---

## 2. Extraction Workflows

### ESG Extraction Workflow
Extracting high-precision sustainability metrics (e.g. direct Scope 1 diesel emissions) requires a structured approach tracking calculation variables and conversion factors.
1. **Scope Parsing Hook**: The pipeline identifies sections referencing "combustion", "stationary sources", or "fleet fuels."
2. **Contextual Retrieval**: Chunks containing emission factors, fuel values, and geographic metadata are compiled.
3. **Structured Harvesting**:
   - GPT-4o extracts the activity data: `125,400 Liters` of `Diesel Fuel` used by stationary generators during the fiscal year.
   - It records the direct citations: *"During the 2026 reporting period, the Rotterdam smelting unit consumed 125,400 Liters of industrial diesel..."* with bounding coordinates on page 42.
4. **Unit Normalization Hook**: The core backend queries `reference.emission_factors` to convert Liters of Diesel to Megawatt Hours (MWh) or Metric Tonnes of CO2e (MT CO2e), reducing the probability of model-induced unit calculation errors.

### Financial Extraction Workflow
Financial indicators (such as fuel tariffs or carbon exposure penalties) require strict verification and check-balancing:
1. **Invoice/OpEx Parsing Hook**: Processes transactional accounts, ledger spreadsheets, or logistics invoices.
2. **Structured Integrity Extractions**:
   - GPT-4o extracts the line-item expenses, currencies, and timestamps: `€254,102.50` in carbon transport surcharges for Q1.
   - Cross-references the invoices against billing metadata database models.
3. **EBITDA Shield Calculation Link**:
   - If direct operational tariffs increase based on carbon output, the system computes the financial penalty exposure index:
     $$\text{Exposure Value} = \text{Emitted Volume} \times \text{Carbon Tariff Rate}$$
   - Saves results as parameterized offsets pointing to EBITDA impact channels.

---

## 3. Business-to-Ontology Mapping Architecture

To bridge the gap between day-to-day corporate operations and rigid ESG compliance definitions, the database maintains a translation layer. This translation layer decouples colloquial business vocabulary from strict target frameworks.

```
  [ RAW CORPORATE INPUT ]       ======>   [ CANONICAL ONTOLOGY ]   ======>   [ GLOBAL FRAMEWORKS ]
 ( Colocquial terminology )            ( Structural Definition )             ( Compliance Output )

 "Rotterdam Smelter Fuel Burn"  ======>  RE_COMBUSTION_STATIONARY  ======>  CSRD: ESRS-E1-Page-12
 "Site C Generator Consumption" ======>  RE_COMBUSTION_STATIONARY  ======>  GRI: GRI-305-1 (Scope 1)
 "Diesel invoice billing log"   ======>  FIN_OPEX_CARBON_SURCHARGE ======>  ISSB: IFRS-S2-Climate
```

- **Translation Strategy**: Users ingestion files using colloquial corporate language. The retrieval model processes local terms and maps them to standard system definitions inside `ontology.definitions`.
- **Framework Matrix**: A single extracted metric value mapped onto the canonical definition automatically inherits attributes for multiple compliance frameworks (CSRD, GRI, ISSB) without requiring separate model queries.

---

## 4. Confidence & Source Trust Scoring Engines

To prevent hallucinatory data from polluting corporate accounts, every metric inherits an objective **Asset Confidence Score** and a **Source Trust Rating**.

### Source Trust Hierarchy:
Not all files are equal. The system applies default trust factors depending on document classification:

| Document Classification | Trust Level | Default Weight ($W_{\text{src}}$) | Verification Requirements |
| :--- | :--- | :--- | :--- |
| **Direct ERP / Utility Ledger** | `DETERMINISTIC_ERP` | **1.00** | Auto-Approve (No manual human intervention required) |
| **Independent Auditor Report** | `AUDITED_DOC_PDF` | **0.90** | Fast-Track verification (Single Sign-off) |
| **Public CSRD Sustainability Report** | `PUBLIC_DISCLOSURE`| **0.75** | Needs-Review (Requires human assessment) |
| **Internal Presentation / PowerPoint**| `INTERNAL_INFORM` | **0.40** | High-Scrutiny verification (Double sign-off) |

### Confidence Score Calculation Algorithm:
Each extraction yields an overall **Confidence Rating ($C_{\text{final}}$)**:

$$C_{\text{final}} = (W_{\text{src}} \times 0.4) + (S_{\text{ocr}} \times 0.2) + (S_{\text{llm}} \times 0.4)$$

- $W_{\text{src}}$: Source Trust Weight (based on document classification).
- $S_{\text{ocr}}$: Visual OCR Character confidence (returned by Azure Document Intelligence).
- $S_{\text{llm}}$: Model self-evaluation score (GPT-4o confidence tracking).

*If $C_{\text{final}} < 0.70$, the metric is automatically flagged as "low-confidence" and routed to an escalation review task queue.*

---

## 5. Conflict Resolution Workflow

When multiple records contain contradicting metrics (e.g. CSRD draft report states Scope 1 is `24,100 MT`, but the audited financial ledger states `24,850 MT`):

```
       [ CONFLICT IDENTIFIED ] (Overlapping periods + overlapping ontology definitions)
                                          |
                                          v
       [ COMPARE CONFIDENCE VALUES ] (Analyzes Source Trust & OCR Metrics)
                     |                                         |
     (Clear Confidence Gap > 0.20)                             | (Close Confidence Gap < 0.20)
                     v                                         v
   [ SYSTEM AUTOMATICALLY SUPERSEDES ]              [ ESCALATE COGNITIVE TASK ]
   - Lower confidence value set to "superseded"     - Routes conflict directly to Auditor Role
   - High confidence value linked to evidence       - Displays side-by-side snippet comparisons
```

---

## 6. Complete PostgreSQL DDL Schema Specification

The intelligence layer uses the **`ai_governance`** and **`ontology`** schemas to manage prompts, models, extractions, conflicts, and feedback loops.

```sql
-- CORPSTAGE ENTERPRISE AI EXTRACTION & GOVERNANCE SCHEMA (v5.0.0-PROD)
-- Target Workspace: PostgreSQL 16+ (Tenant Isolation / Row-Level Security Enabled)

CREATE SCHEMA IF NOT EXISTS ontology;
CREATE SCHEMA IF NOT EXISTS ai_governance;

-- ==============================================================================
-- 1. BASE SYSTEM MODEL & PROMPT REGISTRIES
-- ==============================================================================

CREATE TABLE ai_governance.model_registry (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    provider_name VARCHAR(100) NOT NULL,            -- e.g. 'Azure OpenAI', 'Google AI Studio'
    model_name VARCHAR(150) NOT NULL,               -- e.g. 'gpt-4o', 'gemini-3.5-flash'
    model_version VARCHAR(50) NOT NULL,             -- e.g. '2024-05-13', 'v1'
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    estimated_cost_per_1k_input NUMERIC(10, 6) NOT NULL, -- SLA tracking
    estimated_cost_per_1k_output NUMERIC(10, 6) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE ai_governance.prompt_registry (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    prompt_name VARCHAR(100) NOT NULL,
    prompt_version VARCHAR(50) NOT NULL,
    system_instructions TEXT NOT NULL,
    context_template TEXT NOT NULL,                  -- Dynamic variables template block
    json_validation_schema JSONB NOT NULL,          -- Strict output compliance map
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    created_by UUID NOT NULL,
    CONSTRAINT unique_prompt_v UNIQUE (prompt_name, prompt_version)
);

-- ==============================================================================
-- 2. ONTOLOGY FRAMEWORK DEFINITION MAPPINGS
-- ==============================================================================

CREATE TABLE ontology.framework_mappings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    definition_id UUID NOT NULL,                     -- References ontology.definitions
    framework_code VARCHAR(100) NOT NULL,           -- e.g., 'CSRD-ESRS-E1-2-Scope-1'
    framework_tab_name VARCHAR(100) NOT NULL,       -- e.g. 'CSRD', 'GRI', 'BRSR'
    disclosure_requirement VARCHAR(512) NOT NULL,
    is_mandatory BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 3. EXTRACTION ENGINES & TELEMETRY LOGS
-- ==============================================================================

CREATE TABLE ai_governance.extraction_batches (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    document_id UUID NOT NULL,                       -- References evidence.uploaded_documents
    model_id UUID NOT NULL REFERENCES ai_governance.model_registry(id),
    prompt_id UUID NOT NULL REFERENCES ai_governance.prompt_registry(id),
    
    run_status VARCHAR(50) DEFAULT 'queued' NOT NULL CHECK (run_status IN ('queued', 'running', 'completed', 'failed')),
    token_input_count INT DEFAULT 0 NOT NULL,
    token_output_count INT DEFAULT 0 NOT NULL,
    execution_duration_ms INT,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE ai_governance.raw_extracted_metrics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    batch_id UUID NOT NULL REFERENCES ai_governance.extraction_batches(id) ON DELETE CASCADE,
    chunk_id UUID,                                   -- Reference context in evidence.document_chunks
    
    -- Extracted values tracking
    extracted_metric_key VARCHAR(150) NOT NULL,     -- Colloquial match terminology
    extracted_raw_value VARCHAR(255) NOT NULL,
    extracted_raw_unit VARCHAR(50) NOT NULL,
    
    -- Lineage Text coordinates
    highlight_quote_snippet TEXT NOT NULL,
    page_number INT NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE ai_governance.extraction_confidence_scores (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    raw_metric_id UUID NOT NULL REFERENCES ai_governance.raw_extracted_metrics(id) ON DELETE CASCADE,
    
    source_trust_weight NUMERIC(4,3) NOT NULL,       -- Document classification trust indicator
    ocr_confidence_weight NUMERIC(4,3) NOT NULL,     -- Character reading score
    llm_evaluation_score NUMERIC(4,3) NOT NULL,      -- Self model accuracy score
    resolved_confidence_score NUMERIC(4,3) NOT NULL, -- Final computed metric
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 4. CONFLICT RESOLUTION AND AUDITS REVIEW LOGS
-- ==============================================================================

CREATE TABLE ai_governance.extraction_conflicts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    ontology_definition_id UUID NOT NULL,            -- Mapping code trigger overlaps
    
    primary_metric_id UUID NOT NULL REFERENCES ai_governance.raw_extracted_metrics(id) ON DELETE CASCADE,
    conflicting_metric_id UUID NOT NULL REFERENCES ai_governance.raw_extracted_metrics(id) ON DELETE CASCADE,
    
    conflict_type VARCHAR(100) DEFAULT 'VALUE_DISCREPANCY' NOT NULL CHECK (conflict_type IN ('VALUE_DISCREPANCY', 'UNIT_CONTRADICTION', 'DATE_OVERLAP')),
    resolution_status VARCHAR(50) DEFAULT 'unresolved' NOT NULL CHECK (resolution_status IN ('unresolved', 'auto_resolved', 'human_resolved')),
    resolved_metric_id UUID REFERENCES ai_governance.raw_extracted_metrics(id),
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    resolved_at TIMESTAMP WITH TIME ZONE,
    resolved_by UUID                                 -- Auditor ID
);

CREATE TABLE ai_governance.extraction_reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    raw_metric_id UUID NOT NULL REFERENCES ai_governance.raw_extracted_metrics(id) ON DELETE CASCADE,
    
    assigned_user_id UUID NOT NULL,
    review_state VARCHAR(50) DEFAULT 'pending' NOT NULL CHECK (review_state IN ('pending', 'approved', 'rejected', 'escalated')),
    correction_applied BOOLEAN DEFAULT FALSE NOT NULL,
    auditor_comments TEXT,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    completed_at TIMESTAMP WITH TIME ZONE
);

CREATE TABLE ai_governance.feedback_corrections (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    raw_metric_id UUID NOT NULL REFERENCES ai_governance.raw_extracted_metrics(id) ON DELETE CASCADE,
    
    -- Values comparison log
    original_value VARCHAR(255) NOT NULL,
    corrected_value VARCHAR(255) NOT NULL,
    correction_reason VARCHAR(150) NOT NULL,         -- e.g. 'ERRONEOUS_METRIC_MATCH', 'INCORRECT_UNIT'
    comment_text TEXT,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    created_by UUID NOT NULL                         -- Reviewing Auditor UUID (HITL footprint)
);

CREATE TABLE ai_governance.hallucination_events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    batch_id UUID NOT NULL REFERENCES ai_governance.extraction_batches(id) ON DELETE CASCADE,
    raw_metric_id UUID REFERENCES ai_governance.raw_extracted_metrics(id) ON DELETE SET NULL,
    
    detection_type VARCHAR(100) NOT NULL,            -- e.g. 'CITATION_MISSING_FROM_CHUNKS', 'CONTRADICTOR_MATH'
    detected_statement TEXT NOT NULL,
    analysis_evidence TEXT,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE ai_governance.ai_extraction_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    batch_id UUID NOT NULL REFERENCES ai_governance.extraction_batches(id) ON DELETE CASCADE,
    log_level VARCHAR(20) DEFAULT 'INFO' NOT NULL,
    message_text TEXT NOT NULL,
    metadata JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- INDEX OPTIMIZATIONS
-- ==============================================================================

CREATE INDEX idx_raw_metrics_batch ON ai_governance.raw_extracted_metrics(batch_id);
CREATE INDEX idx_extractions_tenant ON ai_governance.raw_extracted_metrics(tenant_id);
CREATE INDEX idx_conflicts_unresolved ON ai_governance.extraction_conflicts(tenant_id, resolution_status) WHERE resolution_status = 'unresolved';
CREATE INDEX idx_reviews_pending ON ai_governance.extraction_reviews(assigned_user_id, review_state) WHERE review_state = 'pending';
CREATE INDEX idx_feedback_corrections ON ai_governance.feedback_corrections(tenant_id, correction_reason);
CREATE INDEX idx_prompt_lookup ON ai_governance.prompt_registry(prompt_name, prompt_version);
```

---

## 7. Cost-Optimization Inference Routing

Processing thousands of page documents using high-tier models is highly expensive. CorpStage adopts a **Multi-Tiered Routing Strategy** to reduce cloud processing costs by up to 75% while maintaining strict accuracy thresholds:

```
[ INCOMING COGNITIVE WORK ]
            |
            v
[ CLASSIFY & PRE-PROCESS CHUNKS ] =======================> Model: GPT-4o-mini (Cost: $0.15 / 1M input tokens)
- Classifies document categories.
- Runs BM25 retrieval to filter noise chunks.
- Isolates tables and standard text chunks.
            |
            v
[ EVALUATE WORK COMPLEXITY ]
- Analyzes formatting structures and scan quality metrics.
            |
            +------------> (Structured / High Scan Quality Invoice) ---------> SENDS TO GPT-4o-mini (Save on cost)
            |
            +------------> (Dense Corporate Report / Fuzzy Scan Manual) =====> SENDS TO GPT-4o (Deep Reasoning)
```

- **Chunk Token Reduction**: The BM25 / Vector hybrid retrieval pipeline discards non-reporting narrative chunks (annual report fluff lines), feeding *only* high-density audit-ready segments to the LLM. This keeps context windows highly dense and minimizes token costs.
- **Strict Response Modeling**: Prompts leverage Structured Outputs mode, outputting highly condensed schema structures. This reduces output token length and prevents the model from writing expensive narrative essays.

---

## 8. Anti-Hallucination Guardrails Specification

To ensure extreme industrial accuracy, the extraction engine compiles five core defensive layers against model hallucination:

1. **Deterministic Bounding Box Cross-Checks**:
   - The extraction model is required to return verbatim quote strings alongside page indicators.
   - The worker executes strict verification: it queries the chunk database and verifies if the exact quote returned by the model exists in the raw OCR output. If the quote cannot be matched, the extraction is rejected and flagged as a `hallucination_event`.
2. **Confidence-Driven Queue Escapes**:
   - Extractions mapping low confidence indicators are automatically tagged as "Requires Audit" and routing tasks directly to human queues.
3. **Bitemporal Data Immutability**:
   - Human auditing reviews preserve original extractions. If values are modified, updates write as corrected records pointing to the source history, maintaining compliance lineage.
4. **Isolated Schema Security (RLS)**:
   - Row-Level Security parameters ensure prompts and extraction workers cannot access cross-tenant datasets. This prevents cross-tenant data leaks and avoids model contamination.
