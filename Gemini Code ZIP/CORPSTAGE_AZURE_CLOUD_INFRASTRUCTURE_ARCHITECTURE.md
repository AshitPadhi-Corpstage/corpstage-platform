# CorpStage Azure Cloud Infrastructure & Enterprise Deployment Architecture
## High-Security, Multi-Tenant Virtual Net Segregation, Zero-Trust Managed Identities, Geo-Redundant PostgreSQL Flexible Cluster, and WORM Archive Storage (v16.0.0-PROD)

This specification defines the Azure cloud infrastructure topology, network boundaries, container runtimes, database clustering, storage access models, AI endpoint routing, disaster recovery paths, and security configurations for the **CorpStage Intelligence Platform**.

To support audited corporate sustainability and enterprise financial accounts during early stages without incurring premature microservice management penalties, CorpStage is deployed as a secure, containerized **Modular Monolith**.

---

## 1. Overall Azure Cloud Architecture

The cloud hosting engine partitions runtime computation layers and stateful systems into isolated subnets, eliminating inbound connections from public address pools.

```
+-------------------------------------------------------------------------------------------------------------------+
|                                            AZURE FRONT DOOR (WAF + CDN EDGE)                                      |
|  - Blocks OWASP attacks.           - Implements SSL/TLS terminations.     - Route static Next.js assets instantly.|
+-------------------------------------------------------------------------------------------------------------------+
                                                              | (Inbound Private Link VNet Integration)
                                                              v
+-------------------------------------------------------------------------------------------------------------------+
|                                      CORPSTAGE ISOLATED VIRTUAL NETWORK (VNET)                                    |
|                                                                                                                   |
|  [ SUBNET A: PUBLIC FRONTEND / APP SERVICE GATEWAY ]                                                              |
|  - Runs Azure Container Apps (ACA) Front-facing reverse proxy.                                                    |
|  - Strictly allows egress only through Azure NAT Gateways.                                                        |
|                                                             |                                                     |
|                                                             v (Private Virtual Peering Link)                      |
|                                                                                                                   |
|  [ SUBNET B: PRIVATE BACKEND COMPUTE LAYER ]                                                                      |
|  - Runs CorpStage FastAPI Backend Containers (Modular Monolith runtime).                                          |
|  - Resolves internal connections strictly via Private DNS zones and Azure Private Endpoints.                      |
|                                                             |                                                     |
|                                                             +------------------------------------+                |
|                                                             |                                    |                |
|                                                             v (Private Link IP)                  v (Private Link) |
|                                                                                                                   |
|  [ SUBNET C: STATEFUL DATA & SEARCH PLUGINS ]                                 [ SUBNET D: SECURED AI WORKLOAD ]   |
|  - Azure Database for PostgreSQL Flexible Server.                             - Azure OpenAI Endpoint (GPT-4o).   |
|  - Peer Read replicas.                                                        - Document Intelligence OCR Core.   |
|  - Azure AI Search Partitions.                                                                                    |
|  - Encrypted Blob Storage (WORM). - Azure Service Bus message brokers.                                            |
+-------------------------------------------------------------------------------------------------------------------+
```

---

## 2. Azure Network Topology

CorpStage enforces a strict **Zero-Trust Network Architecture (ZTNA)**. Inbound traffic only reaches computation containers after clearing Front Door filtering checkpoints.

```
       [ OUTSIDE REGULATORY OR PRIVATE ENTRANTS ]
                           |
                           v
              [ AZURE FRONT DOOR (TLS 1.3) ]
                           |
                           v (App Service Gateway with IP Restrictions)
         +-----------------+-----------------+
         |                                   |
         v (Subnet A: Ingress)               v (NAT Gateway Security Proxy)
 [ NEXT.JS INTEGRATED EDGE ] --------> [ OUTBOUND COMPLIANCE EGRESS ]
         |                                   |
         v (Virtual Private Link peering)    +------> Target supplier invoice links.
         |                                   +------> Outbound verification triggers.
         v (Subnet B: FastAPI Core)
 [ FASTAPI BACKEND WORKER ]
         |
         +-----------------+-----------------+
         | (Private IP)    | (Private IP)    | (Private IP)
         v                 v                 v
  [ PSQL DB CORE ]  [ AI SEARCH INDEX ] [ BLOB WORM STORAGE ]
```

