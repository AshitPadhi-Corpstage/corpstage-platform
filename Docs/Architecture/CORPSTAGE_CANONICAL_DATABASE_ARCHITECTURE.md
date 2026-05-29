# CorpStage Canonical PostgreSQL ESG Database Architecture
## Enterprise Sustainability & Financial Intelligence Relational Core (v3.0.0-PROD)

This document specifies the database schemas, indexing guidelines, row-level security policies, AI model traceability layers, and analytical models for the **CorpStage Intelligence Operating System**. 

---

## 1. Schema Separation & Architectural Division Strategy

To support vertical microservice decomposition while maintaining a highly efficient monolithic transactional loop during the MVP, CorpStage maps database tables into **six isolated logical database schemas (namespaces)**. This decoupling ensures that any schema division can be split into a separate database cluster (e.g., Azure Database for PostgreSQL) without breaking query logic.

```
       +--------------------------------------------------------------------------------------------+
       |                                   CORPSTAGE COMPLIANCE CORE                                |
       +--------------------------------------------------------------------------------------------+
                     |                         |                        |                  |
                     v                         v                        v                  v
       +---------------------------+ +--------------------+ +--------------------+ +-------------------+
       |       "reference"         | |     "ontology"     | |    "hierarchy"     | |  "transactional"  |
       |  - Master country lists   | |  - Framework ids   | |  - Parent holding  | |  - Raw indicators |
       |  - Currency definitions   | |  - CSRD-E1 codes   | |  - Sub-assemblies  | |  - EBITDA links   |
       |  - Emission multipliers   | |  - Gri definitions | |  - Supplier nodes  | |  - Normalized values|
       +---------------------------+ +--------------------+ +--------------------+ +-------------------+
                     |                         |                        |                  |
                     +-------------------------+-----------+------------+------------------+
                                                           |
                                                           v
                                             +----------------------------+
                                             |       "evidence"           |
                                             |  - File upload tracks      |
                                             |  - PDF page chunk segments|
                                             |  - Highlight bounding boxes|
                                             +----------------------------+
                                                           |
                                                           v
                                             +----------------------------+
                                             |      "ai_governance"       |
                                             |  - Model/Prompt states     |
                                             |  - Hallucination indexes   |
                                             |  - Feedback corrections    |
                                             +----------------------------+
                                                           |
                                                           v
                                             +----------------------------+
                                             |         "audit"            |
                                             |  - Immutable tamper trace  |
                                             |  - Append-only telemetry   |
                                             +----------------------------+
```

| Database Schema | Scope & Responsibilities | Dependency Direction |
| :--- | :--- | :--- |
| **`reference`** | Global static datasets: ISO currencies, units, emission factors and country master domains. | None (Leaves) |
| **`ontology`** | Framework structures (CSRD, GRI, SEC, IFRS S1/S2) decoupling regulations from internal code. | Refers to `reference` |
| **`hierarchy`** | Strict multi-level structures matching holding structures, facilities and suppliers. | Refers to `hierarchy` (self) |
| **`transactional`**| Fact tables capturing raw metric assessments, approvals, and ebitda calculations. | Refers to `hierarchy`, `ontology` |
| **`evidence`** | PDF onboarding logs, paragraph chunking index, hash fingerprints, OCR visual page grids. | Refers to `transactional` |
| **`ai_governance`**| Prompt versions, embeddings registry, feedback labels, and ML confidence monitors. | Refers to `evidence`, `transactional`|
| **`workflow`** | Approval routing state machines, escalation rules, and compliance task boards. | Refers to `transactional` |
| **`audit`** | Append-only cryptographically stamped compliance history log tables. | Global (Read-only intercepts) |

---

## 2. Complete Canonical DDL Specification

This script sets up namespaces, tables, foreign keys, logical default parameters, and indexes across the isolated schemas.

