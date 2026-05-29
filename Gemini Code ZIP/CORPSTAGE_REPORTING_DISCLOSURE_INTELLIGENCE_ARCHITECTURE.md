# CorpStage Reporting, Analytics & Disclosure Intelligence Engine
## High-Security, Multi-Tenant Framework-Agnostic Disclosure Generator, Bitemporal Snapshot Engine, Cross-Framework Harmonization, and Evidence-Linked Audit Integration (v13.0.0-PROD)

This specification defines the refined architecture, data models, analytical pipelines, rendering patterns, database schemas, and data lineage mechanisms for the **Reporting, Analytics & Disclosure Intelligence Engine** of the CorpStage Intelligence Platform.

Enterprise ESG and financial reporting must withstand deep regulatory scrutiny and third-party auditor validation. Typical business intelligence (BI) systems draw raw, loose data points directly to unvalidated dashboard widgets, creating compliance vulnerability. CorpStage rejects this by establishing an **evidence-first, audit-grade reporting pipeline**. The reporting layer does not generate "original truth"; it is restricted to consuming metrics that have already passed through tenant-specific multi-tier validation workflows and secure CFO approvals. 

All report generations, dashboards, KPI scorecard calculations, and data revisions preserve complete, mathematical, and coordinate-level lineage back to verified source files (e.g., invoices, utility bills, emissions certificates, and regulatory registries).

---

## 1. Overall Reporting & Analytics Architecture

The Reporting Subsystem operates on a **decoupled, event-driven read-model architecture**. The reporting database views are fed exclusively from validated tables inside the `transactional`, `ai_governance`, and `reference` schemas.

```
       [ APPROVED CANONICAL METRICS ]       [ VALIDATED OPERATIONAL DATA ]       [ APPROVED FINANCIAL DATA ]
                     |                                     |                                     |
                     +-------------------------------------+-------------------------------------+
                                                           |
                                                           v
                                        [ THE REPORTING INGESTION BUFFER ]
                                    - Verifies metadata integrity and approval states.
                                    - Blocks any unapproved or candidate metrics.
                                                           |
                                                           v
                                        [ DOUBLE-MATERIALITY FILTER BRIDGE ]
                                    - Classifies metrics based on Double Materiality ratings.
                                    - Highlights high-priority compliance parameters first.
                                                           |
                                                           v
                     +-------------------------------------+-------------------------------------+
                     |                                                                           |
                     v (Path A: ESG Disclosure)                                                  v (Path B: Analytics Engine)
       [ ESG DISCLOSURE PROCESSOR ]                                                [ DYNAMIC COMPUTATION GRID ]
       - Standard frames: GRI, CSRD, BRSR.                                         - Computes KPI variance trends.
       - Compiles text sections with inline references.                            - Resolves spatial benchmark norms.
       - Maps cross-framework overlaps seamlessly.                                 - Monitors reporting drift factors.
                     |                                                                           |
                     v                                                                           v
    [ HARMONIZED SHOT ENGINE (Azure AI Search) ]                                   [ DEREFERENCE LAYER (FastAPI) ]
    - Reduces redundancies across standards.                                      - Translates values to viewport JSON.
    - Resolves overlapping metric questions in real-time.                         - Validates tenant isolation UUIDs.
                     |                                                                           |
                     +-------------------------------------+-------------------------------------+
                                                           |
                                                           v
                                        [ COMPASS AUDIT TRACE CONNECTOR ]
                                 - Encapsulates cryptographic transaction hashes.
                                 - Attaches coordinate pointers [Page, Bounding Box coordinates].
                     |                                                                           |
                     +-------------------------------------+-------------------------------------+
                     |                                                                           |
                     v (Presentation Plane)                                                      v (Output Distribution)
       [ EXECUTIVE STORYBOARD ENGINE ]                                              [ SECURE PACKET EXPORTER ]
       - Sequenced presenter slides & scripts.                                     - Flat-table Excel spreadsheets.
       - Injected evidence links.                                                  - Vector-locked PDF reports.
       - Dynamic explainability logs & audit details.                              - PowerPoint Board packs.
```

---

## 2. Ingestion & Structured Disclosure Generation Workflow

The platform translates highly complex disclosure indicators (e.g., CSRD ESRS, GRI, SASB, India BRSR) into standardized reporting models under strict, multi-tier approval gates.

```
[ INITIATE DISCLOSURE BATCH ] -> [ CONSTRAIN ACTIVE FRAMEWORK ] (e.g., ISSB S1/S2 Climate)
                                             |
                                             v
                             [ VALIDATE FIELD COMPLIANCE ]
                             - Verifies that all mandatory data rows are mapped.
                             - Checks that every data metric is marked as APPROVED.
                                             |
                                             v
                            [ ASSEMBLY PIPELINE (FastAPI Engine) ]
                             - Merges literal cell variables with text narratives.
                             - Evaluates OCR document hashes.
                                             |
                                             v
                           [ EXECUTE GROUNDED AI TRANSLATION ] (Azure OpenAI GPT-4o)
                             - Drafts compliant textual narratives using *only* retrieved evidence.
                             - Formats content: strictly references verified metrics.
                                             |
                                             v
                             [ HUMAN AUDIT OVERVIEW LOOP ]
                             - System displays raw text on screen with matching citation cards.
                             - User reviews values; optionally overrides variables with approvals.
                                             |
                                             v
                               [ IMUTABLE SNAPSHOT PERSISTENCE ]
                             - Generates checksum-sealed record in `transactional.report_snapshots`.
                             - Freezes metrics list to guarantee bitemporal point-in-time replay.
```

---

## 3. Narrative Intelligence Engine

The platform supports AI-assisted but human-governed reporting narratives. While generative AI models are utilized to accelerate the drafting of corporate commentaries (e.g., board summaries, investor perspectives, sustainability disclosures), the engine acts strictly as a **non-autonomous drafting utility**. 

### 3.1 Architectural Principles
* **Zero Autonomous Publication**: No narrative draft can be published, exported, or integrated into a disclosure report without explicit workflow sign-off in the approval chain.
* **Rigorous Context Anchoring**: The system uses a specialized Retrieval-Augmented Generation (RAG) structure. All templates are restricted to processing verified data points contained inside approved PostgreSQL tables. The LLM is strictly prohibited from pulling outside knowledge or inventing financial trends.
* **Granular Evidence References**: Every generated line features inline tracking matrices pointing down to specific page coordinates of vendor invoices, utility bills, or fuel tariffs.

```
+-------------------------------------------------------------------------------------------------+
|                               [ NARRATIVE GENERATION WORKFLOW ]                                 |
|                                                                                                 |
|   1. Select Target Template (e.g., "Board Climate-Risk EBITDA Narrative")                       |
|   2. Extract Approved KPIs & Physical Evidence coordinates from PostgreSQL                      |
|   3. Construct Prompt with absolute facts: "Energy Spend surged by 12.4% due to tariff shift"   |
|   4. Generate Grounded Draft (Azure OpenAI GPT-4o)                                              |
|   5. Review Queue: Displays draft side-by-side with source invoice PDF line items               |
|   6. Analyst validation -> Chief Financial Officer sign-off -> Frozen Database Write            |
+-------------------------------------------------------------------------------------------------+
```

