# CorpStage Enterprise Secure Auth & Tenant Architecture (Refined)
## High-Security, Multi-Tenant Hierarchy, & Operational Isolation Model (v2.0.0-PROD)

This specification details the refined, enterprise-grade authentication, tenant-context, and granular hierarchy-scoped RBAC architecture for the CorpStage Operational Intelligence Platform.

---

## 1. Hierarchy-Scoped RBAC & Organizational Boundaries

To support global conglomerates (e.g., matching the Rotterdam Smelting HQ along with sister plants in Rotterdam, Antwerp, and Hamburg), CorpStage enforces hierarchy leaf permissions. Access is no longer a simple binary tenant toggle but is inherited down an organizational tree.

### Organizational Boundary Taxonomy:
- **Tenant Node (Level 0)**: The ultimate financial & compliance boundary (e.g., `CorpStage Steel Group`).
- **Regional Container Node (Level 1)**: Regional clusters (e.g., `Western Europe Division`). Enforces regional tax policies or compliance boundaries.
- **Operational Plant/Entity Node (Level 2)**: Visual plant locations or physical smelting operations (e.g., `Rotterdam Smelting Plant`).
- **Production Asset / Cell (Level 3)**: Granular emission nodes (e.g., `Furnace Chamber #4`).

### Hierarchy Scoped Permission Matrix:
```
[Parent Tenant: CorpStage Steel Group]
       |
       +---> [Region: Western Europe]
       |            |
       |            +---> [Plant: Rotterdam Smelting HQ] (User A: Auth-Scope)
       |            |
       |            +---> [Plant: Hamburg Blast Units]
       |
       +---> [Region: North America]
                    |
                    +---> [Plant: Gary Indiana Works] (User B: Auth-Scope)
```
* **User A (Rotterdam Plant Level ESG Analyst)**: Inherits permissions only for Rotterdam. Queries to `/api/v1/metrics` automatically append plant filter conditions: `WHERE plant_id = 'rotterdam-uuid' AND tenant_id = 'tenant-uuid'`.
* **User B (North America Regional Auditor)**: Inherits visibility across Gary Indiana Works. Visually and logically blocked from accessing Western Europe metrics.

---

## 2. Active Tenant and Organization Context Switching

In high-density industrial systems, enterprise users (such as Lead ESG Auditors or Third-Party Compliance Partners) frequently oversee multi-holding structures. 

### Double-Cookie Contextual Session Registry:
1. **Canonical Primary Session Token**: Contains long-term credentials defining global memberships across the user's tenants map.
2. **Dynamic Context-Switching Handshake**:
   - To switch active workspaces from `CorpStage Steel Co.` to `CorpStage Logistical Units`, the user issues a context change query: `POST /api/v1/session/context`.
   - The Gateway validates membership permissions for the target tenant id.
   - Upon successful verification, the backend issues an updated short-lived **Active Context Token** containing the validated `tenant_id`, `tenant_slug`, and active `leaf_organizational_unit_id`.
   - The user interface reloads state boundaries in **under 50ms**, redirecting the user's layout to `/[tenant-slug]/dashboard` without purging their main primary connection.

---

## 3. High-Security Invitation Governance

Corporate safety dictates that onboarding links must never leak or remain open indefinitely.

### Strict Governance Lifecycle:
- **Short Horizon Expiration**: Links default to `72 hours` expiration for standard accounts, and `24 hours` for elevated roles (Company Admin, Auditor).
- **Manual & Automated Revocation**: Admins can invalidate pending invites at any time (`PATCH /api/v1/tenants/invitations/{id}/revoke`), instantly blacklisting tokens.
- **Acceptance Auditing**: Transition paths are monitored at every node:
  ```
  [Invite Entry] ---> [Token Redeemed] ---> [Verify IP Integrity / DNS match] ---> [Acceptance Complete & Logged]
  ```

---

## 4. Session Device Intelligence

To satisfy compliance regulations and defend against credential stuffing, sessions employ behavioral footprints:

* **Session Fingerprinting**: The login flow records client IP addresses, geolocational DNS resolutions, and device metadata string patterns.
* **Suspicious Activity Alerting (MFA Escalation Rules)**:
  - If a user session switches geographic contexts or changes device user-agent strings mid-session, the backend flags the request.
  - The middleware immediately intercept requests, restricting access to data layers and prompting an verification challenge.

---

## 5. Layered Authorization Middleware Flow (Security-by-Design)

Every API request undergoes layered verification gates. A verification failure at any gateway stops the request, preventing internal code execution and logging the event:

```
                            [ INCOMING HTTP REQUEST ]
                                        |
                                        v
   [ STAGE 1 ] JWT Signature Validation (Confirms cryptographic authenticity and expiry)
                                        |
                                        v
   [ STAGE 2 ] Tenant Scope Validation (Ensures user belongs to current target tenant ID)
                                        |
                                        v
   [ STAGE 3 ] RBAC Role Authorization (Permissions match requested action, e.g. "esg.edit")
                                        |
                                        v
   [ STAGE 4 ] Hierarchy Boundary Check (Resolves plant regional visibility limits)
                                        |
                                        v
   [ STAGE 5 ] Immutable Compliance Logging (Commits the audited footprint to log registry)
                                        |
                                        v
                            [ SECURED API EXECUTION ]
```

---

## 6. Soft User Deactivation & State Governance

To ensure audit trace continuity, CorpStage enforces **Non-Destructive User Records Lifecycle Management**. Deleting audit-trace users is strictly forbidden, as it would orphan historical verification entries.

### User Account States:
1. **Active**: Full access matching RBAC scopes.
2. **Suspended (Soft Lockdown)**: Sessions are invalidated. The user is prevented from logging in or receiving invitations, but their name, signatures, and verified metrics remain completely stable inside historical views.
3. **Archived**: Similar to suspended, but removed from standard member lists. This state is reserved for employees who have officially left the corporate group.

---

## 7. PostgreSQL Refined Relational Schema Design (DDL Specification)

This revised schema introduces soft-delete state trackers, hierarchical organization scopes, audit fields, feature-flags, tenant slugs, and security metrics tables.

```sql
-- CorpStage Enterprise Refined Database Schema (v2.0.0-PROD)

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Unified Tenant & Capabilities Configuration
CREATE TABLE tenants (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug VARCHAR(100) UNIQUE NOT NULL,                       -- URL Routing Parameter: e.g. 'corpstage-steel-rotterdam'
    company_name VARCHAR(255) NOT NULL,
    sector VARCHAR(100) NOT NULL,
    base_currency VARCHAR(10) DEFAULT 'USD',
    ebitda_baseline NUMERIC(15, 2) NOT NULL,
    status VARCHAR(50) DEFAULT 'onboarding' NOT NULL,        -- 'onboarding', 'active', 'suspended', 'archived'
    
    -- Feature Flag Architecture (JSONB for isolated system toggles)
    feature_flags JSONB DEFAULT '{"scope3_onboarding": false, "realtime_telemetry": false, "esg_accounting": true}'::JSONB NOT NULL,
    
    -- Immutable System Audit Columns
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    created_by UUID, -- System Bootstrap / Super-Admin UUID
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    updated_by UUID,
    deactivated_at TIMESTAMP WITH TIME ZONE,
    deactivated_by UUID
);

-- 2. Scoped Organizational Infrastructure Hierarchy
CREATE TABLE organizational_units (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    parent_unit_id UUID REFERENCES organizational_units(id) ON DELETE SET NULL, -- Self reference tree
    unit_name VARCHAR(150) NOT NULL,
    geography_region VARCHAR(100) NOT NULL,                  -- Regional boundaries scope: 'Western Europe', 'North America'
    unit_type VARCHAR(50) NOT NULL,                          -- 'HQ', 'Regional Segment', 'Facility Plant', 'Asset node'
    status VARCHAR(50) DEFAULT 'active' NOT NULL,            -- 'active', 'archived'
    
    -- Audit Tracks
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    created_by UUID NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    updated_by UUID NOT NULL
);

-- 3. Core Corporate Users Matrix
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    hashed_password VARCHAR(255) NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    user_status VARCHAR(50) DEFAULT 'active' NOT NULL,        -- 'active', 'suspended', 'archived'
    
    -- Security Configurations
    is_mfa_enabled BOOLEAN DEFAULT FALSE NOT NULL,
    mfa_secret_key VARCHAR(100),
    is_email_verified BOOLEAN DEFAULT FALSE NOT NULL,
    
    -- Audit Tracks
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    suspended_at TIMESTAMP WITH TIME ZONE,
    suspended_by UUID,
    archived_at TIMESTAMP WITH TIME ZONE,
    archived_by UUID
);

-- 4. Granular Membership Scopes (Mapping users to specific units or branches)
CREATE TABLE user_membership_scopes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    
    -- Boundary Scoping (Limits visibility to specific units only)
    scoped_unit_id UUID NOT NULL REFERENCES organizational_units(id) ON DELETE CASCADE,
    
    -- RBAC Roles Mapping Integrated with core compliance approvals
    assigned_role VARCHAR(50) NOT NULL,                      -- 'Company Admin', 'ESG Analyst', 'Auditor' etc.
    is_verifier_capable BOOLEAN DEFAULT FALSE NOT NULL,      -- Custom permission targeting high-integrity verifier sign-offs
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    created_by UUID NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    updated_by UUID NOT NULL
);

-- 5. Governance Secured Document Ingress and Approval Log
CREATE TABLE compliance_documents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    unit_id UUID NOT NULL REFERENCES organizational_units(id) ON DELETE CASCADE,
    file_name VARCHAR(255) NOT NULL,
    storage_path VARCHAR(1024) NOT NULL,
    sha256_hash CHAR(64) UNIQUE NOT NULL,
    status VARCHAR(50) DEFAULT 'processing' NOT NULL,        -- 'processing', 'needs_review', 'verified', 'flagged'
    
    -- Audit Tracking
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    created_by UUID NOT NULL REFERENCES users(id),
    approved_at TIMESTAMP WITH TIME ZONE,
    approved_by UUID REFERENCES users(id),
    deactivated_at TIMESTAMP WITH TIME ZONE,
    deactivated_by UUID REFERENCES users(id)
);

-- 6. Invitation Governance Lifecycle Table
CREATE TABLE user_invitations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    target_unit_id UUID NOT NULL REFERENCES organizational_units(id) ON DELETE CASCADE,
    email VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL,
    invitation_token VARCHAR(255) UNIQUE NOT NULL,
    status VARCHAR(50) DEFAULT 'pending' NOT NULL,          -- 'pending', 'accepted', 'revoked', 'expired'
    
    -- Expiry Configuration
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    created_by UUID NOT NULL REFERENCES users(id),
    revoked_at TIMESTAMP WITH TIME ZONE,
    revoked_by UUID REFERENCES users(id)
);

-- 7. Secure Session Device Intelligence Tracking Table
CREATE TABLE user_device_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    active_tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    ip_address VARCHAR(45) NOT NULL,
    user_agent TEXT NOT NULL,
    device_model VARCHAR(100),
    operating_system VARCHAR(100),
    geo_country VARCHAR(100),
    is_flagged_suspicious BOOLEAN DEFAULT FALSE NOT NULL,
    last_act_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()) NOT NULL
);
```