```sql
-- CORPSTAGE ENTERPRISE ESG INTEL CORE (v3.0.0-PROD)
-- Target: PostgreSQL 16+ (With support for uuid-ossp, pgvector elements, and RLS)

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Define Schema Boundaries
CREATE SCHEMA IF NOT EXISTS reference;
CREATE SCHEMA IF NOT EXISTS ontology;
CREATE SCHEMA IF NOT EXISTS hierarchy;
CREATE SCHEMA IF NOT EXISTS transactional;
CREATE SCHEMA IF NOT EXISTS evidence;
CREATE SCHEMA IF NOT EXISTS ai_governance;
CREATE SCHEMA IF NOT EXISTS workflow;
CREATE SCHEMA IF NOT EXISTS audit_sec;

-- ==============================================================================
-- 1. MASTER REFERENCE LAYER ("reference")
-- ==============================================================================

CREATE TABLE reference.countries (
    iso_code CHAR(2) PRIMARY KEY,
    country_name VARCHAR(150) NOT NULL,
    continent VARCHAR(50) NOT NULL
);

CREATE TABLE reference.currencies (
    code CHAR(3) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    symbol VARCHAR(10) NOT NULL
);

CREATE TABLE reference.units (
    id VARCHAR(50) PRIMARY KEY,                      -- e.g. 'MT_CO2E', 'MWH', 'PERCENT_REPRESENTATION'
    name VARCHAR(100) NOT NULL,
    conversion_base_factor NUMERIC(15,9) DEFAULT 1.0 NOT NULL
);

CREATE TABLE reference.emission_factors (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    scope_type VARCHAR(20) NOT NULLCHECK (scope_type IN ('Scope 1', 'Scope 2', 'Scope 3')),
    source_name VARCHAR(255) NOT NULL,             -- e.g., 'IPCC 2026', 'DEFRA', 'EPA'
    activity_type VARCHAR(150) NOT NULL,           -- e.g., 'Heavy furnace combustion'
    input_unit VARCHAR(50) NOT NULL,
    factor_value NUMERIC(15, 6) NOT NULL,           -- conversion multiplier
    output_unit VARCHAR(50) DEFAULT 'MT_CO2E' NOT NULL,
    geography VARCHAR(100) NOT NULL,
    valid_from TIMESTAMP WITH TIME ZONE NOT NULL,
    valid_to TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 2. CANONICAL ESG ONTOLOGY LAYER ("ontology")
-- ==============================================================================

CREATE TABLE ontology.frameworks (
    id VARCHAR(50) PRIMARY KEY,                      -- e.g. 'CSRD', 'IFRS_S1_S2', 'SEC_CLIMATE', 'GRI'
    name VARCHAR(255) NOT NULL,
    organization VARCHAR(150) NOT NULL,
    version_label VARCHAR(50) NOT NULL,
    is_active BOOLEAN DEFAULT TRUE NOT NULL
);

CREATE TABLE ontology.definitions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    framework_id VARCHAR(50) NOT NULL REFERENCES ontology.frameworks(id) ON DELETE CASCADE,
    code VARCHAR(100) NOT NULL,                     -- e.g., 'CSRD-E1-Scope-1-Direct-Emission'
    section_reference VARCHAR(255),
    name VARCHAR(255) NOT NULL,
    category VARCHAR(20) NOT NULL CHECK (category IN ('Environmental', 'Social', 'Governance')),
    expected_unit VARCHAR(50) REFERENCES reference.units(id),
    raw_instruction TEXT,                           -- explicit guidelines compiled for prompt injects
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_definition_code UNIQUE(framework_id, code)
);

-- ==============================================================================
-- 3. ENTERPRISE HIERARCHY LAYER ("hierarchy")
-- ==============================================================================

CREATE TABLE hierarchy.tenants (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug VARCHAR(100) UNIQUE NOT NULL,               -- url-safe workspace mapping: e.g. 'rotterdam-smelting-group'
    company_name VARCHAR(255) NOT NULL,
    base_currency CHAR(3) NOT NULL REFERENCES reference.currencies(code),
    ebitda_baseline NUMERIC(18, 2) NOT NULL,        -- anchor financial multiplier
    status VARCHAR(50) DEFAULT 'active' NOT NULLCHECK (status IN ('active', 'suspended', 'archived')),
    
    -- Tenant Capacity Flags (JSONB encapsulation)
    feature_flags JSONB DEFAULT '{"scope3_analytics": false, "realtime_telemetry": false}'::JSONB NOT NULL,
    
    -- Trackers
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    created_by UUID,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    updated_by UUID
);

CREATE TABLE hierarchy.nodes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL REFERENCES hierarchy.tenants(id) ON DELETE CASCADE,
    parent_node_id UUID REFERENCES hierarchy.nodes(id) ON DELETE SET NULL, -- Self-referencing node tree
    node_name VARCHAR(255) NOT NULL,
    node_type VARCHAR(50) NOT NULL CHECK (node_type IN ('HOLDING', 'SUBSIDIARY', 'REGIONAL_ENTITY', 'FACILITY_PLANT', 'SUPPLIER_NODE', 'ASSET')),
    geography VARCHAR(100),
    is_operational BOOLEAN DEFAULT TRUE NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    created_by UUID,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    updated_by UUID
);

-- ==============================================================================
-- 4. TRANSACTIONAL FACT LAYER ("transactional")
-- ==============================================================================

CREATE TABLE transactional.reporting_periods (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL REFERENCES hierarchy.tenants(id) ON DELETE CASCADE,
    period_year INT NOT NULL,
    period_type VARCHAR(10) DEFAULT 'ANNUAL' NOT NULL CHECK (period_type IN ('ANNUAL', 'QUARTERLY', 'MONTHLY')),
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    is_closed BOOLEAN DEFAULT FALSE NOT NULL,
    CONSTRAINT unique_period UNIQUE (tenant_id, period_year, period_type, start_date)
);

CREATE TABLE transactional.metric_values (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL REFERENCES hierarchy.tenants(id) ON DELETE CASCADE,
    node_id UUID NOT NULL REFERENCES hierarchy.nodes(id) ON DELETE CASCADE,
    definition_id UUID NOT NULL REFERENCES ontology.definitions(id) ON DELETE CASCADE,
    period_id UUID NOT NULL REFERENCES transactional.reporting_periods(id) ON DELETE RESTRICT,
    
    -- Raw Input (Sourced with variations)
    raw_value VARCHAR(150) NOT NULL,
    raw_unit VARCHAR(50) NOT NULL,
    
    -- Normalized Unit mapping for downstream aggregation / OLAP star schema
    normalized_value NUMERIC(18, 6) NOT NULL,
    normalized_unit VARCHAR(50) NOT NULL REFERENCES reference.units(id),
    
    -- Trust Metrics
    source_trust_level VARCHAR(20) NOT NULL CHECK (source_trust_level IN ('DETERMINISTIC_ERP', 'AUDITED_DOC_PDF', 'SUPPLIER_SELF_DISCLOSURE', 'AI_HEURISTIC_ESTIMATE')),
    status VARCHAR(30) DEFAULT 'unverified' NOT NULL CHECK (status IN ('unverified', 'verified', 'flagged', 'superseded')),
    superseded_by_id UUID,                         -- Pointer linking the replaced version

    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    created_by UUID NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    updated_by UUID NOT NULL
);

CREATE TABLE transactional.ebitda_linked_multipliers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL REFERENCES hierarchy.tenants(id) ON DELETE CASCADE,
    metric_value_id UUID REFERENCES transactional.metric_values(id) ON DELETE CASCADE,
    impact_name VARCHAR(255) NOT NULL,            -- e.g. "Dutch CO2 emission charge abatement"
    multiplier_formula VARCHAR(512) NOT NULL,      -- transparency computation layout
    annualized_financial_impact NUMERIC(15, 2) NOT NULL, -- direct incremental shift to base ebitda
    confidence_score NUMERIC(4,3) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    created_by UUID NOT NULL
);

-- ==============================================================================
-- 5. EVIDENCE & LINEAGE LAYER ("evidence")
-- ==============================================================================

CREATE TABLE evidence.documents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL REFERENCES hierarchy.tenants(id) ON DELETE CASCADE,
    file_name VARCHAR(512) NOT NULL,
    storage_blob_uri VARCHAR(1024) NOT NULL,       -- link inside Immutable Azure Blob container
    sha256_fingerprint CHAR(64) UNIQUE NOT NULL,   -- tamper-proof document hash
    file_size_bytes INT NOT NULL,
    pages_count INT NOT NULL,
    status VARCHAR(50) DEFAULT 'processing' NOT NULL CHECK (status IN ('processing', 'needs_review', 'verified', 'flagged')),
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    created_by UUID NOT NULL
);

CREATE TABLE evidence.document_chunks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    document_id UUID NOT NULL REFERENCES evidence.documents(id) ON DELETE CASCADE,
    page_number INT NOT NULL,
    chunk_index INT NOT NULL,
    extracted_text TEXT NOT NULL,
    
    -- Visual Coordinates Registry (Array mapping bounding boxes: CSS layout highlights)
    -- Format: JSON Array e.g. [{"x": 10, "y": 14, "w": 80, "h": 20}]
    bounding_box_coordinates JSONB DEFAULT '[]'::JSONB NOT NULL
);

CREATE TABLE evidence.extract_citations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    metric_value_id UUID NOT NULL REFERENCES transactional.metric_values(id) ON DELETE CASCADE,
    document_id UUID NOT NULL REFERENCES evidence.documents(id) ON DELETE CASCADE,
    chunk_id UUID REFERENCES evidence.document_chunks(id) ON DELETE SET NULL,
    page_reference VARCHAR(50) NOT NULL,           -- e.g. 'Page 14, Appendix C'
    quote_snippet TEXT NOT NULL,                  -- direct quote evidence highlighting
    extracted_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 6. AI GOVERNANCE & SEMANTIC LAYER ("ai_governance")
-- ==============================================================================

CREATE TABLE ai_governance.prompts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    prompt_name VARCHAR(150) NOT NULL,
    prompt_version VARCHAR(50) NOT NULL,
    system_instructions TEXT NOT NULL,
    template_structure TEXT NOT NULL,
    model_dependencies VARCHAR(100) NOT NULL,       -- e.g., 'gemini-3.5-flash-v1'
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    CONSTRAINT unique_prompt_version UNIQUE (prompt_name, prompt_version)
);

CREATE TABLE ai_governance.extractions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL REFERENCES hierarchy.tenants(id) ON DELETE CASCADE,
    document_id UUID NOT NULL REFERENCES evidence.documents(id) ON DELETE CASCADE,
    prompt_id UUID NOT NULL REFERENCES ai_governance.prompts(id) ON DELETE RESTRICT,
    
    -- Metric Value Linked tracker 
    metric_value_id UUID REFERENCES transactional.metric_values(id) ON DELETE SET NULL,
    
    raw_payload_json JSONB NOT NULL,               -- Unstructured Response block
    extracted_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    confidence_rating NUMERIC(4,3) NOT NULL,       -- extraction credibility threshold (0.0 to 1.0)
    hallucination_index_rating NUMERIC(4,3)        -- self-eval citation match status
);

CREATE TABLE ai_governance.feedback_corrections (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL REFERENCES hierarchy.tenants(id) ON DELETE CASCADE,
    metric_value_id UUID NOT NULL REFERENCES transactional.metric_values(id) ON DELETE CASCADE,
    extraction_id UUID REFERENCES ai_governance.extractions(id) ON DELETE SET NULL,
    
    -- Human in the Loop Correction logs
    old_value VARCHAR(150) NOT NULL,
    new_value VARCHAR(150) NOT NULL,
    reason_code VARCHAR(100) NOT NULL,              -- e.g. 'MISREAD_OCR_BOX', 'UNIT_CONVERSION_ERROR'
    user_feedback_comment TEXT,
    
    reviewed_by UUID NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 7. HUMAN WORKFLOW LAYER ("workflow")
-- ==============================================================================

CREATE TABLE workflow.queues (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL REFERENCES hierarchy.tenants(id) ON DELETE CASCADE,
    metric_value_id UUID NOT NULL REFERENCES transactional.metric_values(id) ON DELETE CASCADE,
    assigned_user_id UUID,
    status VARCHAR(50) DEFAULT 'unassigned' NOT NULL CHECK (status IN ('unassigned', 'in_progress', 'verified', 'escalated')),
    escalation_reason VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 8. AUDIT & SECURITY LAYER ("audit_sec")
-- ==============================================================================

CREATE TABLE audit_sec.system_audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID REFERENCES hierarchy.tenants(id) ON DELETE SET NULL,
    user_id UUID,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    action_type VARCHAR(100) NOT NULL,             -- e.g. 'USER_AUTHENTICATION', 'METRIC_VERIFIED_HIL'
    record_type VARCHAR(100) NOT NULL,             -- e.g. 'metric_values'
    record_id VARCHAR(100) NOT NULL,
    old_record_payload JSONB,
    new_record_payload JSONB,
    request_ip VARCHAR(45) NOT NULL,
    user_agent TEXT NOT NULL
);
```

