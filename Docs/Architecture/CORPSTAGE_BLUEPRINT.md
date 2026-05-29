# CorpStage Intelligence Platform
## Enterprise-Grade AI-Native ESG and Financial Intelligence Operating System
### Technical & Architectural Blueprint (v1.0.0-PROD)

---

## 1. Enterprise Project Architecture

CorpStage is structured as an **AI-Native Sustainability & Financial Intelligence Operating System** aligning ESG operations directly with financial performance indicators (EBITDA), rather than acting as a static reporting container.

```
+-------------------------------------------------------------------------------------------------------------------------------+
|                                                    CLIENT LAYER (REACT / SPA)                                                 |
|  - Modern Executive Dashboard (Microsoft Fabric / Stripe UI Vibe)                                                             |
|  - AI Copilot Sidebar (Asynchronous Streaming)                                                                                |
|  - Workflow Validation Workspace (Split-screen Human-in-the-Loop Document Review Console)                                      |
+-------------------------------------------------------------------------------------------------------------------------------+
                                                                |
                                                                | HTTPS / WSS via Azure API Management (APIM)
                                                                v
+-------------------------------------------------------------------------------------------------------------------------------+
|                                                ENTERPRISE BACKEND GATEWAY APIS                                                |
|  - Azure Active Directory / Entra ID Identity Federation (OAuth 2.0 / OIDC)                                                   |
|  - Audit Log Ingress Interceptor (Canonical tamper-evident compliance capture)                                                 |
+-------------------------------------------------------------------------------------------------------------------------------+
                                                                |
        +-------------------------------------------------------+-------------------------------------------------------+
        | (Sync/Direct Requests)                                                                                        | (Async Processing Events)
        v                                                                                                               v
+-------------------------------+                                                                       +-------------------------------+
|  CORE MICROSERVICES LAYER     |                                                                       |    MESSAGE BUS & WORKERS      |
|  (Python/FastAPI Engine)      |                                                                       |  - Azure Service Bus (Queue)  |
|                               |                                                                       |  - Async Extraction Workers   |
|  - Document Extraction API   |<===================(Document Storage / Blob)=============>|  - Azure Document Intel OCR |
|  - Financial Metric Sync      |                                                                       |  - Gemini/OpenAI Parser       |
|  - Audit Traceability engine  |                                                                       |  - Vector Embedder Workloads  |
+-------------------------------+                                                                       +-------------------------------+
        |                                                                                                               |
        +-------------------------------------------------------+-------------------------------------------------------+
                                                                v
+-------------------------------------------------------------------------------------------------------------------------------+
|                                                DATASTORE & COGNITIVE SERVICES (SECURE)                                        |
|  - PostgreSQL with Row-Level Security (RLS) & pgvector (Multi-Tenant Isolation)                                               |
|  - Azure AI Search / Vector DB Index (Document Semantic Segmentation & Traceable Citations)                                  |
|  - Azure Blob Storage with Immutable WORM policies (Audit Evidence Preservation)                                             |
+-------------------------------------------------------------------------------------------------------------------------------+
```

---

## 2. Frontend Folder Structure

Consistent with modern React enterprise design systems, utilizing strict feature modularity:

```
corpstage-frontend/
├── .env.example
├── README.md
├── package.json
├── tsconfig.json
├── vite.config.ts
├── public/
│   └── branding/
│       └── logo_navy.svg
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    ├── types.ts                   # Canonical ontologies, metrics, document status types
    ├── config/
    │   └── authConfig.ts          # MSAL / Azure Entra ID configuration
    ├── services/
    │   ├── api.ts                 # Base Axios instance with bearer token interceptors
    │   ├── documents.ts           # Document upload and status polling
    │   └── metrics.ts            # ESG & EBITDA core metrics synchronization
    ├── hooks/
    │   ├── useAuth.ts             # Authorization role guard hooks
    │   └── useCopilot.ts          # WebSocket streaming hook for AI Copilot
    └── components/
        ├── common/
        │   ├── Table.tsx          # High-density, audit-evidence expandable table
        │   ├── SearchBar.tsx      # Global unified search component
        │   └── Select.tsx         # Enterprise custom drop-downs
        ├── layout/
        │   ├── Sidebar.tsx        # Bloomberg-style persistent navigation sidebar
        │   └── Header.tsx         # Workspace context, tenant selection, and network indicators
        ├── dashboard/
        │   ├── OverviewGrid.tsx   # Premium dense KPI metric layout (EBITDA, CSRD progress)
        │   ├── EbitdaBridge.tsx   # Performance chart linking ESG reductions to financial savings
        │   └── WorkflowQueue.tsx  # Interactive Human-in-The-Loop upload queue list
        └── copilot/
            └── CopilotSidebar.tsx # Right-docked interactive operational ESG assistant
```

