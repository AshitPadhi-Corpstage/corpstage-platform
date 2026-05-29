# CorpStage DevOps, CI/CD, Infrastructure Automation, & Engineering Operations Architecture
## High-Security, Modular-Monolith Azure Deployment, Zero-Trust Architecture, Bitemporal Schema Management, and Evidence-Grade Observability (v15.0.0-PROD)

This specification defines the DevOps, CI/CD, Infrastructure as Code (IaC), Database Governance, Secrets Management, Observability, and Release Strategy for the **CorpStage Intelligence Platform**.

To support regulatory audits, CFO validation workflows, and data security, CorpStage enforces **immutability and absolute traceability across all software and infrastructure states**. To minimize operational overhead during early stages, the platform strictly avoids premature microservices and instead runs on a **Modular Monolith architecture**. This configuration isolates domain logic programmatically, paving the way for eventual microservice decoupling without incurring premature Kubernetes or distributed service penalties.

---

## 1. Overall DevOps Architecture

The CorpStage deployment plane separates stateful cloud databases from stateless runtime containers, using a zero-trust network boundary within Microsoft Azure.

```
                                 [ DEVELOPER COMPLETED PR ]
                                             |
                                             v
                               [ GITHUB ACTIONS RUNNER (CI) ]
                               - Runs Python / Node standard linters.
                               - Compiles static Next.js artifacts.
                               - Runs SQL schema migration validation.
                               - Scans containers for CVE vulnerabilities (Trivy).
                                             |
                                             v
                           [ GITHUB ACTIONS DEPLOYMENT STEP (CD) ]
                           - Provisions and updates IaC templates (Terraform).
                           - Pushes secured Docker containers to Azure Container Registry (ACR).
                                             |
                                             v
                        [ AZURE WEB APP FOR CONTAINERS / CONTAINER APPS ]
     +---------------------------------------+---------------------------------------+
     |                                       |                                       |
     v (Private Virtual Network Access)      v (Ingress Reverse Proxy)               v (Asynchronous Engine)
[ FASTAPI MODULAR MONOLITH BACKEND ]   [ NEXT.JS FRONTEND VIEWPORT ]           [ SERVICE BUS RETRY QUEUES ]
- Enforces RLS database connections.   - Static asset distribution.            - Message brokerage.
- Mounts Azure Key Vault identities.   - CDN caching and header locks.         - Asynchronous worker grids.
     |                                       |                                       |
     +---------------------------------------+---------------------------------------+
                                             |
                                             v
                             [ SECURELY ISOLATED DATA LAYER ]
         +-----------------------------------+-----------------------------------+
         |                                   |                                   |
         v                                   v                                   v
[ AZURE COSMOS DB FOR PG ]          [ AZURE AI SEARCH ]                 [ AZURE BLOB STORAGE ]
- Implements geo-replication.       - Isolated indexes.                 - Immutable WORM buckets.
- Enforces active read replicas.    - Cosine similarity partitions.     - Vector-evidence PDFs.
```

---

## 2. CI/CD Workflow Architecture

The execution of releases from code commits to production deployments is governed by an automated, multi-tiered GitHub Actions pipeline.

```
[ DEVELOPER PR CREATED ] -> [ RUN LINT & SYNTAX CHECKS ] -> [ BUILD CHECK CONTROLLER ]
                                                                      |
                                                                      v
                                                       [ EXECUTE UNIT & INTEGRATION TESTS ]
                                                       - Frontend: Jest / React Testing Library.
                                                       - Backend: Pytest + Mock DB interfaces.
                                                                      |
                                                                      v
                                                       [ SCAN SECURITY & SECRETS (Trivy/Gitleaks) ]
                                                       - Blocks PR if literal passwords detected.
                                                       - Performs automated software composition analysis (SCA).
                                                                      |
                                                                      v
                                                       [ SQL SCHEMA DRIFT VALIDATION ]
                                                       - Checks raw DDL migration compatibility.
                                                       - Verifies safe rollbacks without loss.
                                                                      |
                                                                      v
[ STAGING AUTOMATED DEPLOY ] <--- (Merge to Staging Branch) <-- [ APPROVE PR & MERGE TO DEVELOP ]
             |
             v
 [ UAT STAGING INTEGRITY ]
 - Conducts automated Selenium E2E suites.
 - Runs performance latency benchmarks (K6).
             |
             v (Manual CFO / Release Mgr Sign-off Gate)
 [ EXECUTE PRODUCTION PROMOTIONS ] -> [ BLUE/GREEN TRAFFIC SWITCH ] -> [ UPDATE COMPLIANCE SNAPSHOT ]
```