---

## 3. Row-Level Security & Tenant Isolation

To enforce complete multi-tenant boundaries within the database, CorpStage relies on PostgreSQL **Row-Level Security (RLS)** in combination with dynamic connection variables set during API requests.

### Configuration Flow:
1. **Dynamic Tenant Injector**: Every SQL query executed inside our FastAPI connection pool initializes transaction metadata session context parameters:
   `SET LOCAL app.current_tenant_uuid = 'tenant-uuid-placeholder';`
2. **Database Gateway Isolation**:
   By executing isolation logic inside RLS policies on our transaction modules, database entries are naturally sandboxed. No cross-tenant lookup can leak.

### Example RLS Policy DDL:
```sql
-- Enforce security limits on transactional metrics
ALTER TABLE transactional.metric_values ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactional.ebitda_linked_multipliers ENABLE ROW LEVEL SECURITY;
ALTER TABLE evidence.documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_governance.extractions ENABLE ROW LEVEL SECURITY;

CREATE POLICY tenant_isolation_metric_values ON transactional.metric_values
    FOR ALL
    USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_multipliers ON transactional.ebitda_linked_multipliers
    FOR ALL
    USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_documents ON evidence.documents
    FOR ALL
    USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);
```

---

## 4. Key Performance Metric Indexes

