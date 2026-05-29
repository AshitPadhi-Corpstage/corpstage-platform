# CorpStage Conversational Copilot & Enterprise Intelligence Assistant
## High-Security, Multi-Tenant Governed Enterprise Intelligence, Evidence Grounding, and Semantic Audit Integration (v14.0.0-PROD)

This specification defines the refined architecture, data models, conversational lifecycles, retrieval pipelines, explainability frameworks, database schemas, and multi-tenant security mechanisms for the **Conversational Copilot and Enterprise Intelligence Assistant** of the CorpStage Intelligence Platform.

Enterprise ESG and financial analytics are subject to intense regulatory review and third-party audit verification. To prevent the risks associated with raw LLM hallucinations in compliance scenarios, CorpStage implements an **evidence-grounded, audit-traceable copilot architecture**. Under this framework, the copilot does not act as an autonomous or administrative decision-maker. Instead, it is strictly structured as an **explainable, contextual assistant**, mapping conversational logic directly to verified data points (e.g., EBITDA ledger entries, regional standard multipliers, and page-coordinate OCR document targets).

---

## 1. Overall Copilot Architecture

The Conversational Copilot operates on a **governed, non-autonomous retrieval-augmented interaction framework**. It acts as a semantic bridge, querying isolated PostgreSQL data tables and Azure AI Search vector sub-indices, then orchestrating the context flow through FastAPI backends and presenting it within standard Next.js dashboards.

```
+-----------------------------------------------------------------------------------------------------------------+
|                                           NEXT.JS CLIENT ENTERPRISE VIEWPORT                                    |
|   - Dynamic Copilot Chat Overlay       - Evidence Annotation Highlights        - Executive Storyboard Deck   |
+-----------------------------------------------------------------------------------------------------------------+
                                      ^                                      |
                         (JSON Payload with Citations)              ("Show evidence behind...")
                                      |                                      v
+-----------------------------------------------------------------------------------------------------------------+
|                                           FASTAPI COGNITIVE COOKING GRID                                        |
|                                                                                                                 |
|   1. Tenant Isolation Interceptor    2. Role-Aware Permission Matrix   3. Retrieval Policy Gateway              |
|      - Extracts user tenant UUID        - CFO / Auditor / Analyst         - Filters index search parameters     |
|                                                                                                                 |
|   4. Retrieval Orchestration         5. Context window Optimizer       6. Grounding Engine (Azure OpenAI)       |
|      - Hybrid Search (BM25 + Vec)       - De-duplicates semantic text     - Formulate structured prompt         |
|      - Reranks with cross-attention     - Packs precise chunk coordinates - Injects fact-check constraints      |
+-----------------------------------------------------------------------------------------------------------------+
                 |                                                        |                         |
                 | (Vector Query)                                         | (Relational/Linear DDL) | (Logs/Feedback)
                 v                                                        v                         v
+-----------------------------+                           +-----------------------------+   +---------------------+
|       AZURE AI SEARCH       |                           |     POSTGRESQL INSTANCE     |   |   AZURE BLOB CORE   |
|   - Partitioned indices     |                           |   - `copilot` schema tables |   |   - Vector-locked   |
|   - Dense semantic chunks   |                           |   - Bitemporal transactions |   |     evidence PDFs   |
|   - BM25 hybrid indexing    |                           |   - Row-level security      |   |   - Trace images    |
+-----------------------------+                           +-----------------------------+   +---------------------+
```

---

## 2. Conversational Workflow Architecture

To enforce safety, tenant boundary security, and data integrity, each incoming query triggers an multi-step execution pipeline inside the FastAPI backend.

```
[ INPUT QUERY ]
       |
       v
[ INGRESS GUARDIAN INTERCEPTOR ]
       - Extracts and verifies Tenant UUID from JSON Web Token (JWT) headers.
       - Validates that the active user possesses a recorded permission profile for the tenant space.
       |
       v
[ SEMANTIC SANITIZER GATE ]
       - Scans input text using regular expression templates to block SQL injection and prompt injection attempts.
       - Sanitizes custom markdown, ASCII escape strings, and control tags.
       |
       v
[ RETRIEVAL ORCHESTRATOR ]
       - Checks the user's role and maps retrieval scopes via `role_based_response_profiles`.
       - Queries Azure AI Search using hybrid search (BM25 Match + Vector Similarity).
       |
       v
[ CONTEXT WINDOW COMPRESSOR ]
       - Strips overlapping semantic redundant chunks using a hash-similarity check.
       - Rates chunk quality; populates context window strictly up to maximum budget.
       |
       v
[ GROUNDED AI INFERENCE ] (Azure OpenAI GPT-4o / GPT-4o-mini)
       - Runs system prompting containing strict, non-negotiable instruction: "Anchor assertions only in context."
       - Formulates text using grounded Markdown tables and inline numeric references.
       - Forces output format: JSON containing structured text sections and coordinate bounding-box indices.
       |
       v
[ POST-COMPILATION FACT CHECKER ]
       - Evaluates numeric strings in generated narrative against Postgres approved metrics.
       - If a variance is detected, blocks output, records a `hallucination_events` log, and executes fallback routing.
       |
       v
[ AUDIT LINEAGE ENVELOPE ]
       - Creates bitemporal session-state history writes.
       - Seals the final output payload with a coordinate citation list, providing a complete data audit trail.
```