---

## 3. Backend Folder Structure

Python/FastAPI enterprise folder layout separating functional domains, schemas, routers, and background tasks:

```
corpstage-backend/
├── .env.example
├── Dockerfile
├── requirements.txt
├── main.py                          # Application gateway entrypoint
├── app/
│   ├── __init__.py
│   ├── core/
│   │   ├── config.py                # Environment configuration & secret validation using Pydantic
│   │   ├── security.py              # JWT tokens, Azure Entra validation, RLS enforcement helpers
│   │   └── database.py              # SQLAlchemy async session factory
│   ├── models/
│   │   ├── base.py                  # Audit columns (created_at, updated_at, tenant_id)
│   │   ├── tenant.py                # Enterprise multi-tenant isolation profiles
│   │   ├── document.py              # Onboarded documents, OCR metadata schemas
│   │   ├── metric.py                # Canonical ESG points linked with EBITDA mapping
│   │   └── audit.py                 # Append-only immutable system event table
│   ├── schemas/
│   │   ├── document.py              # Ingress and egress Pydantic models
│   │   ├── metric.py                # Financial formula mapping parameters
│   │   └── audit.py                 # Immutable audit compliance schemas
│   ├── api/
│   │   ├── router.py                # Combined central router registry
│   │   └── v1/
│   │       ├── auth.py              # Identity verify
│   │       ├── documents.py         # Upload handlers, Blob URL pre-signing
│   │       ├── metrics.py           # Verification and user override state mutations
│   │       └── copilot.py           # Streaming LLM endpoint with citation maps
│   ├── workers/
│   │   ├── extractor.py             # Service Bus listener for layout OCR processing
│   │   └── embedder.py              # PDF trunking, vectorizer execution inside AI Search
│   └── services/
│       ├── azure_client.py          # Secure connections for Storage, Document Intel and AI Search
│       └── ai_engine.py             # Gemini / Azure OpenAI advanced text extraction and analytics
```

---

## 4. Recommended Microservices & Modules

To scale horizontal compute clusters, CorpStage decomposes into four core operational microservices:

1. **Gatekeeper (Identity & Audit Auditing Service)**
   - Responsible for authenticating via standard Azure Entra ID (OIDC).
   - Authorizes API scopes (e.g., `esg.editor`, `financial.auditor`, `tenant.admin`).
   - Writes immutable, cryptographically verifiable logs for all record changes to prevent audit tampering.

2. **Ingestor (Document Layout, OCR & RAG Pipeline Worker)**
   - Ingests high-volume annual financial statements (Form 10-K), utility ledger databases, and sustainability PDFs.
   - Executes multi-threaded OCR using Azure Document Intelligence (Extracts layout models, columns, tables, styles).
   - Handles text trunking, chunking and embedding inside the Postgres-pgvector/Azure AI Search indices.

3. **Ontology Engine (ESG Metric Mapping & Linker)**
   - Maps raw text blocks to canonical sustainability frameworks (e.g., GRI disclosures, IFRS S1/S2, CSRD, and local carbon taxation limits).
   - Computes EBITDA links based on defined operational drivers (e.g., carbon credits, municipal water tax penalties, logistics optimization OpEx).

4. **Copilot (Strategic Decision-Support Engine)**
   - Combines retrieved documents with the Gemini API to formulate responses with traceable audit citations.
   - Computes scenario models and forecasts financial impacts resulting from ESG adjustments (e.g., "What is the EBITDA target shift if we move European production fleets to electric vehicles by 2027?").

---

## 5. Database Architecture Approach

To achieve strict multi-tenant data isolation and auditability, CorpStage employs **PostgreSQL Row-Level Security (RLS)** using high-performance relational schemas.

### Core DB Schema Tables

