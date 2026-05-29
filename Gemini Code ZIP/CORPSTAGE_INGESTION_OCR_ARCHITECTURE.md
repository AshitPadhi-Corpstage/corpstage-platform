# CorpStage Document Ingestion & OCR Processing Architecture
## Foundational Multi-Tenant Ingestion Pipeline & Layout OCR Grid (v4.0.0-PROD)

This document specifies the technical design, PostgreSQL DDL schemas, storage hierarchy, worker orchestration models, and visual coordinate normalizations for the **Document Ingestion and OCR Processing** module of the CorpStage Platform.

This module acts as the entrance gate for all corporate files. It handles the parsing, structuring, and grounding of evidence prior to downstream ESG metric extraction or Large Language Model reasoning.

---

## 1. Overall Ingestion Architecture

The ingestion pipeline is designed as an asynchronous, non-blocking, multi-tenant gateway that decouples short-lived synchronous user actions from heavy layout-aware OCR tasks.

```
+-------------------------------------------------------------------------------------------------+
|                                    NEXT.JS WEB PORTAL CLIENT                                    |
|  - Resumable Chunked Ingest Engine   - Upload Tracker Interface   - Split-Screen Canvas Viewer  |
+-------------------------------------------------------------------------------------------------+
                                                |
                                                | HTTP multipart/upload
                                                v
+-------------------------------------------------------------------------------------------------+
|                                  FASTAPI APPLICATION SECURITY GATE                              |
|  - File Size Enforcer (<150MB)      - MIME Type Whitelister       - Hash Duplicate Restrictor   |
+-------------------------------------------------------------------------------------------------+
        |                                                                           |
        | 1. Stream File Bytes & Commit SHA Hash                                    | 2. Sync Metadata Write
        v                                                                           v
+------------------------+                                                 +----------------------+
| IMMUTABLE BLOB VAULT   |                                                 | RELATIONAL METADATA  |
| Azure Blob Storage     |                                                 | PostgreSQL DB Core   |
| Tenant Private Bags    |                                                 | (RLS Secured)        |
+------------------------+                                                 +----------------------+
        |                                                                           |
        | 3. Trigger Message Post                                                   | 4. Fetch Details
        v                                                                           v
+-------------------------------------------------------------------------------------------------+
|                                  AZURE SERVICE BUS WORKER BUS                                   |
|  - Queue Name: 'corpstage-pdf-ocr-inbound'                                                      |
+-------------------------------------------------------------------------------------------------+
                                                |
                                                | 5. Process Dispatch (Event Consumer)
                                                v
+-------------------------------------------------------------------------------------------------+
|                             AZURE DOCUMENT INTELLIGENCE WORKER (OCR)                            |
|  - Reads original file bytes from Blob storage.                                                 |
|  - Submits to Document Intelligence Layout API model.                                           |
|  - Streams bounding box locations, tables, and raw paragraphs.                                  |
+-------------------------------------------------------------------------------------------------+
                                                |
                                                | 6. Structure & Output Generation
                                                v
+-------------------------------------------------------------------------------------------------+
|                                    CHUNKING & GEOMETRY STAGE                                    |
|  - Normalizes pixel bounds to Percentage Coordinates (% relative to Page Width/Height).        |
|  - Builds paragraph-level and table-aware document chunks.                                      |
|  - Commits records to 'evidence' schemas in PostgreSQL.                                         |
+-------------------------------------------------------------------------------------------------+
```

---

## 2. Frontend Upload UX Flow

To ensure high corporate reliability and user satisfaction, the Next.js upload suite utilizes a **progressive three-tier validation experience**:

1. **Client-Side Verification**: 
   - Interactive drag-and-drop region accepts files (`.pdf`, `.xlsx`, `.docx`, images).
   - Instant Client-side format verification (MIME checks) and file size checks (limits uploads to `150MB` for standard workspace users, blocks unsupported file types instantly).
2. **Resumable / Slice Parsing Payload**:
   - Files larger than `10MB` are sliced into standard `2MB` chunks using the browser's FileReader API, allowing secure transmission across fragile network connections.
   - Live visual feedback gauges tracking transmission progress, transfer speed, and estimated time to completion.
