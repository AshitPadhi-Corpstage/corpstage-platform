# CorpStage Validation Workspace & Human Review System Architecture
## High-Security, Evidence-First Enterprise ESG & Financial Verification Backbone (v9.0.0-PROD)

This architectural specification defines the premium, production-ready blueprint, data structures, and front-to-back operational workflows for the **Validation Workspace and Human Review System** of the CorpStage Intelligence Platform.

In enterprise ESG and financial reporting, the primary operational bottleneck is not the raw speed of AI extraction, but rather the **rigor, auditability, transparency, and defensibility of the human-in-the-loop (HITL) verification process**. Corporate legal officers, CFOs, risk committees, and external statutory auditors (e.g., PwC, EY, Deloitte, KPMG) require a high-confidence, visual, split-screen cockpit where raw evidence is immediately searchable, verifiable, and trace-linked without operational friction.

This module acts as the system's "truth forge"—converting probabilistic model outputs (extractions) into audit-grade, deterministic enterprise truth, complete with a multi-level explainability record and historical snapshot state machine.

---

## 1. High-Level Ingestion, Invariance, & Human-in-the-Loop Governance Loop

The operational ingestion flow protects the core ledger of record from direct, uncontrolled, or unverified AI injections. It strictly separates **raw cognitive extractions** from **human verification states**, applying validation policies, audit locks, and multi-reviewer escalation levels prior to final storage.

```
       [ PROBABILITY-BASED COGNITIVE LLM EXTRACTIONS ]
                             |
                             v
       [ STAGE 1: ENTERPRISE AUTOMATED VALIDATION GATE ]
       - Checks extraction values against tenant-configured hard constraint rules.
       - Dispatches to confidence aggregator engine (OCR + Model + Trust Scores).
                             |
         +-------------------+-------------------+
         |                                       |
         v (Meets Auto-Approval Policies)        v (Fails Rules / Low Confidence Components)
[ INSTANT AUTO-APPROVE PIPELINE ]      [ DYNAMIC TARGET ROUTING DISTRIBUTOR ]
- Bypasses manual workspace view.     - Analyzes tenant extraction rules & materiality.
- Commits metric as "verified".        - Assigns priority weights (1 to 5) and SLAs.
- Resolves to physical Star Schema.    - Places task into matching Escalation Queue.
                                                 |
                                                 v
                             [ STAGE 2: ADAPTIVE SPLIT-SCREEN VERIFICATION COCKPIT ]
                             - Tailored layout profile (Auditor vs Finance vs Analyst view).
                             - Deep visual rendering of original document pages on the left.
                             - Data calibration inputs and explainability cards on the right.
                             - Coordinate-linked highlight overlays with text bounding boxes.
                                                 |
                                                 v
                             [ STAGE 3: EVIDENCE COLLABORATION & RESOLUTION ]
                             - Reviewers comment directly over PDF coordinate anchors.
                             - Side-by-side matching is opened for conflicting disclosure sources.
                             - Rationale justifications are logged to explain why a metric was modified.
                                                 |
                                                 v
                             [ STAGE 4: DETERMINISTIC VALIDATION & SHOT FREEZE ]
                             - Re-runs automated calculations and unit matching checks.
                             - Emits a point-in-time validation snapshot of exact client states.
                             - Moves task through multi-level approval stages (unanimous sign-offs).
                              |
                              v
       [ TRANSACTIONAL REGISTER OF ENTERPRISE TRUTH ] (Status = 'verified_locked')
```

---

## 2. Interactive Frontend Workspace & UX Flow

The interface is modeled after high-stakes financial operations centers rather than passive compliance forms. It is structured to maximize reviewer throughput and auditability via a responsive, split-screen desktop-first grid.

```
+-----------------------------------------------------------------------------------------------------------------------------------+
|  [BULK OPTION]  [WORK LIST]  [LAYOUT PROFILE: AUDITOR VIEW]  |  Rotterdam Smelting Cluster: Q4 Verification   |  SLA: 03h 14m   |
+-----------------------------------------------------------------------------------------------------------------------------------+
|  LEFT LAYER: VISUAL EVIDENCE CANVAS (PDF)                       |  RIGHT LAYER: DATA CALIBRATION DESK                             |
|                                                                 |                                                                 |
|   +---------------------------------------------------------+   |   +---------------------------------------------------------+   |
|   | Document: "Rotterdam_Mill_Invoice_2026.pdf"  [Page 12]  |   |   | METRIC ID: SCRD-E1-S2-ELEC-ROTTERDAM-2026               |   |
|   |                                                         |   |   | Taxonomy Domain: Scope 2 Electricity Purchases          |   |
|   | ....................................................... |   |   | Extracted Figure: [ 125,400.00 ] kWh                     |   |
|   | .. Active Processing consumption metrics for Q4: ...... |   |   |                                                         |   |
|   | .. Verified Usage: [ 125,400 kWh ]                     |   |   | *COMPOSITE TRUST INDEX: [ 91.2% / HIGH ]*               |   |
|   | ..                                                     |   |   |   |- OCR Accuracy: 98%  | LLM Confidence: 94%             |   |
|   | .. Highlight overlay anchor [X: 12.2, Y: 44.5]         |   |   |   |- Source Trust Factor: 95% (Audited Log)                 |   |
|   | .. [  Teal Highlight Overlay  ]                        |   |   |                                                         |   |
|   | ....................................................... |   |   | *COMPETING CANDIDATES DISCOVERED:*                      |   |
|   |                                                         |   |   | ( ) 122,800 kWh (Contract baseline - P3, Conf. 74%)     |   |
|   |   [ANNOTATION PIN #12] ---------------------------------|---|---> [COMMENT THREAD: Invoice value verified by analyst.]|   |
|   |   "Needs verification from operations." (CFO reviewed)  |   |   |                                                         |   |
|   |                                                         |   |   | *VALIDATION STATUS:* PASS (Outliers bounds checked)     |   |
|   |                                                         |   |   |                                                         |   |
|   |                                                         |   |   | *JUSTIFY MANUAL OVERRIDE (If editing raw extracted):*   |   |
|   |                                                         |   |   | [ Manual override due to OCR trailing comma error     ] |   |
|   |                                                         |   |   |                                                         |   |
|   |                                                         |   |   | [ REJECT / UNASSIGN ]       [ SUBMIT FOR COMPLIANCE APPV ]|   |
|   +---------------------------------------------------------+   |   +---------------------------------------------------------+   |
|                                                                 |                                                                 |
+-----------------------------------------------------------------------------------------------------------------------------------+
```