---

## 8. Indexing Strategy for Scaling Complex Scope Queries

To avoid latency overheads during hierarchy leaf parsing, the Database employs the following indices:

```sql
-- 1. Indexing slugs to optimize high performance Route matches
CREATE INDEX idx_tenants_slug ON tenants(slug);

-- 2. Multi-column indexing matching tenant isolation boundaries
CREATE INDEX idx_org_units_isolation ON organizational_units(tenant_id, parent_unit_id);

-- 3. Composite indexing to speed up user scoping checks during middleware passes
CREATE INDEX idx_membership_scoping ON user_membership_scopes(tenant_id, user_id, scoped_unit_id);

-- 4. Composite tracking on session device history for anomaly analytics queries
CREATE INDEX idx_user_sessions_device_intel ON user_device_sessions(user_id, is_flagged_suspicious);

-- 5. Invitation lookup index matching acceptance handshakes
CREATE INDEX idx_invitations_lookup ON user_invitations(invitation_token, status);
```

---

## 9. API Refinement Mapping

### 1. Active Context Switching Router (`/api/v1/session`)
* **Endpoint**: `PATCH /api/v1/session/context`
  - **Action**: Verifies user scopes inside `user_membership_scopes`.
  - **Response**: Emits updated Access Token updating headers with modified `tenant_id` and active boundary coordinates.

### 2. Feature-Flag Admin Configurations Router (`/api/v1/tenants/features`)
* **Endpoint**: `GET /api/v1/admin/tenants/{id}/features`
  - **Action**: Queries JSONB capabilities map in real-time. Allows Company Admins to activate specific SaaS modules (e.g., locking Scope-3 modules unless the tenant level flag is active).

### 3. Verification & Calibration Ownership API (`/api/v1/metrics`)
* **Endpoint**: `PATCH /api/v1/metrics/{id}/verify`
  - **Action**: Sets the audited emission record as "verified" using human intervention.
  - **Audit Impact**: Documents values into audit tables with parameters for `approved_by` and `approved_at`, locking downstream modifications.
