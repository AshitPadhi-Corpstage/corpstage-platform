# CorpStage AI Extraction & Intelligence Engine (Premium Enterprise-Grade)
## Enterprise ESG Extraction Policy, Analytical Provenance, Drift Observability, Scenario Simulations, & Human Escalation Tiers (v7.0.0-PROD)

This architectural specification defines the premium, production-ready **AI Extraction & Intelligence Engine** for the CorpStage Operational Intelligence Platform. 

It provides absolute financial traceability, deep explainability, multi-tenant extraction policy guardrails, bitemporally stable knowledge lineage, drift detection telemetry, interactive EBITDA impact simulation frameworks, and specialized role-based escalation loops, ensuring absolute defensibility under rigorous external statutory audits (e.g., CSRD, SEC, and ESRS).

---

## 1. Complete Multi-Layer System Architecture

The CorpStage architecture strictly decouples **cognitive raw fact extraction** from **deterministic calculation engines** and downstream **scenario simulators**. This separation guarantees mathematical invariance and operational auditability across all reporting cycles.

```
       [ SECURED UNSTRUCTURED DATA ENTRY ] (PDFs, Invoices, CSRD Disclosures, ERP Streams)
                        |
                        v
       [ STAGE 1: INGESTION & TEXT SEGMENTATION ]
       - Extracts layout metadata, tabular bounding zones, and character bounding percentages.
       - Disperses partitioned document vectors to the Azure AI Search enterprise indexing plane.
                        |
                        v
       [ STAGE 2: SEMANTIC MATCHING & RETRIEVAL CACHE ]
       - Computes cryptographic SHA256 signatures of segment chunks.
       - Matches content vectors against semantic history cache to mitigate duplicate ingestion and optimize model token utilization.
                        |
                        v
       [ STAGE 3: EXTRACTION POLICY ROUTING GATEWAY ]
       - Evaluates tenant policies (`tenant_extraction_policies`) and confidence baselines.
       - Maps priority weighting using materiality guidelines (`materiality_rules`).
       - Dispatches extraction tasks to designated LLMs (GPT-4o or cost-optimized Mini units).
                        |
                        v
       [ STAGE 4: COGNITIVE EXTRACTION WORKSPACE ]
       - Extracts raw facts, parses competing candidates, and records explicit logical rejections.
       - Evaluates real-time layout quotes to confirm alignment and prevent AI hallucinations.
                        |
                        v
       [ STAGE 5: EXTRACTION DRIFT DETECTION MONITOR ]
       - Tracks sliding-window extraction confidence, anomalous behavior markers, and accuracy drift.
       - Triggers system alerts upon detecting model behavior decay or prompts degradation.
                        |
                        v
       [ STAGE 6: DETERMINISTIC CORREVAL VALIDATION ENGINE ]
       - Enforces company-defined quantitative rules (unit conversions, range validation, outlier checks).
       - Evaluates extraction targets against active regulatory framework structures.
                        |
                        v
       [ STAGE 7: DECISION ROUTING & ESCALATION CONTROL ]
       - If validation fails or confidence drops, dispatches task to role-based queues based on error severity.
       - Routes ESG compliance anomalies to the ESG QA manager; routes financial exposure values to Finance review.
                        |
                        v
       [ STAGE 8: STANDALONE CALCULATION ENGINE ] (Decoupled Math Pipeline)
       - Reads verified Raw Ingested Facts from database ledger.
       - Executes mathematical formulas (e.g., location/market carbon factors, EBITDA multipliers).
       - Establishes a permanent record of formulas, version offsets, and calculation parameters.
                        |
                        v
       [ STAGE 9: SCENARIO INTERPOLATION SIMULATOR ] (What-If Forecasting Layer)
       - Clones verified factual benchmarks to model custom hypothetical scenarios.
       - Evaluates what-if risks (e.g., 20% Carbon Tariff escalation, supplier energy disruption).
       - Computes precise EBITDA delta impacts and stores calculation lineages.
                        |
                        v
       [ STAGE 10: AUDIT WORKSPACE & COMPLIANCE FEEDBACK LOOP ]
       - Split-screen auditor reviews, showcasing lineage paths from raw chunk tables up to simulation results.
       - Feeds human modifications back to the feedback queue to continuously optimize system prompt schemas.
```

---

## 2. Deep Dive: Architectural Enhancements

### 2.1 Extraction Policy Engine & Governance Inheritance
To meet diverse enterprise governance requirements, the system implements an isolated **Extraction Policy Engine**:
* **`extraction_policy_registry` & `tenant_extraction_policies`**: Define tenant-specific confidence thresholds, source trust hierarchies, custom valuation criteria, override flags, and regulatory-geography boundaries (e.g., European entities require double human sign-off; US manufacturing allows high-confidence auto-routing).
* **Policy Inheritance**: Sub-entities or local manufacturing plants automatically inherit parent organization policies unless a regional regulated-industry override is explicitly declared in `extraction_policy_assignments`.

### 2.2 Decoupled Simulation & Calculation Scenario Engine
The core database separates static calculation pipelines from multi-variable **What-If Scenario Models**:
1. **Factual Calculations**: Rely on immutable multipliers to compute registered Scope 1, 2, or 3 metrics, forming the baseline reporting standard.
2. **Scenario Simulations**:
   * Auditors define a testing model (e.g., "EU Carbon Tax Escalation 2028") in `scenario_models`.
   * The platform applies custom financial assumptions (e.g., "Diesel fuel rate $+15\%$" or "CBAM tariff $+€50/\text{tCO2e}$") registered in `scenario_assumptions`.
   * It takes baseline metrics from `derived_calculations` and computes synthetic forecasts in `scenario_results`, tracking the explicit lineage in `scenario_lineage` back to original values and assumptions.
   * Calculates actual EBITDA delta impact by evaluating the multiplied cost factors against company operating limits.