To keep response coordinates under **120ms** when processing thousands of annual report lines, we employ high-density indexes targeting common workspace queries:

```sql
-- 1. Indexing slugs to optimize high performance Route matches
CREATE INDEX idx_tenants_slug ON hierarchy.tenants(slug);

-- 2. Multi-column indexing matching tenant isolation boundaries
CREATE INDEX idx_metric_values_isolation_period ON transactional.metric_values(tenant_id, period_id);

-- 3. Composite indexing to speed up user scoping checks during middleware passes
CREATE INDEX idx_citations_metrics_doc ON evidence.extract_citations(metric_value_id, document_id);

-- 4. Composite tracking on session device history for anomaly analytics queries
CREATE UNIQUE INDEX idx_documents_sha255 ON evidence.documents(sha256_fingerprint);

-- 5. Indexing mapping prompt template configurations
CREATE INDEX idx_extraction_document ON ai_governance.extractions(tenant_id, document_id, confidence_rating);
```

---

## 5. Non-Destructive Versioning & Traceability Strategy

To satisfy strict financial audits, CorpStage supports a **bi-temporal, non-destructive versioning architecture**. Database records are never deleted or modified. Instead, corrections spawn a new record version which points to the superseded record:

- **Original Extraction**: Metric `metric-abc` is written with status `needs_review` and value `25,400`.
- **Human In The Loop Calibration**: The auditor corrects `25,400` to `24,100`.
- **Transformation Execution**:
  1. The original metric row (`metric-abc`) sets its status to `superseded` and update time parameter.
  2. A new metric row (`metric-xyz`) is inserted tracking target parameters (value: `24,100`, status: `verified`, superseded_by_id: `metric-abc`, verifier details).
  3. A log is written to `ai_governance.feedback_corrections` tracking the correction reason, saving modeling telemetry for prompt tuning.