---

## 4. Reporting Policy Governance Engine

Different enterprises require vastly different reporting governance structures depending on jurisdiction, scale, and list requirements. CorpStage manages these complexities using a **centralized Policy Registry**.

### 4.1 Governance Rules and Rules Hierarchy
* **Policy Inheritance**: Policies can be declared at the corporate level and automatically inherited by regional subsidiaries, local facilities, or specific cost centers unless overridden under strict approval requirements.
* **Approval Gates**: Specific report publications require tiered signature chains. For example, an CSRD report might require an ESG Lead Approval, followed by an Independent Auditor verification, followed by a CFO sign-off.
* **Mandatory Recipient Targets**: Policies tie output types (e.g., Investor Grade Disclosures, Annual Board Reports) to rigid compliance thresholds. Any out-of-bound or unapproved compilation attempts immediately trigger escalation alarms.

```
       [ POLICY EVENT INGRESS ] (User requests Report Generation Approval)
                  |
                  v
       [ POLICY ENGINE EVALUATOR ] -> Is CFO sign-off mandatory for this framework? (Yes / No)
                  |
        +---------+---------+
        |                   |
        v (Yes)             v (No)
 [ HOLD IN REVIEW QUEUE ]   [ PERMIT COMPILATION ]
 - Notify approval group.   - Execute report compiler.
 - Await signature key.     - Deliver snapshot file.
```

---

## 5. Benchmarking Intelligence Engine

The platform processes peer performance datasets, facility metrics, and regional standards to construct comparative analysis matrices.

### 5.1 Mathematical Analytical Formulations
1. **Target Variance Equation ($V_{\text{target}}$)**:
   $$V_{\text{target}, t} = \left( \frac{\text{Actual}_{\text{metric}, t} - \text{Target}_{\text{metric}, t}}{\text{Target}_{\text{metric}, t}} \right) \cdot 100$$
   A negative variance signifies a margin benefit for resource metrics (e.g., energy use reduction), whereas a positive variance triggers compliance flags.

2. **Divergent Cost-Intensity Normalization ($I_{\text{carbon}}$)**:
   $$I_{\text{carbon}, t} = \frac{\text{Total Emissions}_{\text{Scope 1+2, } t}}{\text{EBITDA}_{\text{reported, } t}}$$
   Calculates corporate emissions density per dollar earned, highlighting environmental drag factors on operating profit.

3. **Facility Benchmarking Score ($S_{\text{benchmark}}$)**:
   $$S_{\text{benchmark}, f} = \omega_{\alpha} \cdot \left( \frac{E_{\text{intensity}, f}}{\bar{E}_{\text{industry}}} \right) + \omega_{\beta} \cdot \left( \frac{C_{\text{compliance}, f}}{\bar{C}_{\text{industry}}} \right)$$
   Where $E_{\text{intensity}, f}$ represents the energy density of target facility $f$, $\bar{E}_{\text{industry}}$ is the regional baseline, $C$ represents compliance breaches, and $\omega$ are active weights configured in corporate preferences.

### 5.2 Comparative Methods
All peer datasets are mapped to strict schemas in `reference.regional_benchmark_datasets`. Benchmarks cannot be modified by users; they represent validated historical trends sourced from certified external databases (e.g., emissions baselines, industry standards, water intensity parameters).

---

## 6. Executive Storyboard Engine

Translating tabular disclosures into cohesive executive narratives is a core requirement of the platform's presentation plane. The **Executive Storyboard Engine** structures information into sequential, presentation-ready frames ("slides").

```
+---------------------------------------------------------------------------------------------------+
| EXECUTIVE PRESENTATION DECK FLOW                                                                  |
+---------------------------------------------------------------------------------------------------+
|  [ Slide 1: Cost Ingress ] --------> [ Slide 2: Tariff Impacts ] -----> [ Slide 3: EBITDA Shield ] |
|  - Raw Opex: $14.2M                 - CBAM Duty: $310K                 - Shield Benefit: +1.2%     |
|  - Energy use trends                - Supplier solvency risks          - Sourcing optimization     |
|                                                                                                   |
|  * Each slide integrates interactive drill-down buttons to open original invoice documents.       |
+---------------------------------------------------------------------------------------------------+
```

Each slide is defined dynamically in corporate preferences and pairs structural charts (Recharts) with narrative commentary generated by the Narrative Intelligence Engine. Slides remain strictly connected to database lineage vectors to guarantee that presenter scripts stay aligned with physical truth.

---

## 7. Disclosure Explainability Objects

Audits fail when statistical updates occur without documented, explainable rationale. The platform records detailed reasoning logs and mapping justifications to keep compliance trails defensible.

```
   [ AUDITOR SELECTS REPORT INDICATOR ] (e.g., "Electricity usage decreased by 5.2%")
                     |
                     v
       [ QUERY EXPLAINABILITY GRID ]
       - Rationale: Facility automated shutdown policy executed on August 12.
       - Inclusion Reasoning: Required for CSRD ESRS E1 compliance metrics.
       - Derivation Formula: Current_Year_Value - Past_Year_Value / Past_Year_Value
       - Data Source Linkage: Verified supplier invoice with file checksum match verification.
```

These objects are captured in the `ai_governance` namespace under `disclosure_reasoning_logs`, `report_explanations`, and `disclosure_derivation_records`.

---

## 8. Report Drift Monitoring

Operational drift occurs when reporting boundaries, thresholds, or system variables shift over time, creating discrepancies across different periods. CorpStage continuously monitors these shifts to preserve accounting stability.

* **KPI Volatility Controls**: Background jobs track variance shifts across consecutive reporting snapshots. Sudden, unexplained jumps (e.g., a 40% drop in energy spending without an associated production decrease) are immediately flagged.
* **Inconsistency Resolution**: Identifies duplicate data points or overlapping metric updates across multiple reports, alerting analysts to reconcile reporting scopes before board presentation.
* **Materiality Drift Indexes**: Evaluates how changing external factors (e.g., carbon tax price shifts or supplier location changes) affect double-materiality ratings on corporate dashboards.

```
[ INCOMING RUNTIME METRIC ] -> [ COMPARE REGULAR HISTORY ] -> Is volatility index above 5% threshold?
                                                                         |
                                                    +--------------------+--------------------+
                                                    v (Yes)                                   v (No)
                                     [ TRIGGER DRIFT ALERT ]                 [ PASSIVE SILENT LOGGING ]
                                     - Post alert to executive console.      - Save metric snapshot normal.
                                     - Hold review queue approval state.     - Update tracking trend line.
```

---

