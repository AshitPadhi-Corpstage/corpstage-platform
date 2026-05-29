# CorpStage Auth & Tenant Architecture
## Authentication and Tenant Management Module Specification (v1.0.0-PROD)
This document outlines the system architecture, database DDL schemas, middleware hooks, and API specifications for the **Authentication and Tenant Management** module within the CorpStage Modular Monolith.

---

## 1. Module Architecture (Modular Monolith)

The Authentication & Tenant Management domain is structured as twin high-cohesion, low-coupling logical modules (`auth` and `tenant`) designed for future microservices isolation.

```
       +----------------------------------------------------------------------------------------+
       |                                    NEXT.JS UI LAYER                                    |
       +----------------------------------------------------------------------------------------+
                                                  |
                                                  | HTTPS Requests (SECURED REST)
                                                  v
+-----------------------------------------------------------------------------------------------+
|                                    FASTAPI MIDDLEWARE GATEWAY                                 |
|  - Entra ID / JWT Validation Middleware (Extracts Claims, TenantContext, and RBAC Scopes)       |
|  - RLS Session Injector Hook (Executes 'SET LOCAL app.current_tenant_uuid = {tenant_id}')     |
+-----------------------------------------------------------------------------------------------+
                                                  |
                    +-----------------------------+-----------------------------+
                    | (Authentication Calls)                                    | (Tenant / Org Matrix Calls)
                    v                                                           v
       +-------------------------+                                 +-------------------------+
       |    AUTH MODULE CORE     |                                 |    TENANT MODULE CORE   |
       |  - AuthService          |                                 |  - TenantService        |
       |  - UserRepository       |                                 |  - OrgHierarchyService  |
       |  - TokenManager (JWT)   |                                 |  - VerificationService  |
       +-------------------------+                                 +-------------------------+
                    |                                                           |
                    +-----------------------------+-----------------------------+
                                                  | Shared Transaction Pool
                                                  v
+-----------------------------------------------------------------------------------------------+
|                                   POSTGRESQL AUDIT DATA DESK                                  |
|  - Multi-Tenant RLS Enabled Tables ('tenants', 'users', 'user_roles', 'audit_logs')            |
+-----------------------------------------------------------------------------------------------+
```

---

## ## 2. Frontend Screen Flow

The Next.js operational suite manages Identity and Boundary onboarding through a multi-step, low-friction flow:

```
[Public URL Gateway]
        |
        +---> [ /auth/login ] -------------------------> [ /auth/mfa ] --------------------------> [ /dashboard ] (Direct Target)
        |         | (Failed login)                          | (Requires Verification)
        |         +---> [ /auth/forgot-password ]           +---> [ /auth/verify-registration ]
        |
[Invitations Link Hook]
        |
        v
  [ /auth/invitations/accept?token={xyz} ] ---> [ Match / Profile Setup ] ---> [ Redirect to Current Workspace Tenant Dashboard ]
```

---

## 3. Frontend Component Hierarchy (Next.js App Router)

```
src/
└── app/
    ├── (auth)/
    │   ├── login/
    │   │   ├── page.tsx                           # Login Card layout & error bounds
    │   │   └── _components/LoginForm.tsx          # Credentials verify logic + client checks
    │   ├── invitations/
    │   │   └── accept/
    │   │       └── page.tsx                       # Invitation redemption view
    │   └── verify/
    │       └── page.tsx                           # One-Time Pin / Code confirmation
    └── (portal)/
        ├── layout.tsx                             # Sidebar Navigation injector and session verification
        └── settings/
            └── tenant/
                ├── page.tsx                       # Management landing panel
                └── _components/
                    ├── OrgMatrixTree.tsx          # Interactive corporate parent-child relationship visualizer
                    ├── InviteCollaborator.tsx     # Unified trigger payload component
                    └── UserRbacTable.tsx          # Dense RBAC credential modification tables
```

---

## 4. Backend Service Structure (FastAPI Module)

The module implementation operates isolated interfaces matching standard repository patterns:

```
app/
├── core/
│   └── security/
│       ├── tokens.py           # JWT creation, decoding, revocation validation
│       └── hashing.py          # Cryptographic hashing of offline-verified components
├── modules/
│   ├── auth/
│   │   ├── router.py           # /api/v1/auth REST interface endpoints
│   │   ├── dependencies.py     # get_current_user, get_current_tenant_context (DI)
│   │   ├── services.py         # AuthService layer containing transaction orchestrations
│   │   ├── repositories.py     # Write models interfacing DB models securely
│   │   └── schemas.py          # Pydantic input/output schemas (LoginRequest, TokenPayload)
│   └── tenant/
│       ├── router.py           # /api/v1/tenants endpoints
│       ├── services.py         # Tenant Onboarding Service mapping parent hierarchies
│       ├── repositories.py     # Repository matching database execution
│       └── schemas.py          # TenantResponse, InviteMemberPayload validation
```

---

## 5. PostgreSQL Schema Design (DDL)

