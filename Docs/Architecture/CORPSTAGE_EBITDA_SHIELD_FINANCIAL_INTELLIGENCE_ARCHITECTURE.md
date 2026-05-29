# CorpStage EBITDA Shield & Financial Intelligence Engine
## Enterprise-Grade Refined Architecture with Multi-Year Strategic Forecasting, Risk Propagation Cascades, Financial Policy Governance, and Board Reporting Readiness (v11.0.0-PROD)

This document specifies the highly secure refined architecture, algorithmic flows, mathematical structures, human governance frameworks, and database schemas for the **CorpStage EBITDA Shield & Financial Intelligence Engine**. 

Designed for Chief Financial Officers (CFOs), Chief Risk Officers (CROs), and corporate sustainability teams of multinational companies, the engine bridges the gap between ESG compliance requirements (such as CSRD, CBAM, and SEC climate rules) and actual financial outcomes ($|\Delta \text{EBITDA}|$). It provides the necessary evidence-linked transparency needed to defend margins in a volatile decarbonizing economy without taking autonomous, unmonitored financial actions.

---

## 1. Overall Refined EBITDA Shield Architecture

The EBITDA Shield is built as a highly isolated modular overlay. It treats PostgreSQL as the canonical, bi-temporal system of record containing audited transactions, invoices, tariffs, and historical reviews. High-volume semantic indices are offloaded to Azure AI Search, and LLM text transformations are processed via Azure OpenAI with strict vector-RAG context boundaries.

```
                                      [ MATERIAL INGESTION PIPELINE ]
                               (Supplier Invoices, Utility Bills, Fuel Tariffs)
                                                    |
                                                    v
                                    [ AZURE DOCUMENT INTELLIGENCE OCR ]
                                (Extracts structural line items & confidence)
                                                    |
                                                    v
                                      [ CANONICAL POSTGRESQL LEDGER ]
                                (Stores raw records with full evidence hashes)
                                                    |
                             +----------------------+----------------------+
                             |                                             |
                             v                                             v
               [ FINANCIAL POLICY GOVERNANCE ]               [ MULTI-DIMENSIONAL RISK CORRELATION ]
               Registers thresholds, escalations,            Evaluates supplier-energy cascades and
               and territory-based limits.                   geopolitical trade propagation chains.
                             \                                             /
                              +---------------------+---------------------+
                                                    |
                                                    v
                                      [ INTEGRATED CALCULATION GRID ]
                                 (Applies deterministic linkage math)
                                                    |
                             +----------------------+----------------------+
                             |                                             |
                             v (Deterministic Baseline)                    v (Simulation & Forecast Plane)
               [ EBITDA EXPOSURE MATRIX ]                        [ STRATEGIC FORECASTING ENGINE ]
               Calculates real-time leakage,                     Simulates multi-year decarbonization pathways,
               abnormal usage, and cost spikes.                  transition economics, and capital budgets.
                             |                                             |
                             +----------------------+----------------------+
                                                    |
                                                    v
                                   [ FINANCIAL EXPLAINABILITY GATEWAY ]
                            - Generates reasoning logs, formulas trace vectors.
                            - Maps specific page-coordinate PDF inline text citations.
                                                    |
                                                    v
                                    [ EXECUTIVE PLAYBOOK ENGINE ]
                            Non-autonomous mitigation recommendations (diversification, 
                            efficiency, renewable transition) trace-linked to raw evidence.
                                                    |
                                                    v
                                      [ HUMAN GOVERNANCE INTERCEPTOR ]
                           Analyst review queues -> CFO approval gates -> Board disclosures
                                                    |
                                                    v
                                     [ BOARD & INVESTOR VISUAL SYSTEM ]
                         Polished risk heatmaps, climate-adjusted EBITDA projections, 
                         concentration analytics, and compliance audit trail exports.
```

---

## 2. Refined Financial Intelligence Extraction Workflow

Documents ingested into CorpStage undergo immediate digital verification, taxonomy transformation, and validation routines:

```
[ INBOUND ASSET PDF (Supplier Invoice) ]
                  |
                  v
 [ CRYPTO INTEGRITY REGISTER ] -> Computes `document_hash` (SHA-256) to block duplicate or altered uploads.
                  |
                  v
[ AZURE DOCUMENT INTELLIGENCE ] -> Resolves tables, bounding coordinates [Top, Left, Width, Height] and confidence scores.
                  |
                  v
[ TAXONOMY PARSER ENGINE ]      -> Classifies entities using standardized nomenclature (e.g. `SCOPE_3_METAL_RAW`).
                  |
                  v
[ CONFIDENCE MATRIX FILTER ]    -> Calculates mean OCR score $C_{\text{ocr}}$.
                  |
        +---------+---------+
        |                   |
        v (If C_ocr < 0.88) v (If C_ocr >= 0.88)
 [ MANUAL REVIEW QUEUE ]      [ AUTOMATED CANONICAL WRITE TO POSTGRESQL ]
- Route to workflow desk.    - Write document and values to database.
                             - Run automated compliance audits.
```

---

## 3. ESG-Finance Linkage Architecture

The ESG-to-Finance linkage module is responsible for mapping environmental, utility, and supply-chain activity metrics to specific operating expenditure (OpEx) and cost of goods sold (COGS) elements in corporate ledgers.

### 3.1 Mathematical Cost Modeling
The total projected financial impact on a corporation's EBITDA is calculated using a deterministic multi-variable framework:

$$|\Delta \text{EBITDA}|_{\text{total}} = \sum_{a \in A} \left( \text{DirectCost}_{a} + \text{CarbonLiabilities}_{a} + \text{TariffSurcharges}_{a} + \text{SupplyChainDisruptions}_{a} \right)$$

1. **Direct Resource opEx Surcharges**:
   $$\text{DirectCost}_{a} = V_{a} \times \left( P_{base} + \sigma_{market\_volatility} \right)$$
   Where $V_{a}$ is the physical volume used (such as MWh electricity or cubic meters of water), $P_{base}$ is the contractual baseline rate, and $\sigma$ is the real-time grid volatility premium mapped from active supplier invoices.

2. **Carbon Tax & Liability Formula**:
   $$\text{CarbonLiabilities}_{a} = \left( V_{a} \times EF_{a, scope} \times P_{carbon\_price} \right) - A_{free\_allowance}$$
   Where $EF_{a, scope}$ represents the emission factor certified by third-party auditors, $P_{carbon\_price}$ is the regional regulatory tax (such as EU Allowance quotes), and $A_{free\_allowance}$ limits the net fiscal impact to taxable volumes.

3. **Geopolitical Border Adjustment Tariffs (CBAM)**:
   $$\text{TariffSurcharges}_{a} = \text{ProcurementSpent}_{a} \times T_{base} \times \left( 1 + \delta_{geopolitical\_risk} \right)$$
   Where $T_{base}$ is the standard tax bracket percentage of the targeted border code and $\delta$ is an escalating penalty multiplier derived from active country risk levels.

---

## 4. Multi-Year Strategic Forecasting Engine