## 9. Cross-Framework Harmonization Engine

Modern corporations must report their ESG progress to multiple regulatory frameworks simultaneously. Requiring teams to compile separate reports for CSRD, GRI, SASB, and BRSR creates significant administrative redundancy. The **Cross-Framework Harmonization Engine** maps overlapping requirements to reduce compiling effort and maintain absolute data consistency across standards.

```
       [ APPROVED CANONICAL METRICS ] (e.g. Scope 1 and 2 carbon intensity)
                     |
                     +---------------------------------------+
                                                             |
                                                             v
                                           [ DYNAMIC CROSS-MAPPING GRID ]
                                                             |
                    +----------------------------------------+----------------------------------------+
                    |                                        |                                        |
                    v                                        v                                        v
          [ COMPRESS TO CSRD ]                      [ COMPRESS TO GRI ]                     [ COMPRESS TO BRSR ]
          Section: ESRS-E1-M1                      Section: GRI 305-1                      Section: BRSR Annex II
          Mapped with exact same source data.      Mapped with exact same source data.      Mapped with exact same source data.
```

By querying the `reference.disclosure_overlap_registry`, the compiler identifies when a single validated metric satisfies multiple compliance questions, automatically populating overlapping fields across all targeted frameworks.

---

## 10. Board Room & Executive Information System (EIS)

The Executive Presentation layer displays high-level financial risk structures, highlighting the impact of sustainability performance on operating margins.

```
+-------------------------------------------------------------------------------------------------------------------+
| CORPSTAGE DIRECTORS CONSOLE                                                          [ FRAMEWORK: CSRD COMPLIANT ]|
+-------------------------------------------------------------------------------------------------------------------+
|  [ CORE EBITDA OUTLOOK ]                 [ CLIMATE TAX VULNERABILITY ]            [ DECARBONIZATION VARIANCE ]    |
|  Reported:  $84.22M                      EU ETS Exposure:  $1.24M (MODERATE)      Scope 1+2 reduction: -12.4%     |
|  Carbon Drag:  -$620K                    US Border Surcharge: $310K               Target variance: -1.8% (BEHIND) |
+-------------------------------------------------------------------------------------------------------------------+
|  [ ENTERPRISE STRATEGIC COMPLIANCE ROADMAP ]                                                                       |
|  Decarbonization pathway: "Net-Zero 2030 Electrification Plan"                                                    |
|  Active Target Status: [ ===== MONITORING: REDUCED MARGIN DRAG EXPENSES BY $430K YEAR-OVER-YEAR ===== ]           |
|  - Data line validation: [OK - CERTIFIED]  - Review status: [BOARD SIGNED]   - Verified auditor nodes: [8 Pages]  |
+-------------------------------------------------------------------------------------------------------------------+
|  [ CRITICAL BOARD ESCALATION DESK ]                                                                               |
|  - (!) ALARM: CBAM exposure at Gary Indiana facility exceeds policy tolerance limit. Escalated to CFO review queue.|
|  - (!) WARNING: Supplier ESG Risk rating in Southeast region downgraded to B2. Est margin contribution drag: $89K|
+-------------------------------------------------------------------------------------------------------------------+
|  [ SYSTEM DIRECT LINEAGE VERIFIER ]                                                                               |
|  Report checksum: [4a9b2fc...]     Assumptions lock: [3 Models Mapped]     Certifying auditors: [EY, PwC, KPMG]  |
+-------------------------------------------------------------------------------------------------------------------+
```

---

## 11. PostgreSQL Database Schema DDL Design (v13.0.0-PROD)

This unified database structure defines disclosure frameworks, metadata mappings, metric tracking, bitemporal snapshots, delivery jobs, preferences, and system lineage monitors under appropriate namespaces. It includes indexes and Row-Level Security (RLS) constraints.