#### Table: `tenants`
Tracks the tenant entities with high-level parameters:
```sql
CREATE TABLE tenants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_name VARCHAR(255) NOT NULL,
    sector VARCHAR(100) NOT NULL,
    base_currency VARCHAR(10) DEFAULT 'USD',
    ebitda_baseline NUMERIC(15,2) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### Table: `documents`
Encapsulates onboarded audit-trackable files:
```sql
CREATE TABLE documents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    file_name VARCHAR(512) NOT NULL,
    storage_path VARCHAR(1024) NOT NULL, -- Blob storage URI
    file_hash_sha256 CHAR(64) NOT NULL, -- Structural verification fingerprint
    pages_count INT NOT NULL,
    status VARCHAR(50) DEFAULT 'unprocessed',
    uploaded_by VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### Table: `esg_metrics`
Holds canonical ESG metrics extracted from RAG data:
```sql
CREATE TABLE esg_metrics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    document_id UUID REFERENCES documents(id) ON DELETE SET NULL,
    code VARCHAR(50) NOT NULL,            -- e.g., CSRD-E1-Scope-2
    category VARCHAR(20) NOT NULL,        -- 'Environmental', 'Social', 'Governance'
    metric_value VARCHAR(100) NOT NULL,   -- Dense value representation
    unit VARCHAR(50) NOT NULL,            -- e.g., 'MT CO2e'
    confidence NUMERIC(4,3) NOT NULL,     -- ML Confidence validation
    status VARCHAR(30) DEFAULT 'unverified', -- 'unverified', 'verified', 'flagged'
    verified_by VARCHAR(255),
    verified_at TIMESTAMP WITH TIME ZONE
);
```

#### Table: `ebitda_links`
Quantifies ESG offsets mapping directly to direct financial drivers:
```sql
CREATE TABLE ebitda_links (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    metric_id UUID REFERENCES esg_metrics(id) ON DELETE CASCADE,
    driver_type VARCHAR(50) NOT NULL,     -- 'OpEx Reduction', 'Risk Mitigation' etc.
    impact_name VARCHAR(255) NOT NULL,
    formula VARCHAR(512) NOT NULL,        -- Transparency of calculations
    annualized_impact NUMERIC(15,2) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Row-Level Security Configuration (RLS)
Ensure zero cross-contamination of multi-tenant workspaces:
```sql
-- Enable security-by-design
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE esg_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE ebitda_links ENABLE ROW LEVEL SECURITY;

-- Associate tenant context parsed from claims
CREATE POLICY tenant_isolation_policy ON documents
    FOR ALL
    USING (tenant_id = current_setting('app.current_tenant_uuid')::UUID);
```

---

## 6. API Structure

Following an API-first approach, all endpoints use prefix `/api/v1` and standardize metadata formats.

### Core REST Endpoints

#### Onboarding APIs
- `GET  /api/v1/documents` -> List tenant-isolated queue of files
- `POST /api/v1/documents/upload` -> Request pre-signed blob storage URI with SHA-256 validation
- `POST /api/v1/documents/{id}/process` -> Trigger async layout OCR and extraction pipelines

#### Audit Calibration APIs
- `GET  /api/v1/metrics` -> List dense ESG table aligned with metrics confidence scores
- `PATCH /api/v1/metrics/{id}/verify` -> Override or verify extracted values (creating immutable audit logs)
- `GET  /api/v1/metrics/{id}/evidence` -> Fetch specific paragraph highlight citations and sources

#### Corporate Valuation Integration APIs
- `GET  /api/v1/ebitda/bridge` -> Summarize cumulative ESG impacts on corporate OpEx margins
- `POST /api/v1/ebitda/links` -> Map carbon costs, water mitigation, or compliance fines to balance margins

#### Generative Copilot APIs (Streaming WebSocket / SSE)
- `POST /api/v1/copilot/chat` -> Execute dynamic questioning over isolated vector indexing
- `GET  /api/v1/copilot/history` -> Fetch chronological tenant user interactions

---

## 7. Environment Variable Strategy

Secure separation of client configs, application layers, and infrastructure connection strings:

```bash
# ==============================================================================
# CorpStage Environment Settings (Production Profile)
# ==============================================================================

# 1. CORE SERVICE PARAMETERS
ENV=production                        # local | staging | production
PORT=8000
ALLOWED_ORIGINS="https://app.corpstage.com,https://api.corpstage.com"