### End-to-End User Workspace Interactions:
1. **Adaptive Profile Mount**: Reviewer signs in. The application loads layout parameters mapped via `workspace_preferences`. An Auditor layout displays raw coordinate boxes, lineage details, and trust component bars, whereas a Finance display emphasizes financial exposure values, budget forecasts, and EBITDA impacts.
2. **Bulk Extraction Actions Panel**: Reviewers can execute broad filters (e.g., "all Scope 2 utility bills under 10k kWh with trust > 85%"), and batch-process them as "Bulk Approve," spawning background transactions in `workflow.bulk_validation_jobs`.
3. **Point-and-Trigger Navigation**: Selecting any extracted metric field triggers an execution event:
   ```typescript
   interface VisualNavigationEvent {
     documentId: string;
     pageNumber: number;
     highlightAnchor: {
       topPct: number;
       leftPct: number;
       widthPct: number;
       heightPct: number;
     };
     sourceLineageId: string;
   }
   ```
4. **Coordinate-Matched Highlighting**: The left-hand PDF viewer loads the active page, centers on the layout target, and highlights the corresponding bounding box overlay using high-contrast bounds.
5. **Direct Evidence Annotation**: Reviewers click on any image region inside the PDF canvas to pin feedback annotations. A popover opens, creating a coordinate-bound thread (`evidence_annotations`) for peer-to-peer discussion.
6. **Calibration Override**:
   - If an extraction contains typos, a reviewer edits the input field.
   - The user is prompted to submit a reason code and natural language text from `review_decision_explanations`, which is logged for compliance.
7. **Point-In-Time Snapshot Commit**: Approving a metric calls the server to generate an immutable state archive in `validation_snapshots`. It outputs a frozen representation of everything seen, referenced, and highlighted during validation, providing complete audit defensibility.

---

## 3. High-Performance PDF Rendering & Responsive Coordinate Overlays

To render massive disclosures (e.g., 600-page corporate sustainability binders or high-resolution vector blueprints) without causing browser page freezing, memory leaks, or rendering delays, the workspace employs a decoupled, canvas-based layout overlay pipeline.

### 3.1 PDF.js Asynchronous Lazy Rendering Strategy:
- **Incremental Byte Range Requests**: Stream PDF chunks on demand via HTTP Range requests. Pages are loaded, decompressed, and processed only when scrolled into view.
- **Bi-Layer Visual System**: 
  - **Bottom Layer (Render Canvas)**: PDF.js converts active page vectors to bitmaps directly inside a lightweight HTML5 `<canvas>` element.
  - **Top Layer (Responsive Highlight Overlay)**: A responsive SVG element with absolute coordinates matching the canvas bounds overlays highlighting blocks directly over text.
- **Viewport Eviction & Recycling**: Pages shifted out of view are evicted from browser memory, garbage collecting their underlying WebGL context paths and limiting CPU usage during long sessions.

### 3.2 Normalized Percentage Bounding Coordinates:
Absolute document pixel parameters (e.g., 300 DPI on letter formats) break when clients resize viewports, zoom canvas zones, or change layout widths. The platform resolves this by storing targets as normalized percentage vectors, calculated as:

$$\Delta_{\text{left}} = \left(\frac{x_{\text{min}}}{W_{\text{page}}}\right) \times 100\% \quad \Delta_{\text{top}} = \left(\frac{y_{\text{min}}}{H_{\text{page}}}\right) \times 100\%$$
$$\Delta_{\text{width}} = \left(\frac{x_{\text{max}} - x_{\text{min}}}{W_{\text{page}}}\right) \times 100\% \quad \Delta_{\text{height}} = \left(\frac{y_{\text{max}} - y_{\text{min}}}{H_{\text{page}}}\right) \times 100\%$$