### 2.3 Regulatory Knowledge Source Governance
Regulatory landscapes undergo constant revision. Report components must remain fully reproducible over decades regardless of updating definitions:
* **Knowledge Tracking**: Logs framework boundaries (e.g., "CSRD v2024"), standard ontologies ("GRI 302 Energy v2"), and specific carbon multipliers ("DEFRA 2025 v1.2") as verifiable records in `reference.knowledge_source_registry` and versioned registries.
* **Deterministic Reproducibility**: When executing retroactive calculations or historical audits, the calculation engine uses the exact historical version of the emission factor recorded in `knowledge_dependency_links` corresponding to that specific transaction epoch, rather than relying on the latest global value.

### 2.4 Extraction Drift & LLMOps Observability Plane
AI extraction performance degrades when models update, prompt payloads grow, or reporting formats shift. The system incorporates proactive drift detection telemetry:
* **Accuracy Snapshots**: Captures regular evaluation records via `model_behavior_snapshots`, measuring confidence spreads, completion latency, and token footprint bounds.
* **Drift & Anomaly Alerts**: The `extraction_drift_metrics` table records moving averages of model confidence and hallucination rates. If statistical accuracy drops below tenant limits or if quote mismatch frequencies increase, the system triggers `extraction_anomaly_events` to alert administrative engineers of possible model drift.

### 2.5 Role-Based Escalation Hierarchy & SLA Gates
Instead of dumping all failures into a single operational workspace, the platform routes issues using an intelligent **Validation and Escalation Engine**:
* **Escalation Routing (`escalation_tiers`)**:
  * **Tier 1 (ESG Analyst)**: Routes standard extraction doubts, formatting variations, or minor unit warnings.
  * **Tier 2 (ESG QA Director)**: Manages cross-document alignment flags, materiality priority failures, or complex scope mismatches.
  * **Tier 3 (Finance CFO / Risk Team)**: Handles any low-confidence values mapping to material operating data, CBAM calculations, high-risk suppliers, or EBITDA sensitive elements.
  * **Tier 4 (External Auditor)**: Reserved for formal dispute resolutions and statutory compliance review locks.
* **SLA Tracking**: Records assignments, resolution outcomes, and active auditor overrides in `escalation_history`, providing full operational defensibility.

---

## 3. High-Integrity Lineage & Explainability Models

To appease external auditors, every approved metric exposes an interactive **Provenance Graph**. This graph documents structural lineage from document chunk through model execution to final simulation outputs.

```
 [ Primary doc ]  =========>  [ Chunk Content ]  =========>  [ Raw Extracted Fact ]
  "mill_bill.pdf"               "Usage: 50,000 kWh"            "50,000 kWh"
                                                                     |
                                                                     v (Calculated Using)
 [ Scenario Simulation ] <==== [ Derived Metric ]  <=========  [ Active Formula Group ]
   "EBITDA Impact: -$12K"         "19.00 MT CO2e"            "Usage * Dutch Grid Multiplier"
  (CBAM Tariff Simulation)      (Factual Calculation)             (Factor v1.14 DEFRA)
```

To assist auditors in diagnosing edge cases, the system captures **Explainability Objects**:
1. **Extraction Candidates**: Captures alternative figures discovered in close spatial proximity on a page (e.g., matching lines of text for "Liters of Oil" vs "Liters of Diesel").
2. **Rejected Candidates**: Logs values discarded by the model alongside the logical rejection rationale (e.g., *"Discarded 15,200L on page 4 because it refers to lubricants, not direct combustion fuels"*).
3. **Reasoning Trace & Confidence Rationale**: Documents the natural-language explainability path provided by the model.

---

## 4. Comprehensive PostgreSQL Database Schema (v7.0.0-PROD)

This Schema isolates transactional structures across five logical namespaces, enforces data integrity constraints, supports bitemporal traceability, maintains deep simulation indices, and applies Row-Level Security (RLS) policies.