---

## 3. Environment Strategy

CorpStage maintains strict parity across six target environments, minimizing configuration drift and maximizing deployment predictability.

| Environment | Purpose | Infrastructure Hosting | Traffic Routing / Scale | Data Anonymization Rules |
| :--- | :--- | :--- | :--- | :--- |
| **`LOCAL`** | Active Developer Sandbox | Local Docker Compose, Mock Azure services. | N/A (Local host) | Synthetic mockup data only. No production connections allowed. |
| **`DEV`** | Shared Branch Integration | Azure Container Apps, Single PG DB instance. | Autoscales to $0$ instances. | Synthetic data generated dynamically. |
| **`QA`** | Quality & Functional Testing | Azure Container Apps, Shared PG DB replica. | Standard load-balancer testing. | Obfuscated customer schemas with scrubbed identifiers. |
| **`UAT`** | Product Owner Verification | Azure Container Apps, Replicated PG cluster. | Balanced scaling for peak user simulations. | Partially anonymized metadata metrics. |
| **`STAGING`** | Pre-Production Check | Azure Container Web Apps (Mirror of Prod). | Parallel scaling tracking production levels. | Full production data copy utilizing temporal snapshots. |
| **`PROD`** | Live Platform Runtime | Azure Container Apps (Multi-region cluster). | High availability (HA) active-active configuration. | Live corporate financials. Enforces strict zero-trust RLS parameters. |

---

## 4. Infrastructure as Code (IaC) Architecture

To prevent infrastructure drift and enable deterministic environments, all Azure resources are defined as immutable Terraform configurations.

```
+---------------------------------------------------------------------------------------------------+
| IMMUTABLE IAC PROVISIONING PIPELINE                                                               |
+---------------------------------------------------------------------------------------------------+
|  [ Developer Modifies IaC Scripts ] ---> [ Run terraform fmt & validate ] ---> [ Run tfsec scan ] |
|                                                                                      |            |
|                                                                                      v            |
|                                                                             [ terraform plan ]    |
|                                                                             - Generates dry run.  |
|                                                                             - Verifies resource   |
|                                                                               dependency chain.   |
|                                                                                      |            |
|                                                                                      v            |
|  [ Production Azure Environment ] <--------- [ terraform apply ] <------------ [ PR Merge Approve ]  |
|  - Creates Web Apps, PG Clusters.            - State sealed inside secure lock                    |
|  - Sets Access Policies.                       Azure Blob Storage account.                        |
+---------------------------------------------------------------------------------------------------+
```

Terraform state files are stored securely in a remote Azure Blob Storage container with hard state locking enabled, ensuring multi-region concurrency safety.

---

## 5. Containerization Workflows

 statutes require that container images are rebuilt with lightweight overhead, excluding system development dependencies. 

```dockerfile
# ==========================================
# MULTI-STAGE BACKEND DOCKER COMPILATION (v15)
# ==========================================
FROM python:3.12-slim AS builder

WORKDIR /app
ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1

RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential libpq-dev \
    && rm -rf /var/lib/apt/lists/*

COPY requirements.txt .
RUN pip install --no-cache-dir --user -r requirements.txt

# --- PRODUCTION RUNTIME STAGE ---
FROM python:3.12-slim AS runner

WORKDIR /app
ENV PYTHONUNBUFFERED=1 \
    PORT=3000

RUN apt-get update && apt-get install -y --no-install-recommends \
    libpq5 curl \
    && rm -rf /var/lib/apt/lists/*

COPY --from=builder /root/.local /root/.local
COPY . /app

ENV PATH=/root/.local/bin:$PATH

EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:3000/api/health || exit 1

ENTRYPOINT ["uvicorn", "server:app", "--host", "0.0.0.0", "--port", "3000"]
```