### 2.1 Private Endpoints and DNS Zones
External access to operational resources (e.g., PostgreSQL, Key Vault, and Blob Storage) is blocked. All resources utilize Private Links mapping to dedicated virtual network interfaces inside private subnets:

* `privatelink.postgres.database.azure.com`
* `privatelink.vaultcore.azure.net`
* `privatelink.blob.core.windows.net`
* `privatelink.search.windows.net`
* `privatelink.openai.azure.com`

---

## 3. Frontend Deployment Architecture

The Web presentation workspace is served dynamically to Next.js clients, taking advantage of visual security protections and caching capabilities at edge nodes.

```
+---------------------------------------------------------------------------------------------------+
| AZURE FRONT DOOR INGRESS LAYERING                                                                 |
+---------------------------------------------------------------------------------------------------+
|  [ Client browser queries corpstage.com ] ----> [ WAF Inspection Gate ] ---> [ Edge Geo-Router ]  |
|                                                                                       |           |
|                                                                                       v           |
|                                                                              [ TLS Termination ]  |
|                                                                              - Enforces HTTPS only.
|                                                                              - Handshakes TLS 1.3.|
|                                                                                       |           |
|                                                                                       v           |
|  [ Azure CDN Edge Storage cache ] <----------- [ Next.js Routing Cache ] <------- [ Send Payload ] |
|  - Serves compiled React objects.              - Handles dynamic workspace pages.                 |
+---------------------------------------------------------------------------------------------------+
```

---

## 4. Backend Deployment Architecture

The backend FastAPI core runs on a resilient containerization platform, utilizing asynchronous message queues to process document ingestions without delays.

```
                                 [ FRONT DOOR ROUTING REQUEST ]
                                               |
                                               v
                             [ AZURE CONTAINER APPS INGRESS CONTROLLER ]
                                               |
                        +----------------------+----------------------+
                        |                                             |
                        v (Immediate UI Requests)                     v (Cpu-Heavy Background Tasks)
           [ FASTAPI COMPUTE CONTAINERS ]                [ ASYNC EXTRACTOR PODS ]
           - Processes dashboard KPIs.                   - Pulls from Service Bus.
           - Invokes database checks.                    - Performs OCR calculations.
           - Serves live copilot interactions.           - Compiles embeddings vectors.
                        |                                             |
                        +----------------------+----------------------+
                                               |
                                               v
                                [ AUTOSCALING METRIC WATCH ]
             - ACA monitors CPU and active message queues.
             - Scales dynamically: 1 pod (baseline) -> 12 pods (peak loading).
```

---

## 5. PostgreSQL Deployment Topology

CorpStage database storage decouples high-volume analytical reads from primary transactional processes, using asynchronous replication.

```
                              [ FASTAPI WRITE TRANSACTION PATH ]
                                              |
                                              v
                                [ PRIMARY PSQL FLEXIBLE SERVER ]
                                - Enforces double-materiality tables.
                                - Encapsulates secure audit-trail ledgers.
                                - Generates continuous WAL stream logs.
                                              |
                        +---------------------+---------------------+
                        | (Async Replication)                       | (Local Snapshot Backup)
                        v                                           v
            [ GEOGRAPHICAL READ REPLICA ]                [ AZURE BLOB SECURE ARCHIVE ]
            - Spain / France local replica.              - Point-in-Time Recovery images.
            - Processes reporting analytics.             - Retention schema logs: 7 Years.
            - Computes KPI variance trends.              - Storage format: Immutable WORM.
```

---

## 6. Azure Blob Storage Architecture

To withstand audit tracking, uploaded operational physical documents (certified invoices, utility bills, energy grid receipts) are filed in secure, isolated containers.