The Strategic Forecasting Engine generates multi-year pathways (e.g., 2026 to 2035) to model corporate transition economics and compare different capital expenditures (CapEx) against long-term operating cost reductions.

```
                +--------------------------------------------------------+
                | FORECAST INPUT: Target Net-Zero Year (e.g. 2030 / 2035) |
                +--------------------------------------------------------+
                                            |
                                            v
                +--------------------------------------------------------+
                | MODEL DECARBONIZATION PATHWAY: Linear / S-Curve Growth |
                +--------------------------------------------------------+
                                            |
                                            v
                +--------------------------------------------------------+
                | EXTRACT LONG-TERM COST TRAJECTORIES:                   |
                | - Utility escalations                                 |
                | - Renewable power purchase purchase agreements (PPAs)  |
                | - Carbon allowance pricing forecasts                   |
                +--------------------------------------------------------+
                                            |
                                            v
                +--------------------------------------------------------+
                | COMPUTE CapEx vs. OpEx METRIC BALANCES:                |
                |   EBITDA_t = Revenue_t - (OpEx_t + CapEx_transition_t) |
                +--------------------------------------------------------+
                                            |
                                            v
                +--------------------------------------------------------+
                | RECORD ASSUMPTIONS & ENFORCE FORECAST AUDIT TRACE      |
                | Write snapshots to database, mapping model versions list|
                +--------------------------------------------------------+
```

### 4.1 Transition Pathway Mechanics
* **Scenario Baseline Mapping**: Extracts actual energy uses, production outputs, and supply chains from past operational metrics to form a reliable baseline.
* **Capital Expense (CapEx) Depreciation Integration**: Spreads major transition budgets (such as solar panel installations or furnace electrification) over standard amortized periods to map exact EBITDA impacts.
* **Deterministic Execution Rules**: All forecasting steps run purely on deterministic algebraic equations, avoiding non-traceable neural predictions to preserve mathematical audit-grade reliability.

---

## 5. Risk Correlation & Geopolitical Risk Propagation Engine

Operational risks do *not* occur in isolation. An escalation in energy prices will spike supplier operational margins, causing supplier risk scores to rise, which can trigger a cascading disruption across the entire procurement network.

```
 [ Geopolitical Conflict Event ] -> Trigger Border Trade Restrictions
               |
               v
 [ Tariff Escalation (+15%) ]   -> Supplier Squeezed on Raw Inbound Steel
               |
               v
 [ Operational Cost Spikes ]    -> Supplier Financial Solvency Rating Degradation (B2 -> C)
               |
               v
 [ Critical Procurement Bleed ] -> EBITDA Drag Trigger Boundary -> Dynamic Anomaly Alert Issued to CFO Engine
```

To calculate risk exposure, the platform uses **weighted correlation graphs** ($G = (V, E, W)$) stored in modular relation tables:
1. **Nodes ($V$)**: Represent operational elements (Facilities, Suppliers, Regions, Energy Grids).
2. **Edges ($E$)**: Represent operational dependencies (Supply links, power lines, import channels).
3. **Weightings ($W$)**: Represent real-time propagation coefficients ($C \in [0.0, 1.0]$) demonstrating how a shock at source node $A$ transmits to downstream target $B$.

---

## 6. Operational Inefficiency Detection Workflows

The platform continuously scans inbound telemetry to isolate operational performance issues, resource leaks, and cost anomalies.

```
       [ HIGH-FREQUENCY METERED INFLOW DATA ]
                         |
                         v
        [ HISTORICAL BASELINE GENERATOR ]
        - Analyzes past 30 days of use.
        - Calculates localized standard deviation (\sigma) and mean values.
                         |
                         v
       [ DETECT RESOURCE & USAGE ANOMALITIES ]
       - Is Current_Activity > (Historical_Mean + 3.20 * \sigma)?
       - Is this shift reflected in concurrently parsed logistics logs?
                         |
        +----------------+----------------+
        |                                 |
        v (Anomaly Flagged)               v (Standard Usage Checked)
  [ ESTIMATE RUN-RATE COST BURNS ]     [ RECORD SYSTEM REGULAR HEALTH ]
  - Calculates daily cost leak rate.  - Write metrics to standard history.
  - Generates high-impact alert logs. - Clears operational buffers.
  - Pushes alerts to review queue.
```

---

## 7. Financial Materiality & Materiality-Aware Routing Pipeline

To prevent dashboard clutter, anomalies and alerts are routed using double-materiality principles:

```
[ ANOMALY DETECTED ] -> Assess Financial Impact -> Score is (Spend_Shock / Quarterly_Income) * 100
                                |
                                v
               [ ASSESS DOUBLE IMPACT CLASSIFICATION ]
               - Financial Materiality Focus: OpEx or regulatory liabilities > $50K threshold.
               - ESG Materiality Focus: Violations of supply chain standards or emission limits.
                                |
                                v
                +---------------+---------------+
                |                               |
                v (High Financial Impact)       v (Compliance Violation / Low Cost)
        [ ROUTE 1: PRIMARY ESCALATION ]    [ ROUTE 2: MONITORING TRACK ]
        - Create immediate ALERT record.   - Record events in historical tables.
        - Notify CFO Dashboard Desk.       - Compile in passive review queues.
        - Trigger Service Bus alert calls. - Include in monthly audit reviews.
```

---

## 8. CFO Decision Cockpit & Board-Ready Reporting Views

The CFO Cockpit is built for executive decision-making, emphasizing financial defensibility over complex narratives.

```
+-------------------------------------------------------------------------------------------------------------------+
| CORPSTAGE EXECUTIVE CONTROL HOVER                                                    [ TENANT ID: COMPASS_CORP_01 ]|
+-------------------------------------------------------------------------------------------------------------------+
|  [ CORE PERFORMANCE TARGETS ]            [ CRITICAL FINANCIAL EXPOSURE ]          [ RISK CORRELATION RATIO ]     |
|  Actual OpEx. Drag: $18.42M               CBAM Tariff Surcharge: $2.4M (HIGH)     Supplier Cascading Risk: 8.2/10|
|  Unmitigated Carbon cost: $840K           Geo-Sanction Alert count: 2 ACTIVE       Total Grid Vulnerability: 6.8/10|
+-------------------------------------------------------------------------------------------------------------------+
|  [ STRATEGIC DECARBONIZATION FORECAST VISUALIZER ]                                                                |
|  Simulated Transition Path: "5-Year Rapid Electrification & Supplier Decarbonization Pathway"                       |
|  Projected 2030 EBITDA Saving: [ ===================== + $3.12M ANNUAL OPERATIONAL MARGIN EFFICIENCY ===================== ] |
|  - Rationale Checked: [OK - HASH MATCHED]    - Assumptions Lock: [3 Models Mapped]   - Verified Auditor Notes: [4 PDF Pages] |
+-------------------------------------------------------------------------------------------------------------------+
|  [ CRITICAL BOARD DISCLOSURE AND ACTIONS BOARD ]                                                                  |
|  - (!) ACTION: Approve alternative shipping corridors for Tier-1 supply chains to mitigate regional trade penalties.|
|  - (!) ALARM: Facility ROTTERDAM_WORKS reporting unusual baseline water spike. Est loss rate: $11K/day.           |
+-------------------------------------------------------------------------------------------------------------------+
|  [ EVIDENCE SIGN-OFF CONSOLE ]                                                                                    |
|  Calculations Signature: [90f82ab...]  Review: [PENDING CFO SIGN-OFF]  Lineage Validation Status: [COMPLETE]      |
+-------------------------------------------------------------------------------------------------------------------+
```