```sql
-- CORPSTAGE ENTERPRISE COMPLETE COGNITIVE INTEL SCHEMA DEFINITION (v7.0.0-PROD)
-- Target Database: PostgreSQL 16+ with UUID Extension enabled.

CREATE SCHEMA IF NOT EXISTS reference;
CREATE SCHEMA IF NOT EXISTS ontology;
CREATE SCHEMA IF NOT EXISTS hierarchy;
CREATE SCHEMA IF NOT EXISTS evidence;
CREATE SCHEMA IF NOT EXISTS ai_governance;
CREATE SCHEMA IF NOT EXISTS transactional;

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ==============================================================================
-- 1. BASE REGISTRIES & KNOWLEDGE SOURCE GOVERNANCE
-- ==============================================================================

CREATE TABLE IF NOT EXISTS reference.knowledge_source_registry (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    source_name VARCHAR(150) NOT NULL,              -- e.g. 'DEFRA', 'GHG Protocol', 'EU GPP'
    source_type VARCHAR(50) NOT NULL,               -- e.g. 'EMISSION_FACTORS', 'STATUTORY_REMARK', 'DISCLOSURE_RULE'
    publisher_authority VARCHAR(150) NOT NULL,     -- e.g. 'UK Department for Environment', 'WRI'
    official_uri TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS reference.ontology_version_registry (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    framework_id VARCHAR(50) NOT NULL,             -- e.g. 'CSRD', 'GRI', 'SEC_CLIMATE'
    schema_version VARCHAR(50) NOT NULL,            -- e.g. '2024.1', 'v3'
    release_date DATE NOT NULL,
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    ontology_metadata JSONB NOT NULL DEFAULT '{}'::JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_framework_schema_v UNIQUE (framework_id, schema_version)
);

CREATE TABLE IF NOT EXISTS reference.framework_mapping_versions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ontology_version_id UUID NOT NULL REFERENCES reference.ontology_version_registry(id) ON DELETE CASCADE,
    mapping_standard_key VARCHAR(100) NOT NULL,     -- e.g. 'EFRAG_ESRS_2_GRI_302'
    mapping_rules_json JSONB NOT NULL,
    is_fully_approved BOOLEAN DEFAULT FALSE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS reference.emission_factor_versions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    source_id UUID NOT NULL REFERENCES reference.knowledge_source_registry(id) ON DELETE RESTRICT,
    factor_set_year INT NOT NULL,                  -- e.g., 2025
    version_tag VARCHAR(50) NOT NULL,               -- e.g. 'v1.12-revised'
    coefficients_matrix JSONB NOT NULL,            -- Stores exact multipliers per unit
    is_approved_for_use BOOLEAN DEFAULT TRUE NOT NULL,
    valid_from TIMESTAMP WITH TIME ZONE NOT NULL,
    valid_to TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_source_version_year UNIQUE (source_id, factor_set_year, version_tag)
);

CREATE TABLE IF NOT EXISTS reference.knowledge_dependency_links (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    target_entity_type VARCHAR(50) NOT NULL,        -- e.g. 'RAW_METRIC', 'DERIVED_CALCULATION', 'SCENARIO'
    target_entity_id UUID NOT NULL,
    
    knowledge_source_id UUID REFERENCES reference.knowledge_source_registry(id) ON DELETE CASCADE,
    ontology_version_id UUID REFERENCES reference.ontology_version_registry(id) ON DELETE CASCADE,
    emission_factor_version_id UUID REFERENCES reference.emission_factor_versions(id) ON DELETE CASCADE,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 2. MODEL REGISTRY & EXTRACTION POLICY ENGINE
-- ==============================================================================

CREATE TABLE IF NOT EXISTS ai_governance.model_registry (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    provider_name VARCHAR(100) NOT NULL,            -- e.g. 'Azure OpenAI', 'Anthropic'
    model_name VARCHAR(150) NOT NULL,               -- e.g. 'gpt-4o', 'gpt-4o-mini'
    model_version VARCHAR(50) NOT NULL,             -- e.g. '2024-05-13', '2024-07-18'
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    estimated_cost_per_1k_input NUMERIC(10, 6) NOT NULL,
    estimated_cost_per_1k_output NUMERIC(10, 6) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.prompt_registry (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    prompt_name VARCHAR(100) NOT NULL,
    prompt_version VARCHAR(50) NOT NULL,
    system_instructions TEXT NOT NULL,
    context_template TEXT NOT NULL,
    json_validation_schema JSONB NOT NULL,
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    created_by UUID NOT NULL,
    CONSTRAINT unique_prompt_v_ref UNIQUE (prompt_name, prompt_version)
);

CREATE TABLE IF NOT EXISTS ai_governance.extraction_policy_registry (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    policy_name VARCHAR(150) NOT NULL,              -- e.g. 'BANKING_GRADE_MAX_SENSITIVE'
    policy_version VARCHAR(50) NOT NULL,            -- e.g. 'v1.4'
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    
    -- Configured thresholds
    min_confidence_auto_approval NUMERIC(4,3) DEFAULT 0.850 NOT NULL,
    min_confidence_acceptable_limit NUMERIC(4,3) DEFAULT 0.600 NOT NULL,
    source_trust_hierarchy JSONB NOT NULL,          -- e.g. {"DETERMINISTIC_ERP": 1, "AUDITED_PDF": 2}
    mandatory_human_review BOOLEAN DEFAULT FALSE NOT NULL,
    allow_generative_estimates BOOLEAN DEFAULT FALSE NOT NULL,
    prohibit_manual_override_lock BOOLEAN DEFAULT FALSE NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    created_by UUID NOT NULL,
    CONSTRAINT unique_policy_v_tag UNIQUE (policy_name, policy_version)
);

CREATE TABLE IF NOT EXISTS ai_governance.tenant_extraction_policies (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    policy_registry_id UUID NOT NULL REFERENCES ai_governance.extraction_policy_registry(id) ON DELETE RESTRICT,
    
    custom_confidence_override NUMERIC(4,3),
    regulated_industry_override BOOLEAN DEFAULT FALSE NOT NULL,
    geographical_scope_rules JSONB DEFAULT '{}'::JSONB NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_tenant_policy_association UNIQUE (tenant_id, policy_registry_id)
);

CREATE TABLE IF NOT EXISTS ai_governance.extraction_policy_assignments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    target_entity_type VARCHAR(50) NOT NULL,        -- e.g. 'ORGANIZATION', 'FACILITY', 'DOCUMENT_TYPE'
    target_entity_uuid UUID NOT NULL,
    active_policy_id UUID NOT NULL REFERENCES ai_governance.extraction_policy_registry(id) ON DELETE RESTRICT,
    
    assigned_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    assigned_by UUID NOT NULL,
    CONSTRAINT unique_entity_policy_assoc UNIQUE (tenant_id, target_entity_type, target_entity_uuid)
);

-- ==============================================================================
-- 3. COGNITIVE MATERIALITY ASSESSMENT RULES
-- ==============================================================================

CREATE TABLE IF NOT EXISTS ontology.definitions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    framework_id VARCHAR(50) NOT NULL,
    definition_code VARCHAR(100) UNIQUE NOT NULL,
    metric_label VARCHAR(150) NOT NULL,
    expected_unit VARCHAR(50) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ontology.materiality_rules (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    framework_id VARCHAR(50) NOT NULL,
    definition_id UUID NOT NULL REFERENCES ontology.definitions(id) ON DELETE CASCADE,
    
    materiality_status VARCHAR(50) DEFAULT 'IMMETERIAL' NOT NULL CHECK (materiality_status IN ('FINANCIALLY_MATERIAL', 'IMPACT_MATERIAL', 'DUAL_MATERIAL', 'IMMATERIAL')),
    priority_level INT DEFAULT 3 NOT NULL CHECK (priority_level BETWEEN 1 AND 5), -- 1=Highest priority, 5=Lowest priority
    assessment_rational TEXT NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_materiality_mapping UNIQUE (tenant_id, definition_id)
);

-- ==============================================================================
-- 4. THE COGNITIVE EXTRACTION CACHE
-- ==============================================================================

CREATE TABLE IF NOT EXISTS ai_governance.semantic_extraction_cache (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    chunk_hash CHAR(64) NOT NULL,                   -- SHA256 of semantic text block
    definition_code VARCHAR(100) NOT NULL,          -- Target framework tag
    
    cached_extracted_payload JSONB NOT NULL,       -- Parsed variables structure cached
    model_version_used VARCHAR(100) NOT NULL,
    confidence_at_extraction NUMERIC(4,3) NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    last_accessed_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.semantic_similarity_registry (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    source_chunk_hash CHAR(64) NOT NULL,
    matching_chunk_hash CHAR(64) NOT NULL,
    similarity_score NUMERIC(5,4) NOT NULL,         -- Cosine similarity overlap threshold (e.g., 0.985)
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 5. THE SECURED EXTRACTION LOGS RUN ENGINE
-- ==============================================================================

CREATE TABLE IF NOT EXISTS ai_governance.extraction_batches (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    document_id UUID NOT NULL,
    model_id UUID NOT NULL REFERENCES ai_governance.model_registry(id),
    prompt_id UUID NOT NULL REFERENCES ai_governance.prompt_registry(id),
    
    run_status VARCHAR(50) DEFAULT 'queued' NOT NULL CHECK (run_status IN ('queued', 'running', 'completed', 'failed')),
    token_input_count INT DEFAULT 0 NOT NULL,
    token_output_count INT DEFAULT 0 NOT NULL,
    execution_duration_ms INT,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.raw_extracted_metrics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    batch_id UUID NOT NULL REFERENCES ai_governance.extraction_batches(id) ON DELETE CASCADE,
    chunk_id UUID,                                   -- Context back to evidence.document_chunks
    definition_id UUID NOT NULL REFERENCES ontology.definitions(id) ON DELETE RESTRICT,
    
    extracted_raw_value VARCHAR(255) NOT NULL,
    extracted_raw_unit VARCHAR(50) NOT NULL,
    normalized_value NUMERIC(18, 6) NOT NULL,        -- Standardized conversion matching ontology defaults
    normalized_unit VARCHAR(50) NOT NULL,
    
    source_trust_level VARCHAR(20) DEFAULT 'PUBLIC_DISCLOSURE' NOT NULL CHECK (source_trust_level IN ('DETERMINISTIC_ERP', 'AUDITED_DOC_PDF', 'PUBLIC_DISCLOSURE', 'INTERNAL_INFORM')),
    status VARCHAR(30) DEFAULT 'unverified' NOT NULL CHECK (status IN ('unverified', 'verified', 'flagged', 'superseded')),
    superseded_by_id UUID,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    created_by UUID NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    updated_by UUID NOT NULL
);

-- ==============================================================================
-- 6. EXPLAINABILITY OBJECTS TABLES
-- ==============================================================================

CREATE TABLE IF NOT EXISTS ai_governance.extraction_reasoning_summaries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    raw_metric_id UUID NOT NULL REFERENCES ai_governance.raw_extracted_metrics(id) ON DELETE CASCADE,
    
    selection_rationale TEXT NOT NULL,              -- Explains why a candidate was favored
    competing_candidates_count INT NOT NULL DEFAULT 0,
    confidence_interpretation TEXT NOT NULL,        -- Model reasoning matching accuracy values
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.extraction_candidates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    raw_metric_id UUID NOT NULL REFERENCES ai_governance.raw_extracted_metrics(id) ON DELETE CASCADE,
    
    candidate_value VARCHAR(255) NOT NULL,
    candidate_unit VARCHAR(50) NOT NULL,
    token_location_index INT,                        -- Spatial coordinate relative indices
    confidence_prob NUMERIC(4,3) NOT NULL,          -- Model confidence probability
    quote_context TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.rejected_candidates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    raw_metric_id UUID NOT NULL REFERENCES ai_governance.raw_extracted_metrics(id) ON DELETE CASCADE,
    
    rejected_value VARCHAR(255) NOT NULL,
    rejected_unit VARCHAR(50) NOT NULL,
    rejection_reason_code VARCHAR(100) NOT NULL,    -- e.g. 'UNIT_MISMATCH', 'CONTEXT_INDICATES_ESTIMATE'
    rejection_explanation TEXT NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 7. METRIC PROVENANCE DAG GRAPH
-- ==============================================================================

CREATE TABLE IF NOT EXISTS ai_governance.metric_provenance_links (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    raw_metric_id UUID NOT NULL REFERENCES ai_governance.raw_extracted_metrics(id) ON DELETE CASCADE,
    
    -- Physical Coordinates Lineage Points
    document_id UUID NOT NULL,                       -- Links back to original source file
    chunk_id UUID NOT NULL,                          -- Maps exact table/text block context
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.provenance_graph_relationships (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    
    -- Structural DAG Links
    parent_node_type VARCHAR(50) NOT NULL CHECK (parent_node_type IN ('DOCUMENT', 'CHUNK', 'RAW_METRIC', 'DERIVED_CALCULATION')),
    parent_node_id UUID NOT NULL,
    child_node_type VARCHAR(50) NOT NULL CHECK (child_node_type IN ('CHUNK', 'RAW_METRIC', 'DERIVED_CALCULATION', 'STAR_FACT')),
    child_node_id UUID NOT NULL,
    
    relationship_type VARCHAR(50) DEFAULT 'CONTRIBUTES_TO' NOT NULL CHECK (relationship_type IN ('CONTRIBUTES_TO', 'DERIVED_FROM', 'CALCULATED_USING', 'SUPERSEDES')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 8. THE DECOUPLED CALCULATION LAYER
-- ==============================================================================

CREATE TABLE IF NOT EXISTS transactional.calculation_formula_registry (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    formula_name VARCHAR(150) NOT NULL,
    formula_key VARCHAR(100) UNIQUE NOT NULL,       -- e.g. 'SCOPE2_LOCATION_GRID_EMISSIONS'
    mathematical_notation TEXT NOT NULL,            -- e.g., 'usage_mwh * grid_factor_value'
    parameters_definition JSONB NOT NULL,            -- Parameters: {"usage_mwh": "RAW_VALUE", "grid_factor_value": "EMISSION_FACTOR"}
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    created_by UUID NOT NULL
);

CREATE TABLE IF NOT EXISTS transactional.derived_calculations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    formula_id UUID NOT NULL REFERENCES transactional.calculation_formula_registry(id) ON DELETE RESTRICT,
    
    calculated_value NUMERIC(18, 6) NOT NULL,
    output_unit VARCHAR(50) NOT NULL,                -- Target conversion scale tag
    status VARCHAR(30) DEFAULT 'unverified' NOT NULL CHECK (status IN ('unverified', 'verified', 'recalculated_pending', 'error')),
    
    -- Execution Telemetry
    computed_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    recomputation_count INT DEFAULT 0 NOT NULL,
    last_recompiled_at TIMESTAMP WITH TIME ZONE
);

CREATE TABLE IF NOT EXISTS transactional.calculation_lineage (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    derived_calculation_id UUID NOT NULL REFERENCES transactional.derived_calculations(id) ON DELETE CASCADE,
    
    -- Dynamic Lineage Inputs Map (Supports linking multiple raw metrics to one formula)
    input_parameter_name VARCHAR(100) NOT NULL,
    linked_raw_metric_id UUID REFERENCES ai_governance.raw_extracted_metrics(id) ON DELETE CASCADE,
    linked_emission_factor_id UUID REFERENCES reference.emission_factor_versions(id) ON DELETE RESTRICT,                  
    static_coefficient_value NUMERIC(18, 6),
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 9. CALCULATION SCENARIO ENGINE & FORCASTING LAYERS
-- ==============================================================================

CREATE TABLE IF NOT EXISTS transactional.scenario_models (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    scenario_name VARCHAR(150) NOT NULL,            -- e.g. 'EU_CARBON_TAX_ESCALATION_2028'
    scenario_description TEXT NOT NULL,
    created_by UUID NOT NULL,
    
    is_template BOOLEAN DEFAULT FALSE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS transactional.scenario_inputs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    scenario_id UUID NOT NULL REFERENCES transactional.scenario_models(id) ON DELETE CASCADE,
    baseline_derived_calculation_id UUID NOT NULL REFERENCES transactional.derived_calculations(id) ON DELETE CASCADE,
    
    input_multiplier NUMERIC(10,4) DEFAULT 1.0000 NOT NULL, -- e.g. 1.1500 (15% rise)
    fixed_offset_adjustment NUMERIC(18,6) DEFAULT 0.000000 NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS transactional.scenario_assumptions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    scenario_id UUID NOT NULL REFERENCES transactional.scenario_models(id) ON DELETE CASCADE,
    assumption_key VARCHAR(100) NOT NULL,           -- e.g. 'CARBON_TARIFF_RATE_EUR_PER_TON'
    assumption_numeric_value NUMERIC(18,6) NOT NULL,
    assumption_unit VARCHAR(50) NOT NULL,
    rationale_text TEXT NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS transactional.scenario_results (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    scenario_id UUID NOT NULL REFERENCES transactional.scenario_models(id) ON DELETE CASCADE,
    derived_calculation_id UUID NOT NULL REFERENCES transactional.derived_calculations(id) ON DELETE CASCADE,
    
    simulated_emissions_value NUMERIC(18,6) NOT NULL,-- e.g., 21.85 MT CO2e
    simulated_ebitda_impact NUMERIC(18,2) NOT NULL, -- Direct operational EBITDA impact calculation results
    simulation_status VARCHAR(50) DEFAULT 'computed' NOT NULL CHECK (simulation_status IN ('computed', 'out_of_bounds', 'stale')),
    
    computed_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS transactional.scenario_lineage (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    scenario_result_id UUID NOT NULL REFERENCES transactional.scenario_results(id) ON DELETE CASCADE,
    
    link_type VARCHAR(50) NOT NULL,                 -- e.g. 'BASELINE_CALCULATION', 'ASSUMPTION_APPLIED'
    linked_derived_calculation_id UUID REFERENCES transactional.derived_calculations(id) ON DELETE CASCADE,
    linked_assumption_id UUID REFERENCES transactional.scenario_assumptions(id) ON DELETE CASCADE,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 10. RULE-BASED DETERMINISTIC VALIDATION LAYER
-- ==============================================================================

CREATE TABLE IF NOT EXISTS ai_governance.validation_rules (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    definition_id UUID REFERENCES ontology.definitions(id) ON DELETE CASCADE, -- Bound to specific metrics
    rule_name VARCHAR(150) NOT NULL,
    
    severity VARCHAR(20) DEFAULT 'WARNING' NOT NULL CHECK (severity IN ('BLOCKING_ERROR', 'WARNING')),
    rule_type VARCHAR(50) NOT NULL CHECK (rule_type IN ('RANGE_LIMITS', 'NEGATIVE_CHECK', 'UNIT_COMPLIANCE', 'OUTLIER_SIGMA_DELTA', 'MANDATORY_FIELD')),
    rule_definition JSONB NOT NULL,                  -- e.g. {"max_value": 500000.00, "min_value": 0.00}
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.validation_violations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    rule_id UUID NOT NULL REFERENCES ai_governance.validation_rules(id) ON DELETE CASCADE,
    
    -- Flag Targets
    linked_raw_metric_id UUID REFERENCES ai_governance.raw_extracted_metrics(id) ON DELETE CASCADE,
    linked_derived_calculation_id UUID REFERENCES transactional.derived_calculations(id) ON DELETE CASCADE,
    
    violation_status VARCHAR(50) DEFAULT 'unresolved' NOT NULL CHECK (violation_status IN ('unresolved', 'overridden_approved', 'resolved_recalculated')),
    actual_value_captured VARCHAR(255) NOT NULL,    -- Evaluated target value
    violation_message_payload TEXT NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    resolved_at TIMESTAMP WITH TIME ZONE,
    resolved_by UUID                                 -- Handled Auditor UUID
);

-- ==============================================================================
-- 11. HUMAN ESCALATION TIERS & SLA WORKFLOWS
-- ==============================================================================

CREATE TABLE IF NOT EXISTS ai_governance.escalation_tiers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tier_level INT UNIQUE NOT NULL CHECK (tier_level BETWEEN 1 AND 4), -- 1: ESG Analyst, 2: ESG QA Director, 3: CFO/Finance, 4: External Auditor
    tier_name VARCHAR(100) NOT NULL,
    sla_hours_threshold INT DEFAULT 48 NOT NULL,    -- Response SLA metrics
    escalation_instructions TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.escalation_rules (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    target_tier_id UUID NOT NULL REFERENCES ai_governance.escalation_tiers(id) ON DELETE RESTRICT,
    priority_trigger VARCHAR(50) NOT NULL,           -- e.g. 'LOW_CONFIDENCE', 'CRITICAL_FINANCIAL_EXPOSURE', 'OUTLIER_SIGMA'
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.escalation_assignments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    escalation_tier_id UUID NOT NULL REFERENCES ai_governance.escalation_tiers(id) ON DELETE RESTRICT,
    
    -- Targets
    failed_raw_metric_id UUID REFERENCES ai_governance.raw_extracted_metrics(id) ON DELETE CASCADE,
    failed_validation_violation_id UUID REFERENCES ai_governance.validation_violations(id) ON DELETE CASCADE,
    
    assignment_status VARCHAR(50) DEFAULT 'active_escalation' NOT NULL CHECK (assignment_status IN ('active_escalation', 'resolved_closed', 'reassigned')),
    assigned_to_user_id UUID,                        -- References operational staff
    due_at TIMESTAMP WITH TIME ZONE,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.escalation_history (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    assignment_id UUID NOT NULL REFERENCES ai_governance.escalation_assignments(id) ON DELETE CASCADE,
    tenant_id UUID NOT NULL,
    
    action_type VARCHAR(50) NOT NULL,               -- e.g. 'CLAIMED', 'COMMENTED', 'OVERRIDDEN_APPROVED', 'REASSIGNED'
    performed_by_uuid UUID NOT NULL,
    action_notes TEXT NOT NULL,
    original_state_captured JSONB,
    resulting_state_captured JSONB,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 12. HUMAN FEEDBACK INTEGRATIVE LEARNING LOOPS
-- ==============================================================================

CREATE TABLE IF NOT EXISTS ai_governance.feedback_learning_queue (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    raw_metric_id UUID NOT NULL REFERENCES ai_governance.raw_extracted_metrics(id) ON DELETE CASCADE,
    
    original_ai_value VARCHAR(255) NOT NULL,
    corrected_human_value VARCHAR(255) NOT NULL,
    correction_context_quote TEXT NOT NULL,          -- Explains location metrics matching corrections
    learning_audit_status VARCHAR(50) DEFAULT 'logged_pending' NOT NULL CHECK (learning_audit_status IN ('logged_pending', 'assessed', 'integrated', 'ignored')),
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    analyzed_at TIMESTAMP WITH TIME ZONE,
    prompt_optimization_candidate_id UUID            -- Links to recommended prompt improvements
);

CREATE TABLE IF NOT EXISTS ai_governance.correction_patterns (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    pattern_name VARCHAR(150) NOT NULL,             -- e.g. 'RECURRENT_MWH_TO_KWH_OVERSIZE'
    trigger_definition_code VARCHAR(100) NOT NULL,  -- Ontology domain ID
    pattern_description TEXT NOT NULL,
    recurrent_trigger_count INT DEFAULT 1 NOT NULL,
    suggested_auto_remediation_rule JSONB,           -- Structural pre-filters
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.prompt_optimization_candidates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    prompt_registry_id UUID NOT NULL REFERENCES ai_governance.prompt_registry(id),
    recommended_changes_notation TEXT NOT NULL,      -- Suggested additions to template structures
    rationale_comments TEXT NOT NULL,
    performance_gain_estimate NUMERIC(4,3),         -- Backtesting scoring predictions
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    implemented_at TIMESTAMP WITH TIME ZONE
);

-- ==============================================================================
-- 13. EXTRACTION DRIFT DETECTION ENGINE & OBSERVE TELEMETRY
-- ==============================================================================

CREATE TABLE IF NOT EXISTS ai_governance.extraction_drift_metrics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    recorded_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    
    confidence_window_average NUMERIC(4,3) NOT NULL, -- Rolling confidence average (e.g., 0.895)
    confidence_variance NUMERIC(6,5) NOT NULL,       -- Variance spread across sliding-window runs
    hallucination_frequency_index NUMERIC(5,4) NOT NULL, -- Mapped quotes match failure rates
    total_samples_evaluated INT NOT NULL,
    
    monitoring_scope VARCHAR(100) DEFAULT 'TENANT_GLOBAL' NOT NULL -- Scope mapping boundaries
);

CREATE TABLE IF NOT EXISTS ai_governance.model_behavior_snapshots (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    model_id UUID NOT NULL REFERENCES ai_governance.model_registry(id),
    prompt_id UUID NOT NULL REFERENCES ai_governance.prompt_registry(id),
    snapshot_timestamp TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    
    median_completion_time_ms INT NOT NULL,
    failure_execution_count INT DEFAULT 0 NOT NULL,
    token_usage_input_avg INT NOT NULL,
    token_usage_output_avg INT NOT NULL,
    raw_response_schema_violations_pct NUMERIC(5,4) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.confidence_trend_analysis (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    analysis_date DATE NOT NULL,
    definition_id UUID NOT NULL REFERENCES ontology.definitions(id) ON DELETE CASCADE,
    
    seven_day_rolling_average NUMERIC(4,3) NOT NULL,
    thirty_day_rolling_average NUMERIC(4,3) NOT NULL,
    is_declining_trend BOOLEAN DEFAULT FALSE NOT NULL,
    
    CONSTRAINT unique_daily_trend_per_metric UNIQUE (tenant_id, analysis_date, definition_id)
);

CREATE TABLE IF NOT EXISTS ai_governance.extraction_anomaly_events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    anomaly_type VARCHAR(100) NOT NULL,              -- e.g. 'ACCURACY_DROP', 'SUDDEN_VARIANCE_SPIKE', 'HALLUCINATION_BURST'
    severity_level VARCHAR(20) DEFAULT 'MEDIUM' NOT NULL CHECK (severity_level IN ('LOW', 'MEDIUM', 'HIGH')),
    anomaly_reasons TEXT NOT NULL,
    
    is_mitigated BOOLEAN DEFAULT FALSE NOT NULL,
    mitigated_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.model_performance_metrics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    model_id UUID NOT NULL REFERENCES ai_governance.model_registry(id),
    prompt_id UUID NOT NULL REFERENCES ai_governance.prompt_registry(id),
    evaluation_month DATE NOT NULL,
    
    total_executions_count INT DEFAULT 0 NOT NULL,
    avg_accuracy_rating NUMERIC(4,3) NOT NULL,      -- Standardized Human evaluation accuracy metric
    hallucination_frequency_pct NUMERIC(5,4),       -- Percent of runs generating invalid quotes
    rejection_rate_pct NUMERIC(5,4) NOT NULL,
    p95_latency_ms INT,
    
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_monthly_performance_tracking UNIQUE (model_id, prompt_id, evaluation_month)
);

-- ==============================================================================
-- COMPOSITE SYSTEM INDEXES
-- ==============================================================================

CREATE INDEX idx_raw_metrics_ont_tenant ON ai_governance.raw_extracted_metrics(tenant_id, definition_id);
CREATE UNIQUE INDEX idx_semantic_cache_hash ON ai_governance.semantic_extraction_cache(tenant_id, chunk_hash, definition_code);
CREATE INDEX idx_prov_links_metrics ON ai_governance.metric_provenance_links(raw_metric_id);
CREATE INDEX idx_prov_relationship ON ai_governance.provenance_graph_relationships(tenant_id, parent_node_id, child_node_id);
CREATE INDEX idx_validation_violations_metrics ON ai_governance.validation_violations(tenant_id, violation_status);
CREATE INDEX idx_derived_calc_lineage ON transactional.calculation_lineage(derived_calculation_id);
CREATE INDEX idx_materiality_rules_definition ON ontology.materiality_rules(tenant_id, definition_id, materiality_status);
CREATE INDEX idx_scenario_inputs_model ON transactional.scenario_inputs(scenario_id);
CREATE INDEX idx_scenario_results_tenant ON transactional.scenario_results(tenant_id, scenario_id);
CREATE INDEX idx_scenario_lineage_results ON transactional.scenario_lineage(scenario_result_id);
CREATE INDEX idx_escalation_rules_tenant ON ai_governance.escalation_rules(tenant_id, priority_trigger);
CREATE INDEX idx_escalation_assignments_tier ON ai_governance.escalation_assignments(escalation_tier_id, assignment_status);
CREATE INDEX idx_extraction_drift_tenant ON ai_governance.extraction_drift_metrics(tenant_id, recorded_at);
CREATE INDEX idx_confidence_trend_analyzed ON ai_governance.confidence_trend_analysis(tenant_id, analysis_date);
CREATE INDEX idx_knowledge_dep_target ON reference.knowledge_dependency_links(target_entity_type, target_entity_id);
```