```sql
-- CORPSTAGE REPORTING, DISCLOSURE, & KPI INTELLIGENCE SCHEMAS (v13.0.0-PROD)
-- Database Platform: PostgreSQL 16+ with Row-Level Security.

CREATE SCHEMA IF NOT EXISTS reference;
CREATE SCHEMA IF NOT EXISTS transactional;
CREATE SCHEMA IF NOT EXISTS ai_governance;
CREATE SCHEMA IF NOT EXISTS workflow;
CREATE SCHEMA IF NOT EXISTS forecasting;
CREATE SCHEMA IF NOT EXISTS risk;
CREATE SCHEMA IF NOT EXISTS governance;

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ==============================================================================
-- 1. STABLE FRAMEWORK METADATA & SCHEMA DEFINITIONS (reference)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS reference.disclosure_frameworks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    framework_code VARCHAR(100) UNIQUE NOT NULL,      -- e.g., 'CSRD', 'GRI', 'ISSB-S2', 'BRSR'
    framework_name VARCHAR(255) NOT NULL,
    regulatory_authority VARCHAR(255) NOT NULL,      -- e.g., 'EFRAG', 'GSSB', 'IFRS'
    is_actively_supported BOOLEAN DEFAULT TRUE NOT NULL,
    current_version_tag VARCHAR(50) DEFAULT '2026.1' NOT NULL,
    
    framework_json_schema JSONB NOT NULL,             -- Layout of fields and requirements
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS reference.disclosure_mappings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    framework_id UUID NOT NULL REFERENCES reference.disclosure_frameworks(id) ON DELETE CASCADE,
    disclosure_node_index VARCHAR(100) NOT NULL,     -- e.g., 'ESRS-E1-DR-1'
    disclosure_node_label VARCHAR(255) NOT NULL,     -- e.g., 'Greenhouse gas emissions scope 1'
    associated_sustainability_kpi_code VARCHAR(100) NOT NULL, -- Target metric mapping key
    
    is_mandatory BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_framework_node_mapping UNIQUE (framework_id, disclosure_node_index)
);

CREATE TABLE IF NOT EXISTS reference.framework_harmonization_maps (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    source_framework_id UUID NOT NULL REFERENCES reference.disclosure_frameworks(id) ON DELETE CASCADE,
    target_framework_id UUID NOT NULL REFERENCES reference.disclosure_frameworks(id) ON DELETE CASCADE,
    harmonization_type VARCHAR(100) DEFAULT 'EQUIVALENT' NOT NULL CHECK (harmonization_type IN ('EQUIVALENT', 'PARTIAL_CONVERGENCE', 'SUPERSET_MAPPED')),
    
    mapping_efficiency_scalar NUMERIC(3,2) DEFAULT 1.00 NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT chk_different_frameworks CHECK (source_framework_id <> target_framework_id)
);

CREATE TABLE IF NOT EXISTS reference.disclosure_overlap_registry (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    harmonization_map_id UUID NOT NULL REFERENCES reference.framework_harmonization_maps(id) ON DELETE CASCADE,
    source_disclosure_node VARCHAR(100) NOT NULL,    -- e.g. 'ESRS-E1-DR-1'
    target_disclosure_node VARCHAR(100) NOT NULL,    -- e.g. 'GRI-305-1'
    redundancy_reduction_strategy VARCHAR(150) DEFAULT 'AUTO_EXCHANGE' NOT NULL,
    
    is_verified_by_audit_boards BOOLEAN DEFAULT FALSE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS reference.cross_framework_mappings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    overlap_registry_id UUID NOT NULL REFERENCES reference.disclosure_overlap_registry(id) ON DELETE CASCADE,
    shared_sustainability_kpi_code VARCHAR(100) NOT NULL,
    mathematical_transformation_rules TEXT,         -- Instructions or logic for unit conversions if needed
    
    last_updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS reference.narrative_templates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    template_key VARCHAR(100) UNIQUE NOT NULL,       -- e.g. 'CFO_EBITDA_SUMMARY_TEMPLATE'
    framework_context VARCHAR(100) NOT NULL,         -- e.g. 'CSRD_BOARD_SUMMARY'
    template_text_body TEXT NOT NULL,                 -- Template body containing structured placeholders
    narrative_genre_type VARCHAR(100) NOT NULL CHECK (narrative_genre_type IN ('EXECUTIVE_SUMMARY', 'INVESTOR_COMMENTARY', 'CLIMATE_RISK_LOG', 'KPI_VARIANCE_ESSAY')),
    
    required_variables_list VARCHAR(100)[] NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS reference.reporting_policy_registry (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    policy_code VARCHAR(100) UNIQUE NOT NULL,        -- e.g., 'CFO_SIGN_REQUIRED_01'
    policy_name VARCHAR(150) NOT NULL,
    governance_role_target VARCHAR(100) NOT NULL,    -- e.g., 'Chief Financial Officer'
    requires_independent_auditor BOOLEAN DEFAULT TRUE NOT NULL,
    
    rule_definitions JSONB NOT NULL,                 -- Structuring threshold constraints
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS reference.benchmarking_models (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    model_name VARCHAR(150) NOT NULL,
    sector_category VARCHAR(150) NOT NULL,           -- e.g., 'Heavy Industrial Steel'
    geographic_coverage_region VARCHAR(100) NOT NULL, -- e.g., 'EU-27'
    methodology_traceable_reference TEXT NOT NULL,
    
    is_actively_certified BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS reference.regional_benchmark_datasets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    benchmarking_model_id UUID NOT NULL REFERENCES reference.benchmarking_models(id) ON DELETE CASCADE,
    benchmark_variable_code VARCHAR(100) NOT NULL,  -- e.g., 'WATER_INTENSITY_INDEX'
    certified_average_value NUMERIC(15,4) NOT NULL,
    certified_percentile_80_value NUMERIC(15,4) NOT NULL,
    
    dataset_source_authority VARCHAR(255) NOT NULL,  -- e.g., 'EFRAG Sector database'
    evaluation_year INT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_model_variable_year UNIQUE (benchmarking_model_id, benchmark_variable_code, evaluation_year)
);

CREATE TABLE IF NOT EXISTS reference.executive_flow_templates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    flow_template_name VARCHAR(150) UNIQUE NOT NULL, -- e.g., 'CLIMATE_RISK_TO_EBITDA_STORY'
    target_disclosure_framework VARCHAR(100) NOT NULL,
    recommended_slide_sequence VARCHAR(100)[] NOT NULL,
    
    intended_audience VARCHAR(100) DEFAULT 'Board of Directors' NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 2. CANONICAL REPORTS & EXECUTED SNAPSHOTS (forecasting)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS forecasting.reports (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    framework_id UUID NOT NULL REFERENCES reference.disclosure_frameworks(id) ON DELETE RESTRICT,
    report_title VARCHAR(255) NOT NULL,
    reporting_year INT NOT NULL,
    reporting_period VARCHAR(50) DEFAULT 'ANNUAL' NOT NULL CHECK (reporting_period IN ('ANNUAL', 'SEMI_ANNUAL', 'QUARTERLY')),
    
    active_approval_stage VARCHAR(50) DEFAULT 'DRAFT_IN_COMPILATION' NOT NULL CHECK (active_approval_stage IN ('DRAFT_IN_COMPILATION', 'PENDING_REGULATORY_SIGN_OFF', 'CFO_APPROVED_LOCKED', 'AUDITED_VERIFIED_DISCLOSED')),
    originating_user_id UUID NOT NULL,
    approved_by_user_id UUID,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_tenant_framework_period UNIQUE (tenant_id, framework_id, reporting_year, reporting_period)
);

CREATE TABLE IF NOT EXISTS forecasting.report_versions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    report_id UUID NOT NULL REFERENCES forecasting.reports(id) ON DELETE CASCADE,
    version_index INT DEFAULT 1 NOT NULL,
    version_revision_checksum CHAR(64) NOT NULL,     -- Hash of the final metric outputs
    is_active_snapshot BOOLEAN DEFAULT TRUE NOT NULL,
    
    change_justification_log TEXT,
    system_version_tag VARCHAR(50) DEFAULT 'v1.0.0' NOT NULL,
    created_by_user_id UUID NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_report_version_index UNIQUE (report_id, version_index)
);

CREATE TABLE IF NOT EXISTS forecasting.report_snapshots (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    report_version_id UUID NOT NULL REFERENCES forecasting.report_versions(id) ON DELETE CASCADE,
    tenant_id UUID NOT NULL,
    
    frozen_payload_data JSONB NOT NULL,              -- Immutable cache of metrics and values
    storage_s3_archive_url TEXT,                     -- URL pointing to zipped verification package
    cryptographic_seal_signature CHAR(64) NOT NULL,  -- Verification signature of the snapshot
    
    captured_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 3. PERFORMANCES TARGETS & CORPORATE KPI SCORECARDS (transactional)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS transactional.kpi_scorecards (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    kpi_metric_code VARCHAR(100) NOT NULL,           -- e.g., 'SCOPE_2_CARBON_EMISSIONS'
    reporting_year INT NOT NULL,
    facility_id VARCHAR(150) NOT NULL,
    
    raw_actuals_value NUMERIC(15,4) NOT NULL,
    raw_targets_value NUMERIC(15,4) NOT NULL,
    variance_percentage_difference NUMERIC(8,4) NOT NULL,
    metric_unit VARCHAR(50) NOT NULL,                -- e.g., 'MT_CO2E'
    
    operational_efficiency_index NUMERIC(4,3) NOT NULL CHECK (operational_efficiency_index BETWEEN 0.000 AND 2.000),
    kpi_performance_status VARCHAR(50) DEFAULT 'ON_TRACK' NOT NULL CHECK (kpi_performance_status IN ('ON_TRACK', 'BEHIND_TARGET', 'CRITICAL_BREACH', 'OUTPERFORMING')),
    
    computed_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_tenant_kpi_score UNIQUE (tenant_id, kpi_metric_code, reporting_year, facility_id)
);

CREATE TABLE IF NOT EXISTS transactional.benchmark_comparisons (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    scorecard_id UUID NOT NULL REFERENCES transactional.kpi_scorecards(id) ON DELETE CASCADE,
    
    external_industry_average_value NUMERIC(15,4) NOT NULL,
    external_industry_source_name VARCHAR(150) NOT NULL, -- e.g. 'EIA Industrial Database'
    facility_z_score_deviation NUMERIC(6,3) NOT NULL, -- Standard deviations from benchmark
    
    comparison_computed_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS transactional.operational_benchmark_metrics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    benchmarking_model_id UUID NOT NULL REFERENCES reference.benchmarking_models(id) ON DELETE CASCADE,
    facility_id VARCHAR(150) NOT NULL,
    evaluation_metric_code VARCHAR(100) NOT NULL,    -- e.g. 'SCOPE_2_INTENSITY_EMISSIONS'
    
    recorded_facility_value NUMERIC(15,4) NOT NULL,
    calculated_percentile NUMERIC(5,2) NOT NULL CHECK (calculated_percentile BETWEEN 0.00 AND 100.00),
    evaluation_date DATE NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_tenant_bench_eval UNIQUE (tenant_id, facility_id, benchmarking_model_id, evaluation_metric_code, evaluation_date)
);

CREATE TABLE IF NOT EXISTS transactional.reporting_drift_metrics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    report_id UUID NOT NULL REFERENCES forecasting.reports(id) ON DELETE CASCADE,
    drift_evaluation_date DATE NOT NULL,
    
    metric_volatility_score NUMERIC(5,4) NOT NULL CHECK (metric_volatility_score BETWEEN 0.0000 AND 1.0000),
    identified_inconsistencies_count INT DEFAULT 0 NOT NULL,
    drift_alert_severity_rank VARCHAR(20) DEFAULT 'NORMAL' NOT NULL CHECK (drift_alert_severity_rank IN ('NORMAL', 'WARNING', 'CRITICAL_DRIFT')),
    
    diagnostic_details TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_tenant_report_drift UNIQUE (tenant_id, report_id, drift_evaluation_date)
);

CREATE TABLE IF NOT EXISTS transactional.disclosure_variance_tracking (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    drift_metric_id UUID NOT NULL REFERENCES transactional.reporting_drift_metrics(id) ON DELETE CASCADE,
    disclosure_node_index VARCHAR(100) NOT NULL,
    current_value_snapshot NUMERIC(15,4) NOT NULL,
    previous_value_snapshot NUMERIC(15,4) NOT NULL,
    variance_percentage NUMERIC(8,4) NOT NULL,
    
    is_variance_approved BOOLEAN DEFAULT FALSE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS transactional.benchmark_shift_analysis (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    benchmarking_model_id UUID NOT NULL REFERENCES reference.benchmarking_models(id) ON DELETE CASCADE,
    assessment_year INT NOT NULL,
    
    shifting_factor_percentile NUMERIC(5,2) NOT NULL, -- Change in sector standard averages
    directional_trend VARCHAR(50) NOT NULL CHECK (directional_trend IN ('CONVERGING', 'DIVERGING', 'STABLE')),
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_tenant_bench_shift UNIQUE (tenant_id, benchmarking_model_id, assessment_year)
);

CREATE TABLE IF NOT EXISTS transactional.materiality_change_tracking (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    sustainability_kpi_code VARCHAR(100) NOT NULL,
    tracking_date DATE NOT NULL,
    
    previous_financial_materiality NUMERIC(4,2) NOT NULL,
    current_financial_materiality NUMERIC(4,2) NOT NULL,
    previous_impact_materiality NUMERIC(4,2) NOT NULL,
    current_impact_materiality NUMERIC(4,2) NOT NULL,
    
    change_justification TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_tenant_material_trace UNIQUE (tenant_id, sustainability_kpi_code, tracking_date)
);

-- ==============================================================================
-- 4. VIEWPORTS, PREFERENCES, AND DASHBOARDS (governance)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS governance.operational_dashboards (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    dashboard_name VARCHAR(150) NOT NULL,
    target_role_scope VARCHAR(100) NOT NULL CHECK (target_role_scope IN ('ESG_ANALYST', 'CFO_INTELLIGENCE', 'AUDITOR_TRACE', 'PROCUREMENT_RISK', 'BOARD_DIRECTOR')),
    
    is_actively_enabled BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS governance.dashboard_preferences (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    dashboard_id UUID NOT NULL REFERENCES governance.operational_dashboards(id) ON DELETE CASCADE,
    user_id UUID NOT NULL,
    
    cached_layout_config JSONB NOT NULL,             -- Workspace and component positions
    selected_materiality_focus_tags VARCHAR(100)[] NOT NULL,
    is_alert_overlay_enabled BOOLEAN DEFAULT TRUE NOT NULL,
    
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_user_dashboard_preference UNIQUE (user_id, dashboard_id)
);

CREATE TABLE IF NOT EXISTS governance.investor_views (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    report_snapshot_id UUID NOT NULL REFERENCES forecasting.report_snapshots(id) ON DELETE RESTRICT,
    investor_public_title VARCHAR(255) NOT NULL,
    climate_adjusted_ebitda_outlook NUMERIC(15,2) NOT NULL,
    carbon_pricing_sensitivity_analysis TEXT NOT NULL,
    
    supplier_concentration_risk_index NUMERIC(3,1) NOT NULL,
    rendered_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS governance.executive_reports (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    report_snapshot_id UUID NOT NULL REFERENCES forecasting.report_snapshots(id) ON DELETE RESTRICT,
    report_purpose VARCHAR(150) NOT NULL,            -- e.g. 'QUARTERLY_BOARD_REVIEW'
    summary_plain_narrative TEXT NOT NULL,
    key_vulnerabilities_alert VARCHAR(150)[] NOT NULL,
    regulatory_compliance_metric_summary JSONB NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS governance.tenant_reporting_policies (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    reporting_policy_id UUID NOT NULL REFERENCES reference.reporting_policy_registry(id) ON DELETE RESTRICT,
    
    is_actively_enforced BOOLEAN DEFAULT TRUE NOT NULL,
    inherited_from_parent_company BOOLEAN DEFAULT FALSE NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_tenant_reporting_policy UNIQUE (tenant_id, reporting_policy_id)
);

CREATE TABLE IF NOT EXISTS governance.disclosure_approval_rules (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_reporting_policy_id UUID NOT NULL REFERENCES governance.tenant_reporting_policies(id) ON DELETE CASCADE,
    target_framework_id UUID NOT NULL REFERENCES reference.disclosure_frameworks(id) ON DELETE CASCADE,
    required_signoff_stages_sequence VARCHAR(100)[] NOT NULL, -- e.g. ['ESG_ANALYST', 'AUDITOR', 'CFO']
    
    allow_ad_hoc_exemptions BOOLEAN DEFAULT FALSE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_policy_framework_rule UNIQUE (tenant_reporting_policy_id, target_framework_id)
);

CREATE TABLE IF NOT EXISTS governance.reporting_governance_assignments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    user_id UUID NOT NULL,
    assigned_governance_role_name VARCHAR(100) NOT NULL, -- e.g. 'Chief Financial Officer'
    granted_approval_delegation_limits NUMERIC(15,2), -- Capital limit authorization if applicable
    
    authorized_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_tenant_user_governance UNIQUE (tenant_id, user_id)
);

CREATE TABLE IF NOT EXISTS governance.executive_storyboards (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    storyboard_title VARCHAR(255) NOT NULL,
    target_disclosure_framework VARCHAR(100) NOT NULL,
    created_by_user_id UUID NOT NULL,
    
    is_finalized_for_presentation BOOLEAN DEFAULT FALSE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS governance.storyboard_slides (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    storyboard_id UUID NOT NULL REFERENCES governance.executive_storyboards(id) ON DELETE CASCADE,
    slide_sequence_index INT NOT NULL,
    slide_title VARCHAR(255) NOT NULL,
    associated_sustainability_kpi_code VARCHAR(100) NOT NULL,
    
    visual_component_type_layout VARCHAR(100) NOT NULL CHECK (visual_component_type_layout IN ('BAR_CHART', 'LINE_MATRIX', 'BENTO_METRIC', 'SUPPLIER_RISK_MAP', 'HISTORICAL_TIMELINE')),
    narrative_justification TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_slide_index UNIQUE (storyboard_id, slide_sequence_index)
);

CREATE TABLE IF NOT EXISTS governance.presentation_narratives (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    storyboard_slide_id UUID NOT NULL REFERENCES governance.storyboard_slides(id) ON DELETE CASCADE,
    drafted_presenter_commentary TEXT NOT NULL,
    is_audit_linked_confirmed BOOLEAN DEFAULT TRUE NOT NULL CHECK (is_audit_linked_confirmed = TRUE),
    
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 5. AUTOMATED GENERATION & SECURE DISTRIBUTION DELIVERY (governance)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS governance.scheduled_reports (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    report_id UUID NOT NULL REFERENCES forecasting.reports(id) ON DELETE CASCADE,
    schedule_cron_expression VARCHAR(100) NOT NULL, -- e.g., '0 0 1 * *'
    export_format VARCHAR(50) NOT NULL CHECK (export_format IN ('PDF', 'EXCEL', 'POWERPOINT')),
    recipient_dissemination_emails VARCHAR(150)[] NOT NULL,
    
    is_actively_triggered BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS governance.report_delivery_jobs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    scheduled_report_id UUID REFERENCES governance.scheduled_reports(id) ON DELETE SET NULL,
    report_version_id UUID NOT NULL REFERENCES forecasting.report_versions(id) ON DELETE CASCADE,
    
    job_status VARCHAR(50) DEFAULT 'QUEUED' NOT NULL CHECK (job_status IN ('QUEUED', 'CONVERTING', 'DELIVERING_EMAILS', 'COMPLETED', 'FAILED')),
    generated_file_checksum CHAR(64),
    generated_file_size_bytes BIGINT,
    delivered_filepath_url TEXT,
    
    system_error_details TEXT,
    started_at TIMESTAMP WITH TIME ZONE,
    completed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 6. AUDIT TRACES & COMPASS SYSTEM LINEAGE (governance)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS governance.reporting_lineage (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    report_snapshot_id UUID NOT NULL REFERENCES forecasting.report_snapshots(id) ON DELETE CASCADE,
    associated_disclosure_mapping_id UUID NOT NULL REFERENCES reference.disclosure_mappings(id) ON DELETE RESTRICT,
    
    originating_source_document_id UUID NOT NULL,    -- Pointers to reference.financial_documents / invoices
    upstream_cost_metric_id UUID,                    -- Pointers to transactional.operational_cost_metrics
    coordinate_level_citation_rules JSONB NOT NULL,  -- {"page_number": 4, "top": 12.5, "left": 45.1, "width": 10.0}
    
    verification_hash CHAR(64) NOT NULL,             -- Unique trace verifying data correctness
    logged_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 7. OBSERVABILITY METRICS & EXTREME SYSTEMS INTEGRITY (governance)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS governance.reporting_observability_metrics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    logged_date DATE NOT NULL,
    
    total_disclosures_compiled INT DEFAULT 0 NOT NULL,
    mean_compilation_latency_ms INT DEFAULT 0 NOT NULL,
    out_of_bound_approval_attempt_count INT DEFAULT 0 NOT NULL, -- Auditor security tracking
    trace_integrity_validation_score NUMERIC(5,4) DEFAULT 1.0000 NOT NULL,
    
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_daily_reporting_obs UNIQUE (tenant_id, logged_date)
);

-- ==============================================================================
-- 8. NARRATIVE INTELLIGENCE & EXPLAINABILITY TRACES (ai_governance)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS ai_governance.disclosure_storylines (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    storyline_name VARCHAR(150) NOT NULL,
    associated_report_id UUID NOT NULL REFERENCES forecasting.reports(id) ON DELETE CASCADE,
    broad_sustainability_narrative TEXT NOT NULL,
    
    last_compiled_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_tenant_storyline UNIQUE (tenant_id, associated_report_id)
);

CREATE TABLE IF NOT EXISTS ai_governance.narrative_generation_workflows (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    narrative_template_id UUID NOT NULL REFERENCES reference.narrative_templates(id) ON DELETE RESTRICT,
    storyline_id UUID REFERENCES ai_governance.disclosure_storylines(id) ON DELETE SET NULL,
    
    execution_status VARCHAR(50) DEFAULT 'PENDING_DRAFTING' NOT NULL CHECK (execution_status IN ('PENDING_DRAFTING', 'DRAFT_GENERATED', 'APPROVED_BY_REVIEWER', 'BLOCKED_RETRY')),
    verification_integrity_hash CHAR(64) NOT NULL,   -- Validates raw prompt fact alignments
    
    triggered_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.executive_narratives (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    workflow_id UUID NOT NULL REFERENCES ai_governance.narrative_generation_workflows(id) ON DELETE CASCADE,
    generated_text_payload TEXT NOT NULL,
    evidence_citation_anchors JSONB NOT NULL,        -- Page coordinate arrays: [{"coordinate_id": 4, "exact_match": "page 4"}]
    reviewer_verdict_comments TEXT,
    
    approved_by_user_id UUID,
    approved_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.disclosure_reasoning_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    associated_disclosure_mapping_id UUID NOT NULL REFERENCES reference.disclosure_mappings(id) ON DELETE CASCADE,
    framework_mapping_justification_narrative TEXT NOT NULL,
    compliance_purpose VARCHAR(100) NOT NULL,        -- e.g. 'CSRD-ESRS-E1 MANDATORY_INCLUSION'
    
    determined_by_user_id UUID,
    determined_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.report_explanations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    report_version_id UUID NOT NULL REFERENCES forecasting.report_versions(id) ON DELETE CASCADE,
    justification_assessment_summary TEXT NOT NULL,
    methodology_assumed_details TEXT NOT NULL,
    system_confidence_rating NUMERIC(4,3) NOT NULL CHECK (system_confidence_rating BETWEEN 0.000 AND 1.000),
    
    validated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.framework_mapping_explanations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    disclosure_mapping_id UUID NOT NULL REFERENCES reference.disclosure_mappings(id) ON DELETE CASCADE,
    expert_compliance_opinion_narrative TEXT NOT NULL,
    citation_regulatory_reference_text VARCHAR(255) NOT NULL, -- e.g., 'EFRAG Delegated Act Chapter 4.1'
    
    last_verified_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.disclosure_derivation_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    report_snapshot_id UUID NOT NULL REFERENCES forecasting.report_snapshots(id) ON DELETE CASCADE,
    associated_sustainability_kpi_code VARCHAR(100) NOT NULL,
    raw_metric_derivation_formula TEXT NOT NULL,      -- Exact algebraic code e.g. "Direct_Carbon_EM / Reported_EBITDA"
    
    derivation_audit_hash CHAR(64) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.harmonized_reporting_views (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    source_snapshot_id UUID NOT NULL REFERENCES forecasting.report_snapshots(id) ON DELETE CASCADE,
    mapping_resolution_log JSONB NOT NULL,            -- Stores mappings details and equivalent values
    
    harmonized_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_tenant_harmonized UNIQUE (tenant_id, source_snapshot_id)
);

-- ==============================================================================
-- HIGH-PERFORMANCE TUNING & SCALABILITY SYSTEM INDEXES
-- ==============================================================================

CREATE INDEX idx_disclosure_mappings ON reference.disclosure_mappings(framework_id, associated_sustainability_kpi_code);
CREATE INDEX idx_reports_tenant_period ON forecasting.reports(tenant_id, active_approval_stage, reporting_year);
CREATE INDEX idx_report_versions_index ON forecasting.report_versions(report_id, version_index, is_active_snapshot);
CREATE INDEX idx_report_snapshots_lookup ON forecasting.report_snapshots(report_version_id, captured_at DESC);
CREATE INDEX idx_kpi_scorecards_tenant ON transactional.kpi_scorecards(tenant_id, kpi_metric_code, kpi_performance_status);
CREATE INDEX idx_dashboard_preference_user ON governance.dashboard_preferences(user_id, dashboard_id);
CREATE INDEX idx_reporting_lineage_trace ON governance.reporting_lineage(report_snapshot_id, verification_hash);
CREATE INDEX idx_report_delivery_jobs_status ON governance.report_delivery_jobs(tenant_id, job_status);
CREATE INDEX idx_reporting_observability_daily ON governance.reporting_observability_metrics(tenant_id, logged_date);

-- New Enhanced Indexes
CREATE INDEX idx_framework_harmonization ON reference.framework_harmonization_maps(source_framework_id, target_framework_id);
CREATE INDEX idx_disclosure_overlap ON reference.disclosure_overlap_registry(harmonization_map_id);
CREATE INDEX idx_narrative_templates_key ON reference.narrative_templates(template_key);
CREATE INDEX idx_reporting_policy_registry ON reference.reporting_policy_registry(policy_code);
CREATE INDEX idx_benchmarking_models ON reference.benchmarking_models(sector_category, geographic_coverage_region);
CREATE INDEX idx_regional_benchmarks ON reference.regional_benchmark_datasets(benchmarking_model_id, benchmark_variable_code);

CREATE INDEX idx_operational_benchmarks ON transactional.operational_benchmark_metrics(tenant_id, facility_id, evaluation_date);
CREATE INDEX idx_report_drift ON transactional.reporting_drift_metrics(tenant_id, report_id, drift_evaluation_date);
CREATE INDEX idx_variance_tracking ON transactional.disclosure_variance_tracking(drift_metric_id);
CREATE INDEX idx_benchmark_shifts ON transactional.benchmark_shift_analysis(tenant_id, benchmarking_model_id);
CREATE INDEX idx_materiality_changes ON transactional.materiality_change_tracking(tenant_id, sustainability_kpi_code);

CREATE INDEX idx_tenant_reporting_policies ON governance.tenant_reporting_policies(tenant_id, reporting_policy_id);
CREATE INDEX idx_disclosure_approval_rules ON governance.disclosure_approval_rules(tenant_reporting_policy_id, target_framework_id);
CREATE INDEX idx_reporting_governance ON governance.reporting_governance_assignments(tenant_id, user_id);
CREATE INDEX idx_executive_storyboards ON governance.executive_storyboards(tenant_id, target_disclosure_framework);
CREATE INDEX idx_storyboard_slides ON governance.storyboard_slides(storyboard_id, slide_sequence_index);

CREATE INDEX idx_disclosure_storylines ON ai_governance.disclosure_storylines(tenant_id, associated_report_id);
CREATE INDEX idx_narrative_workflows ON ai_governance.narrative_generation_workflows(tenant_id, narrative_template_id);
CREATE INDEX idx_executive_narratives ON ai_governance.executive_narratives(workflow_id);
CREATE INDEX idx_disclosure_reasoning ON ai_governance.disclosure_reasoning_logs(tenant_id, associated_disclosure_mapping_id);
CREATE INDEX idx_report_explanation_version ON ai_governance.report_explanations(report_version_id);
CREATE INDEX idx_disclosure_derivations ON ai_governance.disclosure_derivation_records(tenant_id, report_snapshot_id);
CREATE INDEX idx_harmonized_views ON ai_governance.harmonized_reporting_views(tenant_id, source_snapshot_id);
```