---

## 9. Comprehensive PostgreSQL Database Schema DDL (v11.0.0-PROD)

This normalized, multi-tenant database schema organizes the EBITDA Shield, policy controls, risk networks, cascading correlations, and reporting disclosures under appropriate namespaces. It includes B-Tree indexes, composite keys, and Row-Level Security (RLS) constraints.

```sql
-- CORPSTAGE REFINED EBITDA SHIELD STABLE DATABASE INFRASTRUCTURE (v11.0.0-PROD)
-- Target: PostgreSQL 16+ with Row-Level Security enabled.

CREATE SCHEMA IF NOT EXISTS reference;
CREATE SCHEMA IF NOT EXISTS transactional;
CREATE SCHEMA IF NOT EXISTS ai_governance;
CREATE SCHEMA IF NOT EXISTS workflow;
CREATE SCHEMA IF NOT EXISTS forecasting;
CREATE SCHEMA IF NOT EXISTS risk;
CREATE SCHEMA IF NOT EXISTS governance;

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ==============================================================================
-- 1. STABLE INFRASTRUCTURE & VENDOR MASTER DATA (reference)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS reference.supplier_risk_profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    supplier_name VARCHAR(255) NOT NULL,
    duns_number CHAR(9) NOT NULL,
    country_of_origin CHAR(2) NOT NULL,              -- ISO Code
    
    overall_esg_risk_score NUMERIC(4,2) NOT NULL CHECK (overall_esg_risk_score BETWEEN 0.00 AND 10.00),
    emissions_intensity NUMERIC(10,6) NOT NULL,      -- Tonnes CO2e per USD spend
    financial_solvency_rating VARCHAR(10) NOT NULL,  -- e.g., 'AAA', 'B2', 'C'
    supplier_hierarchy_level INT DEFAULT 1 NOT NULL, -- Tier 1, Tier 2
    parent_supplier_id UUID REFERENCES reference.supplier_risk_profiles(id) ON DELETE SET NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_tenant_duns UNIQUE (tenant_id, duns_number)
);

CREATE TABLE IF NOT EXISTS reference.geopolitical_risk_mappings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    country_code CHAR(2) NOT NULL,
    region_name VARCHAR(150) NOT NULL,
    
    geopolitical_risk_index NUMERIC(3,1) NOT NULL CHECK (geopolitical_risk_index BETWEEN 1.0 AND 10.0),
    trade_restriction_severity INT DEFAULT 1 NOT NULL CHECK (trade_restriction_severity BETWEEN 1 AND 5),
    active_sanction_status BOOLEAN DEFAULT FALSE NOT NULL,
    associated_risk_narrative TEXT NOT NULL,
    
    last_updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_tenant_country UNIQUE (tenant_id, country_code)
);

CREATE TABLE IF NOT EXISTS reference.tariff_models (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    tariff_code VARCHAR(100) NOT NULL,
    commodity_classification VARCHAR(150) NOT NULL,
    jurisdiction VARCHAR(100) NOT NULL,
    
    base_tariff_percentage NUMERIC(5,4) NOT NULL,    -- 0.0500 = 5%
    surcharge_rate_per_unit NUMERIC(12,4) NOT NULL,
    currency CHAR(3) DEFAULT 'USD' NOT NULL,
    is_superseded BOOLEAN DEFAULT FALSE NOT NULL,
    
    effective_start_date DATE NOT NULL,
    effective_end_date DATE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT chk_tariff_dates CHECK (effective_end_date >= effective_start_date)
);

CREATE TABLE IF NOT EXISTS reference.carbon_exposure_models (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    pricing_model_name VARCHAR(150) NOT NULL,
    carbon_tax_rate_per_ton NUMERIC(10,2) NOT NULL,
    regulatory_allowance_free_tonnes NUMERIC(15,4) DEFAULT 0.0000 NOT NULL,
    
    sustainability_kpi_linkage_status VARCHAR(50) DEFAULT 'ACTIVE' NOT NULL,
    projection_annual_increase_percentage NUMERIC(4,2) DEFAULT 0.00 NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS reference.financial_documents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    document_name VARCHAR(255) NOT NULL,
    document_type VARCHAR(100) NOT NULL CHECK (document_type IN ('SUPPLIER_INVOICE', 'UTILITY_BILL', 'LOGISTICS_MANIFEST', 'FUEL_SURCHARGE_STATEMENT')),
    storage_blob_url TEXT NOT NULL,
    
    document_hash CHAR(64) NOT NULL,                 -- SHA-256 Checksum
    ocr_system_confidence NUMERIC(4,3) NOT NULL CHECK (ocr_system_confidence BETWEEN 0.000 AND 1.000),
    total_financial_value NUMERIC(15,4) NOT NULL,
    currency CHAR(3) DEFAULT 'USD' NOT NULL,
    
    supplier_duns CHAR(9),
    issued_date DATE NOT NULL,
    uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_tenant_doc_hash UNIQUE (tenant_id, document_hash)
);

-- ==============================================================================
-- 2. OPERATIONAL REAL-TIME TRANSACTIONS & EXPOSURES (transactional)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS transactional.operational_cost_metrics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    document_id UUID NOT NULL REFERENCES reference.financial_documents(id) ON DELETE CASCADE,
    facility_id VARCHAR(150) NOT NULL,
    cost_category VARCHAR(150) NOT NULL,             -- e.g. 'GRID_ELECTRICITY_OPEX'
    
    raw_monetary_spend NUMERIC(15,4) NOT NULL,
    quantity_used NUMERIC(15,4) NOT NULL,
    unit_of_measurement VARCHAR(50) NOT NULL,
    energy_dependency_percentage NUMERIC(4,3) NOT NULL,
    
    carbon_leakage_allocated_charge NUMERIC(15,4) DEFAULT 0.0000 NOT NULL,
    carbon_footprint_tonnes NUMERIC(12,4) DEFAULT 0.0000 NOT NULL,
    
    recorded_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS transactional.ebidta_exposure_metrics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    facility_id VARCHAR(150) NOT NULL,
    fiscal_year INT NOT NULL,
    fiscal_quarter INT NOT NULL CHECK (fiscal_quarter BETWEEN 1 AND 4),
    
    reported_ebitda NUMERIC(15,2) NOT NULL,
    aggregate_energy_cost_drag NUMERIC(15,4) NOT NULL,
    aggregate_tariff_tax_drag NUMERIC(15,4) NOT NULL,
    aggregate_carbon_cost_drag NUMERIC(15,4) NOT NULL,
    
    leveraged_supplier_dependency_score NUMERIC(4,3) NOT NULL,
    calculated_ebitda_leakage_index NUMERIC(5,4) NOT NULL,
    calculated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_tenant_ebitda_tier UNIQUE (tenant_id, facility_id, fiscal_year, fiscal_quarter)
);

CREATE TABLE IF NOT EXISTS transactional.financial_materiality_scores (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    facility_id VARCHAR(150) NOT NULL,
    sustainability_kpi_code VARCHAR(100) NOT NULL,
    
    financial_impact_score NUMERIC(4,2) NOT NULL CHECK (financial_impact_score BETWEEN 0.00 AND 10.00),
    environmental_impact_score NUMERIC(4,2) NOT NULL CHECK (environmental_impact_score BETWEEN 0.00 AND 10.00),
    investor_reactivity_scalar NUMERIC(3,2) NOT NULL,
    is_financially_material BOOLEAN DEFAULT FALSE NOT NULL,
    
    scored_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_tenant_material_rate UNIQUE (tenant_id, facility_id, sustainability_kpi_code)
);

CREATE TABLE IF NOT EXISTS transactional.operational_alerts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    facility_id VARCHAR(150) NOT NULL,
    metric_id UUID REFERENCES transactional.operational_cost_metrics(id) ON DELETE SET NULL,
    
    alert_classification VARCHAR(100) NOT NULL SCAN_ALERTS CHECK (alert_classification IN ('UNUSUAL_UTILITY_SPIKE', 'ABNORMAL_COST_PATTERN', 'TARIFF_THRESHOLD_BREACH', 'SUPPLIER_EMISSIONS_DRAG_ALERT')),
    financial_impact_run_rate_usd NUMERIC(15,4) NOT NULL,
    alert_payload_detail JSONB NOT NULL,
    
    resolution_status VARCHAR(50) DEFAULT 'OPEN' NOT NULL CHECK (resolution_status IN ('OPEN', 'UNDER_INVESTIGATION', 'RESOLVED_CORRECTED', 'FALSE_ALARM_BYPASSED')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 3. FINANCIAL GOVERNANCE & MATERIALITY THRESHOLDS (governance)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS governance.financial_policy_registry (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    policy_name VARCHAR(150) UNIQUE NOT NULL,
    description TEXT NOT NULL,
    material_threshold_usd NUMERIC(15,2) NOT NULL,
    escalation_tolerance_percentage NUMERIC(4,3) NOT NULL, -- e.g. 0.050 for 5% deviation before alert escalation
    is_cfo_approval_mandatory BOOLEAN DEFAULT TRUE NOT NULL,
    region_scope VARCHAR(100) NOT NULL,              -- e.g. 'EU', 'GLOBAL', 'APAC'
    
    policy_definition JSONB NOT NULL,
    version_tag VARCHAR(50) DEFAULT 'v1.0.0' NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS governance.tenant_financial_policies (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    policy_id UUID NOT NULL REFERENCES governance.financial_policy_registry(id) ON DELETE RESTRICT,
    
    enforcement_status VARCHAR(50) DEFAULT 'ACTIVE' NOT NULL CHECK (enforcement_status IN ('ACTIVE', 'DRY_RUN_MONITOR', 'DISABLED')),
    is_inherited_by_sub_tenants BOOLEAN DEFAULT TRUE NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_tenant_fin_policy UNIQUE (tenant_id, policy_id)
);

CREATE TABLE IF NOT EXISTS governance.financial_policy_assignments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    role_name VARCHAR(100) NOT NULL,                -- e.g., 'Chief Financial Officer', 'Sustainability VP'
    policy_id UUID NOT NULL REFERENCES governance.financial_policy_registry(id) ON DELETE CASCADE,
    
    priority_order INT DEFAULT 1 NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 4. STRATEGIC DECARBONIZATION FORECASTING (forecasting)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS forecasting.strategic_forecasts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    forecast_name VARCHAR(150) NOT NULL,
    forecast_type VARCHAR(100) NOT NULL CHECK (forecast_type IN ('DECARBONIZATION_PATHWAY', 'RENEWABLE_TRANSITION', 'CARBON_TAX_PROJECTION')),
    start_year INT NOT NULL,
    end_year INT NOT NULL,
    
    baseline_reported_ebitda NUMERIC(15,2) NOT NULL,
    projected_ebitda_impact NUMERIC(15,2) NOT NULL,
    created_by_user_id UUID NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT chk_forecast_years CHECK (end_year >= start_year)
);

CREATE TABLE IF NOT EXISTS forecasting.transition_scenarios (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    forecast_id UUID NOT NULL REFERENCES forecasting.strategic_forecasts(id) ON DELETE CASCADE,
    scenario_label VARCHAR(150) NOT NULL,            -- e.g. 'Standard Solar Transition', 'Aggressive Electrification'
    description TEXT NOT NULL,
    capex_investment_required NUMERIC(15,2) NOT NULL,
    estimated_annual_opex_savings NUMERIC(15,2) NOT NULL,
    
    scenario_assumptions JSONB NOT NULL,             -- {"inflation_rate": 0.02, "carbon_allowance_escalation": 0.08}
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS forecasting.decarbonization_pathways (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    forecast_id UUID NOT NULL REFERENCES forecasting.strategic_forecasts(id) ON DELETE CASCADE,
    year_target INT NOT NULL,
    target_reduction_percentage NUMERIC(5,4) NOT NULL,-- e.g. 0.4500 (45% reduction from baseline)
    regulatory_mandate_reference VARCHAR(255) NOT NULL, -- e.g. 'CSRD-2030-TARGETS'
    
    is_pathway_binding BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS forecasting.long_term_operational_models (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    forecast_id UUID NOT NULL REFERENCES forecasting.strategic_forecasts(id) ON DELETE CASCADE,
    model_variable_key VARCHAR(100) NOT NULL,       -- e.g. 'CO2_TAX_MWh'
    projected_rate_values NUMERIC(12,4)[] NOT NULL,  -- Array of rates per year matching start_year..end_year bounds
    
    derivation_logic_source TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 5. RISK CORRELATION GRAPHS & CASCADE MODELS (risk)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS risk.risk_correlation_graphs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    graph_name VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    
    total_vertices_count INT DEFAULT 0 NOT NULL,
    total_edges_count INT DEFAULT 0 NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS risk.operational_dependency_links (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    graph_id UUID NOT NULL REFERENCES risk.risk_correlation_graphs(id) ON DELETE CASCADE,
    source_entity_type VARCHAR(100) NOT NULL,        -- e.g. 'SUPPLIER_SOLVENCY', 'UTILITY_GRID'
    source_entity_id VARCHAR(150) NOT NULL,
    target_entity_type VARCHAR(100) NOT NULL,        -- e.g. 'FACILITY_EBITDA_STABILITY'
    target_entity_id VARCHAR(150) NOT NULL,
    
    coupling_strength_coefficient NUMERIC(4,3) NOT NULL CHECK (coupling_strength_coefficient BETWEEN 0.000 AND 1.000),
    is_active_pathway BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS risk.cascading_risk_models (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    graph_id UUID NOT NULL REFERENCES risk.risk_correlation_graphs(id) ON DELETE CASCADE,
    trigger_risk_category VARCHAR(150) NOT NULL,     -- e.g. 'GRID_ELECTRICITY_PRICE_SHOCK'
    target_risk_category VARCHAR(150) NOT NULL,      -- e.g. 'SUPPLIER_DELIVERY_FAILURE'
    propagation_scalar NUMERIC(4,3) NOT NULL,        -- Scale of risk transfer (e.g. 1.250)
    
    mathematical_impact_distribution VARCHAR(255) NOT NULL, -- e.g. 'NORMAL_EXPONENTIAL_DECAY'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS risk.geopolitical_risk_propagation (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    graph_id UUID NOT NULL REFERENCES risk.risk_correlation_graphs(id) ON DELETE CASCADE,
    originating_country CHAR(2) NOT NULL,
    target_supply_chain_duns CHAR(9) NOT NULL,
    impact_vulnerability_index NUMERIC(3,2) NOT NULL,
    
    is_tariff_exempt COGNITIVE BOOLEAN DEFAULT FALSE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 6. EXPLAINABILITY TRACES & DETERMINATE LOGS (ai_governance)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS ai_governance.financial_reasoning_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    triggered_by_user_id UUID NOT NULL,
    associated_cost_metric_id UUID REFERENCES transactional.operational_cost_metrics(id) ON DELETE SET NULL,
    
    computation_trigger_tag VARCHAR(150) NOT NULL,   -- e.g. 'EBITDA_LEAKITY_QUARTERLY_RUN'
    formula_deduction_code VARCHAR(255) NOT NULL,    -- Detailed formula e.g. 'EBITDA - (Fuel * Multiplier)'
    logical_justification_narrative TEXT NOT NULL,
    
    computed_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.scenario_simulations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    simulation_name VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    created_by_user_id UUID NOT NULL,
    
    llm_model_version VARCHAR(100) DEFAULT 'gpt-4o' NOT NULL,
    system_calculation_formula_version VARCHAR(100) DEFAULT 'SYS-COMPUTE-V1' NOT NULL,
    
    executed_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.scenario_assumptions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    simulation_id UUID NOT NULL REFERENCES ai_governance.scenario_simulations(id) ON DELETE CASCADE,
    
    parameter_constant_name VARCHAR(150) NOT NULL,
    assumption_parameter_value NUMERIC(12,5) NOT NULL,
    evidence_justification_reference TEXT NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.scenario_results (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    simulation_id UUID NOT NULL REFERENCES ai_governance.scenario_simulations(id) ON DELETE CASCADE,
    facility_id VARCHAR(150) NOT NULL,
    
    pre_simulation_cost NUMERIC(15,4) NOT NULL,
    post_simulation_cost NUMERIC(15,4) NOT NULL,
    projected_ebitda_impact NUMERIC(15,4) NOT NULL,
    impact_severity_ranking VARCHAR(20) NOT NULL CHECK (impact_severity_ranking IN ('LOW', 'MODERATE', 'HIGH', 'CRITICAL_RISK')),
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.scenario_explanations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    simulation_id UUID NOT NULL REFERENCES ai_governance.scenario_simulations(id) ON DELETE CASCADE,
    findings_assessment_summary TEXT NOT NULL,
    system_confidence_rating NUMERIC(4,3) NOT NULL,   -- e.g. 0.940
    
    analytical_risk_mitigation_paths TEXT[] NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.exposure_derivation_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    cost_metric_id UUID NOT NULL REFERENCES transactional.operational_cost_metrics(id) ON DELETE CASCADE,
    carbon_model_id UUID REFERENCES reference.carbon_exposure_models(id) ON DELETE SET NULL,
    tariff_model_id UUID REFERENCES reference.tariff_models(id) ON DELETE SET NULL,
    
    calculated_exposure_charge NUMERIC(15,4) NOT NULL,
    derivation_audit_hash CHAR(64) NOT NULL,        -- SHA-256 for auditing trace correctness
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_governance.financial_confidence_breakdowns (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    record_id UUID NOT NULL REFERENCES ai_governance.exposure_derivation_records(id) ON DELETE CASCADE,
    ocr_source_confidence NUMERIC(4,3) NOT NULL,
    third_party_fact_confidence NUMERIC(4,3) NOT NULL,
    aggregate_weighting_score NUMERIC(5,4) NOT NULL,
    
    justification_matrix_rationale TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 7. EXECUTIVE PLAYBOOKS & ACTION PLANS (governance)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS governance.executive_playbooks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    playbook_title VARCHAR(255) NOT NULL,
    target_risk_classification VARCHAR(150) NOT NULL, -- e.g., 'HIGH_EU_CBAM_TARIFF_RISK'
    is_board_approved BOOLEAN DEFAULT FALSE NOT NULL,
    
    policy_governance_tags VARCHAR(100)[] NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS governance.mitigation_recommendations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    playbook_id UUID NOT NULL REFERENCES governance.executive_playbooks(id) ON DELETE CASCADE,
    recommendation_label VARCHAR(255) NOT NULL,      -- e.g. 'Route Logistics via Non-Trade Restriction Corridors'
    evidence_justification_anchor_text TEXT NOT NULL, -- Verbatim coordinate references matching PDF pages
    confidence_feasibility_score NUMERIC(3,2) NOT NULL,
    estimated_ebitda_saving_usd NUMERIC(15,2) NOT NULL,
    
    is_autonomous_action_blocked BOOLEAN DEFAULT TRUE NOT NULL CHECK (is_autonomous_action_blocked = TRUE), -- MANDATORY non-autonomous assurance
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS governance.operational_response_templates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    recommendation_id UUID NOT NULL REFERENCES governance.mitigation_recommendations(id) ON DELETE CASCADE,
    response_type VARCHAR(100) NOT NULL,            -- e.g. 'PROCUREMENT_DIVERSIFICATION', 'UTILITY_OFFSET'
    response_instruction_body TEXT NOT NULL,
    assigned_operational_department VARCHAR(150) NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS governance.financial_risk_response_models (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    recommendation_id UUID NOT NULL REFERENCES governance.mitigation_recommendations(id) ON DELETE CASCADE,
    modeled_scenario_multiplier NUMERIC(5,4) NOT NULL,-- Projected change factor
    simulated_elasticity_score NUMERIC(4,3) NOT NULL,
    
    hedging_hedge_fee_cost NUMERIC(15,2) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 8. INVESTMENT & BOARD REPORTING READY DISCLOSURES (governance)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS governance.board_reporting_templates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    template_name VARCHAR(150) NOT NULL,
    target_recipient_board VARCHAR(150) DEFAULT 'Executive Committee' NOT NULL,
    disclosure_framework VARCHAR(100) NOT NULL CHECK (disclosure_framework IN ('CSRD', 'TCFD', 'SEC_CLIMATE', 'BOARD_INTERNAL')),
    
    is_actively_authorized BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS governance.investor_risk_views (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    template_id UUID NOT NULL REFERENCES governance.board_reporting_templates(id) ON DELETE CASCADE,
    view_title VARCHAR(255) NOT NULL,
    climate_adjusted_ebitda_outlook NUMERIC(15,2) NOT NULL,
    carbon_pricing_sensitivity_analysis TEXT NOT NULL,
    
    supplier_concentration_risk_index NUMERIC(3,1) NOT NULL,
    rendered_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS governance.executive_summary_models (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    investor_view_id UUID NOT NULL REFERENCES governance.investor_risk_views(id) ON DELETE CASCADE,
    summary_plain_narrative TEXT NOT NULL,
    key_vulnerabilities_alert TEXT[] NOT NULL,
    regulatory_compliance_metric_summary JSONB NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS governance.financial_esg_disclosure_views (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    investor_view_id UUID NOT NULL REFERENCES governance.investor_risk_views(id) ON DELETE CASCADE,
    certified_esg_standard_code VARCHAR(150) NOT NULL, -- e.g. 'ESRS-E1-Carbon'
    mapped_dollar_liability_exposure NUMERIC(15,4) NOT NULL,
    data_lineage_trace_hashes CHAR(64)[] NOT NULL,   -- Mapped collection of verified records hashes
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 9. CONTINUOUS OPERATIONAL DRIFT MONITORING (transactional)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS transactional.financial_drift_metrics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    asset_id VARCHAR(100) NOT NULL,
    computed_date DATE NOT NULL,
    
    supplier_risk_factor_drift NUMERIC(5,4) NOT NULL, -- Shift offset values (-1.0000 to +1.0000)
    energy_opex_util_drift NUMERIC(5,4) NOT NULL,
    tariff_tax_exposure_drift NUMERIC(5,4) NOT NULL,
    carbon_taxation_drag_drift NUMERIC(5,4) NOT NULL,
    
    overall_volatility_index_score NUMERIC(4,3) NOT NULL CHECK (overall_volatility_index_score BETWEEN 0.000 AND 1.000),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_tenant_drift_record UNIQUE (tenant_id, asset_id, computed_date)
);

CREATE TABLE IF NOT EXISTS transactional.exposure_trend_analysis (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    drift_metric_id UUID NOT NULL REFERENCES transactional.financial_drift_metrics(id) ON DELETE CASCADE,
    trend_direction_slope VARCHAR(20) NOT NULL CHECK (trend_direction_slope IN ('STEEPLY_ESCALATING', 'GRADUAL_INCREASE', 'STABLE_PLATEAU', 'DECREASING')),
    rolling_average_index_90_days NUMERIC(5,4) NOT NULL,
    model_r_squared_confidence NUMERIC(4,3) NOT NULL,
    
    statistical_outliers_discovered INT DEFAULT 0 NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS transactional.operational_shift_tracking (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    drift_metric_id UUID NOT NULL REFERENCES transactional.financial_drift_metrics(id) ON DELETE CASCADE,
    cost_center_key VARCHAR(150) NOT NULL,
    base_activity_value NUMERIC(15,4) NOT NULL,
    shifted_variance_activity_value NUMERIC(15,4) NOT NULL,
    detected_variance_signification VARCHAR(100) NOT NULL, -- e.g. 'UNUSUAL_WATER_BOILER_BLEED'
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS transactional.scenario_variance_monitoring (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    drift_metric_id UUID NOT NULL REFERENCES transactional.financial_drift_metrics(id) ON DELETE CASCADE,
    historical_simulation_id UUID NOT NULL REFERENCES ai_governance.scenario_simulations(id) ON DELETE CASCADE,
    modeled_projected_cost_value NUMERIC(15,4) NOT NULL,
    actual_realized_cost_value NUMERIC(15,4) NOT NULL,
    calculated_variance_offset_error NUMERIC(5,4) NOT NULL, -- Error accuracy metrics (e.g., 0.0450 = 4.5% divergence)
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 10. HUMAN CORES & AUDITED CHANGE LOGS (workflow)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS workflow.financial_review_workflows (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    target_metric_id UUID REFERENCES transactional.operational_cost_metrics(id) ON DELETE SET NULL,
    target_simulation_id UUID REFERENCES ai_governance.scenario_simulations(id) ON DELETE SET NULL,
    
    review_stage_status VARCHAR(50) DEFAULT 'PENDING_ANALYST_SUBMISSION' NOT NULL CHECK (review_stage_status IN ('PENDING_ANALYST_SUBMISSION', 'IN_CFO_REVIEW_QUEUE', 'APPROVED_COMMITTED', 'REJECTED_ROLLBACK')),
    workflow_initiator_id UUID NOT NULL,
    assigned_reviewer_id UUID,
    
    initiator_comments TEXT,
    reviewer_verdict_comments TEXT,
    review_completed_at TIMESTAMP WITH TIME ZONE,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS workflow.financial_override_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    workflow_id UUID NOT NULL REFERENCES workflow.financial_review_workflows(id) ON DELETE CASCADE,
    table_name_referenced VARCHAR(100) NOT NULL,
    column_name_referenced VARCHAR(100) NOT NULL,
    
    pre_override_raw_value TEXT NOT NULL,
    post_override_raw_value TEXT NOT NULL,
    system_recalculation_hash CHAR(64) NOT NULL,     -- SHA-256 validation confirming correctness
    governance_override_reason TEXT NOT NULL,
    
    recorded_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- HIGH-PERFORMANCE TUNING & SCALABILITY SYSTEM INDEXES
-- ==============================================================================

CREATE INDEX idx_supplier_risk_tenant ON reference.supplier_risk_profiles(tenant_id, overall_esg_risk_score DESC);
CREATE INDEX idx_supplier_risk_duns ON reference.supplier_risk_profiles(tenant_id, duns_number);
CREATE INDEX idx_tariff_models_lookup ON reference.tariff_models(tenant_id, tariff_code, is_superseded) WHERE is_superseded = FALSE;
CREATE INDEX idx_financial_docs_tenant ON reference.financial_documents(tenant_id, issued_date);
CREATE INDEX idx_financial_docs_hash ON reference.financial_documents(tenant_id, document_hash);
CREATE INDEX idx_operational_costs_facility ON transactional.operational_cost_metrics(tenant_id, facility_id, cost_category, recorded_at);
CREATE INDEX idx_ebitda_exposure_score ON transactional.ebidta_exposure_metrics(tenant_id, facility_id, fiscal_year, fiscal_quarter);
CREATE INDEX idx_operational_alerts_status ON transactional.operational_alerts(tenant_id, resolution_status, created_at);

-- Performance indices for added modules
CREATE INDEX idx_fin_policy_registry ON governance.financial_policy_registry(policy_name, region_scope);
CREATE INDEX idx_tenant_fin_policy_binding ON governance.tenant_financial_policies(tenant_id, policy_id);
CREATE INDEX idx_fin_policy_assignments ON governance.financial_policy_assignments(tenant_id, role_name);

CREATE INDEX idx_strategic_forecasts_tenant ON forecasting.strategic_forecasts(tenant_id, forecast_type, end_year);
CREATE INDEX idx_transition_scenarios_forecast ON forecasting.transition_scenarios(forecast_id);
CREATE INDEX idx_decarbonization_pathway_year ON forecasting.decarbonization_pathways(forecast_id, year_target);

CREATE INDEX idx_risk_correlation_graph_tenant ON risk.risk_correlation_graphs(tenant_id);
CREATE INDEX idx_operational_dependency_links ON risk.operational_dependency_links(graph_id, source_entity_id, target_entity_id);
CREATE INDEX idx_cascading_risk_trigger ON risk.cascading_risk_models(graph_id, trigger_risk_category);

CREATE INDEX idx_financial_reasoning_metric ON ai_governance.financial_reasoning_logs(tenant_id, associated_cost_metric_id);
CREATE INDEX idx_scenario_results_project ON ai_governance.scenario_results(simulation_id, projected_ebitda_impact DESC);
CREATE INDEX idx_scenario_explanations_sim ON ai_governance.scenario_explanations(simulation_id);
CREATE INDEX idx_exposure_derivation_metric ON ai_governance.exposure_derivation_records(tenant_id, cost_metric_id);

CREATE INDEX idx_executive_playbooks_tenant ON governance.executive_playbooks(tenant_id, target_risk_classification);
CREATE INDEX idx_mitigation_recs_playbook ON governance.mitigation_recommendations(playbook_id, estimated_ebitda_saving_usd DESC);

CREATE INDEX idx_board_reporting_templates ON governance.board_reporting_templates(tenant_id, disclosure_framework);
CREATE INDEX idx_investor_risk_views_temp ON governance.investor_risk_views(tenant_id, template_id);

CREATE INDEX idx_financial_drift_metrics_date ON transactional.financial_drift_metrics(tenant_id, asset_id, computed_date);
CREATE INDEX idx_exposure_trend_drift ON transactional.exposure_trend_analysis(drift_metric_id);
CREATE INDEX idx_scenario_variance_drift ON transactional.scenario_variance_monitoring(drift_metric_id, historical_simulation_id);

CREATE INDEX idx_financial_review_queue ON workflow.financial_review_workflows(tenant_id, review_stage_status);
CREATE INDEX idx_financial_override_ref ON workflow.financial_override_logs(workflow_id);
```