---

## 5. Secure Tenant RLS Context

To enforce structural multi-tenant boundaries (ensuring `CorpStage Steel Rotterdam` cannot access metric structures or prompts mapped to `/Antwerp Chemical Holding`), the database applies PostgreSQL **Row-Level Security (RLS)** using sessions context parameters:

```sql
-- Enable Row Level Security globally on structural domains
ALTER TABLE ai_governance.tenant_extraction_policies ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_governance.extraction_policy_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE ontology.materiality_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_governance.semantic_extraction_cache ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_governance.raw_extracted_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_governance.metric_provenance_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_governance.provenance_graph_relationships ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactional.derived_calculations ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactional.scenario_models ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactional.scenario_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_governance.validation_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_governance.validation_violations ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_governance.escalation_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_governance.scale_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_governance.escalation_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_governance.extraction_drift_metrics ENABLE ROW LEVEL SECURITY;

-- Creating the Standard Isolated RLS Gateway Policies
CREATE POLICY RLS_tenant_extraction_policies ON ai_governance.tenant_extraction_policies
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY RLS_raw_extracted_metrics ON ai_governance.raw_extracted_metrics
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY RLS_derived_calculations ON transactional.derived_calculations
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY RLS_scenario_models ON transactional.scenario_models
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY RLS_scenario_results ON transactional.scenario_results
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY RLS_semantic_extraction_cache ON ai_governance.semantic_extraction_cache
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY RLS_escalation_assignments ON ai_governance.escalation_assignments
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY RLS_extraction_drift_metrics ON ai_governance.extraction_drift_metrics
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);
```

