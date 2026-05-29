# CorpStage API Contracts, Integration Layer, & Enterprise SDK Architecture
## High-Security, Multi-Tenant API Gateway, Semantic Versioning, Signed Webhooks, Event-Driven Integrations, and Evidence-Linked API Lineage (v17.0.0-PROD)

This specification defines the unified architecture, data models, integration lifecycles, security protocols, database schemas, and multi-tenant isolation mechanisms for the **API Contracts, Integration Layer, and Enterprise SDKs** of the CorpStage Intelligence Platform.

Enterprise ESG and financial reporting depend on deterministic data entry and traceable metadata lineage. Desynchronized API contracts or loose, unauthenticated third-party webhook links create substantial regulatory and operational vulnerabilities. To eliminate these issues, CorpStage enforces **strict contract governance, evidence-grounded API responses, and zero-trust authentication bounds**. To keep operational and deployment overhead manageable, the integration gateway and event processor run as unified, performant modules within the **Modular Monolith** architecture, utilizing Azure Service Bus and PostgreSQL to scale asynchronously.

---

## 1. Overall API Architecture

The CorpStage API layer behaves like an enterprise developer operating system interface, providing secure, versioned, and audited access to operational and sustainability metadata.

```
       [ PARTNER SYSTEMS / ERP INTEGRATIONS ]             [ ENTERPRISE SDK CLIENTS ]
                         |                                           |
                         +---------------------+---------------------+
                                               | (HTTPS - TLS 1.3)
                                               v
                             [ AZURE FRONT DOOR / CLOUD WAF ]
                             - Threat Filtering & Rate Limiting.
                             - SSL/TLS Offloading and path routing.
                                               |
                                               v
                          [ INTEGRATION GATEWAY (FastAPI Engine) ]
     +-----------------------------------------+-----------------------------------------+
     |                                                                                   |
     v (Private Virtual Net)                                                             v (Asynchronous Event Broker)
[ INTEGRATION INTERCEPTOR ]                                                         [ SERVICE BUS INTEGRATOR ]
- JWT Validation & Scope Checks.                                                    - Ingests bulk ERP events.
- Extracts Tenant Context Key.                                                     - Manages retry queues.
     |                                                                                   |
     v                                                                                   v
[ SCHEMA VALIDATION ENGINE ]                                                        [ BULK PROCESSOR GRID ]
- Verifies input JSON schema mapping.                                               - Extracts invoice line items.
- Blocks unmapped drift fields.                                                     - Populates core schemas.
     |                                                                                   |
     +-----------------------------------------+-----------------------------------------+
                                               |
                                               v
                              [ SECURE ENTERPRISE CORE REPOSITORY ]
         +-------------------------------------+-------------------------------------+
         |                                     |                                     |
         v                                     v                                     v
[ DATABASE TRANSACTION ]             [ AZURE AI SEARCH ]                  [ WEBHOOK ENGINE ]
- Cosmos DB Postgres flexible.       - Semantic vector partitions.        - Signed hook delivery.
- RLS context enforcement.           - Lineage tracking indexes.          - Idempotency filters.
```

---

## 2. API Contract Governance Workflows

The evolution of any schema or endpoint parameter within the platform must clear rigorous governance checks to maintain uninterrupted operation across client integrations.

```
[ IDENTIFY CONTRACT DRIFT / CHANGE REQUEST ] ---> [ UPDATE OPENAPI 3.1 SPECIFICATIONS ]
                                                                |
                                                                v
                                              [ AUTOMATED DRIFT COMPARISON RUNS ]
                                              - Scans spec diff files against current API.
                                              - Classifies modifications: MAJOR, MINOR, or PATCH.
                                                                |
                                                                v
                                              [ BACKWARD COMPATIBILITY BLOCKER ]
                                              - If breaking change: Block deployment automatically.
                                              - Route change to Manual Deprecation Workflow.
                                                                |
                                                                v
                                              [ GENERATE STRIPPED SDK CLIENTS ]
                                              - Auto-generates type definitions for TS and Python.
                                              - Publishes compiled artifacts to private package feeds.
                                                                |
[ DEPLOYMENT GATES CLEARED ] <--- [ RELEASE MANAGER APPROVAL ] <--- [ EXECUTE COMPLIANCE SCHEMA WRITES ]
```