This design employs normalized, performance-optimized relational tables complete with strict foreign key mapping, default UTC timestamps, and tenant correlation identifiers.

```sql
-- Core CorpStage Database Schema (v1.0.0)

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Tenant Definition Table
CREATE TABLE tenants (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_name VARCHAR(255) NOT NULL,
    sector VARCHAR(100) NOT NULL,
    base_currency VARCHAR(10) DEFAULT 'USD',
    ebitda_baseline NUMERIC(15, 2) NOT NULL,
    status VARCHAR(50) DEFAULT 'active', -- 'active', 'suspended', 'onboarding'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- 2. Organization Corporate Hierarchy (Parent/Children relationships)
CREATE TABLE tenant_organizational_units (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    parent_unit_id UUID REFERENCES tenant_organizational_units(id) ON DELETE SET NULL,
    unit_name VARCHAR(150) NOT NULL,
    geography VARCHAR(100),
    is_operational_entity BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- 3. Core Users Entity
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    hashed_password VARCHAR(255) NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    is_mfa_enabled BOOLEAN DEFAULT FALSE NOT NULL,
    mfa_secret VARCHAR(100),
    is_email_verified BOOLEAN DEFAULT FALSE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- 4. Multi-Tenant Membership Mappings
CREATE TABLE tenant_memberships (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    role VARCHAR(50) NOT NULL, -- e.g. 'Super Admin', 'Company Admin', 'Auditor', 'ESG Manager'
    is_primary_tenant BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    CONSTRAINT unique_tenant_user_membership UNIQUE(tenant_id, user_id)
);

-- 5. User Invitations Table
CREATE TABLE user_invitations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    email VARCHAR(255) NOT NULL,
    target_role VARCHAR(50) NOT NULL,
    invitation_token VARCHAR(255) UNIQUE NOT NULL,
    invited_by UUID NOT NULL REFERENCES users(id) ON DELETE SET NULL,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    is_redeemed BOOLEAN DEFAULT FALSE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);

-- 6. Shared Immutable Security Audit Trace Logger
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID REFERENCES tenants(id) ON DELETE SET NULL,
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    action VARCHAR(100) NOT NULL,       -- e.g. 'USER_LOGIN', 'METRIC_VERIFIED'
    record_type VARCHAR(50) NOT NULL,   -- e.g. 'esg_metrics', 'auth'
    record_id VARCHAR(100) NOT NULL,    -- target ID trace
    details TEXT,
    ip_address VARCHAR(45) NOT NULL,
    user_agent TEXT
);
```

---

## 6. Tenant Isolation Strategy

Isolation utilizes **PostgreSQL Row-Level Security (RLS)** as the primary boundary defense. This prevents data cross-contamination.

1. **Pre-requisite Filter on Every Active Controller**:
   Each in-flight API request includes authentication details. The backend resolves the current user's active tenant ID based on JWT Claims.
2. **Postgres Session Transaction Context Injection**:
   Before executing the targeted query block, the database connection pool intercepts the transaction and sets a local session state:
   ```sql
   SET LOCAL app.current_tenant_uuid = 'tenant-uuid-placeholder';
   ```
3. **Application of Row-Level Security Rules**:
   The database enforces restriction filters on target rows automatically. Example application:
   ```sql
   ALTER TABLE tenant_organizational_units ENABLE ROW LEVEL SECURITY;
   ALTER TABLE tenant_memberships ENABLE ROW LEVEL SECURITY;
   ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

   CREATE POLICY tenant_isolation_on_org_units ON tenant_organizational_units
       FOR ALL USING (tenant_id = current_setting('app.current_tenant_uuid')::UUID);

   CREATE POLICY tenant_isolation_on_memberships ON tenant_memberships
       FOR ALL USING (tenant_id = current_setting('app.current_tenant_uuid')::UUID);
   ```

---

## 7. JWT Strategy

1. **Token Allocation Lifecycle**:
   - **Access Token**: Lifetime: `15 minutes`. Contains `user_id`, `email`, active `tenant_id`, and defined RBAC roles (`tenant_role`). High-entropy cryptographic signature (HMAC-SHA256).
   - **Refresh Token**: Lifetime: `7 days`. Placed in an `HttpOnly`, `Secure`, `SameSite=Strict` browser cookie payload.
2. **Access Token Payload Schema**:
   ```json
   {
     "sub": "user-uuid-123456",
     "email": "ashit.corpstage@gmail.com",
     "tenant_id": "tenant-corpstage-steel-001",
     "role": "Auditor",
     "exp": 1780000000,
     "iss": "https://api.corpstage.com"
   }
   ```
3. **Token Revocation Store**:
   Maintains a database blacklist trace of invalid sessions or tokens invalidated during manual Logouts, preventing replay attempts.

---

## 8. Role-Based Access Control (RBAC) Model

Standardized permission grid enforced during validation queries:

| Role | Operational Scope & Permissions | Corporate Domain Limit |
| :--- | :--- | :--- |
| **Super Admin** | Cross-tenant visibility, system parameters control, and master auditing indexes access. | Global |
| **Company Admin**| Onboards files, invites members, manipulates operational matrix structures, overrides any metrics. | Single Tenant |
| **ESG Manager** | Triggers OCR, views dashboards, reviews values, submits calibration proposals. | Single Tenant |
| **ESG Analyst** | Onboards documents, reviews extracted parameters, adds comments or context. | Single Tenant |
| **Auditor** | Reads full record traceability layers, signs off coordinates, verifies metadata trust scores. | Single Tenant / Read-Only |
| **Supplier User** | Updates direct Scope-3 activity logs or questionnaire values. | Scope-3 Units |
| **Business User** | Read-only reporting view of high-level carbon/EBITDA correlation dashboards. | Single Tenant |

---

## 9. Middleware Architecture (FastAPI Request Pipeline)

```
                            +--------------------------+
                            |       HTTP REQUEST       |
                            +--------------------------+
                                         |
                                         v
                            +--------------------------+
                            |     CORS Middleware      |
                            +--------------------------+
                                         |
                                         v
                            +--------------------------+
                            |    JWT Auth Extractor    | --> [Invalid/Expired Token] --> HALT [401 Unauthorized]
                            +--------------------------+
                                         |
                                         v
                            +--------------------------+
                            |  Tenant Context Resolver | --> [Access Contamination]  --> HALT [403 Forbidden]
                            +--------------------------+
                                         |
                                         v
                            +--------------------------+
                            |   PG Session Interceptor  | --> Inject app.current_tenant_uuid locally
                            +--------------------------+
                                         |
                                         v
                            +--------------------------+
                            |  Endpoint Execute Router |
                            +--------------------------+
```

---

## 10. API Endpoint Structure

### Endpoints Map `/api/v1/auth`

- `POST /api/v1/auth/register` (Corporate Workspace Initializer)
- `POST /api/v1/auth/login` (Returns token payloads and places cookie refreshers)
- `POST /api/v1/auth/refresh` (Consumes http-cookie to emit 15-minute access token)
- `POST /api/v1/auth/logout` (Blacklists session tokens and purges cookies)
- `POST /api/v1/auth/forgot-password` (Dispatches validation tokens)
- `POST /api/v1/auth/reset-password` (Consumes token with password parameters)

### Endpoints Map `/api/v1/tenants`

- `GET  /api/v1/tenants/me` (Resolves metadata profiling active workspaces)
- `PUT  /api/v1/tenants/me` (Modifies base settings such as EBITDA configurations)
- `GET  /api/v1/tenants/users` (Lists associated company members with RBAC mappings)
- `POST /api/v1/tenants/invitations` (Dispatches invitation tokens targeting specified roles)
- `DELETE /api/v1/tenants/users/{id}` (Removes matching member permissions context)

---

## 11. Security Recommendations

1. **HTTPS Boundary Transit Enforcement**: Ensure HTTP requests contain strict transport security headers (HSTS) with AES-256 SSL algorithms enabled at Azure API Management.
2. **Encryption at Rest**: Databases use Transparent Data Encryption (TDE) inside PostgreSQL to prevent offline data access.
3. **Database Secrets Isolation**: Prevent application parameters or passwords from living inside environment files. Source variable credentials dynamically from Azure Key Vault using Managed Service Identities (MSI).

---

## 12. Audit Logging Strategy

Audit logs are configured to be **append-only and non-modifiable**. 
- Action hooks trigger auditing entry builds instantly to compile operational proof of events.
- Writes use separate write operations mapping `audit_logs` entries. This ensures trace logs cannot be deleted or mutated by any standard role, satisfying compliance parameters.

---

## 13. High-Integrity User Onboarding & Invite Workflows

```
                           INVITATION WORKFLOW
+----------------------+        Token Link        +-----------------------+
|  Company Admin Invites| ======================> | Invitee Accepts Link  |
|  Analyst with Role   |                          | Opens accept page UI  |
+----------------------+                          +-----------------------+
                                                              |
                                                              v
+----------------------+   Binds Invitation To    +-----------------------+
| Creates Account &    | <======================= | Invitee Inputs Profile|
| Tenant Membership    |                          | Name & Password       |
+----------------------+                          +-----------------------+
```

---

## 14. Query Indexing Strategy

To guarantee high information density screens render in **under 150ms**, the relational storage layout incorporates target indexes on isolated search columns:

```sql
-- High-Performance Verification Queries Index Optimization
CREATE INDEX idx_tenant_memberships_tenant_id ON tenant_memberships(tenant_id);
CREATE INDEX idx_tenant_memberships_user_id ON tenant_memberships(user_id);
CREATE INDEX idx_user_invitations_token ON user_invitations(invitation_token);
CREATE INDEX idx_org_units_tenant_parent ON tenant_organizational_units(tenant_id, parent_unit_id);
CREATE INDEX idx_audit_logs_trace ON audit_logs(tenant_id, timestamp DESC);
```