---

## 6. End-to-End Governance Ingestion Workflows

Each uploaded document triggers an ingestion workflow governed by policies, validation rules, and escalation pathways:

### Step 1: Pre-Processing & Layout Alignment
1. The tenant uploads an unstructured document (PDF asset).
2. The ingestion coordinator runs character matching and extracts page layouts.
3. Chunks are generated, hashed, and checked against `ai_governance.semantic_extraction_cache`:
   * If a semantic hash matches, the system retains the cached parameters and jumps directly to **Step 5** (Calculation Output).
   * If no match is found, the system coordinates an extraction schedule.

### Step 2: Policy & Materiality Evaluation
1. The platform retrieves active policies from `ai_governance.tenant_extraction_policies` and mapping rules from `ontology.materiality_rules`.
2. High-priority metrics (material metrics, regulatory disclosures) are queued for processing with high-capacity model endpoints (e.g., Azure OpenAI GPT-4o-mini).
3. Low-priority elements are routed to a low-overhead background processing queue.

### Step 3: Extraction & Observability Metrics Check
1. The assigned LLM extracts raw targets while outputting reasoning rationales and candidate values to the explainability tables.
2. The drift engine logs the transaction and updates active sliding-window metrics in `ai_governance.extraction_drift_metrics`.
3. If rolling model accuracy drops below target parameters, a warning event is written to `ai_governance.extraction_anomaly_events`.