---

## 6. Database Migration Governance

We enforce zero-downtime, schema-safe migrations. Database mutations must always follow backward-compatible sequences, making rollbacks instantaneous and safe.

### 6.1 Safe Database Mutation Cycle
* **Phase A (Expand)**: Add the new column or database entity as a nullable parameter. Deploy application versions that support both the old and new schemas.
* **Phase B (Backfill)**: Run backend scripts to populate the new database parameter with historical data.
* **Phase C (Contract)**: Update application layers to read exclusively from the new schema entity. Deprecate and drop the old field only after verifying operational stability.

```
   [ DESIGN NEW SCHEMAS DDL ] -> [ VALIDATE MIGRATION IN COCKPIT ]
                                              |
                                              v
                             [ VALIDATE ROLLBACK CAPABILITY ]
                             - Schema check validation query.
                             - Asserts that zero existing columns are dropped.
                                             |
                                             v
                           [ EXECUTE EXPAND STEP IN STAGING ]
                             - Runs DDL migration in background.
                             - Column declared NULLABLE.
                                             |
                                             v
                             [ DEPLOY APPLICATION vNEXT ]
                             - Code reads from OLD or NEW columns simultaneously.
                                             |
                                             v
                           [ EXECUTE CONTRACT & DEPRECATE OLD ]
                             - Drops old parameters from table schema.
                             - Rebuilds table indexes and cleans disk blocks.
```

---

## 7. Secrets Management Architecture

CorpStage mandates zero hardcoded credentials. All runtime variables, system API keys, and database passwords reside inside Azure Key Vault.

```
       [ AZURE KEY VAULT ENGINE ] (Passwords, OpenAI keys, DB connections)
                    |
                    +------------------------------------+
                    |                                    |
                    v (Method A: Deployment Injection)   v (Method B: Runtime Extraction)
       [ BUILD-TIME ARTIFACT MOUNT ]        [ DIRECT MANAGED IDENTITY PULL ]
       - GitHub Actions runner authenticates- Stateless FastAPI Docker pulls
         via OpenID Connect (OIDC).           secrets via Azure Managed Identity (MSI).
       - Binds secrets temporarily during   - Prevents local configuration files
         docker build operations.             from ever writing secrets to disk.
                    |                                    |
                    +-----------------+------------------+
                                      |
                                      v
                        [ SECURED PROCESS ENVIRONMENT ]
```

### 7.1 Secret Rotation Strategy
Active secrets (e.g., PostgreSQL credentials or Azure AI Search master indices keys) are scheduled for programmatic rotation every 90 days. During rotation, Azure Key Vault generates new secrets and updates active environment strings, removing the need for application redeployments or container restarts.

---

## 8. Monitoring & Observability Architecture

The platform monitors operational metrics, response queues, and AI workflows using OpenTelemetry standards integrated with Azure Monitor.

```
+---------------------------------------------------------------------------------------------------+
| TELEMETRY AND TRACE METRICS INGESTION PIPELINE                                                    |
+---------------------------------------------------------------------------------------------------+
|  [ App Engine Spans (FastAPI) ] ---> [ OpenTelemetry SDK Collector ] ---> [ App Insights Portal ]  |
|  - Cosine search query latency       - Structured JSON schema logs.       - Live dashboard tracing|
|  - OCR worker execution speed        - Active memory utilization metrics. - API transaction alerts|
|                                                                                      |            |
|                                                                                      v            |
|  [ Escalation Alarms ] <--------- [ Monitor Analytics Alert Evaluator ] <--------- [ Save Audit DB ]|
|  - PagerDuty notification triggered.  - Detects outlier latencies.        - Writes metric history |
|  - Service Bus autoscaling runs.      - Detects token limit spikes.          `op_telemetry_logs`  |
+---------------------------------------------------------------------------------------------------+
```