```
       [ OPERATOR INGESTS SOURCE DOCUMENT ]
                        |
                        v
         [ SECURED DATA INGRESS SERVICE ]
                        |
                        v (Validates SHA-256 Checksum values the file)
         [ UPLOAD TO TARGET CONTAINER ]
                        |
      +-----------------+-----------------+
      | (Hot Retrieval Path)              | (Cold Archive Path)
      v                                   v
[ `/tenant-{id}/raw-evidence/` ]    [ `/tenant-{id}/cold-archive/` ]
- Access model: Active processing.  - Access model: Closed archival state.
- Policy: Soft delete enabled.      - Policy: WORM locks (Immutability).
- Encryption: Customer Managed Keys.- Lifecycle: Hot -> Cool (30d) -> Archive (90d).
```

---

## 7. Azure OpenAI Deployment Strategy

The copilot accesses large language models over private connections, using rate controls and token budget tracking to optimize API consumption.

```
       [ FASTAPI DISPATCHES AI INQUIRY ]
                       |
                       v
         [ AZURE PRIVATE LINK SECTOR ]
                       |
                       v
         [ OPENAI COGNITIVE ROUTER ]
                       |
        +--------------+--------------+
        |                             |
        v (Factual KPI Commentary)    v (Greetings/Simple Prompts)
 [ GPT-4o DEPLOYMENT LAYER ]   [ GPT-4o-MINI DEPLOYMENT LAYER ]
 - Priority: High precision.   - Priority: Low latency and cost.
 - Allocation: 100K TPM scope. - Allocation: 250K TPM scope.
                       |
                       v
            [ API TOKEN TELEMETRY ] -> Inserts metrics inside `op_telemetry_logs` tables.
```

---

## 8. Azure AI Search Deployment Architecture

Vector representations and index patterns are stored in partitioned, multi-tenant databases designed for fast semantic search.

```
                     [ RETRIEVAL ENGINE TRIGGERED ] (Natural language search query)
                                   |
                                   v
                     [ VECTOR COORDINATE CONVERTER ] (API embedding generation)
                                   |
                                   v
                     [ AZURE AI SEARCH INSTANCE SECURED ]
                                   |
       +---------------------------+---------------------------+
       |                           |                           |
       v (Partition: Tenant 1)     v (Partition: Tenant 2)     v (Partition: Tenant 3)
 [ `index_tenant_0214a` ]    [ `index_tenant_0319f` ]    [ `index_tenant_0982c` ]
 - Schema: Cosine.           - Schema: Cosine.           - Schema: Cosine.
 - Metadata: Span-Q3-Opex.   - Metadata: EU-Grid-Span.   - Metadata: Fuel-Rates.
```

---

## 9. Azure Service Bus Architecture

The asynchronous execution plane orchestrates heavy workloads across transaction pipelines using partitioned message queues.

```
[ INGEST JOB RECEIVED ] -> [ SERVICE BUS ROUTING NAMESPACE ]
                                        |
       +--------------------------------+--------------------------------+
       |                                |                                |
       v (OCR Extraction Path)          v (Embedding Creation Path)      v (Notification Trigger Check)
[ `ocr-conversion-queue` ]      [ `vector-indexing-queue` ]      [ `system-alert-queue` ]
- Target: Doc processing worker. - Target: Embeddings processors.  - Target: Corporate compliance teams.
                                        |
                                        v
                            [ MESSAGE RETRY WORKFLOW ]
                            - Max attempts: 3.
                            - Backoff: Exponential.
                            - Failures: Routed to `dead-letter-queues` (DLQ) for admin review.
```

---

## 10. Key Vault & Secrets Architecture

Systems and resources authenticate using managed credentials, removing the need for plaintext keys within configuration files.

```
+-------------------------------------------------------------------------------------------------+
| SYSTEM ACCESS CREDENTIALS ENGINE                                                                |
+-------------------------------------------------------------------------------------------------+
|  1. Container registers authentication with Azure Active Directory.                             |
|  2. Enforces Role-Based Access Control (RBAC): ACA Managed Identity -> Key Vault Secrets User.  |
|  3. Private link resolves security path directly to backend memory structures.                  |
|  4. Keys remain secured inside HSM-protected hardware security modules.                         |
+-------------------------------------------------------------------------------------------------+
```