# 2. IDENTITY PROVIDER STRATEGY (Azure Active Directory / Entra ID)
AZURE_TENANT_ID=xxxx-xxxx-xxxx-xxxx
AZURE_CLIENT_ID=yyyy-yyyy-yyyy-yyyy
AZURE_AUTHORITY="https://login.microsoftonline.com/xxxx-xxxx-xxxx-xxxx"

# 3. COMPLIANCE SECURED DATABASE
POSTGRES_USER=corpstage_admin
POSTGRES_PASSWORD=HS2_Compliant_Secured_Pass_99
POSTGRES_DB=corpstage_prod
POSTGRES_HOST=corpstage-postgresql.postgres.database.azure.com
POSTGRES_PORT=5432

# 4. AZURE RESOURCE INGREDIENTS
AZURE_BLOB_CONNECTION_STRING="DefaultEndpointsProtocol=https;AccountName=corpstagestore;..."
AZURE_COGNITIVE_SEARCH_ENDPOINT="https://corpstage-search.search.windows.net"
AZURE_COGNITIVE_SEARCH_KEY="Search_Admin_Key..."

# 5. COGNITIVE AI ENGINES
AZURE_OPENAI_ENDPOINT="https://corpstage-openai.openai.azure.com"
AZURE_OPENAI_API_KEY="OpenAI_Admin_Key..."
GEMINI_API_KEY="AI_Studio_Server_Secret_Key..."
```

---

## 8. Docker Strategy

We execute Docker microservices via highly optimized, small-footprint Debian-slim runtimes utilizing multi-stage builds.

### High-Performance Python Backend `Dockerfile`
```dockerfile
# --- BUILD STAGE ---
FROM python:3.11-slim as builder
WORKDIR /app
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential gcc libpq-dev && \
    rm -rf /var/lib/apt/lists/*
COPY requirements.txt .
RUN pip install --no-cache-dir --user -r requirements.txt

# --- RUNTIME STAGE ---
FROM python:3.11-slim as runner
WORKDIR /app
RUN apt-get update && apt-get install -y --no-install-recommends \
    libpq5 ca-certificates && \
    rm -rf /var/lib/apt/lists/*
COPY --from=builder /root/.local /root/.local
COPY . .
ENV PATH=/root/.local/bin:$PATH
EXPOSE 8000
USER 10001
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

---

## 9. CI/CD Pipeline Strategy

We configure automated release processes using GitHub Actions, dividing build validations and security scans from environment updates.

```
                  +-------------------------+
                  |  CODE COMMIT (PR/PUSH)  |
                  +-------------------------+
                               |
                               v
+---------------------------------------------------------------+
|  STAGE 1: CODE INTEGRITY & SECURITY SCANNING                  |
|  - ESLint, Prettier & TypeScript compiler validations          |
|  - Python Ruff & Bandit (Static Application Security Testing)   |
|  - Trivy Container vulnerability scanner                       |
+---------------------------------------------------------------+
                               |
                               | (If all integrity checks pass)
                               v
+---------------------------------------------------------------+
|  STAGE 2: AUTOMATED CONTAINERS REGISTRATION                  |
|  - Build frontend & backend container multi-stage blueprints  |
|  - Tag and push images to Azure Container Registry (ACR)      |
+---------------------------------------------------------------+
                               |
                               | (Upon successful registry push)
                               v
+---------------------------------------------------------------+
|  STAGE 3: DISPATCHED INFRASTRUCTURE UPDATES                   |
|  - Trigger Azure Kubernetes (AKS) or App Service rollouts      |
|  - Dry-run & apply Prisma/Liquibase DB schemas migration       |
|  - Automated health probing of routes                          |
+---------------------------------------------------------------+
```

---

## 10. Azure Deployment Architecture

To guarantee maximum protection, high availability, and structural audit security, the CorpStage platform deploys into a secure Azure VNet environment:

- **Identity Control Plane**: Auth uses Azure Entra ID to federation.
- **Compute Ingress Endpoint**: Azure Front Door serves as global load balancer, routing requests directly to the Azure Kubernetes Service (AKS) virtual clusters.
- **VNet Isolation Controls**: Private Endpoint links lock down connections to Azure Blob Storage, Azure Cognitive Search, and Azure Cosmos DB / Postgres DB, preventing public ingress routes.
- **Compliance Storage Control**: Storage blobs utilize immutable WORM (Write Once Read Many) container retention guidelines, satisfying regulatory traceability constraints.

---

## 11. Recommended Coding Standards

1. **Strict Modular Code Organization**: Single files must never scale larger than 400 lines. Heavy components must undergo decomposition into distinct services/helpers.
2. **Explicit Type Contract Guarantees**: Any function payload must utilize explicit TypeScript interfaces or strictly validated Python Pydantic models. Use `any` or arbitrary dictionary mappings is prohibited.
3. **Audit Context Interceptors**: All db actions or controller endpoints must execute inside middleware parsing security contexts, tracking user ID and tenant ID.
4. **Resilient Failure-Safe Handling**: Wrap third-party SDK calls (Azure Storage, Gemini API requests, Database queries) in robust try/except containers with explicit exponential-backoff retries.

---

## 12. Recommended Package Structure

### Core Frontend Dependents:
- `@azure/msal-react`: Secure Entra identity verification
- `@tailwindcss/vite`: Lightning-fast responsive enterprise stylesheet compiling
- `@google/genai`: Advanced document processing RAG framework
- `lucide-react`: Modern vector enterprise interfaces iconography
- `motion`: High-fidelity user transition controllers

### Core Backend Dependents:
- `fastapi`: Async gateway router api
- `uvicorn`: ASGI application runner
- `pydantic-settings`: Secure configuration management parsing environment arrays
- `sqlalchemy[asyncio]`: Thread-safe database connections pool interface
- `azure-ai-formrecognizer`: Layout OCR parsing and formatting
- `azure-search-documents`: Cognitive indexing search operations

---

## 13. Recommended Repository Structure

A coordinated Monorepo design using Lerna, pnpm workspaces, or direct project module mapping, maximizing reuse across teams:

```
corpstage-monorepo/
├── .github/
│   └── workflows/
│       ├── frontend-ci.yml
│       └── backend-ci.yml
├── docker-compose.yml
├── package.json
├── packages/
│   ├── core-types/                 # Shared JSON schemas, JSON ontologies
│   └── branding-assets/            # Shared logotypes, styles, corporate colors
├── apps/
│   ├── portal-ui/                  # React/Vite operational platform application (current)
│   └── gateway-api/                # FastAPI Microservices
└── infra/
    └── terraform/                  # Infrastructure IaC (deploying VNets, PostgreSQL, APIM)
```

---

## 14. Local Development Setup Strategy

Ensure a local workspace initializes to a mock container setup within 5 minutes:

1. **Install Base Requirements**: Maintain Docker Desktop, Node.js 18+, and Python 3.11+.
2. **Initiate Environment Parameters**: Duplicate `.env.example` configurations to local `.env` files.
3. **Spin Up Virtual Storage Containers**:
   ```bash
   # Launch Postgres & Azurite (Azure Storage emulator) locally
   docker-compose up -d postgres azurite
   ```
4. **Configure Local DB Tables**: Run migration engines to initialize RLS structures.
5. **Boot Server Workspaces**: Start FastAPI server in watch mode and launch Vite development engine:
   ```bash
   # In Portal-UI:
   npm install && npm run dev
   # In Gateway-API:
   pip install -r requirements.txt && uvicorn main:app --reload
   ```

---

## 15. Recommended MVP Build Order

```
 PHASE 1: COMPLIANCE FOUNDATION (Weeks 1-2)
 └── Set up Tenant Tables, enable PostgreSQL RLS rules, bootstrap Azure Active Directory MSAL configs.
                               |
                               v
 PHASE 2: ONBOARDING PIPELINE & OCR (Weeks 3-4)
 └── Create Upload APIs, configure Azure Blob storage events, integrate Azure Document intelligence OCR.
                               |
                               v
 PHASE 3: ESG ONTOLOGY MAPPING CORRELATION (Weeks 5-6)
 └── Create core extraction schemas, build EBITDA mapping relationships, calibrate confidence calibrators.
                               |
                               v
 PHASE 4: HUMAN-IN-THE-LOOP INTERACTION CONSOLE (Weeks 7-8)
 └── Design split-screen Document Preview queue, build Metric verification interfaces, add Audit-evidence panels.
                               |
                               v
 PHASE 5: GENERAL CHAT & EXECUTIVE COPILOT (Weeks 9-10)
 └── Implement WebSocket streaming copilot sidebars, integrate citations grounded links, polish dashboard graphics.
```