---

## 3. API Versioning Strategy

To balance rapid engineering velocity with enterprise contract stability, CorpStage implements a rigorous **Four-Tier API Versioning Strategy**:

1. **URL Path Major Versioning**:
   Any breaking changes (e.g., parameter deletions, non-backward compatible datatype transformations, or structural alterations) require a bump in the major URL prefix: `/api/v1/disclosure/` vs. `/api/v2/disclosure/`.
   
2. **Contextual Ingress Route Mapping**:
   The FastAPI gateway analyzes the `Accept-Version` or `X-Client-Version` HTTP headers to route incoming JSON requests to matching internal helper methods without duplicating core monolithic controllers:
   `Accept-Version: 2026-05.patch01`
   
3. **Structured Deprecation Lifecycle**:
   When an active API contract endpoint is flagged for deprecation:
   * **Deprecation Notice**: The gateway appends standardized HTTP response headers: `Sunset: Wed, 11 Nov 2026 23:59:59 GMT` and `Deprecation: true`.
   * **Transition Threshold**: Subscribing client teams receive automated warning alerts. The historical endpoint is maintained for a minimum of 180 days before final decommissioning.
   * **Schema Fallbacks**: An internal translation layer maps legacy payloads to updated database fields during the transition window, minimizing partner disruption.

---

## 4. Authentication & Authorization Architecture

All system integrations must pass through strict authentication boundaries before accessing tenant data resources.

```
       [ CLIENT DISPATCHES REQUEST ] (Utilizing Partner API Key or OAuth Token)
                     |
                     v
         [ ACCESS TOKEN AUTHENTICATOR ]
                     |
         +-----------+-----------+
         |                       |
         v (Path A: API Key)     v (Path B: OAuth2 JWT Token)
 [ VERIFY API KEY REGISTRY ]     [ ENTRA ID / JWT DECODING ]
 - Extracts Hash of Secret key.   - Decodes cryptographic signatures.
 - Checks expiration status.      - Validates Issuer and Audience flags.
         |                       |
         +-----------+-----------+
                     |
                     v
       [ TENANT CONTEXT GATEWAY ]
       - Extracts the tenant's validated UUID from the verified credentials context.
       - Dispatches user context to database RLS context variables.
                     |
                     v
       [ SCOPE & PARTNER ACCESS CHECKER ]
       - Matches token scopes against required endpoint scopes (e.g., `sustainability:kpi:read`).
       - Rejects request with HTTP 403 (Forbidden) if scope boundary is breached.
```

---

## 5. Webhook Architecture

External partners receive operational updates and processing alerts (e.g., OCR completion or KPI anomalies) through a robust, signed, and retry-orchestrated webhook delivery subsystem.

```
+---------------------------------------------------------------------------------------------------+
| GOVERNED WEBHOOK ISSUANCE PIPELINE                                                                |
+---------------------------------------------------------------------------------------------------+
|  [ Internal Event Triggered ] ---> [ Retrieve Active Subscribers ] ---> [ Calculate Payload HMAC ] |
|                                                                                      |            |
|                                                                                      v            |
|                                                                             [ DISPATCH WEBHOOK ]  |
|                                                                             - Encrypts payload.   |
|                                                                             - Appends Signature   |
|                                                                               and Replay Nonce.   |
|                                                                                      |            |
|                                                                                      v            |
|  [ Subscriber System Target ] <--------- [ Verify Idempotent Hook Receipt ] <------- [ POST Loop ] |
|  - Validates HMAC key signature.          - Captures response code (200 OK).                      |
|  - Stores Nonce to block replay.          - Fails execute retry loops on error.                   |
+---------------------------------------------------------------------------------------------------+
```

### 5.1 Webhook Verification Protocol & Security
To ensure webhook requests are not intercepted or forged, subscribing clients must verify signatures using standard HMAC-SHA256 calculations:

$$\text{X-CorpStage-Signature} = \text{HMAC-SHA256}(\text{SigningSecret}, \text{Timestamp} \mathbin{\Vert} \text{PayloadBody})$$

Subscribing servers reconstruct this signature. If the calculated signature does not match the header, or if the timestamp exceeds five minutes (preventing replay attacks), the request is dropped.

---

## 6. Event-Driven Integration Architecture