---

## 11. Observability & Monitoring Architecture

Operational statistics, API response times, and system trace points are aggregated using OpenTelemetry standards.

```
+-----------------------------------------------------------------------------------------------------+
| LOGS AND METRICS PIPELINE RUNS                                                                      |
+-----------------------------------------------------------------------------------------------------+
|  [ ACA Docker Containers ] --> [ OpenTelemetry Metrics Collector ] --> [ Azure Log Analytics Workspace ]|
|  - Cosine search query latency- Aggregates system metrics.            - Implements metric dashboards|
|  - OCR worker execution speed  - Logs bitemporal transaction events. - Emits alerts on failures.   |
+-----------------------------------------------------------------------------------------------------+
```

---

## 12. Disaster Recovery Architecture

The platform provides business continuity through multi-region system failover and active database replication.

```
       [ PRIMARY DEPLOYMENT AREA ] (Azure West Europe core)
                    |
                    +------------------------------------+
                    | (Synchronous Database Replication) | (Asynchronous Container Replication)
                    v                                    v
       [ ENHANCED DATA INTEGRITY DR ] (Azure North Europe recovery site)
                    |
                    v (Health checks verify primary outage)
       [ TRAFFIC CONTROL SHIFT ]
       - Routing switches DNS pointers via Front Door edge nodes.
       - Read replica promoted to primary write status within 4 minutes.
       - Failover completes with minimal disruption, meeting RTO and RPO targets.
```

---

## 13. Terraform Infrastructure Module Structure

```
terraform/
├── main.tf                 # Global composition matching modules to providers
├── variables.tf            # Subnet dimensions, sizing criteria, and global configurations
├── outputs.tf              # Returns network private IP allocations and Front Door URLs
├── providers.tf            # Declares AzureRM and AzureAD resource constraints
└── modules/
    ├── vnet_backbone/      # Provisions VNets, Subnets, Network Security Groups, and NAT Gateways
    ├── app_service_aca/    # Instantiates Container Apps, Ingresses, and Scaling policies
    ├── secure_postgresql/  # Allocates PostgreSQL Flexible server databases and replica clusters
    ├── core_keyvault/      # Deploys HSM-backed Key Vaults and Managed Identities
    ├── storage_blob/       # Provisions Blob accounts with advanced WORM configurations
    └── engine_search_ai/   # Configures Azure OpenAI and Azure AI Search instances
```

---

## 14. Environment Isolation Strategy

Environments are walled off within isolated virtual networks to prevent cross-environment data leaks:

```
+---------------------------------------------------------------------------------------------------+
| ISOLATION MATRIX ACROSS TARGET NETWORKS                                                           |
+---------------------------------------------------------------------------------------------------+
|  [ VNET 1: DEVELOPMENT ] --------> [ VNET 2: UAT / STAGING ] --------> [ VNET 3: PRODUCTION ]     |
|  - Developer Sandboxes.             - Performance simulations.         - Live Financials.         |
|  - Isolated database replica.       - Mirrors production scale.        - Private endpoints only.  |
|                                                                                                   |
|  * Peering between non-production VNETs and the Production VNET is blocked by security boundaries.|
+---------------------------------------------------------------------------------------------------+
```

---

## 15. Tenant-Safe Infrastructure Isolation

Multi-tenant data security is maintained using layered isolation mechanisms:

* **Relational Layer Segregation**:
  Ensured through PostgreSQL Row-Level Security (RLS) policies based on the user's validated tenant context.
* **Vector Index Segregation**:
  Azure AI Search isolates user datasets within dedicated index namespaces, preventing data leakage across tenants.
* **Blob Container Segregation**:
  Uploads are routed to isolated folders named with the user's validated tenant UUID: `/tenant-{id}/raw-evidence/file.pdf`.

---

## 16. AI Workload Governance Architecture

To protect API budgets and maintain high availability, OpenAI endpoints run under rate-limiting and performance safety controls:

```
[ AI QUERY INBOUND ] -> [ VALUE ESTIMATION GATE ] -> Is user query token volume unusual?
                                                                 |
                                            +--------------------+--------------------+
                                            v (Yes)                                   v (No)
                             [ THROTTLE AND REDIRECT REQUEST ]        [ DISPATCH TO AZURE OPENAI ]
                             - Route to lower-tier minified models.   - Complete RAG compilation.
                             - Apply active delay loops (throttling). - Log API costs to telemetry databases.
```

---

## 17. Cost Optimization Architecture

Infrastructure costs are managed using automated scale-to-zero configurations:

* **Calculated Computations**:
  Testing and development environments scale container sizes down to zero during hours of inactivity, reducing compute costs.
* **Database Dynamic Sizing**:
  PostgreSQL Flexible servers downsize performance tiers during weekends, automatically scaling up values before business hours.
* **Storage Lifecycle Rules**:
  Unused compliance reports and physical source documents migrate from hot storage tiers to cool and archival tiers after $90$ days.

---

## 18. Performance Optimization Strategy

The system minimizes latency through distributed caching and parallel task execution:

* **High-speed static delivery**:
  Static assets and compiled frontend templates are cached on global Edge nodes using CDN caching.
* **Database Connection Reuse**:
  Backend services use PgBouncer connection pooling to minimize connection overhead.
* **Parallel Asynchronous Processing**:
  Heavy file conversion and OCR processes are handled out-of-band using Service Bus task queues.

---

## 19. Security Governance Architecture

The platform enforces zero-trust security controls across all access vectors:

* **Privileged access only**:
  All system access requires role-based authentication governed by Azure Active Directory.
* **Private Network Restrictions**:
  Operational resources are accessible only through private subnets, with all public ingress blocked.
* **Continuous Vulnerability Scanning**:
  Container images are scanned for vulnerabilities prior to deployment, blocking images with critical safety alerts.

---

## 20. Enterprise Scalability Recommendations

As enterprise transaction volumes grow, the platform can scale through structural system enhancements:

1. **Analytical Read Partitioning**:
   Read-heavy analytical queries are routed to dedicated PostgreSQL read-replicas, preserving master database performance.
2. **Global Region Placement**:
   Container computations can deploy to multiple Azure regions, utilizing global load balancers to minimize user latency.
3. **Partitioned Search Indexes**:
   As datasets scale, Azure AI Search indexes are partitioned across regions to prevent search performance degradation.

---

## 21. PostgreSQL Infrastructure Schema DDL Design (v16.0.0-PROD)

This unified database structure defines cloud resource registries, cost allocation metrics, and disaster recovery tracking under the `infrastructure` namespace.