```html
<!-- Container mapped dynamically under relative positioning boundaries -->
<div class="relative pdf-page-canvas-wrapper w-full select-none" id="pdf-page-container-p12">
  
  <!-- Primary Visual Layer -->
  <canvas id="page-canvas-p12" class="w-full h-auto block"></canvas>
  
  <!-- Interactive Annotation & Bounding Layer -->
  <svg class="absolute inset-0 w-full h-full pointer-events-auto" viewBox="0 0 100 100" preserveAspectRatio="none">
    
    <!-- Primary Highlight Target Mapped via Percentages -->
    <rect 
      x="12.20" y="44.50" width="23.30" height="5.10" 
      class="fill-teal-500/20 stroke-teal-500 stroke-[0.3] mix-blend-multiply transition-all duration-300 ease-out"
    />
    
    <!-- Interactive Collaboration Pin (Annotation Reference Point) -->
    <g class="cursor-pointer pointer-events-auto hover:scale-125 duration-200" transform="translate(12.20, 44.50)">
      <circle r="1" class="fill-rose-500 stroke-white stroke-[0.1]" />
      <text y="-1" class="font-sans text-[0.8px] fill-rose-600 font-bold text-center">Pin #12</text>
    </g>
    
  </svg>
</div>
```

---

## 4. Analytical Confidence Aggregation Engine

To replace basic model-reported probabilities with an objective, defensible trust assessment, the system applies a multi-dimensional **Confidence Aggregation Engine**:

### Mathematical Formulation:
The system computes an overall **Aggregated Trust Score ($T_{\text{composite}}$)** as a weighted linear combination of distinct confidence scores:

$$T_{\text{composite}} = w_{\text{ocr}} C_{\text{ocr}} + w_{\text{llm}} C_{\text{llm}} + w_{\text{source}} T_{\text{source}} \pm \delta_{\text{review}}$$

Where:
* $C_{\text{ocr}} \in [0,1]$: Mean character confidence calculated during text ingestion.
* $C_{\text{llm}} \in [0,1]$: Output confidence probability emitted by the extraction models.
* $T_{\text{source}} \in [0,1]$: Fixed trust multiplier assigned to the source document type (defined in `extraction_policy_registry`).
* $\delta_{\text{review}}$: Dynamic adjustment modifiers based on historic reviewer performance.

```
+-------------------------------------------------+
| ANALYTICAL TRUST PROFILE                        |
+-------------------------------------------------+
| [■■■■■■■■■■■■■■■■■■■■■■■]  91.2% / HIGH TRUST   |
|                                                 |
| - OCR Accuracy Score:        98.0%  (w: 0.20)   |
| - LLM Model Confidence:      94.0%  (w: 0.40)   |
| - Source Trust Coefficient:  95.0%  (w: 0.40)   |
| - Historical Reviewer adj:   +2.5%  (Tier 3 CFO)|
+-------------------------------------------------+
```

If $T_{\text{composite}}$ falls below configured enterprise rules, the system halts automatic processing, logs component weights to `validation_confidence_components`, and routes the extraction to an active escalation queue.

---

## 5. Structured Review & Resolution State Machine

Tasks move through a deterministic state machine to enforce governance and track operational SLA timelines:

```
        [ STATE: UNASSIGNED ]
                  |
                  v  (Claim / Assign Work Task)
        [ STATE: IN_CALIBRATION ]
                  |
        +---------+---------+
        |                   |
        v (Modify & Apply)  v (Flag / Conflict Raised)
[ STATE: CORRECTED ]     [ STATE: CONFLICT_RESOLVING ]
        |                   |
        v (Run Rules)       v (Select Trusted Source)
[ STATE: RULE_CLEARED ]     [ STATE: TRUST_ALIGNED ]
        |                   |
        +---------+---------+
                  |
                  v (Submit Stage Sign-off)
        [ STATE: MULTI_STAGE_APPROVAL ]
                  |
                  v (All Stage Locks Signed)
        [ STATE: VERIFIED_LOCKED ] (Ledger updated; immutable seal applied)
                  v (SLA Breach / Senior Challenge)
        [ STATE: ESCALATED_TIER_X ] (Routes to senior review queues)
```

### Multi-Tiered Escalate Routing System & SLAs:
* **Tier 1: Junior Operations Analyst**: Handles document formatting and minor warning adjustments. SLA: `48 hours`.
* **Tier 2: ESG Compliance Officer**: Handles global audit alignment and materiality issues. SLA: `24 hours`.
* **Tier 3: Corporate CFO / Finance Lead**: Manages material EBITDA valuations, fuel rates, or high-variance metrics. SLA: `12 hours`.
* **Tier 4: Statutory General Auditor**: Reviews compliance validations and signs off on pre-submission regulatory locks.

---

## 6. Complete PostgreSQL Schema DDL Specification (v9.0.0-PROD)

This Schema isolates transactional structures across five logical namespaces, enforces data integrity constraints, supports bitemporal traceability, maintains deep simulation indices, and applies Row-Level Security (RLS) policies.