---

## 12. PostgreSQL Row-Level Security (RLS) Isolation Controls

To maintain security compliance and keep data completely isolated within multi-tenant boundaries, Row-Level Security (RLS) is applied directly to all reporting entities in PostgreSQL.

```sql
-- Enforce Row Level Security globally
ALTER TABLE forecasting.reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE forecasting.report_snapshots ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactional.kpi_scorecards ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactional.benchmark_comparisons ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactional.operational_benchmark_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactional.reporting_drift_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactional.disclosure_variance_tracking ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactional.benchmark_shift_analysis ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactional.materiality_change_tracking ENABLE ROW LEVEL SECURITY;
ALTER TABLE governance.operational_dashboards ENABLE ROW LEVEL SECURITY;
ALTER TABLE governance.dashboard_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE governance.investor_views ENABLE ROW LEVEL SECURITY;
ALTER TABLE governance.executive_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE governance.scheduled_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE governance.report_delivery_jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE governance.reporting_lineage ENABLE ROW LEVEL SECURITY;
ALTER TABLE governance.reporting_observability_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE governance.tenant_reporting_policies ENABLE ROW LEVEL SECURITY;
ALTER TABLE governance.disclosure_approval_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE governance.reporting_governance_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE governance.executive_storyboards ENABLE ROW LEVEL SECURITY;
ALTER TABLE governance.storyboard_slides ENABLE ROW LEVEL SECURITY;
ALTER TABLE governance.presentation_narratives ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_governance.disclosure_storylines ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_governance.narrative_generation_workflows ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_governance.executive_narratives ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_governance.disclosure_reasoning_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_governance.report_explanations ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_governance.disclosure_derivation_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_governance.harmonized_reporting_views ENABLE ROW LEVEL SECURITY;

-- Construct multi-tenant filter isolation rules
CREATE POLICY tenant_isolation_reports ON forecasting.reports
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_snapshots ON forecasting.report_snapshots
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_kpi_scorecards ON transactional.kpi_scorecards
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_benchmarks ON transactional.benchmark_comparisons
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_oper_bench ON transactional.operational_benchmark_metrics
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_drift ON transactional.reporting_drift_metrics
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_variance ON transactional.disclosure_variance_tracking
    FOR ALL USING (drift_metric_id IN (SELECT id FROM transactional.reporting_drift_metrics));

CREATE POLICY tenant_isolation_bench_shift ON transactional.benchmark_shift_analysis
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_mat_change ON transactional.materiality_change_tracking
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_dashboards ON governance.operational_dashboards
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_view_pref ON governance.dashboard_preferences
    FOR ALL USING (dashboard_id IN (SELECT id FROM governance.operational_dashboards));

CREATE POLICY tenant_isolation_investor_views ON governance.investor_views
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_executive_reports ON governance.executive_reports
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_scheduled_reports ON governance.scheduled_reports
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_delivery_jobs ON governance.report_delivery_jobs
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_reporting_lineage ON governance.reporting_lineage
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_reporting_obs ON governance.reporting_observability_metrics
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_tenant_policy ON governance.tenant_reporting_policies
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_approval_rules ON governance.disclosure_approval_rules
    FOR ALL USING (tenant_reporting_policy_id IN (SELECT id FROM governance.tenant_reporting_policies));

CREATE POLICY tenant_isolation_gov_assign ON governance.reporting_governance_assignments
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_storyboard ON governance.executive_storyboards
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_story_slide ON governance.storyboard_slides
    FOR ALL USING (storyboard_id IN (SELECT id FROM governance.executive_storyboards));

CREATE POLICY tenant_isolation_pres_narrative ON governance.presentation_narratives
    FOR ALL USING (storyboard_slide_id IN (SELECT id FROM governance.storyboard_slides));

CREATE POLICY tenant_isolation_storyline ON ai_governance.disclosure_storylines
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_narr_work ON ai_governance.narrative_generation_workflows
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_exec_narr ON ai_governance.executive_narratives
    FOR ALL USING (workflow_id IN (SELECT id FROM ai_governance.narrative_generation_workflows));

CREATE POLICY tenant_isolation_reasoning ON ai_governance.disclosure_reasoning_logs
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_rep_explanation ON ai_governance.report_explanations
    FOR ALL USING (report_version_id IN (SELECT id FROM forecasting.report_versions));

CREATE POLICY tenant_isolation_derivations ON ai_governance.disclosure_derivation_records
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_harmonized ON ai_governance.harmonized_reporting_views
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);
```