---

## 3. Grounded Response Architecture

CorpStage copilot responses must be mathematically or semantically verifiable. Every answer matches a set of verified database records and document coordinates.

### 3.1 Grounding Enforcement Principles
1. **Fact Anchoring**: The system prompt constraints instruct the LLM that any output assertion without a matching retrieved context segment is a security failure.
2. **Deterministic References**: Rather than using loosely formatted references (e.g., "[1]"), references are output as strict, serialized database references matching verified chunk IDs.
3. **Numeric Discrepancy Scanners**: When compiling financial summaries, the FastAPI layer extracts each numeric value in the AI response and conducts a direct schema comparison with `transactional.kpi_scorecards` and `evidence.document_chunks`. If discrepancy $D > 0.00$, the response is held for analyst verification.

### 3.2 Confidence Grade Calculation ($C_{\text{response}}$)
To provide users with visibility into response reliability, the system computes a multi-faceted confidence score:

$$C_{\text{response}} = w_{1} \cdot S_{\text{cosine}} + w_{2} \cdot O_{\text{confidence}} + w_{3} \cdot F_{\text{fact}}$$

Where:
* $S_{\text{cosine}}$: Mean cosine similarity index of retrieved vector chunks from Azure AI Search ($0.0 \le S_{\text{cosine}} \le 1.0$).
* $O_{\text{confidence}}$: Micro-OCR extraction confidence score from the bounding box document parser ($0.0 \le O_{\text{confidence}} \le 1.0$).
* $F_{\text{fact}}$: Fact-check verification flag ($1.0$ if all parsed numbers match PostgreSQL database balances precisely; $0.0$ if any mismatch exists).
* $w_{1}, w_{2}, w_{3}$: Standardized scalar weights configured in administrative metadata ($\sum w_{i} = 1.0$, typically $0.5$, $0.3$, $0.2$).

---

## 4. Retrieval Orchestration Workflows

The copilot pulls target evidence through a tightly integrated hybrid flow that merges PostgreSQL data tables and Azure AI Search index partitions.

```
       [ NATURAL LANGUAGE QUERY ] (e.g., "Electricity anomalies in Spain, Q3 2025")
                    |
                    +------------------------------------+
                    |                                    |
                    v (Parallel Branch A)                v (Parallel Branch B)
       [ KEYWORD BM25 TOKEN SCAN ]          [ VECTOR SEMANTIC SEARCH ]
       - Analyzes literal terminology       - Compiles vector coordinates using
         using Microsoft Analyzer.            `text-embedding-3-large`.
       - Filter: `tenant_id eq 'UUID'`      - Match Index: Cosine Similarity.
                    |                                    |
                    +-----------------+------------------+
                                      |
                                      v
                     [ RECIPROCAL RANK FUSION (RRF) ]
                     - Normalizes ranking scores across keyword and vector models.
                                      |
                                      v
                     [ CROSS-RERANKER COGNITIVE STEP ]
                     - Executes deep relevance evaluations using fine-tuned rerankers.
                     - Discards segments below threshold relevance criteria ($R < 0.65$).
                                      |
                                      v
                     [ EVIDENCE ENVELOPE SEED ]
                     - Matches remaining text IDs against Postgres `evidence.document_chunks`.
                     - Extracts physical bounding boxes and digital signature logs.
```

---

## 5. Conversational Memory Architecture

Maintaining chat states in enterprise environments requires strict boundaries to prevent memory drift, model confusion, or cross-tenant leaks. CorpStage implements a **Grounded Temporal State Matrix** for memory.

```
+---------------------------------------------------------------------------------------------------+
| COMPACTION & MEMORY REPLAY BUFFER                                                                 |
+---------------------------------------------------------------------------------------------------+
|  [ Message 1: User Query / Q3 Opex ] -------> [ Message 2: System Ans / Evidence Chunk id: e512 ] |
|                                                    |                                              |
|                                                    v                                              |
|                                        [ CHRONOLOGICAL COMPACTOR ]                                |
|                                        - Groups message history of active session.                 |
|                                        - Extracts unique Entity tags and citation mapping lists.   |
|                                        - Compresses long texts into factual declarative bullets.  |
|                                                    |                                              |
|                                                    v                                              |
|  [ Active Context Window ] <---------------- [ Memory State DB Segment ]                          |
|  - Injects compressed bullet context.         - Schema: `copilot.conversation_memory_contexts`    |
|  - Sinks citation lists safely.               - Expires after 15 minutes of user inactivity.      |
+---------------------------------------------------------------------------------------------------+
```