### Step 4: Verification & Rule validation
1. Extracted numbers run through the validation rules defined in `ai_governance.validation_rules`.
2. **Success (Clear Auto-Approval)**: If validation checks pass and extraction confidence exceeds the thresholds set in `tenant_extraction_policies`, the value is set to `verified` and auto-approved for calculation processes.
3. **Failure (Escalation Trigger)**:
   * Quantitative outliers or unit mismatches trigger hard validation errors or warnings.
   * Based on priority level, the system triggers `escalation_rules` and assigns the target metrics to the appropriate queue in `escalation_assignments`.
   * Operators resolve the exceptions, and all activity, overrides, and notes are captured in `escalation_history`.

### Step 5: Decentralized Calculation Calculation
1. The calculation engine processes the verified raw facts.
2. The system retrieves active carbon coefficient definitions from `reference.emission_factor_versions` using links stored in `knowledge_dependency_links`.
3. The engine computes variables using mathematical structures registered in `transactional.calculation_formula_registry`.
4. Outputs are logged in `transactional.derived_calculations`, and input linkages are locked in `transactional.calculation_lineage`.

### Step 6: Downstream Scenario Modeling (EBITDA Simulations)
1. In the forecasting workspace, users run strategic planning exercises (e.g., assessing the impact of a carbon tariff hike).
2. The simulator processes the factual metrics stored in `derived_calculations` through the custom guidelines defined in `scenario_assumptions`.
3. Computed synthetic forecasts and EBITDA adjustments are written to `scenario_results`.
4. Lineages are logged in `scenario_lineage` to guarantee audit trail continuity.