3. **Onboarding Tracking Canvas**:
   - Upon upload completion, the system transitions from "Uploading" to "Processing Background Tasks" (OCR, Layout Mapping, Chunking) with an interactive progression checklist.
   - Supports a retry hook if a batch or document failure is identified.

---

## 3. Azure Blob Storage Organization

To satisfy strict financial compliance and geographical privacy rules (such as European GDRP boundaries), files are segmented in the Azure Gen2 storage system using custom tenants and access definitions:

```
[Azure Blob Root Container: corpstage-records]
   |
   +---> [tenant_slug: rotterdam-smelting-group]
   |            |
   |            +---> [security_tier: high-confidentiality-audited]
   |            |            |
   |            |            +---> [year: 2026]
   |            |                     |
   |            |                     +---> [SHA256].pdf (Original Document Copy)
   |            |                     +---> [SHA256]_ocr_snapshot.json (Azure Layout Data)
   |            |
   |            +---> [security_tier: supplier-indirect-activities]
   |                         |
   |                         +---> [SHA256].xlsx
   |
   +---> [tenant_slug: antwerp-chemical-holding]
                |
                +---> [security_tier: standard-disclosures]
```

- **Encryption Context**: Every tenant directory is cryptographically sealed using Customer-Managed Keys (CMK) configured via Azure Key Vault.
- **WORM Retention (Immutable Holds)**: Records marked as "Audited" are tagged with Azure Immutable Storage policies, making it impossible to delete or modify files, even by administrators, for a specified compliance term (e.g., 7 years).

---

## 4. Complete PostgreSQL DDL Schema Specification

The relational persistence layers inside the Modular Monolith use a dedicated **`evidence`** schema to isolate ingestion, chunking, coordinates tracking, and processing telemetry.