### 5.1 Memory Management Rules
* **No Raw Memory Leaks**: Past dialogue turns are stored structurally with high-precision citation tags. The prompt engine does not consume the raw text of distant loops; it consumes compressed summary states with exact coordinate metadata.
* **Rigid Session Expiration**: Memory buffers expire automatically after $900$ seconds ($15$ minutes) of user inactivity. The session is closed to protect enterprise systems, requiring re-authentication to fetch new tokens.
* **Deterministic Replay Payload**: System administrators can audit conversational transitions by loading a deterministic playback queue that reconstructs the exact raw chunks and memory states supplied to the model at that specific timestamp.

---

## 6. Role-Aware Response Architecture

Different corporate personas require vastly different scopes of analytics, formatting guidelines, and dashboard representations.

```
       [ USER AUTH STATUS ] -> [ FETCH ROLE ASSIGNMENT ]
                                       |
        +------------------------------+------------------------------+
        |                              |                              |
        v (CFO Indicator)              v (Auditor Profile)            v (ESG Analyst)
 [ CFO COGNITIVE PATHWAY ]      [ AUDITOR TRACEWAY RUN ]       [ ANALYST DASHBOARD DRIVE ]
 - Focus: EBITDA variance,      - Focus: Bounded compliance,   - Focus: Framework alignments,
   financial risk bounds.         data lineage hashes.           carbon intensities, BRSR.
 - Custom: Bento-grid view      - Custom: Tabular lists,       - Custom: Target variance
   with NPV/CBAM sliders.         OCR coordinate visualizer.     charts and metrics logs.
```

The system configures and locks these behaviors using structural profile records inside `copilot.role_based_response_profiles`:

| Profile Code | Intended Role Scope | System Guidelines | Restrictive Scopes | Required Citation Banners |
| :--- | :--- | :--- | :--- | :--- |
| **`CFO_INTEL`** | Chief Financial Officers | Focus on dollar valuations, financial variance, risk drag metrics, and EBITDA linkages. | Prohibit access to ad-hoc, unapproved facility estimates. | EBITDA impact vectors, CBAM duty sliders. |
| **`PARTNER_AUDIT`**| External Auditing Partners | Enforce absolute traceability. Display raw database checksums and document hashes. | Restrict retrieval to third-party verified invoice records. | OCR Bounding Box Pointer, Cryptographic Signature. |
| **`ESG_ANALYST`** | Sustainable Lead Coordinators | Highlight framework targets, carbon footprint intensities, and GRI template overlaps. | Restrict access to CFO capital-expenditure planning. | Target Variance, Materiality Drift Indexes. |
| **`PROCURE_DIR`** | Procurement Strategy Leads | Focus on supplier risk profiles, Scope 3 supply chain exposures, and regional ratings. | Prohibit view of financial EBITDA payroll structures. | Supplier Risk Maps, cbam-duty exposures. |

---

## 7. Evidence Rendering Workflows

When the copilot returns grounded responses, the Next.js frontend renders inline coordinates into the user's workspace, creating a highly interactive review experience.

```
       [ FASTAPI OUTPUT JSON ] (Featuring citation node: "ESRS E1: Scope 1 is 142.5 MTCO2e")
                  |
                  v
       [ PARSE CITATION ANCHOR COORDINATES ]
       e.g., {"page_number": 4, "top": 12.5, "left": 45.1, "width": 10.0, "height": 3.2}
                  |
                  v
       [ DUAL-VIEWPORT UI RENDERING FLOW ]
       +---------------------------------------------+---------------------------------------------+
       | LEFT INTERACTION COMPASS:                   | RIGHT EVIDENCE CANVAS:                      |
       | - Renders narrative text with accent anchor.| - Loads matching source PDF document in-app.|
       | - User clicks inline citation. ------------>| - Scroll canvas immediately to target Page. |
       |                                             | - Overlays semi-transparent orange bounding |
       |                                             |   box directly on the matching text block.  |
       +---------------------------------------------+---------------------------------------------+
```

To optimize coordinate layout rendering across responsive screens, standard pixel bounding boxes are normalized to percentage ratios matching the original PDF canvas.

---

## 8. Disclosure Assistance Architecture

The copilot aids the drafting of corporate disclosures and framework alignment without having the authority to publish material directly.

### 8.1 Functional Decoupled Flow
```
[ USER ASSISTANCE INITIATED ] -> [ SELECT FRAMEWORK INDICATOR ] (e.g., GRI-305-1 Scope 1 Emissions)
                                             |
                                             v
                             [ RETRIEVE CANONICAL DATABASE KPI ]
                             - Queries strict values from `transactional.kpi_scorecards`.
                             - Injects matching evidence document coordinates.
                                             |
                                             v
                             [ DRAFT NARRATIVE COMMENTARY ]
                             - FastAPI constructs prompt with strict factual data anchors.
                             - OpenAI GPT-4o drafts narrative: aligns metrics with guidelines.
                                             |
                                             v
                             [ FORCE HUMAN SIGN-OFF LAYER ]
                             - AI-generated markdown draft displays on analyst screen.
                             - System highlights: "DRAFT ONLY - PENDING APPROVAL".
                             - User reviews inline source checks, adjusts texts, signs.
                                             |
                                             v
                               [ IMMUTABLE DATABASE LOGGING ]
                             - Saves approved text block to `ai_governance.executive_narratives`.
                             - System updates state history, preparing report snapshots.
```