---

## 6. Time-Series Strategy & Analytics Star Schema Layer

To support future analytics layers and fast historical trend calculations without locking transactional tables during corporate audits, CorpStage structures an isolated analytical **Enterprise Star Schema Layer** namespace (`star_schema`). This layout decouples transaction workloads (OLTP) from analytics views (OLAP).

```
                            +---------------------------------+
                            |       DIM_TIME (Calendar)       |
                            +---------------------------------+
                                             |
                                             v
+-------------------------------+  +-------------------+  +---------------------------------+
|   DIM_ENTITY (Hierarchy node) |=>|  FACT_ESG_VALUES  |<=|      DIM_ONTOLOGY (CSRD Code)   |
+-------------------------------+  +-------------------+  +---------------------------------+
                                             ^
                                             |
                            +---------------------------------+
                            | DIM_TRUST (Source indicators)   |
                            +---------------------------------+
```

### Star Schema DDL Model:
```sql
CREATE SCHEMA IF NOT EXISTS star_schema;

-- Dimensions
CREATE TABLE star_schema.dim_time (
    time_key INT PRIMARY KEY,                       -- Format: YYYYMMDD
    date DATE NOT NULL,
    year INT NOT NULL,
    quarter INT NOT NULL,
    month INT NOT NULL
);

CREATE TABLE star_schema.dim_entity (
    entity_key UUID PRIMARY KEY,
    tenant_id UUID NOT NULL,
    node_name VARCHAR(255) NOT NULL,
    node_type VARCHAR(50) NOT NULL,
    geography VARCHAR(100) NOT NULL
);

CREATE TABLE star_schema.dim_ontology (
    ontology_key UUID PRIMARY KEY,
    framework_id VARCHAR(50) NOT NULL,
    code VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL
);

-- Fact Table
CREATE TABLE star_schema.fact_esg_values (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    time_key INT NOT NULL REFERENCES star_schema.dim_time(time_key),
    entity_key UUID NOT NULL REFERENCES star_schema.dim_entity(entity_key),
    ontology_key UUID NOT NULL REFERENCES star_schema.dim_ontology(ontology_key),
    tenant_id UUID NOT NULL,
    
    -- Extracted Values
    raw_metric_value NUMERIC(18, 6) NOT NULL,
    confidence_scale NUMERIC(4,3) NOT NULL,
    annual_ebitda_impact_usd NUMERIC(15, 2) DEFAULT 0.0 NOT NULL
);

-- Indexing Fact Key matches
CREATE INDEX idx_fact_esg_keys ON star_schema.fact_esg_values(time_key, entity_key, ontology_key, tenant_id);
```
In production, database triggers or scheduled **Azure Data Factory / Async Workers** copy newly verified transaction rows from `transactional.metric_values` into `star_schema` facts at midnight, ensuring real-time reporting speeds.