```sql
-- CORPSTAGE AZURE CLOUD INFRASTRUCTURE & RESOURCE GOVERNANCE DESIGN (v16.0.0-PROD)
-- Database Platform: PostgreSQL 16+ with Row-Level Security.

CREATE SCHEMA IF NOT EXISTS infrastructure;
CREATE SCHEMA IF NOT EXISTS billing;

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ==============================================================================
-- 1. CLOUD RESOURCES REGISTRIES (infrastructure)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS infrastructure.resource_registries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    resource_azure_id TEXT UNIQUE NOT NULL,            -- Azure Resource Manager ID URL URI
    resource_name VARCHAR(255) NOT NULL,
    resource_type_segment VARCHAR(100) NOT NULL,       -- e.g., 'MICROSOFT.DBFORPOSTGRESQL/FLEXIBLESERVERS'
    azure_region_location VARCHAR(100) NOT NULL,       -- e.g., 'westeurope'
    
    sku_capacity_tier VARCHAR(100) NOT NULL,           -- e.g., 'GP_Gen5_4'
    operational_state VARCHAR(50) DEFAULT 'ACTIVE' NOT NULL CHECK (operational_state IN ('ACTIVE', 'MAINTENANCE_HOLD', 'DEGRADED_PERF', 'DEALLOCATED')),
    is_critical_dependency BOOLEAN DEFAULT VARCHAR('TRUE')::BOOLEAN NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 2. PRIVATE ENDPOINT CONNECTIONS (infrastructure)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS infrastructure.private_endpoints (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    endpoint_display_name VARCHAR(150) UNIQUE NOT NULL, -- e.g. 'pe-postgres-prod'
    target_resource_id UUID NOT NULL REFERENCES infrastructure.resource_registries(id) ON DELETE RESTRICT,
    private_ip_address INET NOT NULL,                  -- Virtual network isolated IP address
    associated_dns_zone_url VARCHAR(255) NOT NULL,     -- e.g., 'privatelink.postgres.database.azure.com'
    
    is_actively_routing BOOLEAN DEFAULT TRUE NOT NULL,
    registered_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 3. ASYNC SERVICE BUS MONITORING (infrastructure)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS infrastructure.service_bus_metrics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    queue_name VARCHAR(150) UNIQUE NOT NULL,           -- e.g., 'ocr-conversion-queue'
    active_message_count INT DEFAULT 0 NOT NULL,
    dead_letter_count INT DEFAULT 0 NOT NULL,
    average_wait_duration_seconds NUMERIC(6,2),
    
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 4. DISASTER RECOVERY FAILOVER METRICS (infrastructure)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS infrastructure.dr_failover_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    primary_region_outage VARCHAR(100) NOT NULL,
    recovery_region_target VARCHAR(100) NOT NULL,
    failover_trigger_reason TEXT NOT NULL,
    
    rto_latency_seconds INT NOT NULL,                  -- Recovery Time Objective check
    rpo_latency_seconds INT NOT NULL,                  -- Recovery Point Objective check
    failover_status VARCHAR(50) DEFAULT 'RUNNING' NOT NULL CHECK (failover_status IN ('RUNNING', 'SUCCESS', 'DEGRADED_SPLIT_BRAIN', 'FAILED')),
    
    completed_at TIMESTAMP WITH TIME ZONE,
    executed_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 5. CLOUD SECURITY ROTATION SCHEDULERS (infrastructure)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS infrastructure.key_vault_rotations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    key_vault_id TEXT NOT NULL,
    secret_key_identifier VARCHAR(150) NOT NULL,
    rotation_type_tag VARCHAR(100) DEFAULT 'AUTO_90' NOT NULL,
    
    is_rotation_successful BOOLEAN DEFAULT TRUE NOT NULL,
    next_rotation_due DATE NOT NULL,
    completed_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 6. DYNAMIC COST SEGREGATION BY TENANT (billing)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS billing.cost_allocation_metrics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,                           -- Segregates billings across user accounts
    accounting_month DATE NOT NULL,
    
    postgres_storage_charge_usd NUMERIC(10,2) NOT NULL,
    ai_search_retrieval_charge_usd NUMERIC(10,2) NOT NULL,
    openai_token_charge_usd NUMERIC(10,2) NOT NULL,
    blob_evidence_charge_usd NUMERIC(10,2) NOT NULL,
    
    computed_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_monthly_tenant_bill UNIQUE (tenant_id, accounting_month)
);

-- ==============================================================================
-- 7. SYSTEM DATABASE INDEXES (Performance Strategy)
-- ==============================================================================

CREATE INDEX IF NOT EXISTS idx_resources_type_state 
    ON infrastructure.resource_registries(resource_type_segment, operational_state);

CREATE INDEX IF NOT EXISTS idx_endpoints_resource 
    ON infrastructure.private_endpoints(target_resource_id);

CREATE INDEX IF NOT EXISTS idx_allocation_monthly 
    ON billing.cost_allocation_metrics(tenant_id, accounting_month DESC);

-- ==============================================================================
-- 8. SECURITY ROW-LEVEL SEGREGATION POLICIES (Tenant Isolation)
-- ==============================================================================

ALTER TABLE billing.cost_allocation_metrics ENABLE ROW LEVEL SECURITY;

-- Note: Enforces multi-tenant restrictions across cloud resource cost accounting systems.
CREATE POLICY tenant_isolation_billing_policy ON billing.cost_allocation_metrics
    FOR ALL USING (tenant_id = current_setting('corpstage.current_tenant_id', true)::UUID);