---

## 9. Executive Intelligence Workflows

The platform assists corporate leadership during strategic planning sessions by compiling KPI summaries and assessing EBITDA risk drift structures.

### 9.1 Core Logic & Sequence
```
   [ EXECUTIVE REQUESTS STORYBOARD ] (e.g., "Prep EBITDA outlook slide deck for Q3 board")
                   |
                   v
   [ SYSTEM LOADS SEQUENCED PRESENTATION TEMPLATE ] (reference.executive_flow_templates)
   - Step 1: Baseline Opex trends.
   - Step 2: Tariff increases & carbon surcharges.
   - Step 3: EBITDA carbon drag exposures.
                   |
                   v
   [ SEMANTIC RETRIEVAL MATRIX RUNS ]
   - Extracts carbon-risk calculations, Scope 1 intensities, and peer benchmark deviation values.
   - Verifies that all metrics have passed CFO validation audits.
                   |
                   v
   [ NARRATIVE GENERATION WORKFLOW EXECUTION ] (ai_governance.narrative_generation_workflows)
   - Formulates concise presentation bullet points.
   - Generates accompanying presenter notes citing source lineage coordinates.
                   |
                   v
   [ THE EXECUTIVE PRESENTATION CONSOLE VIEW ] (governance.executive_storyboards)
   - Left Panel: Interactive slide series (Recharts graphs + textual risk commentaries).
   - Right Panel: Lineage panel (displays verified auditor logs, signing keys, and source invoices).
```

---

## 10. Operational Investigation Workflows

The copilot facilitates operational investigations, pointing out asset anomalies and identifying potential compliance flags.

### 10.1 Typical Multi-Step Diagnostic Lifecycle
```
[ STEP 1: USER RUNS INVESTIGATION ] -----------> "Why did European electricity costs spike in August?"
                                                        |
                                                        v
[ STEP 2: RETRIEVER EXAMINES TIMELINE INDICES ]
- Scans `transactional.kpi_scorecards` and `evidence.document_chunks` for Spanish facility nodes.
- Discovers a 42% cost increase at Madrid plant.
                                                        |
                                                        v
[ STEP 3: SEMANTIC LINKAGE ASSEMBLY ]
- Extracts supplier utility invoice from August 2025.
- Discovers a new seasonal grid surcharge tariff: EUR 0.22 / kWh.
                                                        |
                                                        v
[ STEP 4: INTERACTIVE INVESTIGATION VIEWPORT ]
- Renders step-by-step diagnostic chain:
  - Anomaly Alert Block -> Cost Deviation Delta -> Madrid Facility Invoice Coordinates.
- Displays "Ask Follow-Up" interface: "Verify invoice calculations against Spanish pricing index".
```

---

## 11. PostgreSQL Database Schema DDL Design (v14.0.0-PROD)

This unified database structure defines conversation sessions, messages, memory buffers, feedback metrics, and observability structures under the `copilot` schema namespace. 