To prevent performance bottlenecks, heavy analytics telemetry scripts run out-of-band on async loops, keeping system-critical database operations fast.

---

## 9. Release Governance Workflows

Production releases are subject to strict corporate oversight, with detailed audits kept for all deployment events.

```
[ RELEASE PROPOSED ] -> [ PREPARE RECONCILIATION SUMMARY ] (Includes dependency drift analysis)
                                     |
                                     v
                       [ SECURE SECURITY COCKPIT CLEARANCE ]
                       - Verifies that zero high CVE alarms exist.
                       - Confirms all automated code audits pass.
                                     |
                                     v
                       [ FORCE MULTI-SIGNATORY GATES ]
                       - System requires Release Manager validation.
                       - System requires CFO compliance supervisor authorization key.
                                     |
                                     v
                       [ EXECUTE STAGED TRAFFIC ROLLOUT ] (Blue/Green Routing)
                       - Route 5% user traffic to vNext app containers.
                       - Monitor error metrics. Incremental scale: 5% -> 25% -> 100%.
                                     |
                                     v
                       [ METRIC ERROR THRESHOLD EXCEEDED? ]
                        |
                        +---------+---------+
                        |                   |
                        v (Yes)             v (No)
        [ AUTOMATED INSTANT ROLLBACK ]     [ SEAL RELEASING TRANSACTION STATE ]
        - Route 100% traffic to stable vCurrent. - Inserts history inside `deployments` tables.
        - Log alarm tracking incident.     - Seal checksum verification signatures.
```

---

## 10. Backup & Disaster Recovery Architecture

To maintain regulatory compliance and disaster recovery readiness, CorpStage runs highly available systems designed for automatic failover.

* **Database Backups (RPO / RTO targets)**:
  * **Recovery Point Objective (RPO)**: Under $15$ seconds, supported by synchronous geo-replication.
  * **Recovery Time Objective (RTO)**: Under $5$ minutes, achieved via automatic regional failover mechanisms.
* **Bitemporal Snapshot Lineage**:
  PostgreSQL databases capture physical state snapshots daily, maintaining archived data points in write-once-read-many (WORM) storage.
* **Continuous Recovery Verification**:
  Weekly, automated testing jobs provision temporary staging instances and restore simulated data packages, validating disaster recovery configurations automatically.

---

## 11. PostgreSQL Operational Architecture

The database engine includes primary transactional structures, read-replicas, and table partitions designed to scale with enterprise growth.

```
                                [ CLIENT APP ENGINE RUNTIME ]
                                             |
                        +--------------------+---------------------+
                        |                                          |
                        v (Write Transactions)                     v (Telemetry / Read Intensive Analytics)
             [ PRIMARY POSTGRES MASTER ]                [ READ-REPLICA NODE CLUSTER ]
             - Processes transaction writes.            - Handles reporting metric analytics.
             - Generates WAL streams.                   - Processes trace query engines.
                        |                                          |
                        +--------------------+---------------------+
                                             |
                                             v
                              [ REGIONAL TABLE PARTITIONING ]
         +-----------------------------------+-----------------------------------+
         |                                   |                                   |
         v (Year Partition: 2025)            v (Year Partition: 2026)            v (Year Partition: 2027)
[ `kpi_scorecards_y2025` ]          [ `kpi_scorecards_y2026` ]          [ `kpi_scorecards_y2027` ]
```

---

## 12. Azure Infrastructure Topology

Our cloud resources operate on a secure global network, using virtual network integration and private endpoints to protect relational database elements.