```sql
-- CORPSTAGE ENTERPRISE INGESTION & DOCUMENT SCHEMA (v4.0.0-PROD)
-- Target Workspace: PostgreSQL 16+ (Tenant Isolation / Row-Level Security Enabled)

CREATE SCHEMA IF NOT EXISTS evidence;

-- 1. Upload Sessions - Tracks user upload actions
CREATE TABLE evidence.upload_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,                        -- Bound to hierarchy.tenants(id)
    user_id UUID NOT NULL,                          -- Initiating user ID
    session_status VARCHAR(50) DEFAULT 'initiated' NOT NULL CHECK (session_status IN ('initiated', 'uploading', 'completed', 'failed')),
    total_files_count INT DEFAULT 1 NOT NULL,
    bytes_uploaded INT DEFAULT 0 NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- 2. Processing Batches - Groups multiple documents uploaded together for parallel execution
CREATE TABLE evidence.processing_batches (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    session_id UUID REFERENCES evidence.upload_sessions(id) ON DELETE SET NULL,
    batch_status VARCHAR(50) DEFAULT 'unprocessed' NOT NULL CHECK (batch_status IN ('unprocessed', 'processing', 'completed', 'partial_failures', 'failed')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- 3. Uploaded Documents - Primary logical records tracking files in storage
CREATE TABLE evidence.uploaded_documents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    batch_id UUID REFERENCES evidence.processing_batches(id) ON DELETE SET NULL,
    
    file_name VARCHAR(512) NOT NULL,
    file_extension VARCHAR(10) NOT NULL,
    file_mime_type VARCHAR(100) NOT NULL,
    file_size_bytes BIGINT NOT NULL,
    
    -- Evidence Integrity Parameters
    sha256_hash CHAR(64) UNIQUE NOT NULL,           -- Duplicate prevention fingerprint
    storage_path VARCHAR(1024) NOT NULL,            -- Path inside Azure Blob Container
    security_tier VARCHAR(50) DEFAULT 'standard' NOT NULLCHECK (security_tier IN ('standard', 'highly_confidential', 'supplier_disclosures')),
    document_category VARCHAR(100) DEFAULT 'unclassified' NOT NULL, -- Sourced via AI Classification
    
    -- Processing Stats
    pages_count INT,
    status VARCHAR(50) DEFAULT 'staged' NOT NULL CHECK (status IN ('staged', 'virus_check_passed', 'queued', 'processing', 'processed', 'failed')),
    
    -- Audit Control Trailing Columns
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    created_by UUID NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    updated_by UUID NOT NULL,
    is_deleted BOOLEAN DEFAULT FALSE NOT NULL,
    deleted_at TIMESTAMP WITH TIME ZONE,
    deleted_by UUID
);

-- 4. Document Versions - Enables audit tracing for re-uploaded revisions
CREATE TABLE evidence.document_versions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    parent_document_id UUID NOT NULL REFERENCES evidence.uploaded_documents(id) ON DELETE CASCADE,
    version_number INT NOT NULL,
    sha256_hash CHAR(64) UNIQUE NOT NULL,
    storage_path VARCHAR(1024) NOT NULL,
    change_reason_comment TEXT,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    created_by UUID NOT NULL
);

-- 5. OCR Processing Jobs - Asynchronous worker telemetry
CREATE TABLE evidence.ocr_processing_jobs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    document_id UUID NOT NULL REFERENCES evidence.uploaded_documents(id) ON DELETE CASCADE,
    
    -- Processing Stats
    job_status VARCHAR(50) DEFAULT 'pending' NOT NULL CHECK (job_status IN ('pending', 'running', 'completed', 'failed', 'retrying')),
    current_attempt_count INT DEFAULT 1 NOT NULL,
    max_attempts INT DEFAULT 3 NOT NULL,
    last_error_message TEXT,
    
    -- Metric Tracking Metrics
    ocr_service_provider VARCHAR(50) DEFAULT 'azure_document_intelligence' NOT NULL,
    duration_ms INT,
    ocr_confidence_score NUMERIC(4,3),             -- Extraction coverage reliability
    
    checkpoint_stage VARCHAR(50) DEFAULT 'stage_ocr_initial' NOT NULLCHECK (checkpoint_stage IN ('stage_ocr_initial', 'stage_layout_parsed', 'stage_chunking_completed', 'stage_coordinates_computed')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- 6. Document Classifications - Sparsed model identification details
CREATE TABLE evidence.document_classifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    document_id UUID NOT NULL REFERENCES evidence.uploaded_documents(id) ON DELETE CASCADE,
    classified_type VARCHAR(100) NOT NULL,          -- e.g., 'sustainability_report', 'utility_bill_invoice'
    confidence_score NUMERIC(4,3) NOT NULL,
    classifier_model VARCHAR(100) NOT NULL,         -- e.g., 'gpt-4o-classification-v1'
    rule_override_applied BOOLEAN DEFAULT FALSE NOT NULL, -- Track user manual adjustments
    reason_comment TEXT,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    created_by UUID NOT NULL                        -- System model UUID or auditor user UUID
);

-- 7. Document Chunks - Text split fragments prepared for Vector Embeddings/Search
CREATE TABLE evidence.document_chunks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    document_id UUID NOT NULL REFERENCES evidence.uploaded_documents(id) ON DELETE CASCADE,
    version_id UUID REFERENCES evidence.document_versions(id) ON DELETE CASCADE,
    
    page_number INT NOT NULL,
    chunk_index INT NOT NULL,                        -- Chronological order within file
    extracted_text TEXT NOT NULL,
    chunk_type VARCHAR(50) DEFAULT 'paragraph' NOT NULL CHECK (chunk_type IN ('paragraph', 'table_matrix', 'header_division')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- 8. Extraction Coordinates (Bounding Boxes) - Direct connection linking words to pixels
CREATE TABLE evidence.extraction_coordinates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    chunk_id UUID REFERENCES evidence.document_chunks(id) ON DELETE CASCADE,
    document_id UUID NOT NULL REFERENCES evidence.uploaded_documents(id) ON DELETE CASCADE,
    page_number INT NOT NULL,
    
    -- Text representation of localized boundaries
    matched_text_snippet VARCHAR(512) NOT NULL,
    
    -- Percentage Coordinates to preserve response UI scaling across devices:
    -- Calculated: (Pixel value / Page dimension pixel counts) * 100.00
    coord_top_pct NUMERIC(5,2) NOT NULL,            -- Y location (%)
    coord_left_pct NUMERIC(5,2) NOT NULL,           -- X location (%)
    coord_width_pct NUMERIC(5,2) NOT NULL,          -- Width (%)
    coord_height_pct NUMERIC(5,2) NOT NULL,         -- Height (%)
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- 9. Evidence Snippets - Flattened contextual citations ready for display highlighting
CREATE TABLE evidence.evidence_snippets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    document_id UUID NOT NULL REFERENCES evidence.uploaded_documents(id) ON DELETE CASCADE,
    chunk_id UUID NOT NULL REFERENCES evidence.document_chunks(id) ON DELETE CASCADE,
    
    associated_metric_code VARCHAR(100),            -- Mapping connection link (CSRD code references)
    verified_quote_text TEXT NOT NULL,
    audit_confidence_score NUMERIC(4,3) NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    created_by UUID NOT NULL
);

-- ==============================================================================
-- INDEX OPTIMIZATIONS
-- ==============================================================================

CREATE UNIQUE INDEX idx_documents_hash ON evidence.uploaded_documents(sha256_hash) WHERE is_deleted = FALSE;
CREATE INDEX idx_documents_tenant_status ON evidence.uploaded_documents(tenant_id, status);
CREATE INDEX idx_chunks_document_page ON evidence.document_chunks(document_id, page_number);
CREATE INDEX idx_coordinates_lookup ON evidence.extraction_coordinates(document_id, page_number);
CREATE INDEX idx_jobs_status ON evidence.ocr_processing_jobs(job_status, created_at);
```