```sql
-- CORPSTAGE CONVERSATIONAL COPILOT & INTELLIGENCE SCHEMA (v14.0.0-PROD)
-- Database Platform: PostgreSQL 16+ with Row-Level Security.

CREATE SCHEMA IF NOT EXISTS reference;
CREATE SCHEMA IF NOT EXISTS transactional;
CREATE SCHEMA IF NOT EXISTS evidence;
CREATE SCHEMA IF NOT EXISTS ai_governance;
CREATE SCHEMA IF NOT EXISTS governance;
CREATE SCHEMA IF NOT EXISTS copilot;

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ==============================================================================
-- 1. ROLE-BASED COGNITIVE RESPONSE PROFILES (copilot)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS copilot.role_based_response_profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    profile_code VARCHAR(100) UNIQUE NOT NULL,       -- e.g. 'CFO_INTEL', 'PARTNER_AUDIT', 'ESG_ANALYST'
    intended_role_scope VARCHAR(150) NOT NULL,       -- Human readable reference format
    system_guidelines_directive TEXT NOT NULL,       -- Restrictive prompt logic injected to LLM
    restrictive_scopes VARCHAR(100)[] NOT NULL,      -- Array of prohibited data categories
    
    required_citation_banners VARCHAR(200)[] NOT NULL, -- Core metrics displaying first of UI
    max_tokens_limit_multiplier NUMERIC(3,2) DEFAULT 1.00 NOT NULL,
    temperature_override NUMERIC(3,2) DEFAULT 0.15 NOT NULL,
    
    is_actively_enabled BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 2. SECURE CONVERSATIONAL SESSIONS & MEMORY CORE (copilot)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS copilot.conversation_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,                         -- Rigid multi-tenant boundary constraint
    user_id UUID NOT NULL,                           -- Target operator ID
    active_profile_id UUID NOT NULL REFERENCES copilot.role_based_response_profiles(id) ON DELETE RESTRICT,
    
    session_title VARCHAR(255) DEFAULT 'New Intelligence Session' NOT NULL,
    active_sustainability_context_key VARCHAR(100),  -- Mapped framework focuses (e.g., 'CSRD_E1_GRID')
    is_session_archived BOOLEAN DEFAULT FALSE NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,    -- Standard temporal threshold gate
    last_accessed_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS copilot.conversation_messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id UUID NOT NULL REFERENCES copilot.conversation_sessions(id) ON DELETE CASCADE,
    sender_role_type VARCHAR(50) NOT NULL CHECK (sender_role_type IN ('USER', 'SYSTEM', 'ASSISTANT')),
    
    raw_text_query TEXT NOT NULL,                     -- Unfiltered user dialog or prompt basis
    token_usage_count INT NOT NULL,
    processing_latency_ms INT NOT NULL,
    
    model_version_tag VARCHAR(100) DEFAULT 'gpt-4o-mini' NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS copilot.conversation_memory_contexts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id UUID NOT NULL REFERENCES copilot.conversation_sessions(id) ON DELETE CASCADE,
    active_compaction_turn_index INT NOT NULL,
    
    compressed_memory_payload TEXT NOT NULL,          -- Compiled system metrics bullets
    active_token_weight INT NOT NULL,
    entropy_drift_coefficient NUMERIC(5,4) DEFAULT 0.0000 NOT NULL,
    
    serialized_reference_chain JSONB NOT NULL,       -- Historical citation logs saved
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_session_turn_index UNIQUE (session_id, active_compaction_turn_index)
);

-- ==============================================================================
-- 3. EVIDENCE INTEGRATION & EXPLAINABILITY (copilot)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS copilot.grounded_responses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    message_id UUID NOT NULL REFERENCES copilot.conversation_messages(id) ON DELETE CASCADE,
    
    grounded_markdown_response TEXT NOT NULL,        -- Markdown response containing reference hashes
    response_confidence_score NUMERIC(4,3) NOT NULL CHECK (response_confidence_score BETWEEN 0.000 AND 1.000),
    is_verified_fact_accurate BOOLEAN DEFAULT TRUE NOT NULL,
    
    audit_traceability_checksum CHAR(64) NOT NULL,   -- Validation SHA256 of response & vector chains
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS copilot.response_explanations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    grounded_response_id UUID NOT NULL REFERENCES copilot.grounded_responses(id) ON DELETE CASCADE,
    
    step_by_step_reasoning_log TEXT NOT NULL,        -- Explanation of the reasoning process
    active_prompt_iteration_version VARCHAR(50) NOT NULL,
    retrieved_chunk_influence_weights JSONB NOT NULL, -- Weight of source segments
    
    computed_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS copilot.conversational_retrievals (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    message_id UUID NOT NULL REFERENCES copilot.conversation_messages(id) ON DELETE CASCADE,
    
    retrieved_chunk_id UUID NOT NULL,                -- Reference to `evidence.document_chunks`
    source_document_id UUID NOT NULL,                -- File source references
    retrieval_reciprocal_rank INT NOT NULL,          -- RRF priority rank
    distance_similarity_score NUMERIC(6,5) NOT NULL, -- Cosine Similarity metric
    
    evidence_coordinate_mapping JSONB NOT NULL,      -- Percentage mapping coordinates of source PDF
    indexed_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 4. INVESTIGATIVE CHANNELS & WORKFLOWS (copilot)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS copilot.conversational_investigations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id UUID NOT NULL REFERENCES copilot.conversation_sessions(id) ON DELETE CASCADE,
    investigation_metric_code VARCHAR(100) NOT NULL,  -- e.g. 'ELECTRICITY_COST_ANOMALY_SPAIN'
    
    active_diagnostic_steps TEXT[] NOT NULL,
    target_metric_deviation_ratio NUMERIC(5,4) NOT NULL,
    resolution_status_flag VARCHAR(50) DEFAULT 'ACTIVE_INVESTIGATING' NOT NULL CHECK (resolution_status_flag IN ('ACTIVE_INVESTIGATING', 'RECONCILED_EXPLAINED', 'ESCALATED_POLICY_BREACH')),
    
    diagnostic_evidence_reference_ids UUID[] NOT NULL,
    started_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    resolved_at TIMESTAMP WITH TIME ZONE
);

CREATE TABLE IF NOT EXISTS copilot.disclosure_assistance_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id UUID NOT NULL REFERENCES copilot.conversation_sessions(id) ON DELETE CASCADE,
    target_disclosure_framework_code VARCHAR(100) NOT NULL, -- e.g., 'CSRD', 'BRSR'
    target_disclosure_node_index VARCHAR(100) NOT NULL,     -- e.g., 'ESRS-E1-DR-1'
    
    suggested_narrative_draft TEXT NOT NULL,
    associated_kpi_scorecard_ids UUID[] NOT NULL,
    citation_evidence_hashes JSONB NOT NULL,
    
    has_analyst_signed_off BOOLEAN DEFAULT FALSE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS copilot.executive_summary_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id UUID NOT NULL REFERENCES copilot.conversation_sessions(id) ON DELETE CASCADE,
    storyboard_id UUID NOT NULL,                     -- References `governance.executive_storyboards`
    
    compiled_presenter_bullets TEXT[] NOT NULL,
    ebitda_risk_drag_summary TEXT NOT NULL,
    active_risk_escalation_status BOOLEAN DEFAULT FALSE NOT NULL,
    
    last_reviewed_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 5. OBSERVABILITY, FEEDBACK, & SAFETY GOVERNANCE (copilot)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS copilot.copilot_feedback (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    grounded_response_id UUID NOT NULL REFERENCES copilot.grounded_responses(id) ON DELETE CASCADE,
    user_id UUID NOT NULL,
    
    user_rating_grade INT NOT NULL CHECK (user_rating_grade IN (-1, 1)), -- Binary format
    explicit_user_correction_text TEXT,               -- Direct correction provided by the user
    learning_pipeline_status VARCHAR(50) DEFAULT 'PENDING_REVIEW' NOT NULL CHECK (learning_pipeline_status IN ('PENDING_REVIEW', 'ACCEPTED_INDEXED', 'IGNORED_DUPLICATE')),
    
    recorded_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS copilot.hallucination_events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id UUID NOT NULL REFERENCES copilot.conversation_sessions(id) ON DELETE CASCADE,
    grounded_response_id UUID REFERENCES copilot.grounded_responses(id) ON DELETE SET NULL,
    
    fact_check_evaluation_log TEXT NOT NULL,         -- Discrepancy explanation details
    offending_synthetic_claim TEXT NOT NULL,         -- Generated sentence that failed fact checks
    variance_percentage_discovered NUMERIC(8,4) DEFAULT 0.0000,
    
    remedial_prompt_retrigger_count INT DEFAULT 1 NOT NULL,
    logged_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS copilot.copilot_observability_metrics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    logged_date DATE NOT NULL,
    
    total_queries_compiled INT DEFAULT 0 NOT NULL,
    average_compilation_latency_ms INT DEFAULT 0 NOT NULL,
    measured_hallucination_events_count INT DEFAULT 0 NOT NULL,
    positive_feedback_scalar NUMERIC(4,3) DEFAULT 1.000 NOT NULL,
    
    unauthorized_scope_bypass_attempts INT DEFAULT 0 NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_daily_tenant_observability UNIQUE (tenant_id, logged_date)
);

-- ==============================================================================
-- 6. SYSTEM DATABASE INDEXES (Performance Strategy)
-- ==============================================================================

CREATE INDEX IF NOT EXISTS idx_sessions_tenant_user 
    ON copilot.conversation_sessions(tenant_id, user_id, expires_at) 
    WHERE is_session_archived = FALSE;

CREATE INDEX IF NOT EXISTS idx_messages_session_chrono 
    ON copilot.conversation_messages(session_id, created_at ASC);

CREATE INDEX IF NOT EXISTS idx_retrievals_message_rank 
    ON copilot.conversational_retrievals(message_id, distance_similarity_score DESC);

CREATE INDEX IF NOT EXISTS idx_grounded_message 
    ON copilot.grounded_responses(message_id);

CREATE INDEX IF NOT EXISTS idx_feedback_response 
    ON copilot.copilot_feedback(grounded_response_id, user_rating_grade);

-- ==============================================================================
-- 7. SECURITY DECORATORS: ROW-LEVEL SECURITY POLICIES (Tenant Isolation)
-- ==============================================================================

ALTER TABLE copilot.conversation_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE copilot.conversation_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE copilot.conversation_memory_contexts ENABLE ROW LEVEL SECURITY;
ALTER TABLE copilot.conversational_retrievals ENABLE ROW LEVEL SECURITY;
ALTER TABLE copilot.grounded_responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE copilot.copilot_feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE copilot.copilot_observability_metrics ENABLE ROW LEVEL SECURITY;

-- Note: Policies enforce tenant_id validations mapping to session context parameters.
CREATE POLICY tenant_isolation_session_policy ON copilot.conversation_sessions
    FOR ALL USING (tenant_id = current_setting('corpstage.current_tenant_id', true)::UUID);

CREATE POLICY tenant_isolation_messages_policy ON copilot.conversation_messages
    FOR ALL USING (session_id IN (
        SELECT id FROM copilot.conversation_sessions 
        WHERE tenant_id = current_setting('corpstage.current_tenant_id', true)::UUID
    ));

CREATE POLICY tenant_isolation_retrieval_policy ON copilot.conversational_retrievals
    FOR ALL USING (message_id IN (
        SELECT id FROM copilot.conversation_messages 
        WHERE session_id IN (
            SELECT id FROM copilot.conversation_sessions 
            WHERE tenant_id = current_setting('corpstage.current_tenant_id', true)::UUID
        )
    ));

---

## 12. Conversation Lineage Architecture

Providing mathematical proof of data lineage is essential for regulatory audits. To trace conversation outputs back to verified source inputs, the platform generates a unique citation vector for every generated response block.

```
+-----------------------------------------------------------------------------------------------------+
| RESPONSE OBJECT RETRIEVED                                                                           |
| "Span Spain Madrid site Q3 emissions totaled 1,410 MT CO2e"                                         |
+-----------------------------------------------------------------------------------------------------+
                                       |
                                       v
                     [ CONVERSATION LINEAGE VERIFIER ]
                     - Calculates citation cryptographic hash trace link
                     - Unrolls dependencies:
                       Message UUID ---------> Grounded Response UUID -------> Retrieval Hash
                                                                                     |
                                                                                     v
                                                                       [ Document Chunk UUID ]
                                                                             |
                                                                             +------> PDF Page Offset
                                                                             +------> Invoice Tx Hash
                                                                             +------> Approved Schema Unit