```sql
-- CORPSTAGE ENTERPRISE HIGH-INTEGRITY HUMAN VERIFICATION CORE (v9.0.0-PROD)
-- Target: PostgreSQL 16+ with Row-Level Security Enforcements

CREATE SCHEMA IF NOT EXISTS reference;
CREATE SCHEMA IF NOT EXISTS ontology;
CREATE SCHEMA IF NOT EXISTS hierarchy;
CREATE SCHEMA IF NOT EXISTS evidence;
CREATE SCHEMA IF NOT EXISTS ai_governance;
CREATE SCHEMA IF NOT EXISTS transactional;
CREATE SCHEMA IF NOT EXISTS workflow;

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ==============================================================================
-- 1. BASE REGISTRIES & AUDIT REVIEWERS
-- ==============================================================================

CREATE TABLE IF NOT EXISTS workflow.validation_reviewers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID UNIQUE NOT NULL,                     -- Main security identifier
    full_name VARCHAR(255) NOT NULL,
    organization_role VARCHAR(150) NOT NULL,          -- e.g., 'Senior ESG Lead', 'Financial Director'
    verification_tier INT DEFAULT 1 NOT NULL CHECK (verification_tier BETWEEN 1 AND 4), -- Escalation levels (1-4)
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS workflow.validation_reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    
    raw_metric_id UUID REFERENCES ai_governance.raw_extracted_metrics(id) ON DELETE CASCADE,
    derived_calculation_id UUID REFERENCES transactional.derived_calculations(id) ON DELETE CASCADE,
    
    review_status VARCHAR(50) DEFAULT 'unassigned' NOT NULL CHECK (review_status IN ('unassigned', 'assigned', 'in_progress', 'correction_logged', 'escalated', 'approved_locked', 'rejected')),
    current_tier_assigned INT DEFAULT 1 NOT NULL CHECK (current_tier_assigned BETWEEN 1 AND 4),
    priority_weight INT DEFAULT 3 NOT NULL CHECK (priority_weight BETWEEN 1 AND 5),
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS workflow.reviewer_assignments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    review_id UUID NOT NULL REFERENCES workflow.validation_reviews(id) ON DELETE CASCADE,
    reviewer_id UUID NOT NULL REFERENCES workflow.validation_reviewers(id) ON DELETE RESTRICT,
    
    assignment_status VARCHAR(50) DEFAULT 'active' NOT NULL CHECK (assignment_status IN ('active', 'completed', 'reassigned_escalated', 'canceled')),
    assigned_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    due_at TIMESTAMP WITH TIME ZONE NOT NULL,       -- SLA window threshold
    completed_at TIMESTAMP WITH TIME ZONE,
    
    CONSTRAINT unique_active_reviewer_assignment UNIQUE (review_id, reviewer_id) WHERE (assignment_status = 'active')
);

-- ==============================================================================
-- 2. DYNAMIC WORKFLOW ROUTING STAGES
-- ==============================================================================

CREATE TABLE IF NOT EXISTS workflow.approval_workflows (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    workflow_name VARCHAR(150) NOT NULL,            -- e.g., 'ROTTERDAM_EMERG_DIESEL_SIGN_OFF'
    target_ontology_code VARCHAR(100),               -- Links to ontology definitions
    is_conditional BOOLEAN DEFAULT FALSE NOT NULL,
    conditions_definition JSONB DEFAULT '{}'::JSONB NOT NULL, -- e.g., {"min_value_threshold": 10000.0}
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    created_by UUID NOT NULL
);

CREATE TABLE IF NOT EXISTS workflow.approval_stages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    workflow_id UUID NOT NULL REFERENCES workflow.approval_workflows(id) ON DELETE CASCADE,
    stage_sequence_order INT NOT NULL,              -- Ordering index (e.g., 1, 2, 3)
    stage_label VARCHAR(150) NOT NULL,              -- e.g., 'Stage 1: Internal Analyst Audit'
    required_reviewer_tier INT NOT NULL CHECK (required_reviewer_tier BETWEEN 1 AND 4),
    require_unanimous_approval BOOLEAN DEFAULT FALSE NOT NULL, -- Unanimous sign-off option
    
    sla_duration_hours INT DEFAULT 48 NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS workflow.escalation_workflows (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    rule_name VARCHAR(150) NOT NULL,                -- e.g. 'OUTLIER_FINANCE_ESCALATE_RULE'
    trigger_type VARCHAR(50) NOT NULL CHECK (trigger_type IN ('LOW_CONFIDENCE', 'OUTLIER_VARIANCE', 'SLA_VIOLATION_EXPIRY', 'MANDATORY_FIELD_MISSING')),
    target_escalation_tier INT NOT NULL CHECK (target_escalation_tier BETWEEN 2 AND 4),
    
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS workflow.escalation_events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    escalation_workflow_id UUID REFERENCES workflow.escalation_workflows(id) ON DELETE SET NULL,
    review_id UUID NOT NULL REFERENCES workflow.validation_reviews(id) ON DELETE CASCADE,
    
    triggered_by_reviewer_id UUID REFERENCES workflow.validation_reviewers(id) ON DELETE SET NULL,
    details_payload TEXT NOT NULL,                  -- Rationale metadata why step triggered
    source_escalation_tier INT NOT NULL,
    target_escalation_tier INT NOT NULL,
    is_resolved BOOLEAN DEFAULT FALSE NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    resolved_at TIMESTAMP WITH TIME ZONE,
    resolved_by_reviewer_id UUID REFERENCES workflow.validation_reviewers(id)
);

-- ==============================================================================
-- 3. REVIEW DECISION EXPLAINABILITY & RATIONALE REGISTRY
-- ==============================================================================

CREATE TABLE IF NOT EXISTS workflow.reviewer_rationale_registry (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    rationale_keyword VARCHAR(100) UNIQUE NOT NULL,  -- e.g. 'OCR_TRUNCATION_CORRECTION'
    standard_description TEXT NOT NULL,
    impact_level VARCHAR(50) DEFAULT 'LOW' NOT NULL, -- LOW, MEDIUM, CRITICAL
    created_by UUID NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS workflow.review_decision_explanations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    review_id UUID NOT NULL REFERENCES workflow.validation_reviews(id) ON DELETE CASCADE,
    reviewer_id UUID NOT NULL REFERENCES workflow.validation_reviewers(id) ON DELETE RESTRICT,
    
    decision_type VARCHAR(50) NOT NULL CHECK (decision_type IN ('APPROVE_ORIGINAL', 'OVERRIDE_CORRECTED', 'REJECT_DISCARDED', 'ESCALATED')),
    rationale_keyword_id UUID REFERENCES workflow.reviewer_rationale_registry(id) ON DELETE SET NULL,
    custom_explanation TEXT NOT NULL,              -- Natural-language justification required
    evidence_proof_quote TEXT,                       -- Verbatim text quote supporting adjustment
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS workflow.override_justifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    explanation_id UUID NOT NULL REFERENCES workflow.review_decision_explanations(id) ON DELETE CASCADE,
    
    original_extracted_value VARCHAR(255) NOT NULL,
    corrected_input_value VARCHAR(255) NOT NULL,
    variance_ratio NUMERIC(10,4),                   -- delta size percentage
    business_consequence TEXT,                      -- EBITDA or baseline filing impacts
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 4. VALIDATION CONFIDENCE AGGREGATION ENGINE
-- ==============================================================================

CREATE TABLE IF NOT EXISTS workflow.aggregated_validation_scores (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    review_id UUID NOT NULL REFERENCES workflow.validation_reviews(id) ON DELETE CASCADE,
    
    composite_trust_score NUMERIC(5,4) NOT NULL,    -- Final weighted percentage (0.0000 to 1.0000)
    trust_tier VARCHAR(20) NOT NULL CHECK (trust_tier IN ('CRITICAL_ALERT', 'LOW', 'MEDIUM', 'HIGH')),
    is_alert_triggered BOOLEAN DEFAULT FALSE NOT NULL,
    
    computed_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS workflow.validation_confidence_components (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    score_id UUID NOT NULL REFERENCES workflow.aggregated_validation_scores(id) ON DELETE CASCADE,
    
    ocr_confidence_value NUMERIC(4,3) NOT NULL,
    model_extraction_confidence NUMERIC(4,3) NOT NULL,
    source_trust_coefficient NUMERIC(4,3) NOT NULL,  -- Standard weight of document type
    component_weight_allocation JSONB NOT NULL,    -- Maps exact formula offsets: {"ocr":0.20, "model":0.40}
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS workflow.reviewer_confidence_adjustments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    score_id UUID NOT NULL REFERENCES workflow.aggregated_validation_scores(id) ON DELETE CASCADE,
    reviewer_id UUID NOT NULL REFERENCES workflow.validation_reviewers(id) ON DELETE RESTRICT,
    
    historical_calibration_factor NUMERIC(4,3) NOT NULL, -- Dynamic user weight adjustment e.g. +0.025
    justification_basis TEXT NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 5. IMMUTABLE SYSTEM SNAPSHOT VERSIONING
-- ==============================================================================

CREATE TABLE IF NOT EXISTS workflow.validation_snapshots (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    review_id UUID NOT NULL REFERENCES workflow.validation_reviews(id) ON DELETE CASCADE,
    snapshot_epoch_version INT NOT NULL,            -- Incrementing revision counter
    
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    snapshot_payload JSONB NOT NULL,               -- Capture of coordinates text and metadata
    created_reviewer_id UUID NOT NULL REFERENCES workflow.validation_reviewers(id),
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_review_snapshot_version UNIQUE (review_id, snapshot_epoch_version)
);

CREATE TABLE IF NOT EXISTS workflow.snapshot_lineage (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    active_snapshot_id UUID NOT NULL REFERENCES workflow.validation_snapshots(id) ON DELETE CASCADE,
    superseded_snapshot_id UUID REFERENCES workflow.validation_snapshots(id) ON DELETE SET NULL,
    
    transition_trigger_event VARCHAR(150) NOT NULL,-- e.g., 'MANUAL_CALIBRATION_OVERRIDE'
    changed_keys JSONB NOT NULL,                    -- ["normalized_value", "review_status"]
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS workflow.validation_state_archives (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    snapshot_id UUID NOT NULL REFERENCES workflow.validation_snapshots(id) ON DELETE CASCADE,
    archived_metrics_json JSONB NOT NULL,           -- Frozen evaluation metrics block
    hash_checksum CHAR(64) NOT NULL,                -- SHA256 validation lock of payload
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 6. INTERACTIVE EVIDENCE ANNOTATION LAYER
-- ==============================================================================

CREATE TABLE IF NOT EXISTS workflow.evidence_annotations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    document_id UUID NOT NULL,                       -- Mapped reference document
    page_number INT NOT NULL,
    
    -- Absolute Coordinate Anchors
    anchor_x_pct NUMERIC(5,2) NOT NULL,
    anchor_y_pct NUMERIC(5,2) NOT NULL,
    anchor_width_pct NUMERIC(5,2),
    anchor_height_pct NUMERIC(5,2),
    
    created_reviewer_id UUID NOT NULL REFERENCES workflow.validation_reviewers(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS workflow.annotation_threads (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    annotation_id UUID NOT NULL REFERENCES workflow.evidence_annotations(id) ON DELETE CASCADE,
    reviewer_id UUID NOT NULL REFERENCES workflow.validation_reviewers(id) ON DELETE RESTRICT,
    
    message_text TEXT NOT NULL,
    resolved_at TIMESTAMP WITH TIME ZONE,
    resolved_by_reviewer_id UUID REFERENCES workflow.validation_reviewers(id),
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS workflow.annotation_references (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    annotation_id UUID NOT NULL REFERENCES workflow.evidence_annotations(id) ON DELETE CASCADE,
    
    referenced_raw_metric_id UUID REFERENCES ai_governance.raw_extracted_metrics(id) ON DELETE CASCADE,
    correlation_reason_tag VARCHAR(100) NOT NULL,    -- e.g. 'OCR_READABILITY_CHALLENGE', 'COMPLIANCE_DISCREPANCY'
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 7. WORKSPACE USER PERSONALIZATION
-- ==============================================================================

CREATE TABLE IF NOT EXISTS workflow.reviewer_layout_profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    profile_name VARCHAR(100) UNIQUE NOT NULL,      -- e.g. 'LEAD_AUDITOR', 'OPERATIONS_ANALYST'
    default_left_panel_type VARCHAR(50) NOT NULL,   -- e.g. 'PDF_VIEWER', 'LINEAGE_MAP'
    default_right_panel_type VARCHAR(50) NOT NULL,  -- e.g. 'CALIBRATION_METRIC', 'EBITDA_IMPACT'
    layout_theme VARCHAR(50) DEFAULT 'modern_light',
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS workflow.workspace_preferences (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    reviewer_id UUID UNIQUE NOT NULL REFERENCES workflow.validation_reviewers(id) ON DELETE CASCADE,
    layout_profile_id UUID NOT NULL REFERENCES workflow.reviewer_layout_profiles(id) ON DELETE RESTRICT,
    
    saved_dashboard_filters JSONB DEFAULT '{}'::JSONB NOT NULL, -- e.g. {"region": "EU", "trust": "LOW"}
    active_pdf_zoom_pct INT DEFAULT 100 NOT NULL,
    enable_instant_highlighter BOOLEAN DEFAULT TRUE NOT NULL,
    
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS workflow.personalized_validation_views (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    reviewer_id UUID NOT NULL REFERENCES workflow.validation_reviewers(id) ON DELETE CASCADE,
    custom_view_name VARCHAR(150) NOT NULL,
    view_query_definition JSONB NOT NULL,          -- Saved query criteria structure
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_reviewer_view_name UNIQUE (reviewer_id, custom_view_name)
);

-- ==============================================================================
-- 8. ENTERPRISE BULK VALIDATION JOBS
-- ==============================================================================

CREATE TABLE IF NOT EXISTS workflow.bulk_validation_jobs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    triggered_reviewer_id UUID NOT NULL REFERENCES workflow.validation_reviewers(id) ON DELETE RESTRICT,
    
    job_status VARCHAR(50) DEFAULT 'staged' NOT NULL CHECK (job_status IN ('staged', 'executing', 'completed_success', 'failed')),
    action_type VARCHAR(50) NOT NULL CHECK (action_type IN ('BULK_APPROVE', 'BULK_REJECT', 'BULK_ESCALATE', 'BULK_REASSIGN')),
    filters_applied JSONB NOT NULL,                 -- Capture bounds: {"taxonomy_code": "Scope-2-Elec", "value_limit": 10000}
    
    total_records_impacted INT DEFAULT 0 NOT NULL,
    processed_records_count INT DEFAULT 0 NOT NULL,
    failed_records_count INT DEFAULT 0 NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    completed_at TIMESTAMP WITH TIME ZONE
);

CREATE TABLE IF NOT EXISTS workflow.bulk_review_actions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    bulk_job_id UUID NOT NULL REFERENCES workflow.bulk_validation_jobs(id) ON DELETE CASCADE,
    review_id UUID NOT NULL REFERENCES workflow.validation_reviews(id) ON DELETE CASCADE,
    
    execution_status VARCHAR(50) DEFAULT 'queued' NOT NULL CHECK (execution_status IN ('queued', 'verified_applied', 'skipped_validation_error', 'unhandled_exception')),
    error_message_payload TEXT,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS workflow.bulk_assignment_workflows (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    bulk_job_id UUID NOT NULL REFERENCES workflow.bulk_validation_jobs(id) ON DELETE CASCADE,
    target_reviewer_id UUID NOT NULL REFERENCES workflow.validation_reviewers(id) ON DELETE RESTRICT,
    override_due_duration INT DEFAULT 48 NOT NULL,  -- Override default SLA offsets
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 9. REVIEWER PERFORMANCE ANALYTICS
-- ==============================================================================

CREATE TABLE IF NOT EXISTS workflow.reviewer_performance_metrics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    reviewer_id UUID NOT NULL REFERENCES workflow.validation_reviewers(id) ON DELETE CASCADE,
    evaluation_month DATE NOT NULL,
    
    total_claims_completed INT DEFAULT 0 NOT NULL,
    avg_latency_seconds_per_metric INT NOT NULL,     -- Claim-to-complete duration
    sla_breach_rate_pct NUMERIC(5,4) NOT NULL,
    override_frequency_pct NUMERIC(5,4) NOT NULL,   -- Rate of modifying original AI values
    escalation_frequency_pct NUMERIC(5,4) NOT NULL,
    
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_monthly_reviewer_stats UNIQUE (reviewer_id, evaluation_month)
);

CREATE TABLE IF NOT EXISTS workflow.reviewer_activity_statistics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    reviewer_id UUID NOT NULL REFERENCES workflow.validation_reviewers(id) ON DELETE CASCADE,
    logged_date DATE NOT NULL,
    
    active_seconds_count INT DEFAULT 0 NOT NULL,    -- Tracking interactive browser canvas focus time
    total_view_rendered_count INT DEFAULT 0 NOT NULL,
    total_comments_written_count INT DEFAULT 0 NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_daily_reviewer_activity UNIQUE (reviewer_id, logged_date)
);

CREATE TABLE IF NOT EXISTS workflow.reviewer_accuracy_trends (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    reviewer_id UUID NOT NULL REFERENCES workflow.validation_reviewers(id) ON DELETE CASCADE,
    observed_date DATE NOT NULL,
    
    precision_consensus_rating NUMERIC(4,3) NOT NULL,-- Rating based on downstream auditor audit alignments
    subsequent_audit_rejections_count INT DEFAULT 0 NOT NULL, -- Core error rate count
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_daily_accuracy_trend UNIQUE (reviewer_id, observed_date)
);

-- ==============================================================================
-- 10. COLLABORATION THREADS & TRUST RESOLUTION
-- ==============================================================================

CREATE TABLE IF NOT EXISTS workflow.validation_comments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    review_id UUID NOT NULL REFERENCES workflow.validation_reviews(id) ON DELETE CASCADE,
    parent_comment_id UUID REFERENCES workflow.validation_comments(id) ON DELETE RESTRICT,
    
    author_id UUID NOT NULL REFERENCES workflow.validation_reviewers(id) ON DELETE RESTRICT,
    comment_text TEXT NOT NULL,
    is_resolved BOOLEAN DEFAULT FALSE NOT NULL,
    resolved_at TIMESTAMP WITH TIME ZONE,
    resolved_by UUID REFERENCES workflow.validation_reviewers(id),
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS workflow.conflict_resolution_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    review_id UUID NOT NULL REFERENCES workflow.validation_reviews(id) ON DELETE CASCADE,
    
    primary_metric_id UUID REFERENCES ai_governance.raw_extracted_metrics(id) ON DELETE SET NULL,
    competing_metric_id UUID REFERENCES ai_governance.raw_extracted_metrics(id) ON DELETE SET NULL,
    
    selected_metric_id UUID NOT NULL REFERENCES ai_governance.raw_extracted_metrics(id) ON DELETE RESTRICT,
    override_reason_code VARCHAR(100) NOT NULL,     -- e.g. 'TRUST_SCORE_DECISIVE', 'MANUAL_INVOICE_PROVENANCE_CONFIRMED'
    resolution_rationale TEXT NOT NULL,
    
    resolved_by_reviewer_id UUID NOT NULL REFERENCES workflow.validation_reviewers(id) ON DELETE RESTRICT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS evidence.evidence_render_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    reviewer_id UUID NOT NULL REFERENCES workflow.validation_reviewers(id) ON DELETE RESTRICT,
    document_id UUID NOT NULL,
    
    render_status VARCHAR(50) DEFAULT 'initiated' NOT NULL CHECK (render_status IN ('initiated', 'rendering', 'active_view', 'inactive_closed')),
    active_page_viewed INT DEFAULT 1 NOT NULL,
    metrics_highlighted_count INT DEFAULT 0 NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    last_action_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS workflow.validation_audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    review_id UUID REFERENCES workflow.validation_reviews(id) ON DELETE SET NULL,
    reviewer_id UUID REFERENCES workflow.validation_reviewers(id) ON DELETE SET NULL,
    
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    action_type VARCHAR(100) NOT NULL,             -- e.g. 'WORKFLOW_CLAIMED', 'METRIC_VERIFIED_HIL', 'COMMENT_RESOLVED'
    original_state_snapshot JSONB,
    resulting_state_snapshot JSONB,
    
    reviewer_ip VARCHAR(45) NOT NULL,
    user_agent TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS workflow.validation_metrics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    evaluation_date DATE NOT NULL,
    
    avg_reviewer_duration_ms INT NOT NULL,
    total_metrics_approved INT NOT NULL,
    total_metrics_corrected INT NOT NULL,
    escalation_rate_pct NUMERIC(5,4) NOT NULL,
    sla_compliance_rate_pct NUMERIC(5,4) NOT NULL,
    
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_daily_validation_metrics UNIQUE (tenant_id, evaluation_date)
);

-- ==============================================================================
-- COMPOSITE INDEXES FOR HIGH-THROUGHPUT RETRIEVAL
-- ==============================================================================

CREATE INDEX idx_validation_reviews_status ON workflow.validation_reviews(tenant_id, review_status);
CREATE INDEX idx_reviewer_assignments_active ON workflow.reviewer_assignments(reviewer_id, assignment_status) WHERE (assignment_status = 'active');
CREATE INDEX idx_approval_stages_sequence ON workflow.approval_stages(workflow_id, stage_sequence_order);
CREATE INDEX idx_escalation_events_unresolved ON workflow.escalation_events(tenant_id, is_resolved) WHERE (is_resolved = FALSE);
CREATE INDEX idx_validation_comments_parent ON workflow.validation_comments(review_id, parent_comment_id);
CREATE INDEX idx_conflict_resolution_reviews ON workflow.conflict_resolution_records(review_id);
CREATE INDEX idx_audit_logs_workflow ON workflow.validation_audit_logs(review_id, timestamp);
CREATE INDEX idx_validation_snapshots_epoch ON workflow.validation_snapshots(review_id, snapshot_epoch_version);
CREATE INDEX idx_evidence_annotations_loc ON workflow.evidence_annotations(document_id, page_number);
CREATE INDEX idx_bulk_actions_lookup ON workflow.bulk_review_actions(bulk_job_id, execution_status);
CREATE INDEX idx_reviewer_metrics_month ON workflow.reviewer_performance_metrics(reviewer_id, evaluation_month);
CREATE INDEX idx_aggregated_scores_review ON workflow.aggregated_validation_scores(review_id);
```