High-throughput, asynchronous data transfers are handled through structured message broker namespaces connected to the monolithic core engine.

```
       [ ENTERPRISE ERP DATA STREAM ] (High volume operations metrics)
                    |
                    v
       [ INGESTION API BOUNDARY GW ]
                    |
                    v (Appends correlation trace IDs)
       [ AZURE SERVICE BUS NAMESPACE ]
                    |
       +------------+------------+
       |                         |
       v (Partition Queue 1)     v (Partition Queue 2)
 [ `erp-costs-ingress` ]   [ `esg-metrics-ingress` ]
 - Ingests utility invoices.- Ingests carbon emission metrics.
                    |                         |
                    +------------+------------+
                                 |
                                 v
                     [ ASYNC EVENT RECONCILER ]
                     - Consumes event batches asynchronously.
                     - Registers transaction records in `integration_events` history table.
                     - Automatically flags duplicate event nonces (Idempotency).
```

---

## 7. SDK Architecture

Enterprise client integrations utilize strongly-typed SDKs, wrapping API requests in standardized helper methods with built-in telemetry tracing.

```typescript
// ==========================================
// Strongly-Typed TypeScript Enterprise SDK (v17)
// ==========================================
import axios, { AxiosInstance } from "axios";
import { createHmac } from "crypto";

export interface SDKConfig {
  apiKey: string;
  apiSecret: string;
  baseUrl?: string;
  tenantId: string;
}

export interface MetricPayload {
  kpiMetricCode: string;
  reportingYear: number;
  facilityId: string;
  rawActualsValue: number;
  metricUnit: string;
}

export class CorpStageClient {
  private client: AxiosInstance;
  private config: SDKConfig;

  constructor(config: SDKConfig) {
    this.config = config;
    this.client = axios.create({
      baseURL: config.baseUrl || "https://api.corpstage.com/v1",
      headers: {
        "X-CorpStage-Tenant-ID": config.tenantId,
        "Accept": "application/json",
      },
    });

    // Request trace interceptor
    this.client.interceptors.request.use((req) => {
      const timestamp = Math.floor(Date.now() / 1000).toString();
      const correlationId = crypto.randomUUID();
      
      req.headers["X-CorpStage-Correlation-ID"] = correlationId;
      req.headers["X-CorpStage-Timestamp"] = timestamp;
      req.headers["X-CorpStage-Signature"] = this.calculateSignature(timestamp, req.data);
      req.headers["Authorization"] = `Bearer ${config.apiKey}`;
      
      return req;
    });
  }

  private calculateSignature(timestamp: string, data: any): string {
    const payloadString = data ? JSON.stringify(data) : "";
    return createHmac("sha256", this.config.apiSecret)
      .update(`${timestamp}.${payloadString}`)
      .digest("hex");
  }

  public async submitKPIMetric(payload: MetricPayload): Promise<any> {
    try {
      const response = await this.client.post("/sustainability/metrics", payload);
      return response.data;
    } catch (error) {
      // Inherent Exponential Backoff Retry Logic
      return this.handleRetry(() => this.client.post("/sustainability/metrics", payload));
    }
  }

  private async handleRetry(fn: () => Promise<any>, retries = 3, delay = 500): Promise<any> {
    try {
      return await fn();
    } catch (error) {
      if (retries <= 0) throw error;
      await new Promise((resolve) => setTimeout(resolve, delay));
      return this.handleRetry(fn, retries - 1, delay * 2);
    }
  }
}
```

---

## 8. Integration Gateway Architecture

The API module handles incoming partner queries, validating integration keys and routing transactions using unified controller layouts.

```
       [ PARTNER API CALL RECEIVED ]
                     |
                     v
        [ FASTAPI SECURITY RUNWAY ]
        - Extracts authorization headers.
        - Verifies partner key matches valid `api_keys` records.
                     |
                     v
        [ ROUTE ACCESS MANAGER ]
        - Maps request URL to tenant profile.
        - Checks scope grants (e.g., sustainability:disclosures:read).
                     |
                     v
        [ STREAM INTEGRITY PROCESSOR ]
        - Generates internal event correlations.
        - Begins streaming transactional database writes.
```

---

## 9. API Observability Architecture

All API calls are traced using OpenTelemetry (OTel) standards, tracking processing latency, client token budgets, and integration error states.