```

Every response record is sealed inside `copilot.grounded_responses` using the `audit_traceability_checksum`. The validation checksum represents:

$$\text{SHA256}(\text{MessageUUID} \mathbin{\Vert} \text{ResponseText} \mathbin{\Vert} \sum \text{ChunkUUIDs} \mathbin{\Vert} \sum \text{PageCoordinateHashes})$$

Third-party auditors can query this hash chain to verify that no synthetic data or external parameters were introduced between initial document ingestion and visual user rendering.

---

## 13. Copilot Observability Architecture

Continuous operational monitoring prevents performance degradation and detects anomalous activity before it impacts enterprise workflows.

```
[ METRICS PIPELINE RUNS ]
           |
           +-----> Latency Engine: Captures FastAPI processing milestones.
           +-----> Token Sentinel: Measures prompt/response volume splits.
           +-----> Deviation Indexer: Checks factual consistency with Postgres database values.
           |
           v
[ HOURLY AGGREGATOR ] -> Updates `copilot.copilot_observability_metrics` tables
           |
           v
[ ENTERPRISE ALARM GRID TRIGGERED ]
- Alarm type: "HIGH LATENCY" if latency shifts above 3,500ms over 10 consecutive cycles.
- Alarm type: "SECURITY CORNER" if token bypass detections exceed 3 counts in an hour window.
```

The system summarizes these parameters in the executive observability dashboard, exposing average response latency, token costs, hallucination rates, and user feedback coefficients.

---

## 14. Hallucination Prevention Architecture

The platform minimizes semantic and numerical hallucinations through post-generation verification, enforcing strict, deterministic factual consistency across enterprise datasets.

```
       [ AZURE OPENAI INFERENCE COMPLETE ] (Raw generated response ready)
                       |
                       v
       [ DYNAMIC NARRATIVE SYMBOLIC PARSER ]
       - Extracts all numeric values in response.
       - Maps each parsed number against approved database items and PDF table arrays.
                       |
             +---------+---------+
             |                   |
             v (Exact Match)     v (Variance Found D > 0.00)
     [ PASS COMPILING GATES ]   [ HALTED RETRIGGER LOOPS ]
     - Output: HTML string.     - Increment: `hallucination_events` log table.
     - Seal: Lineage vector.    - Execute Re-compiling prompt: COOLING mode.
                                - Action: Drop temperature, amplify factual guidelines.