---

## 5. OCR & Layout Extraction Pipeline

The extraction worker operates statelessly within the monolithic framework. It intercepts requests via Service Bus inputs and communicates with Azure Document Intelligence.

```
          [ INBOUND SERVICE BUS TRIGGER EVENT ]
                           |
                           v
          [ DOWNLOAD ORIGINAL CRYPTOGRAPHIC BYTES ]
          - Authenticates securely via Managed Identities.
          - Stream file inputs directly from Azure Blob.
                           |
                           v
          [ SUBMIT TO AZURE DOCUMENT INTELLIGENCE Layout ]
          - Employs deep-learning-based OCR.
          - Extracts structured text blocks dynamically.
          - Isolates raw page tables preserving structural column alignments.
                           |
                           v
          [ EXECUTE GEOMETRIC SCALE PARSING ]
          - Accesses extracted bounding boxes for words/lines.
          - Normalizes coordinates relative to total page dimensions.
          - Combines inline items into paragraph segments.
                           |
                           v
          [ RELATIONAL WRITES ]
          - Saves structural document chunks in Database.
          - Maps geometric percentage bounding areas.
```

### Bounding Box Percentage Normalization Algorithm:
Rather than storing volatile pixel dimensions (which depend completely on raw DPI file qualities or viewer zoom parameters), coordinates are normalized before database entry. This guarantees visual consistency regardless of the user's screen layout or zoom multiplier.

$$\text{top\_pct} = \left(\frac{y_{\min}}{\text{page\_height}}\right) \times 100$$

$$\text{left\_pct} = \left(\frac{x_{\min}}{\text{page\_width}}\right) \times 100$$

$$\text{width\_pct} = \left(\frac{x_{\max} - x_{\min}}{\text{page\_width}}\right) \times 100$$

$$\text{height\_pct} = \left(\frac{y_{\max} - y_{\min}}{\text{page\_height}}\right) \times 100$$

---

## 6. Structural Chunking Engine

Rather than splitting text at arbitrary, character-limited offsets (which breaks ESG reporting structures and slices crucial context), the chunking system employs a **semantic layout-aware model**:

```
+-------------------------------------------------------------------------------------------------+
|                                    RAW INCOMING OCR PAGE                                        |
+-------------------------------------------------------------------------------------------------+
                                                |
                                                v
               +-----------------------------------------------------------------+
               |             PARSES STRUCTURE SEGMENTS (via Azure Model)         |
               +-----------------------------------------------------------------+
                               |                                 |
       (Paragraph Elements)    v                                 v (Table Elements)
+-----------------------------------------------+ +-----------------------------------------------+
| semantic paragraphs are preserved as standard | | Structured tables are isolated.               |
| continuous text blocks.                       | | Converted into standardized markdown representation |
| Metadata links page counts.                   | | to preserve column-row relationships.         |
+-----------------------------------------------+ +-----------------------------------------------+
                               \                                 /
                                v                               v
+-------------------------------------------------------------------------------------------------+
|                                     SEMANTIC MERGING DESK                                       |
|  - Small chunks are combined up to 1000 characters.                                             |
|  - High-density tables are kept isolated.                                                       |
|  - Parent headers are duplicated inside subsequent page elements to prevent context dilution.   |
+-------------------------------------------------------------------------------------------------+
```

---

## 7. Evidence Preparation (Dynamic Split-Screen Highlight Model)

For auditors evaluating extracted metrics, accuracy requires immediate source confirmation. The OCR pipeline prepares all required parameters for a split-screen canvas:

1. **Precision Highlight Rendering**:
   - The user selects an extracted value on the right-hand side calibration panel (e.g. `15,420 MT CO2e`).
   - The UI query matches corresponding records inside `evidence.extraction_coordinates`.
   - The Next.js client renders a synchronized PDF canvas on the left.
   - A reactive CSS highlighting box is rendered on top of the canvas, styled using relative database percentage metrics:
     ```css
     .highlight-box {
       position: absolute;
       top: coord_top_pct%;
       left: coord_left_pct%;
       width: coord_width_pct%;
       height: coord_height_pct%;
       background-color: rgba(20, 184, 166, 0.25); /* Teal accent with transparency */
       border: 1.5px solid rgb(13, 148, 136);
       mix-blend-mode: multiply;
     }
     ```
2. **Contextual Footprints Panel**:
   - Displays surrounding paragraph sections alongside the highlight, saving manual searching through thousands of document pages.
   - Includes confidence ratings representing OCR capture clarity, highlighting potential scans requiring correction.

---

## 8. Robust Error Handling, Retry Lifecycle, & Dead-Letter Queues

Document processing jobs undergo a structured, resilient state lifecycle:

```
[QUEUED] ---> [RUNNING] ---> (Error / API Timeout) ---> [RETRYING] (Max Attempts: 3)
                 |                                          |
                 | (Success)                                +---> (Attempts Exceeded) ---> [FAILED/DLQ]
                 v                                                                              |
              [READY]                                                                    (Alert Admin)
```

- **Exponential Backoff**: Work failures triggering standard retries execute on exponential schedules:
  $$\text{Delay Seconds} = 2^{\text{Attempt Number}} \times 15$$
- **Checkpoint Recovery**: If a worker fails after completing layout parsing but before database insertion, it reads cached layout snapshots from Azure Blob, bypassing redundant OCR billing costs.
- **Dead-Letter Queue (DLQ)**: Jobs failing persistently after 3 retry runs transition to a `failed` state with detailed logs, triggering notifications to system administrators.

---

## 9. Security Model & Immutable Trail Auditing

- **Tenant Boundary Controls**:
  - The database RLS architecture restricts access down to specific workspace entities.
  - Azure Shared Access Signature (SAS) tokens expire after `15 minutes` for secure document downloads.
- **SHA256 File Signature Checks**: Checks existing file hashes during upload, blocking duplicate files and preventing redundant OCR processing.
- **Immutable Log Trails**: Standard administrative roles cannot delete execution history logs. Audits preserve details for every access, upload, classification override, or processing attempt.
- **Virus Check Interceptor**: Before transition to processing states, documents pass through ClamAV containers to verify container security.