```
[ INGRESS API METRIC RECEIVED ]
           |
           +-----> Latency Engine: Captures processing duration from ingress to payload return.
           +-----> Status Tracer: Records HTTP response status (200, 429, 500) against client keys.
           +-----> Trace Correlator: Links API gateway payloads to backend database transaction logs.
           |
           v
[ REALTIME AGGREGATION PIPELINE ] -> Writes records to `api_observability_metrics` tables
           |
           +-----> Active Rate Limiter alerts triggered when clients exceed 85% of rated quotas.
           +-----> Systems monitoring alert sent if API internal error rates exceed 1% over 5 minutes.
```

---

## 10. API Security Architecture

We secure endpoints through multi-layered authentication and transaction tracking policies:

```
+---------------------------------------------------------------------------------------------------+
| MULTI-TIER SECURITY BOUNDARY INSPECTOR                                                            |
+---------------------------------------------------------------------------------------------------+
|  [ Client Requests Access ] ----> [ SSL/TLS 1.3 Encryption ] ----> [ Rate Limiting Gateway ]       |
|                                                                                      |            |
|                                                                                      v            |
|                                                                             [ JWT Signature Check ]
|                                                                             - Declares tenant boundaries.
|                                                                             - Checks scope privileges.   |
|                                                                                      |            |
|                                                                                      v            |
|  [ Reject Request with HTTP 403 ] <-------- [ Cross-Tenant Check ] <--------- [ Verify Database Match ]
|  - Log security intrusion event              - Enforces RLS variables on SQL queries.              
+---------------------------------------------------------------------------------------------------+
```

---

## 11. PostgreSQL Schema Design (v17.0.0-PROD)

This schema namespace, `integration`, defines structures for API authentication, client metadata, logging history, and tracking variables under multi-tenant row security rules.