```

If the system detects a numerical variance after three compilation attempts, the copilot blocks the response and outputs an explanatory fallback message to the user: *"Data validation warning: The generated summary contains numerical deviations from the registered financial ledgers. Active escalation logged for admin review."*

---

## 15. Feedback Learning Workflows

To improve retrieval and response accuracy over time, CorpStage implements a human-in-the-loop feedback processing pipeline.

```
[ USER INTERACTS WITH RESPONSE ]
               |
               v
 [ USER DISLIKES OR FAILS TO VERIFY ] (Selects Dislike option on the UI)
               |
               v
 [ SYSTEM POPULATES CORRECTION FORM ] (User reviews chunk references, inputs exact data text)
               |
               v
 [ WRITE RECORD TO DATABASE ] -> Inserts into `copilot.copilot_feedback` (PENDING_REVIEW)
               |
               v
 [ EXPERT ADMINISTRATIVE VERDICT ]
               |
        +------+------+
        |             |
        v (Approved)  v (Declined)
 [ COMPOSITE ALIGNMENT ]              [ IGNORE LOG ]
 - Triggers metadata refinement logic.
 - Inserts corrected semantic match.
 - Injects into RAG embeddings context.
```

---

## 16. Performance Optimization Strategy

Enterprise-grade user experiences demand response times with low latency and immediate visual feedback. CorpStage accomplishes this using a multi-tiered performance architecture:

1. **Reciprocal Semantic Metadata Caching**:
   Common user queries (e.g., standard regulatory guidelines or recurring facility emissions summaries) are indexed in a high-speed Redis cache. If the Cosine similarity between a new user query and a cached query's embedding vector exceeds $S \ge 0.985$, the system returns the cached response, reducing latency from around $2,500\text{ms}$ to under $110\text{ms}$.
   
2. **Context Streaming Chunk Buffering**:
   Instead of waiting for Azure OpenAI to compile the entire narrative block, the FastAPI layer streams the response payload in real-time, delivering chunks directly to the UI's scroll-view via Server-Sent Events (SSE). This maintains a fast **Time To First Token (TTFT)** of under $150\text{ms}$.

3. **Asynchronous Parallel Hybrid Retrieval**:
   Vector searches (Azure AI Search) and keyword lookups (PostgreSQL database indexes) run in parallel using async task queues, reducing overall retrieval latency.

---

## 17. Cost Optimization Strategy

Managing LLM API costs under large transaction volumes is critical for enterprise budget stability.

```
       [ INBOUND INQUIRY SENT ]
                  |
                  v
       [ DYNAMIC COMPLEXITY DISPATCHER ]
       - Simple Query (Greetings, keyword searches): Route to cost-efficient `gpt-4o-mini` ($0.05 / 1M input tokens).
       - Complex Query (Multi-tier financial delta, RAG evaluations): Route to `gpt-4o` ($5.00 / 1M input tokens).
                  |
                  v
       [ CACHE LOOKUP GATES ]
       - Validates semantic cache boundaries, avoiding duplicate embedding computations.