---

## 10. PostgreSQL Row-Level Security (RLS) Isolation Controls

To guarantee compliance, all tables are protected by PostgreSQL Row-Level Security (RLS). This isolates operations so that users only see data mapped to their active `app.current_tenant_uuid` parameters.

```sql
-- Enable Row Level Security globally across databases
ALTER TABLE reference.supplier_risk_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE reference.geopolitical_risk_mappings ENABLE ROW LEVEL SECURITY;
ALTER TABLE reference.tariff_models ENABLE ROW LEVEL SECURITY;
ALTER TABLE reference.carbon_exposure_models ENABLE ROW LEVEL SECURITY;
ALTER TABLE reference.financial_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactional.operational_cost_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactional.ebidta_exposure_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactional.financial_materiality_scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactional.operational_alerts ENABLE ROW LEVEL SECURITY;

ALTER TABLE governance.financial_policy_registry ENABLE ROW LEVEL SECURITY;
ALTER TABLE governance.tenant_financial_policies ENABLE ROW LEVEL SECURITY;
ALTER TABLE governance.financial_policy_assignments ENABLE ROW LEVEL SECURITY;

ALTER TABLE forecasting.strategic_forecasts ENABLE ROW LEVEL SECURITY;
ALTER TABLE forecasting.transition_scenarios ENABLE ROW LEVEL SECURITY;
ALTER TABLE forecasting.decarbonization_pathways ENABLE ROW LEVEL SECURITY;
ALTER TABLE forecasting.long_term_operational_models ENABLE ROW LEVEL SECURITY;

ALTER TABLE risk.risk_correlation_graphs ENABLE ROW LEVEL SECURITY;
ALTER TABLE risk.operational_dependency_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE risk.cascading_risk_models ENABLE ROW LEVEL SECURITY;
ALTER TABLE risk.geopolitical_risk_propagation ENABLE ROW LEVEL SECURITY;

ALTER TABLE ai_governance.financial_reasoning_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_governance.scenario_simulations ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_governance.scenario_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_governance.scenario_explanations ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_governance.exposure_derivation_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_governance.financial_confidence_breakdowns ENABLE ROW LEVEL SECURITY;

ALTER TABLE governance.executive_playbooks ENABLE ROW LEVEL SECURITY;
ALTER TABLE governance.mitigation_recommendations ENABLE ROW LEVEL SECURITY;
ALTER TABLE governance.operational_response_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE governance.financial_risk_response_models ENABLE ROW LEVEL SECURITY;

ALTER TABLE governance.board_reporting_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE governance.investor_risk_views ENABLE ROW LEVEL SECURITY;
ALTER TABLE governance.executive_summary_models ENABLE ROW LEVEL SECURITY;
ALTER TABLE governance.financial_esg_disclosure_views ENABLE ROW LEVEL SECURITY;

ALTER TABLE transactional.financial_drift_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactional.exposure_trend_analysis ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactional.operational_shift_tracking ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactional.scenario_variance_monitoring ENABLE ROW LEVEL SECURITY;

ALTER TABLE workflow.financial_review_workflows ENABLE ROW LEVEL SECURITY;
ALTER TABLE workflow.financial_override_logs ENABLE ROW LEVEL SECURITY;

-- Apply Tenant-safe filter queries
CREATE POLICY tenant_isolation_supplier_risk ON reference.supplier_risk_profiles
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_geopol_risk ON reference.geopolitical_risk_mappings
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_tariff_models ON reference.tariff_models
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_carbon_models ON reference.carbon_exposure_models
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_financial_documents ON reference.financial_documents
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_operational_cost ON transactional.operational_cost_metrics
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_ebidta_exposure ON transactional.ebidta_exposure_metrics
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_financial_materiality ON transactional.financial_materiality_scores
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_operational_alerts ON transactional.operational_alerts
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

-- Policy Rules
CREATE POLICY tenant_isolation_policy_registry ON governance.financial_policy_registry
    FOR ALL USING (TRUE); -- Globally verified master lookup, assignments lock it:

CREATE POLICY tenant_isolation_tenant_policies ON governance.tenant_financial_policies
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_policy_assignments ON governance.financial_policy_assignments
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

-- Forecasting Links
CREATE POLICY tenant_isolation_strategic_forecasts ON forecasting.strategic_forecasts
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_transition_scenarios ON forecasting.transition_scenarios
    FOR ALL USING (forecast_id IN (SELECT id FROM forecasting.strategic_forecasts));

CREATE POLICY tenant_isolation_decarbonization_pathways ON forecasting.decarbonization_pathways
    FOR ALL USING (forecast_id IN (SELECT id FROM forecasting.strategic_forecasts));

CREATE POLICY tenant_isolation_long_term_operational ON forecasting.long_term_operational_models
    FOR ALL USING (forecast_id IN (SELECT id FROM forecasting.strategic_forecasts));

-- Risk Graphs
CREATE POLICY tenant_isolation_risk_graphs ON risk.risk_correlation_graphs
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_dependency_links ON risk.operational_dependency_links
    FOR ALL USING (graph_id IN (SELECT id FROM risk.risk_correlation_graphs));

CREATE POLICY tenant_isolation_cascading_models ON risk.cascading_risk_models
    FOR ALL USING (graph_id IN (SELECT id FROM risk.risk_correlation_graphs));

CREATE POLICY tenant_isolation_geopol_risk_prop ON risk.geopolitical_risk_propagation
    FOR ALL USING (graph_id IN (SELECT id FROM risk.risk_correlation_graphs));

-- Explainers Links
CREATE POLICY tenant_isolation_reasoning_logs ON ai_governance.financial_reasoning_logs
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_scenario_sim ON ai_governance.scenario_simulations
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_scenario_results ON ai_governance.scenario_results
    FOR ALL USING (simulation_id IN (SELECT id FROM ai_governance.scenario_simulations));

CREATE POLICY tenant_isolation_scenario_explanations ON ai_governance.scenario_explanations
    FOR ALL USING (simulation_id IN (SELECT id FROM ai_governance.scenario_simulations));

CREATE POLICY tenant_isolation_exposure_records ON ai_governance.exposure_derivation_records
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_confidence_breakdowns ON ai_governance.financial_confidence_breakdowns
    FOR ALL USING (record_id IN (SELECT id FROM ai_governance.exposure_derivation_records));

-- Playbooks links
CREATE POLICY tenant_isolation_executive_playbooks ON governance.executive_playbooks
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_mitigation_recs ON governance.mitigation_recommendations
    FOR ALL USING (playbook_id IN (SELECT id FROM governance.executive_playbooks));

CREATE POLICY tenant_isolation_op_templates ON governance.operational_response_templates
    FOR ALL USING (recommendation_id IN (SELECT id FROM governance.mitigation_recommendations));

CREATE POLICY tenant_isolation_risk_models ON governance.financial_risk_response_models
    FOR ALL USING (recommendation_id IN (SELECT id FROM governance.mitigation_recommendations));

-- Disclosures
CREATE POLICY tenant_isolation_board_templates ON governance.board_reporting_templates
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_investor_views ON governance.investor_risk_views
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_executive_summary ON governance.executive_summary_models
    FOR ALL USING (investor_view_id IN (SELECT id FROM governance.investor_risk_views));

CREATE POLICY tenant_isolation_financial_esg_disclosure ON governance.financial_esg_disclosure_views
    FOR ALL USING (investor_view_id IN (SELECT id FROM governance.investor_risk_views));

-- Drift Monitoring
CREATE POLICY tenant_isolation_drift_metrics ON transactional.financial_drift_metrics
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_exposure_trend ON transactional.exposure_trend_analysis
    FOR ALL USING (drift_metric_id IN (SELECT id FROM transactional.financial_drift_metrics));

CREATE POLICY tenant_isolation_op_shift ON transactional.operational_shift_tracking
    FOR ALL USING (drift_metric_id IN (SELECT id FROM transactional.financial_drift_metrics));

CREATE POLICY tenant_isolation_scenario_variance ON transactional.scenario_variance_monitoring
    FOR ALL USING (drift_metric_id IN (SELECT id FROM transactional.financial_drift_metrics));

-- Workflow Cores
CREATE POLICY tenant_isolation_review_workflows ON workflow.financial_review_workflows
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY tenant_isolation_override_logs ON workflow.financial_override_logs
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);
```