```sql
-- CORPSTAGE ENTERPRISE API, INTEGRATION, & SDK CONTRACT DDL (v17.0.0-PROD)
-- Database Platform: PostgreSQL 16+ with Row-Level Security.

CREATE SCHEMA IF NOT EXISTS integration;
CREATE SCHEMA IF NOT EXISTS events;

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ==============================================================================
-- 1. CLIENT REGISTRY & AUTHENTICATION (integration)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS integration.api_clients (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,                         -- Rigid multi-tenant boundary constraint
    client_name VARCHAR(150) NOT NULL,
    associated_role_category VARCHAR(100) NOT NULL CHECK (associated_role_category IN ('ERP_CONNECTOR', 'UTILITY_PARTNER', 'ESG_ANALYST_CLIENT', 'AUDITOR_INTERFACE')),
    
    is_actively_enabled BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS integration.api_scopes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    scope_key VARCHAR(100) UNIQUE NOT NULL,          -- e.g., 'sustainability:kpi:read', 'finance:ebitda:write'
    scope_description TEXT NOT NULL,
    is_restricted_to_admin BOOLEAN DEFAULT FALSE NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS integration.api_keys (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    api_client_id UUID NOT NULL REFERENCES integration.api_clients(id) ON DELETE CASCADE,
    api_key_fingerprint VARCHAR(64) UNIQUE NOT NULL, -- SHA-256 hash representation of the secret token
    api_key_masked VARCHAR(24) NOT NULL,            -- e.g., 'corp_key_v1_abcd...xyz'
    
    granted_scopes_list VARCHAR(100)[] NOT NULL,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    is_revoked BOOLEAN DEFAULT FALSE NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    last_used_at TIMESTAMP WITH TIME ZONE
);

-- ==============================================================================
-- 2. SCHEMAS, VERSIONS, & LIFE CYCLES (integration)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS integration.api_schema_versions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    major_version_prefix INT NOT NULL,              -- e.g., 1, 2
    minor_version_patch INT NOT NULL,               -- e.g., 12, 4
    specification_definition_json JSONB NOT NULL,   -- Complete OpenAPI spec dump of this model
    is_active_version BOOLEAN DEFAULT VARCHAR('TRUE')::BOOLEAN NOT NULL,
    
    published_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_schema_version UNIQUE (major_version_prefix, minor_version_patch)
);

CREATE TABLE IF NOT EXISTS integration.api_deprecation_registry (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    api_schema_version_id UUID NOT NULL REFERENCES integration.api_schema_versions(id) ON DELETE CASCADE,
    endpoint_target_path VARCHAR(255) NOT NULL,     -- e.g., '/api/v1/sustainability/emissions'
    deprecation_declared_date DATE NOT NULL,
    decommission_scheduled_date DATE NOT NULL,
    
    migration_guideline_urn TEXT NOT NULL,          -- Pointer to documentation manuals
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS integration.sdk_versions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    sdk_platform_type VARCHAR(50) NOT NULL CHECK (sdk_platform_type IN ('TYPESCRIPT', 'PYTHON', 'GO_LANG')),
    sdk_version_tag VARCHAR(100) UNIQUE NOT NULL,    -- e.g. 'v1.12.4'
    api_schema_version_id UUID NOT NULL REFERENCES integration.api_schema_versions(id) ON DELETE RESTRICT,
    
    binary_artifact_registry_url TEXT NOT NULL,     -- URL to published artifact package (NPM/PyPI)
    published_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 3. INTERACTIVE WEBHOOK ROUTER (integration)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS integration.webhook_registrations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    api_client_id UUID NOT NULL REFERENCES integration.api_clients(id) ON DELETE CASCADE,
    target_delivery_url TEXT NOT NULL,
    subscribed_events_list VARCHAR(100)[] NOT NULL,  -- e.g., ['kpi.anomaly.detected', 'ocr.conversion.done']
    
    hmac_signing_secret VARCHAR(64) NOT NULL,       -- Secret for payload signing
    is_actively_triggered BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS integration.webhook_delivery_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    webhook_registration_id UUID NOT NULL REFERENCES integration.webhook_registrations(id) ON DELETE CASCADE,
    dispatched_event_type VARCHAR(100) NOT NULL,
    payload_body_checksum CHAR(64) NOT NULL,        -- Hash of the payload for tracking verification
    
    attempt_index INT DEFAULT 1 NOT NULL,
    http_response_status INT NOT NULL,              -- e.g. 200, 502
    round_trip_latency_ms INT NOT NULL,
    
    delivery_status VARCHAR(50) DEFAULT 'QUEUED' NOT NULL CHECK (delivery_status IN ('QUEUED', 'SUCCESS', 'RETRYING', 'DEAD_LETTER_HOLD')),
    last_delivery_attempt_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 4. SYSTEM EVENT MANAGER & REPLAY REGISTRY (events)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS events.integration_events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    event_correlation_id UUID NOT NULL,              -- Correlation ID matching backend execution paths
    event_payload_content JSONB NOT NULL,
    event_type_source VARCHAR(150) NOT NULL,        -- e.g., 'ERP.OPERATIONAL.RAW_UTILITY'
    
    idempotency_nonce VARCHAR(100) UNIQUE NOT NULL, -- Prevents processing duplicate events
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS events.event_replay_registry (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    replay_initiated_by_user_id UUID NOT NULL,
    replay_reason_justification TEXT NOT NULL,
    target_start_timestamp TIMESTAMP WITH TIME ZONE NOT NULL,
    target_end_timestamp TIMESTAMP WITH TIME ZONE NOT NULL,
    
    total_events_replayed_count INT NOT NULL,
    replay_execution_status VARCHAR(50) DEFAULT 'RUNNING' NOT NULL CHECK (replay_execution_status IN ('RUNNING', 'COMPLETED', 'FAILED')),
    executed_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 5. REQUEST REGISTRY, RATIO PLUGINS, & GATEWAYS (integration)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS integration.request_trace_registry (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    api_key_id UUID NOT NULL REFERENCES integration.api_keys(id) ON DELETE CASCADE,
    correlation_trace_id CHAR(32) NOT NULL,         -- OpenTelemetry tracking key
    request_target_path VARCHAR(255) NOT NULL,      -- Target URL query string
    request_method_verb VARCHAR(10) NOT NULL,       -- e.g., 'POST'
    
    client_ip_address INET,
    user_agent_details TEXT,
    received_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS integration.api_request_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    trace_registry_id UUID NOT NULL REFERENCES integration.request_trace_registry(id) ON DELETE CASCADE,
    tenant_id UUID NOT NULL,
    
    http_response_code INT NOT NULL,                -- e.g. 429
    egress_payload_bytes INT DEFAULT 0 NOT NULL,
    processing_latency_ms INT NOT NULL,
    
    metrics_lineage_pointers JSONB,                 -- Coordinate references in returned data
    logged_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS integration.api_rate_limits (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    api_client_id UUID NOT NULL REFERENCES integration.api_clients(id) ON DELETE CASCADE,
    rate_limit_scope_tier VARCHAR(100) DEFAULT 'STANDARD_PARTNER' NOT NULL CHECK (rate_limit_scope_tier IN ('LOW_TIER_UTILITY', 'STANDARD_PARTNER', 'ENTERPRISE_ERP', 'AUDIT_UNLIMITED')),
    
    maximum_requests_per_minute INT DEFAULT 120 NOT NULL,
    concurrent_connections_limit INT DEFAULT 10 NOT NULL,
    is_actively_enforced BOOLEAN DEFAULT TRUE NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- ==============================================================================
-- 6. SYSTEM AUDITING & TELEMETRY OBSERVABILITY (integration)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS integration.integration_audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    performed_action VARCHAR(255) NOT NULL,         -- e.g. 'REVOKE_API_KEY'
    associated_client_identifier VARCHAR(150),
    action_reasoning_narrative TEXT NOT NULL,
    
    authorized_by_user_id UUID NOT NULL,
    system_client_ip_address INET,
    logged_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS integration.api_observability_metrics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL,
    logged_date DATE NOT NULL,
    
    total_calls_received INT DEFAULT 0 NOT NULL,
    mean_latency_ms INT DEFAULT 0 NOT NULL,
    rate_limit_denied_count INT DEFAULT 0 NOT NULL,
    webhook_success_percentage NUMERIC(5,2) DEFAULT 100.00 NOT NULL CHECK (webhook_success_percentage BETWEEN 0.00 AND 100.00),
    
    internal_error_count INT DEFAULT 0 NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_daily_tenant_api_metrics UNIQUE (tenant_id, logged_date)
);

-- ==============================================================================
-- 7. SYSTEM DATABASE INDEXES (Performance Strategy)
-- ==============================================================================

CREATE INDEX IF NOT EXISTS idx_api_keys_fingerprint 
    ON integration.api_keys(api_key_fingerprint) 
    WHERE is_revoked = FALSE;

CREATE INDEX IF NOT EXISTS idx_webhook_delivery_status 
    ON integration.webhook_delivery_logs(delivery_status, last_delivery_attempt_at) 
    WHERE delivery_status IN ('QUEUED', 'RETRYING');

CREATE INDEX IF NOT EXISTS idx_events_idempotency_nonce 
    ON events.integration_events(idempotency_nonce);

CREATE INDEX IF NOT EXISTS idx_trace_correlation 
    ON integration.request_trace_registry(correlation_trace_id);

CREATE INDEX IF NOT EXISTS idx_request_logs_tenant_logged 
    ON integration.api_request_logs(tenant_id, logged_at DESC);

-- ==============================================================================
-- 8. SECURITY DECORATORS: ROW-LEVEL SECURITY POLICIES (Tenant Isolation)
-- ==============================================================================

ALTER TABLE integration.api_clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE integration.webhook_registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE events.integration_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE integration.api_request_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE integration.integration_audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE integration.api_observability_metrics ENABLE ROW LEVEL SECURITY;

-- Note: Policies enforce tenant_id validations mapping to session context parameters.
CREATE POLICY tenant_isolation_clients_policy ON integration.api_clients
    FOR ALL USING (tenant_id = current_setting('corpstage.current_tenant_id', true)::UUID);

CREATE POLICY tenant_isolation_webhook_policy ON integration.webhook_registrations
    FOR ALL USING (tenant_id = current_setting('corpstage.current_tenant_id', true)::UUID);

CREATE POLICY tenant_isolation_events_policy ON events.integration_events
    FOR ALL USING (tenant_id = current_setting('corpstage.current_tenant_id', true)::UUID);

CREATE POLICY tenant_isolation_api_request_logs ON integration.api_request_logs
    FOR ALL USING (tenant_id = current_setting('corpstage.current_tenant_id', true)::UUID);

CREATE POLICY tenant_isolation_api_audit_logs ON integration.integration_audit_logs
    FOR ALL USING (tenant_id = current_setting('corpstage.current_tenant_id', true)::UUID);