---

## 13. Multi-Tier Role-Based Access Analytics Matrix

Dashboard layouts, drill-downs, and file exports adapt dynamically based on the permissions assigned to the active user profile:

| User Profile Role | Allowable Dashboard Viewports | Allowed Actions | Restricted Information Scopes |
| :--- | :--- | :--- | :--- |
| **Corporate ESG Analyst** | Utility Analytics, Emissions Tracking, Basic Scorecards | Initiate Draft Compilations, Map Frameworks, View Ingress Data | Blocked from seeing corporate EBITDA forecasts or confidential wage documents. |
| **Lead Auditor** | KPI Scorecards, Audit Lineage View, Verification Desk | Execute Lineage Scans, Export Signed PDF Packages, Flag Outliers | Restricted to viewing finalized, frozen snapshot metrics inside `reports`. |
| **Chief Financial Officer (CFO)** | Executive Decision Panel, EBITDA Shield, Strategy Forecasts | Override Parameters, Grant Final Report Sign-offs, Scale Budgets | Unrestricted financial access; blocked from editing raw telemetry databases. |
| **Procurement Specialist** | Supplier Exposure Views, Geopolitical Risk Maps | Request Sourcing Scans, Diversity Reroutes | Blocked from seeing central corporate financial indicators or ledger tables. |
| **Board Director / Investor** | Investor Report Outlooks, Climate-Risk board summaries | View Public Dashboards, Export approved board packets, Run Forecasts | Blocked from editing metrics or viewing unapproved operational draft reports. |