---

## 11. Refined Simulation and Forecasting Governance Model

Strategic forecasts are critical corporate disclosures and must follow a rigorous, audited lifecycle model:

```
[ ARCHITECT DESIGNS PATHWAY ] -> Writes draft model parameters to `forecasting.strategic_forecasts`
                                          |
                                          v
 [ GENERATE TRANSITION SIMULATIONS ] -> Captures variables and parameters in `forecasting.transition_scenarios`
                                          |
                                          v
[ RUN DETERMINISTIC ALIGNMENTS ]     -> Calculates results; saves data with cryptographic verification hashes.
                                          |
                                          v
 [ CHIEF ANALYST SIGNS OFF LOGS ]    -> Initiates audit sign-off workflow on governance console.
                                          |
                                          v
   [ SUBMIT TO TRANSITION BOARD ]    -> Publishes report to `governance.investor_risk_views`
                                          |
                                          v
      [ EXECUTIVE CFO SIGN-OFF ]     -> Signs and closes active forecast version, blocking further changes.
```

The system strictly prevents unrecorded adjustments. Any override of forecast parameters requires creating a new version branch, preserving the complete lineage of previous calculations for regulatory audits.

---

## 12. Complete Financial Evidence Lineage & Auditability Pipeline

To support audit-grade traceability, every financial metric in the EBITDA Shield is mapped back to its physical origin:

1. **Document Hashing**: Every uploaded invoice PDF receives a SHA-256 integrity hash.
2. **OCR Auditing**: Bounding box coordinates and system readings are recorded for every extracted value.
3. **Calculation Traceability**: Analytical summaries map directly to original database keys and document metadata, avoiding untraceable aggregations.
4. **Calculated Rationale Logs**: Detailed deduction logs are saved to `ai_governance.financial_reasoning_logs` to preserve why specific multipliers was selected.
5. **System Verification Signatures**: Database modifications are locked via checksum hashes to verify data integrity and prevent unrecorded changes.

---

## 13. Financial Drift and Trend Observability Engine

The system continuously is monitoring operations against historical trend-lines to flag issues before they impact financial margins:

$$\Delta \text{Drift}_{k} = \frac{\sum_{t=1}^{N} \left( M_{k,t} - \overline{M}_{k, \text{historical}} \right)}{N \cdot \sigma_{k}}$$

Where $M_{k,t}$ is the observed metric score, $\overline{M}_{k}$ is the historical average, $N$ is the number of monitored periods, and $\sigma_{k}$ is the baseline variance standard deviation.

* **Changing Supplier Risk**: Logs gradual changes in suppliers' solvency ratings or emissions performance over time.
* **Energy Cost Trends**: Monitors gradual increases in utility consumption baseline rates.
* **Forecast Divergence**: Comapres actual realized costs against simulated pathway projections to highlight operational drift.

---

## 14. Performance, Optimization & Cloud Scalability Strategies

To support global enterprise deployments with minimal latency, the following performance strategies are applied:

1. **Bulk Database Actions**: Operational invoice loads are processed as bulk background operations via Azure Service Bus.
2. **Optimized Indexes**: Uses composite B-Tree indexes on tenant and facility ID keys to keep analytical queries performant.
3. **Materialized Analytics Views**: Consolidates complex multi-year strategic trends into optimized read-only tables to maintain dashboard performance during heavy use.
4. **Cached Calculations**: Re-indexing tasks verify text content hashes against `ai_governance.semantic_cache_registry` first, reusing existing vectors and avoiding unnecessary AI API costs.