```
+-------------------------------------------------------------------------------------------------------------------+
| AZURE GLOBAL ENTERPRISE EDGE (VIRTUAL NETWORK ARCHITECTURE)                                                       |
+-------------------------------------------------------------------------------------------------------------------+
|  [ Azure Front Door / Global CDN ]                                                                                |
|  - WAF Web Filtering Rules       - SSL Offloading Engine              - Path Routing Layer                        |
|                                                                                                                   |
|                                         | (Private Link / Vnet Integration)                                       |
|                                         v                                                                         |
|  [ Private Subnet: Stateless Runtime ]                                                                            |
|  - Next.js Web Frontend Container Clusters     - FastAPI Analytic Backend Monolith Pods                           |
|                                                                                                                   |
|                                         | (Private Endpoints Only - Outside access blocked)                        |
|                                         v                                                                         |
|  [ Secure Private Subnet: Stateful Storage ]                                                                      |
|  - Cosmos DB for PostgreSQL cluster      - Azure AI Search Partitions        - Blob Storage (Encrypted at rest)  |
+-------------------------------------------------------------------------------------------------------------------+
```

---

## 13. GitHub Actions Workflow Design

```yaml
# ==========================================
# GITHUB ACTIONS PRODUCTION PRODUCTION (v15)
# ==========================================
name: CorpStage High-Security Deployment Pipeline

on:
  push:
    branches: [ develop, main ]
  pull_request:
    branches: [ develop, main ]

permissions:
  id-token: write
  contents: read

jobs:
  validate-and-test:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Source Code
        uses: actions/checkout@v4

      - name: Setup Python Runtime
        uses: actions/setup-python@v5
        with:
          python-node-version: '3.12'

      - name: Install Dependencies
        run: |
          python -m pip install --upgrade pip
          pip install flake8 pytest trivy

      - name: Execute Code Linting
        run: flake8 . --count --select=E9,F63,F7,F82 --show-source --statistics

      - name: Scan Code Base for Secrets Leakage
        uses: trufflesecurity/trufflehog@main
        with:
          path: ./
          base: ""

      - name: Run Backend Pytest Suites
        env:
          AZURE_KEYVAULT_URL: "https://mock-kv.vault.azure.net/"
        run: pytest tests/

  build-and-deploy:
    needs: validate-and-test
    if: github.ref == 'refs/heads/main' && github.event_name == 'push'
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Source Code
        uses: actions/checkout@v4

      - name: Log In to Microsoft Azure
        uses: azure/login@v2
        with:
          client-id: ${{ secrets.AZURE_CLIENT_ID }}
          tenant-id: ${{ secrets.AZURE_TENANT_ID }}
          subscription-id: ${{ secrets.AZURE_SUBSCRIPTION_ID }}

      - name: Deploy Infrastructure (Terraform)
        run: |
          cd terraform/
          terraform init
          terraform apply -auto-approve

      - name: Build and Push Monolith Docker Image
        run: |
          docker build -t corpstageacr.azurecr.io/backend-monolith:${{ github.sha }} .
          az acr login --name corpstageacr
          docker push corpstageacr.azurecr.io/backend-monolith:${{ github.sha }}
```

---

## 14. Terraform Module Structure

```
terraform/
├── main.tf                 # Global orchestrator mapping local vars to submodules
├── variables.tf            # Declaration of deployment limits and staging variables
├── outputs.tf              # Returns connection strings and active Web App URLs
├── terraform.tfvars        # Environment specific parameter files
├── providers.tf            # Configure active Azure and local providers
└── modules/
    ├── networking/         # Provisions Vnets, Subnets, Front Door and WAF
    ├── database/           # Creates Azure Cosmos DB PG instances & Read Replicas
    ├── secrets/            # Configures Azure Key Vault and Managed Access policies
    ├── compute/            # Sets up Azure Container Apps clusters
    └── search_ai/          # Allocates Azure AI Search and Document Intelligence elements
```

---

## 15. Logging Architecture

The platform structures system events utilizing standard JSON serialization, routing runtime files to Azure Log Analytics.