---

## 14. System Performance & Cost Optimization Architecture

Computing complex multi-year trend patterns and generating pixel-perfect compliance reports can create significant database overhead. This platform optimizes resource consumption through the following protocols:

* **Aggressive Redis Query Caching**: High-frequency dashboard endpoints (such as regional benchmark charts) are cached in Redis under TTL gates. This bypasses repetitive SQL database queries for static historical records.
* **Aggressive PDF Generation Pooling**: Employs an asynchronous, pooled worker queue to process report PDF compilations. This isolates compilation resources and guarantees consistent API responsiveness under heavy usage.
* **Vector Vector Store Pre-calculation**: LLM-based narrative generation runs purely as background processes. It compiles draft text sections into structured database tables overnight, avoiding latency spikes during active executive presentation review sessions.

---

## 15. Observability & Security Monitoring Controls

The reporting engine monitors the integrity of its data tracking to satisfy corporate compliance mandates:

* **Continuous Trace Validation Runs**: Daily background jobs iterate over active rows in `governance.reporting_lineage` to confirm mathematical alignment. If data points diverge from their original physical invoice values (due to manual modifications), the system flags the issue and logs it to `reporting_observability_metrics`.
* **Out-of-Bound Sign-off Scans**: Monitor report approval stages closely. If a user attempts to sign off on a report or modify metrics without the required CFO or auditor permissions, the platform blocks the operation, logs the event, and issues alerts.

---

## 16. Implementation Readiness & Future Scalability

* **Scalable Event-Driven Updates**: Utilizes Azure Service Bus queues to trigger report compiler jobs asynchronously, separating file generation tasks from core API execution paths.
* **Zero-Downtime Schema Evolution**: Avoids hardcoding disclosure layouts into application code by storing framework configurations as JSON schemas in `reference.disclosure_frameworks`. This allows the platform to adapt to changing regulatory reporting standards without requiring database modifications.
* **Isolated Analytics Workloads**: Offloads read-heavy operations (executive dashboard queries, multi-year strategic simulations) to dedicated read-replicas, keeping the primary PostgreSQL transaction database fast and responsive.