---

## 7. Row-Level Security & Multi-Tenant Isolation Policies

To ensure complete tenant boundary isolation (preventing junior compliance staff at `Marseille Steel Mills` from accessing comments or annotations logged by senior auditors at `Rotterdam Refinery cluster`), PostgreSQL Row-Level Security rules are enforced at the transactional database connection level:

```sql
-- Enable Row Level Security globally on structural review domains
ALTER TABLE workflow.validation_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE workflow.reviewer_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE workflow.approval_workflows ENABLE ROW LEVEL SECURITY;
ALTER TABLE workflow.escalation_workflows ENABLE ROW LEVEL SECURITY;
ALTER TABLE workflow.escalation_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE workflow.reviewer_rationale_registry ENABLE ROW LEVEL SECURITY;
ALTER TABLE workflow.review_decision_explanations ENABLE ROW LEVEL SECURITY;
ALTER TABLE workflow.aggregated_validation_scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE workflow.validation_snapshots ENABLE ROW LEVEL SECURITY;
ALTER TABLE workflow.evidence_annotations ENABLE ROW LEVEL SECURITY;
ALTER TABLE workflow.validation_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE workflow.conflict_resolution_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE evidence.evidence_render_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE workflow.bulk_validation_jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE workflow.validation_audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE workflow.validation_metrics ENABLE ROW LEVEL SECURITY;

-- Creating standard RLS mapping queries to current session variables
CREATE POLICY isolation_validation_reviews ON workflow.validation_reviews
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY isolation_reviewer_assignments ON workflow.reviewer_assignments
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY isolation_escalation_events ON workflow.escalation_events
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY isolation_review_decision_explanations ON workflow.review_decision_explanations
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY isolation_validation_snapshots ON workflow.validation_snapshots
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY isolation_evidence_annotations ON workflow.evidence_annotations
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY isolation_validation_comments ON workflow.validation_comments
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY isolation_conflict_resolution ON workflow.conflict_resolution_records
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY isolation_render_sessions ON evidence.evidence_render_sessions
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);

CREATE POLICY isolation_bulk_validation_jobs ON workflow.bulk_validation_jobs
    FOR ALL USING (tenant_id = NULLIF(current_setting('app.current_tenant_uuid', true), '')::UUID);
```