```json
{
  "timestamp": "2026-05-28T11:36:29.012Z",
  "environment": "production",
  "service": "fastapi_backend_monolith",
  "log_level": "ERROR",
  "trace_id": "8a3f7c9e1d2b4f6a8e0c",
  "tenant_id": "00000000-0000-0000-0000-000000000000",
  "user_id": "cfo-user-uuid-key",
  "operation": "COMPILE_DISCLOSURE_REPORT",
  "latency_ms": 3210,
  "system_context": {
    "file_chunk_references": ["e512", "f914"],
    "postgres_query_count": 14,
    "vector_similarity_coefficient": 0.8214
  },
  "error_details": {
    "exception_type": "DatabaseConnectionTimeout",
    "message": "Failure to fetch row in kpi_scorecards schema. DB read-replica connection timed out."
  }
}
```

---

## 16. Security Scanning Workflows

We eliminate software vulnerabilities by performing automated checks throughout the software development lifecycle:

1. **Static Analysis (SAST)**:
   Runs Semgrep checks during PR creation, scanning python and typescript codebases against the OWASP Top 10 lists to block code vulnerabilities.
2. **Container Scan (DAST)**:
   GitHub actions execute Trivy scans on new Docker container files, blocking deployment if CVE rankings of `HIGH` or `CRITICAL` are detected.
3. **Secret Drift Guards**:
   Continuous background scans verify that zero Keys are exposed inside commit histories. Exposed credentials result in immediate rotation and alert escalation workflows.

---

## 17. Performance Optimization Strategy

Maintaining predictable system responsiveness requires proactive resource management:

* **CDN edge compression**:
  Static Next.js components and frontend files are compressed (Brotli) and cached on Azure Front Door edge points close to user locations.
* **Database Connection Pooling**:
  Stateless FastAPI services use PgBouncer to manage database connection scale, keeping execution latency low.
* **Parallel Asynchronous IO**:
  Heavy file processes run asynchronously on Service Bus queues, ensuring web servers process primary API flows with minimal friction.

---

## 18. Cost Optimization Strategy

Managing Azure budget allocations prevents infrastructure over-provisioning:

* **Container Scale-to-Zero Rules**:
  Non-production environments (DEV, QA, UAT) scale down to zero container instances after 30 minutes of inactivity, reducing resource costs.
* **Database Scaling Calendars**:
  Cosmos DB clusters automatically scale down compute resources during non-working hours in target regions, reducing non-operational overhead.
* **Varying AI Pricing Models**:
  Straightforward user queries utilize the cost-effective `gpt-4o-mini` API endpoint, conserving resources for complex analysis tasks.

---

## 19. Multi-Tenant Operational Isolation

Securing data schemas and system settings is maintained across application tiers:

* **Vnet Segment Isolation**:
  Isolated Azure App Environments use private routing rules to prevent cross-tenant coordinate scans.
* **Database Row-Level Security Rules**:
  PostgreSQL enforces tenant segregation, scoping read queries to the logged-in user's tenant context.
* **Compute Pod Isolation**:
  Container deployments allocate isolated memory namespaces to protect user sessions during high API volumes.

---

## 20. Enterprise Scalability Recommendations

As enterprise transaction volumes grow, the platform can scale through structural system enhancements:

1. **Database Read Replicas**:
   Move read-heavy reporting processes to read-replicas, preserving main database performance.
2. **Event Sourcing Strategy**:
   Compile audit actions into decoupled, chronological logs inside message queues, preparing systems for microservice transitions.
3. **Multi-Region Cluster Clustering**:
   Scale stateless compute tasks using container deployments across Azure regions, providing high availability for global enterprise clients.

---

## 21. PostgreSQL System Schema DDL Design (v15.0.0-PROD)

This unified database structure defines deployment records, environment states, Key Vault secrets registry, audit logs, and performance metrics under the `operations` namespace.