```

By leveraging caching and dynamic request routing, CorpStage reduces operational API costs by up to $65\%$ compared to standard autonomous agent configurations.

---

## 18. Multi-Tenant Conversational Isolation

Data security is non-negotiable. To ensure tenant isolation, isolation gates are enforced at both the application and database layers:

1. **Programmatic Boundary Enforcement**:
   Every FastAPI service method requires a valid `TenantContext` parameter. This value is extracted from securely decodable JWT user claims. Hardcoded checks prevent the leakage of tenant contexts:
   ```python
   # FastAPI Isolation Boundary Check
   async def fetch_conversational_history(session_id: UUID, context: TenantContext):
       session = await db.fetch_row(
           "SELECT tenant_id FROM copilot.conversation_sessions WHERE id = $1", 
           session_id
       )
       if session.tenant_id != context.tenant_id:
           raise SecurityAccessViolationException("Cross-Tenant access is strictly prohibited.")
   ```
   
2. **Database Row-Level Security Rules**:
   PostgreSQL enforces isolation using RLS policies, ensuring database queries are bounded by the current tenant's active session security context.

---

## 19. Auditability Architecture

To withstand formal audits, conversational interactions are recorded in immutable logs.

```
+-----------------------------------------------------------------------------------------------------+
| IMMUTABLE CHAT RECORD WRITES                                                                        |
+-----------------------------------------------------------------------------------------------------+
|  [ User Message: " espanol Spain Q3 " ] --------> [ System Answer: " Madrid usage is 1,410 MT " ]   |
|                                                        |                                            |
|                                                        v                                            |
|                                        [ LOG CONSTRAINTS WRITE TRIGGERED ]                          |
|                                        - Generates SHA256 record hash for complete transaction.     |
|                                        - Inserts immutable check record database logs.              |
|                                        - Signs transaction with SHA-256 HMAC digital seal.          |
|                                                        |                                            |
|                                                        v                                            |
|  [ Audit Security Log Repository ] <-------------[ Write Immutable Block File ]                     |
|  - Storage: Azure Immutable Blob Storage.                                                           |
|  - Write-Once, Read-Many (WORM) architecture.                                                       |
|  - Cannot be edited or modified by system admins.                                                   |
+---------------------------------------------------------------------------------------------------+
```

---

## 20. Enterprise Scalability Recommendations

As enterprise transaction volumes and query complexities expand, the system can scale through targeted architectural optimizations:

1. **Replication Strategy**:
   Run multiple stateless FastAPI nodes containerized in Azure Container Apps behind global load balancers. This supports horizontal scaling, optimizing resource allocation during peak peak reporting periods.

2. **Index Partitioning**:
   Partition Azure AI Search indexes based on regional coordinates or active ESG compliance categories. Partitioning prevents index degradation and ensures fast, low-latency queries as the dataset grows.

3. **Database Read-Write Decoupling**:
   Redirect resource-intensive reporting and analytic copilot reads to local PostgreSQL read-replicas. This preserves main transactional database performance, ensuring write speeds remain fast.