---

## 8. High-Throughput Bulk Validation Execution Model

Under high data ingestion volumes (e.g., quarterly ESG submissions containing thousands of utility statement disclosures), clicking "Approve" individually on every metric causes interface fatigue and operational delays. The platform resolves this with an asynchronous **Bulk Action Execution Loop**:

```
 [ CLICK: VERIFY & APPROVE 500 RECORDS ] 
                   |
                   v
  [ INITIATE JOB IN WORKFLOW SCHEMA ]
  - Writes standard context to `workflow.bulk_validation_jobs`.
  - Dispatches matching item IDs to a dedicated worker thread via Azure Service Bus.
                   |
                   v
  [ ASYNC TASK WORKER ENGINE ]
  - Loops of target metrics in batch limits.
  - Generates immutable snapshot archives sequentially inside transactional boundaries.
  - If a rule check fails (e.g., outlier bounds triggered), the metric is skipped and logged.
                   |
                   v
  [ COMPLETED BATCH NOTIFICATION ]
  - Updates total success totals in `workflow.bulk_review_actions`.
  - Emits real-time web socket events to clear processed cards on the client UI.
```

---

## 9. Performance Optimization, Observability, & Scalability Guidelines

To guarantee high canvas zoom speeds, sub-second coordinate lookups, and immediate tabular navigation across large document pools, the validation cockpit utilizes three core optimizations:

1. **Pre-Computed PDF Character Map Indexes**: Layout bounding positions are parsed once during OCR ingestion and stored as a static percentage matrix within DB metadata fields. Highlight layers read these percentage values directly to bypass coordinate re-computations on client window re-sizes.
2. **Denormalized Snapshot Compression**: Instead of executing intensive database joins across several tables to reconstruct audit histories, each incremental validation run writes a complete JSON string of current values to `validation_snapshots`. Replaying historical states requires only loading a single JSON object.
3. **Partitioned Ledger Updates**: Validating or saving values does not lock relational tables. Instead, state confirmation is posted as an asynchronous message to Azure Service Bus. A background processing thread handles fact-table updates at scheduled intervals, keeping online transactional operations latency-free.