```sql
-- CORPSTAGE INFRASTRUCTURE, DEVOPS, & METRIC COMPLIANCE DDL (v15.0.0-PROD)
-- Database Platform: PostgreSQL 16+ with Row-Level Security.

CREATE SCHEMA IF NOT EXISTS operations;
CREATE SCHEMA IF NOT EXISTS telemetry;

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ==============================================================================
-- 1. ENVIRONMENT CONFIGURATIONS & COMPLIANCE (operations)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS operations.environment_configs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    environment_name VARCHAR(100) UNIQUE NOT NULL,    -- e.g., 'LOCAL', 'DEV', 'STAGING', 'PRISTINE_PROD'
    azure_region_deployment VARCHAR(100) NOT NULL,    -- e.g., 'westeurope', 'eastus2'
    is_actively_enabled BOOLEAN DEFAULT TRUE NOT NULL,
    
    maximum_container_scale INT DEFAULT 10 NOT NULL,
    minimum_container_scale INT DEFAULT 1 NOT NULL,
    database_pool_max_overflow INT DEFAULT 20 NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 2. IMMUTABLE VERSIONED SCHEMA MIGRATIONS (operations)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS operations.schema_migrations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    migration_version_tag VARCHAR(100) UNIQUE NOT NULL, -- e.g., 'v15.0.0-PROD'
    migration_file_name VARCHAR(255) NOT NULL,
    migration_hash_seal CHAR(64) NOT NULL,             -- Unique verification checksum of DDL execution contents
    
    execution_latency_ms INT NOT NULL,
    migration_status VARCHAR(50) DEFAULT 'RUNNING' NOT NULL CHECK (migration_status IN ('RUNNING', 'SUCCESS', 'FAILED', 'ROLLED_BACK')),
    executed_sql_script TEXT NOT NULL,
    
    created_by_user_id UUID NOT NULL,
    executed_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 3. DEPLOYMENTS & TRAFFIC MANAGEMENT (operations)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS operations.deployment_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    environment_id UUID NOT NULL REFERENCES operations.environment_configs(id) ON DELETE RESTRICT,
    active_version_tag VARCHAR(100) NOT NULL,          -- e.g., 'release-1.12.4'
    docker_image_digest CHAR(71) NOT NULL,             -- e.g., 'sha256:1a2b3c...'
    
    deployed_by_user_id UUID NOT NULL,
    change_changelog_summary TEXT NOT NULL,
    traffic_routing_percentage INT DEFAULT 100 NOT NULL CHECK (traffic_routing_percentage BETWEEN 0 AND 100),
    
    deployment_status_flag VARCHAR(50) DEFAULT 'INITIALIZING' NOT NULL CHECK (deployment_status_flag IN ('INITIALIZING', 'HEALTHY', 'CANCELED_HOLD', 'ROLLED_BACK_ALERT')),
    started_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    completed_at TIMESTAMP WITH TIME ZONE
);

CREATE TABLE IF NOT EXISTS operations.deployments_rollback_history (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    deployment_id UUID NOT NULL REFERENCES operations.deployment_records(id) ON DELETE CASCADE,
    rollback_trigger_reason TEXT NOT NULL,
    rollback_initiated_by_user_id UUID NOT NULL,
    
    target_stable_version_tag VARCHAR(100) NOT NULL,
    completed_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 4. AZURE KEY VAULT SECRETS INTEGRATION (operations)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS operations.vault_secret_metadata (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    secret_display_name VARCHAR(150) UNIQUE NOT NULL,  -- e.g. 'POSTGRES_DB_PASSWORD'
    key_vault_secret_name VARCHAR(255) NOT NULL,       -- Secret reference Key
    is_actively_rotated BOOLEAN DEFAULT TRUE NOT NULL,
    rotation_frequency_days INT DEFAULT 90 NOT NULL,
    
    last_rotated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    next_scheduled_rotation_at TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 5. RELATIONAL BACKUP & DISASTER RECOVERY (operations)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS operations.database_backups (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    environment_id UUID NOT NULL REFERENCES operations.environment_configs(id) ON DELETE RESTRICT,
    backup_file_name VARCHAR(255) NOT NULL,
    backup_storage_path TEXT NOT NULL,                 -- Secure S3/Azure Blob Storage URL
    
    backup_size_bytes BIGINT NOT NULL,
    cryptographic_hmac_seal CHAR(64) NOT NULL,         -- SHA256 validation seal
    backup_type VARCHAR(50) DEFAULT 'INCREMENTAL' NOT NULL CHECK (backup_type IN ('FULL_ARCHIVE', 'INCREMENTAL', 'BITEMPORAL_SNAP')),
    
    is_restorability_verified BOOLEAN DEFAULT FALSE NOT NULL,
    verification_tested_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS operations.disaster_recovery_drills (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    backup_id UUID NOT NULL REFERENCES operations.database_backups(id) ON DELETE RESTRICT,
    target_drill_environment VARCHAR(100) NOT NULL,
    
    measured_rto_duration_seconds INT NOT NULL,
    measured_rpo_duration_seconds INT NOT NULL,
    drill_status VARCHAR(50) DEFAULT 'RUNNING' NOT NULL CHECK (drill_status IN ('RUNNING', 'VALID_SUCCESS', 'DEGRADED_PERF', 'CRITICAL_FAILURE')),
    
    drill_auditor_comments TEXT,
    executed_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 6. AUDITED RELEASE APPROVALS (operations)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS operations.release_approvals (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    deployment_id UUID NOT NULL REFERENCES operations.deployment_records(id) ON DELETE CASCADE,
    approver_user_id UUID NOT NULL,
    assigned_governance_role VARCHAR(100) NOT NULL,    -- e.g. 'CFO Compliance Director'
    
    approval_verdict_comments TEXT,
    cryptographic_signature_token TEXT NOT NULL,       -- Verification payload matching role authority
    approved_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 7. OBSERVABILITY PERFORMANCE LOGS (telemetry)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS telemetry.app_telemetry_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    environment_id UUID NOT NULL REFERENCES operations.environment_configs(id) ON DELETE CASCADE,
    trace_id CHAR(32) NOT NULL,                        -- W3C OpenTelemetry compliant trace format
    tenant_id UUID NOT NULL,                           -- Rigid multitenant context ID
    
    operation_context_key VARCHAR(150) NOT NULL,       -- e.g. 'AZURE_OPENAI_SEARCH_EMBEDDING'
    average_processing_latency_ms INT NOT NULL,
    token_consumption_count INT DEFAULT 0,
    vector_retrieval_latency_ms INT,
    
    ocr_processing_latency_ms INT,
    message_queue_latency_ms INT,
    measured_hallucination_event BOOLEAN DEFAULT FALSE NOT NULL,
    
    system_success_flag BOOLEAN DEFAULT TRUE NOT NULL,
    logged_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 8. SYSTEM DATABASE INDEXES (Performance Strategy)
-- ==============================================================================

CREATE INDEX IF NOT EXISTS idx_deployments_env_status 
    ON operations.deployment_records(environment_id, deployment_status_flag);

CREATE INDEX IF NOT EXISTS idx_schema_migrations_tag 
    ON operations.schema_migrations(migration_version_tag);

CREATE INDEX IF NOT EXISTS idx_database_backups_verified 
    ON operations.database_backups(environment_id, is_restorability_verified, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_telemetry_tenant_logged 
    ON telemetry.app_telemetry_logs(tenant_id, logged_at DESC);

CREATE INDEX IF NOT EXISTS idx_telemetry_trace 
    ON telemetry.app_telemetry_logs(trace_id);

-- ==============================================================================
-- 9. SECURITY ROW-LEVEL SEGREGATION POLICIES (Tenant Isolation)
-- ==============================================================================

ALTER TABLE telemetry.app_telemetry_logs ENABLE ROW LEVEL SECURITY;

-- Note: Enforces multi-tenant restrictions across trace analytical databases.
CREATE POLICY tenant_isolation_telemetry_policy ON telemetry.app_telemetry_logs
    FOR ALL USING (tenant_id = current_setting('corpstage.current_tenant_id', true)::UUID);
