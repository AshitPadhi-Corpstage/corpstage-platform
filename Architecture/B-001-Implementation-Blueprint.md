B-001
IMPLEMENTATION BLUEPRINT
Version 1.0
Status: Build Preparation
________________________________________
SECTION 1
PURPOSE
This document defines the final engineering blueprint for implementing CorpStage.
This document supersedes detailed requirement discussions during development.
Developers shall use this document as the primary implementation guide.
________________________________________
SECTION 2
TECHNOLOGY STACK
Backend
Python 3.12

FastAPI

SQLAlchemy

Alembic

Pydantic
________________________________________
Database
PostgreSQL
________________________________________
Cache
Redis
________________________________________
Messaging
RabbitMQ
Version 1.
(Kafka can be introduced later.)
________________________________________
AI Layer
OpenAI

Azure OpenAI

Anthropic
Provider abstraction required.
________________________________________
Frontend
NextJS

TypeScript

Tailwind

ShadCN
________________________________________
Authentication
JWT

OAuth2

OIDC Ready
________________________________________
Containers
Docker

Docker Compose
________________________________________
SECTION 3
MVP MICROSERVICES
Foundation Services
IdentityService
Responsibilities:
Authentication

Users

Roles

Permissions
________________________________________
WorkspaceService
Responsibilities:
Workspaces

Memberships

Invitations

Settings
________________________________________
EntityService
Responsibilities:
Companies

Subsidiaries

Facilities

Hierarchy
________________________________________
AuditService
Responsibilities:
Audit Logs

History

Traceability
________________________________________
NotificationService
Responsibilities:
Email

In-App Notifications

Alerts
________________________________________
SECTION 4
SERVICE BUILD ORDER
Sprint 1
IdentityService

WorkspaceService

EntityService

AuditService

NotificationService
________________________________________
Sprint 2
DiscoveryService

ExtractionService

KnowledgeGraphService
________________________________________
Sprint 3
EvidenceService

GapService

AssignmentService
________________________________________
Sprint 4
MetricRegistryService

FrameworkMappingService
________________________________________
Sprint 5
DisclosureService

ReportingService
________________________________________
SECTION 5
REPOSITORY STRUCTURE
CorpStage

├── Backend
│
├── Frontend
│
├── Infrastructure
│
├── AI
│
├── Shared
│
└── Docs
________________________________________
Backend
Backend

└── Services

    ├── IdentityService

    ├── WorkspaceService

    ├── EntityService

    ├── AuditService

    └── NotificationService
________________________________________
END OF B-001 PART 1
CorpStage Database Ownership Model
AuthService
Owns:
auth_db
Tables:
users
user_credentials
user_sessions
roles
permissions
role_permissions
user_roles
mfa_settings
login_audit
Responsible for:
•	Authentication 
•	Authorization 
•	MFA 
•	Session Management 
Not responsible for:
•	Tenants 
•	ESG data 
•	Reports 
________________________________________
TenantService
Owns:
tenant_db
Tables:
tenants
tenant_settings
business_units
departments
locations
workspace_members
workspace_invitations
Responsible for:
•	Company onboarding 
•	Workspace hierarchy 
•	Tenant configuration 
________________________________________
IngestionService
Owns:
ingestion_db
Tables:
document_uploads
document_versions
document_metadata
document_processing_jobs
extraction_requests
extraction_results
Responsible for:
•	Document intake 
•	OCR 
•	AI extraction orchestration 
________________________________________
AIService
Owns:
ai_db
Tables:
prompts
prompt_versions
llm_models
ai_jobs
ai_responses
knowledge_graph_nodes
knowledge_graph_edges
embeddings
Responsible for:
•	LLM orchestration 
•	Knowledge Graph 
•	Vector Search 
•	AI lineage 
________________________________________
ReportingService
Owns:
reporting_db
Tables:
reports
report_versions
report_templates
generated_sections
disclosures
exports
Responsible for:
•	Report generation 
•	Disclosure production 
•	Export management 
________________________________________
Cross-Service Reference Rule
Suppose a user uploads a document.
In IngestionService:
document_uploads
-------------------------
document_id
tenant_id
uploaded_by_user_id
Question:
Who owns tenant_id?
Answer:
TenantService
Who owns uploaded_by_user_id?
Answer:
AuthService
But IngestionService still stores:
tenant_id
uploaded_by_user_id
as reference IDs only.
It does NOT create:
FOREIGN KEY
to another service database.
________________________________________
Golden Rule
Allowed:
document_id
tenant_id
user_id
report_id
as identifiers.
Not allowed:
JOIN auth.users
JOIN tenant.tenants
JOIN reporting.reports
across service databases.
________________________________________
CorpStage Global Identifier Strategy
Every major entity gets a globally unique identifier.
Example:
TEN-8f7a2d91
USR-1b45f890
DOC-a981f002
RPT-7761c123
Benefits:
•	Easy event tracking 
•	Easier migrations 
•	Safer integrations 
•	Human-readable debugging 
Internally we may still use:
UUID
as primary keys.
Example:
id UUID PRIMARY KEY
tenant_code VARCHAR(50)
where:
id = internal database key
tenant_code = external business identifier
________________________________________
CorpStage Schema Ownership Matrix
Domain	Owner Service
Users	AuthService
Roles	AuthService
Permissions	AuthService
Tenants	TenantService
Business Units	TenantService
Departments	TenantService
Documents	IngestionService
OCR Results	IngestionService
AI Extractions	AIService
Knowledge Graph	AIService
ESG Metrics	Future ESG Service
Reports	ReportingService
Disclosures	ReportingService
________________________________________
Decision Locked for B-001
We formally establish:
Rule B-001-DB-001
Every microservice owns its database schema.
Rule B-001-DB-002
No cross-database foreign keys.
Rule B-001-DB-003
Cross-service relationships use global IDs only.
Rule B-001-DB-004
All inter-service data access happens through APIs, events, or approved read models.
B-001 Part 3 – Canonical PostgreSQL Design Standards
Before creating a single table, we need platform-wide database standards.
These standards become mandatory for every current and future microservice.
________________________________________
Objective
Ensure that:
•	Every service looks the same 
•	Every developer follows the same patterns 
•	Migrations remain predictable 
•	Auditing is automatic 
•	Multi-tenancy remains secure 
•	Future scaling remains possible 
________________________________________
Rule B-001-DB-005
PostgreSQL is the System of Record
CorpStage standard database:
PostgreSQL 17+
Why:
•	Enterprise grade 
•	ACID compliant 
•	Excellent JSON support 
•	Strong indexing capabilities 
•	Supports Row Level Security 
•	Native partitioning 
•	Mature ecosystem 
________________________________________
Rule B-001-DB-006
UUID Primary Keys Everywhere
Every table must use:
id UUID PRIMARY KEY
Example:
CREATE TABLE users (
    id UUID PRIMARY KEY,
    email VARCHAR(255) NOT NULL
);
Never use:
SERIAL
BIGSERIAL
AUTO_INCREMENT
Reason:
•	Globally unique 
•	Safe across services 
•	Easier future sharding 
•	Better event-driven architecture 
________________________________________
Rule B-001-DB-007
Standard Audit Columns
Every table must contain:
created_at TIMESTAMPTZ NOT NULL
updated_at TIMESTAMPTZ NOT NULL

created_by UUID
updated_by UUID
Example:
CREATE TABLE tenants (
    id UUID PRIMARY KEY,

    created_at TIMESTAMPTZ NOT NULL,
    updated_at TIMESTAMPTZ NOT NULL,

    created_by UUID,
    updated_by UUID
);
Benefits:
•	Full traceability 
•	Regulatory compliance 
•	Easier troubleshooting 
________________________________________
Rule B-001-DB-008
Soft Delete Mandatory
Never physically delete business records.
Every table contains:
is_deleted BOOLEAN NOT NULL DEFAULT FALSE
deleted_at TIMESTAMPTZ
deleted_by UUID
Example:
UPDATE users
SET
    is_deleted = TRUE,
    deleted_at = NOW();
Instead of:
DELETE FROM users;
________________________________________
Rule B-001-DB-009
Tenant Isolation Standard
Every tenant-owned table must contain:
tenant_id UUID NOT NULL
Example:
documents
reports
metrics
workflows
tasks
Must include:
tenant_id
Platform tables may not need tenant_id:
Examples:
roles
permissions
system_configurations
framework_master_data
________________________________________
Rule B-001-DB-010
Naming Convention
Tables:
snake_case
plural
Examples:
users
roles
permissions
documents
reports
Not:
User
tblUsers
USERS
________________________________________
Columns:
snake_case
Examples:
first_name
last_name
created_at
tenant_id
________________________________________
Rule B-001-DB-011
Timestamp Standard
Always use:
TIMESTAMPTZ
Never use:
DATE
TIMESTAMP
for audit tracking.
Reason:
CorpStage is global.
Need timezone awareness.
Example:
created_at TIMESTAMPTZ
________________________________________
Rule B-001-DB-012
JSONB for Flexible Structures
Use PostgreSQL JSONB where structures vary.
Examples:
tenant_settings
report_configuration
ai_response_metadata
document_metadata
Example:
settings JSONB
Do NOT create hundreds of sparse columns for highly variable data.
________________________________________
Rule B-001-DB-013
Enum Strategy
Avoid PostgreSQL ENUM types.
Instead:
VARCHAR(50)
with application validation.
Example:
status VARCHAR(50)
Values:
ACTIVE
INACTIVE
PENDING
ARCHIVED
Reason:
PostgreSQL ENUM changes are painful during deployments.
________________________________________
Rule B-001-DB-014
Indexing Standards
Every table automatically gets:
Primary Key index:
id
Tenant index:
tenant_id
Audit index:
created_at
Examples:
CREATE INDEX idx_users_tenant_id
ON users(tenant_id);

CREATE INDEX idx_users_created_at
ON users(created_at);
________________________________________
Rule B-001-DB-015
Unique Constraint Standards
Examples:
Users:
email
must be unique.
UNIQUE(email)
Tenants:
tenant_code
must be unique.
UNIQUE(tenant_code)
Documents:
document_code
must be unique.
________________________________________
Rule B-001-DB-016
Large File Rule
Never store files in PostgreSQL.
Store only:
file_name
file_size
content_type
storage_url
checksum
Actual files go to:
Azure Blob Storage
or
AWS S3
or
MinIO
This is especially important for:
•	Sustainability reports 
•	ESG evidence documents 
•	PDFs 
•	Images 
•	Videos 
________________________________________
Rule B-001-DB-017
Migration Framework Standard
Every service uses:
Alembic
Migration folders:
Services
 └── AuthService
      └── migrations
No manual database changes in production.
All schema changes must be migration-driven.
________________________________________
Rule B-001-DB-018
Row-Level Security Ready
All tenant-owned tables must be designed so PostgreSQL RLS can be enabled later.
Therefore:
tenant_id NOT NULL
is mandatory.
This gives us a future path to:
CREATE POLICY ...
without redesigning schemas.
________________________________________
Canonical Base Table Template
Every major business table should approximately follow:
CREATE TABLE example_entities (
    id UUID PRIMARY KEY,

    tenant_id UUID NOT NULL,

    name VARCHAR(255) NOT NULL,
    description TEXT,

    created_at TIMESTAMPTZ NOT NULL,
    updated_at TIMESTAMPTZ NOT NULL,

    created_by UUID,
    updated_by UUID,

    is_deleted BOOLEAN NOT NULL DEFAULT FALSE,
    deleted_at TIMESTAMPTZ,
    deleted_by UUID
);
________________________________________
Decision Locked for B-001
Rule B-001-DB-005
PostgreSQL is the system of record.
Rule B-001-DB-006
UUID primary keys everywhere.
Rule B-001-DB-007
Mandatory audit columns.
Rule B-001-DB-008
Soft delete standard.
Rule B-001-DB-009
Tenant-owned tables require tenant_id.
Rule B-001-DB-010
Snake_case naming conventions.
Rule B-001-DB-011
TIMESTAMPTZ everywhere.
Rule B-001-DB-012
JSONB for flexible data.
Rule B-001-DB-013
Avoid PostgreSQL ENUMs.
Rule B-001-DB-014
Mandatory indexing standards.
Rule B-001-DB-015
Unique constraint standards.
Rule B-001-DB-016
No file storage in PostgreSQL.
Rule B-001-DB-017
Alembic-only migrations.
Rule B-001-DB-018
RLS-ready multi-tenant design.
B-001 Part 4 – AuthService Database Schema Design
This is the first actual implementation schema for CorpStage.
AuthService is the security foundation of the entire platform.
Its responsibilities are:
•	Authentication 
•	Authorization 
•	MFA 
•	Session Management 
•	Login Audit 
•	Password Management 
•	JWT Identity Provider 
It does NOT own tenants, departments, ESG data, documents, reports, or business hierarchy.
________________________________________
AuthService Database
auth_db
Schema Owner:
AuthService
________________________________________
Design Principle
We agreed earlier that:
A user may belong to multiple companies.
Example:
ashit@corpstage.com

Company A → ESG Manager
Company B → Auditor
Company C → Board Member
Therefore:
User
≠
Workspace Membership
Workspace membership belongs to TenantService.
AuthService only owns identity.
This is a critical architectural decision.
________________________________________
Table 1 — users
Purpose:
Master identity record.
users
Column	Type
id	UUID PK
user_code	VARCHAR(50) UNIQUE
email	VARCHAR(255) UNIQUE
first_name	VARCHAR(100)
last_name	VARCHAR(100)
display_name	VARCHAR(255)
phone_number	VARCHAR(50)
profile_image_url	TEXT
preferred_language	VARCHAR(20)
timezone	VARCHAR(100)
status	VARCHAR(50)
last_login_at	TIMESTAMPTZ
created_at	TIMESTAMPTZ
updated_at	TIMESTAMPTZ
created_by	UUID
updated_by	UUID
is_deleted	BOOLEAN
deleted_at	TIMESTAMPTZ
deleted_by	UUID
________________________________________
Status Values
ACTIVE
INACTIVE
LOCKED
SUSPENDED
PENDING_VERIFICATION
________________________________________
Table 2 — user_credentials
Purpose:
Separate sensitive credential storage.
user_credentials
Column	Type
id	UUID PK
user_id	UUID
password_hash	TEXT
password_algorithm	VARCHAR(50)
password_changed_at	TIMESTAMPTZ
failed_login_attempts	INTEGER
locked_until	TIMESTAMPTZ
password_expiry_at	TIMESTAMPTZ
created_at	TIMESTAMPTZ
updated_at	TIMESTAMPTZ
________________________________________
Notes
Password hashes only.
Never store:
plain text passwords
Recommended:
Argon2id
________________________________________
Table 3 — roles
Purpose:
Platform roles.
roles
Column	Type
id	UUID PK
role_code	VARCHAR(100) UNIQUE
role_name	VARCHAR(255)
description	TEXT
is_system_role	BOOLEAN
status	VARCHAR(50)
created_at	TIMESTAMPTZ
updated_at	TIMESTAMPTZ
________________________________________
Examples:
SUPER_ADMIN
TENANT_ADMIN
ESG_MANAGER
AUDITOR
BOARD_MEMBER
DATA_PROVIDER
________________________________________
Important Decision
Roles are templates.
Actual assignment happens in TenantService.
Why?
Because:
Same user
Different role
Different tenant
Example:
Ashit

Tenant A → ESG Manager

Tenant B → Auditor
TenantService owns that mapping.
________________________________________
Table 4 — permissions
Purpose:
Fine-grained authorization.
permissions
Column	Type
id	UUID PK
permission_code	VARCHAR(255) UNIQUE
permission_name	VARCHAR(255)
description	TEXT
created_at	TIMESTAMPTZ
updated_at	TIMESTAMPTZ
________________________________________
Examples:
REPORT_VIEW
REPORT_EDIT
DOCUMENT_UPLOAD
DOCUMENT_DELETE
TENANT_MANAGE
USER_INVITE
________________________________________
Table 5 — role_permissions
Purpose:
Permission assignment.
role_permissions
Column	Type
id	UUID PK
role_id	UUID
permission_id	UUID
created_at	TIMESTAMPTZ
________________________________________
Examples:
ESG_MANAGER
   → REPORT_EDIT

ESG_MANAGER
   → DOCUMENT_UPLOAD

AUDITOR
   → REPORT_VIEW
________________________________________
Table 6 — user_sessions
Purpose:
JWT session tracking.
user_sessions
Column	Type
id	UUID PK
user_id	UUID
refresh_token_hash	TEXT
device_name	VARCHAR(255)
browser	VARCHAR(255)
operating_system	VARCHAR(255)
ip_address	VARCHAR(255)
session_started_at	TIMESTAMPTZ
expires_at	TIMESTAMPTZ
revoked_at	TIMESTAMPTZ
created_at	TIMESTAMPTZ
________________________________________
Purpose:
Support:
Logout
Logout All Devices
Token Revocation
Device Tracking
________________________________________
Table 7 — mfa_settings
Purpose:
Multi-factor authentication.
mfa_settings
Column	Type
id	UUID PK
user_id	UUID
mfa_enabled	BOOLEAN
mfa_method	VARCHAR(50)
secret_key	TEXT
backup_codes	JSONB
created_at	TIMESTAMPTZ
updated_at	TIMESTAMPTZ
________________________________________
Supported Methods:
TOTP
EMAIL_OTP
SMS_OTP
Future:
FIDO2
Passkeys
________________________________________
Table 8 — login_audit
Purpose:
Security and compliance.
login_audit
Column	Type
id	UUID PK
user_id	UUID
email	VARCHAR(255)
login_result	VARCHAR(50)
failure_reason	VARCHAR(255)
ip_address	VARCHAR(255)
user_agent	TEXT
event_timestamp	TIMESTAMPTZ
________________________________________
Examples:
SUCCESS

FAILED_PASSWORD

FAILED_MFA

ACCOUNT_LOCKED
________________________________________
AuthService Entity Relationship Model
users
   │
   ├── user_credentials
   │
   ├── user_sessions
   │
   ├── mfa_settings
   │
   └── login_audit

roles
   │
   └── role_permissions
           │
           └── permissions
Notice:
NO tenant tables
Those belong elsewhere.
________________________________________
API Ownership Implications
AuthService will eventually expose:
POST /auth/register

POST /auth/login

POST /auth/logout

POST /auth/refresh

GET /users/{id}

GET /permissions

GET /roles
JWT claims will include:
{
  "sub": "USR-123",
  "email": "user@company.com"
}
Tenant context will be resolved later through TenantService.
________________________________________
Decision Locked for B-001
Rule B-001-AUTH-001
Identity and workspace membership are separate concerns.
Rule B-001-AUTH-002
AuthService owns users.
Rule B-001-AUTH-003
TenantService owns tenant-user role assignments.
Rule B-001-AUTH-004
Passwords stored only as Argon2id hashes.
Rule B-001-AUTH-005
JWT sessions tracked in user_sessions.
Rule B-001-AUTH-006
MFA mandatory-capable from Day 1.
Rule B-001-AUTH-007
All authentication activity recorded in login_audit.
B-001 Part 5 – TenantService Database Schema Design
Purpose
TenantService owns:
Multi-tenancy
Workspace hierarchy
Organization structure
User membership
Invitations
Tenant configuration
TenantService does NOT own:
Authentication
Passwords
JWT tokens
Documents
Reports
AI extraction
Those belong to other services.
________________________________________
Core Design Principle
We previously agreed that:
One User
can belong to
Many Companies
Example:
Ashit

Company A → ESG Manager

Company B → Auditor

Company C → Board Member
Therefore:
User
≠
Membership
AuthService owns:
users
TenantService owns:
workspace_members
This separation is critical.
________________________________________
Tenant Hierarchy
CorpStage supports:
Tenant
    ├── Business Unit
    │       ├── Department
    │       └── Department
    │
    ├── Business Unit
    │       ├── Department
    │       └── Department
    │
    └── Locations
Example:
ABC Manufacturing

Business Unit:
    Automotive

Business Unit:
    Chemicals

Department:
    Sustainability

Department:
    HR

Department:
    Operations

Locations:
    Bangalore
    Pune
    Singapore
________________________________________
Table 1 — tenants
Purpose:
Represents a customer organization.
tenants
Column	Type
id	UUID PK
tenant_code	VARCHAR(50) UNIQUE
legal_name	VARCHAR(500)
display_name	VARCHAR(255)
website	VARCHAR(500)
industry	VARCHAR(255)
company_size	VARCHAR(100)
headquarters_country	VARCHAR(100)
registration_number	VARCHAR(255)
tax_identifier	VARCHAR(255)
status	VARCHAR(50)
created_at	TIMESTAMPTZ
updated_at	TIMESTAMPTZ
created_by	UUID
updated_by	UUID
is_deleted	BOOLEAN
________________________________________
Status Values
ACTIVE
TRIAL
SUSPENDED
INACTIVE
________________________________________
Table 2 — tenant_settings
Purpose:
Tenant-specific configuration.
tenant_settings
Column	Type
id	UUID PK
tenant_id	UUID
settings_json	JSONB
created_at	TIMESTAMPTZ
updated_at	TIMESTAMPTZ
________________________________________
Example JSON:
{
  "default_language": "en",
  "timezone": "Asia/Kolkata",
  "mfa_required": true,
  "data_retention_years": 7,
  "branding": {
      "logo_url": "...",
      "primary_color": "#0F766E"
  }
}
________________________________________
Table 3 — business_units
Purpose:
Represents business divisions.
business_units
Column	Type
id	UUID PK
tenant_id	UUID
unit_code	VARCHAR(100)
unit_name	VARCHAR(255)
description	TEXT
status	VARCHAR(50)
created_at	TIMESTAMPTZ
updated_at	TIMESTAMPTZ
________________________________________
Examples:
Manufacturing

Healthcare

Energy

Retail
________________________________________
Table 4 — departments
Purpose:
Department hierarchy.
departments
Column	Type
id	UUID PK
tenant_id	UUID
business_unit_id	UUID
department_code	VARCHAR(100)
department_name	VARCHAR(255)
description	TEXT
created_at	TIMESTAMPTZ
updated_at	TIMESTAMPTZ
________________________________________
Examples:
HR

Sustainability

Finance

Operations
________________________________________
Table 5 — locations
Purpose:
Operational locations.
locations
Column	Type
id	UUID PK
tenant_id	UUID
location_code	VARCHAR(100)
location_name	VARCHAR(255)
country	VARCHAR(100)
state_region	VARCHAR(100)
city	VARCHAR(100)
address_line_1	VARCHAR(500)
address_line_2	VARCHAR(500)
postal_code	VARCHAR(50)
latitude	DECIMAL
longitude	DECIMAL
created_at	TIMESTAMPTZ
updated_at	TIMESTAMPTZ
________________________________________
Examples:
Bangalore Plant

Pune Office

Singapore Regional HQ
________________________________________
Table 6 — workspace_members
This is the most important table.
Purpose:
Connect users to tenants.
workspace_members
Column	Type
id	UUID PK
tenant_id	UUID
user_id	UUID
role_id	UUID
business_unit_id	UUID NULL
department_id	UUID NULL
status	VARCHAR(50)
joined_at	TIMESTAMPTZ
invited_by	UUID
created_at	TIMESTAMPTZ
________________________________________
Example:
tenant_id = ABC Manufacturing

user_id = Ashit

role_id = ESG_MANAGER
This creates:
Ashit
belongs to
ABC Manufacturing
as ESG Manager
________________________________________
Important Rule
A single user may have:
Multiple workspace memberships
Example:
Ashit

Tenant A → ESG Manager

Tenant B → Auditor

Tenant C → Board Member
Same Auth user.
Different memberships.
________________________________________
Table 7 — workspace_invitations
Purpose:
Invite users.
workspace_invitations
Column	Type
id	UUID PK
tenant_id	UUID
email	VARCHAR(255)
role_id	UUID
invitation_token	TEXT
expires_at	TIMESTAMPTZ
accepted_at	TIMESTAMPTZ
invited_by	UUID
status	VARCHAR(50)
created_at	TIMESTAMPTZ
________________________________________
Status:
PENDING
ACCEPTED
EXPIRED
REVOKED
________________________________________
Future Scalability Enhancement
I recommend adding one more table now rather than later.
Table 8 — tenant_frameworks
Purpose:
Track frameworks enabled per tenant.
tenant_frameworks
Column	Type
id	UUID PK
tenant_id	UUID
framework_code	VARCHAR(100)
enabled	BOOLEAN
enabled_at	TIMESTAMPTZ
________________________________________
Examples:
GRI
SASB
CSRD
ISSB
BRSR
TCFD
CDP
UNGC
SDG
This will become very important for R-004 and R-005.
________________________________________
TenantService Relationship Model
tenants
    │
    ├── tenant_settings
    │
    ├── business_units
    │       │
    │       └── departments
    │
    ├── locations
    │
    ├── workspace_members
    │
    ├── workspace_invitations
    │
    └── tenant_frameworks
________________________________________
Decision Locked for B-001
Rule B-001-TENANT-001
TenantService owns organizational hierarchy.
Rule B-001-TENANT-002
Users are owned by AuthService.
Rule B-001-TENANT-003
Memberships are owned by TenantService.
Rule B-001-TENANT-004
A user may belong to multiple tenants.
Rule B-001-TENANT-005
Roles are assigned through workspace_members.
Rule B-001-TENANT-006
Framework enablement is tenant-specific.
Rule B-001-TENANT-007
All ESG operational data will ultimately resolve to a tenant.
________________________________________
Before moving to Part 6, one architectural observation:
For an ESG platform of CorpStage's scope, we will eventually need a dedicated ESG Core Service (Metrics, Evidence, Assessments, Framework Mapping) rather than putting all ESG data into AIService or ReportingService. I would introduce that formally in Part 6/7 because it affects long-term scalability.

B-001 Part 6 – ESGCoreService Database Schema Design
Why ESGCoreService Exists
The CorpStage platform is fundamentally an ESG Intelligence Platform.
Therefore the most valuable assets are:
ESG Metrics
Framework Mapping
Evidence Traceability
Materiality
KPIs
Benchmarks
Scores
Targets
These should not live inside:
AIService
or
ReportingService
They deserve their own bounded context.
________________________________________
ESGCoreService Owns
Framework Catalog
Metric Catalog
Metric Values
Evidence Relationships
Materiality Assessments
KPIs
Targets
Benchmarks
SDG Mapping
ESG Scores
________________________________________
ESGCoreService Database
esg_core_db
________________________________________
Table 1 — frameworks
Purpose:
Master catalog of ESG frameworks.
frameworks
Column	Type
id	UUID PK
framework_code	VARCHAR(100) UNIQUE
framework_name	VARCHAR(255)
version	VARCHAR(50)
description	TEXT
status	VARCHAR(50)
created_at	TIMESTAMPTZ
updated_at	TIMESTAMPTZ
________________________________________
Examples:
GRI
SASB
ISSB
CSRD
BRSR
CDP
TCFD
UNGC
SDG
________________________________________
Table 2 — framework_disclosures
Purpose:
Disclosure requirements inside a framework.
framework_disclosures
Column	Type
id	UUID PK
framework_id	UUID
disclosure_code	VARCHAR(100)
disclosure_title	VARCHAR(500)
disclosure_description	TEXT
created_at	TIMESTAMPTZ
________________________________________
Examples:
GRI 305-1
GRI 305-2
BRSR E1
ISSB S2
________________________________________
Table 3 — canonical_metrics
This is the most important table in CorpStage.
Purpose:
Single source of truth for ESG metrics.
canonical_metrics
Column	Type
id	UUID PK
metric_code	VARCHAR(100) UNIQUE
metric_name	VARCHAR(500)
metric_category	VARCHAR(100)
unit_of_measure	VARCHAR(100)
description	TEXT
created_at	TIMESTAMPTZ
________________________________________
Examples:
TOTAL_GHG_EMISSIONS

SCOPE_1_EMISSIONS

SCOPE_2_EMISSIONS

FEMALE_EMPLOYEES

BOARD_DIVERSITY

WATER_WITHDRAWAL
________________________________________
Table 4 — disclosure_metric_mappings
Purpose:
Maps frameworks to canonical metrics.
disclosure_metric_mappings
Column	Type
id	UUID PK
disclosure_id	UUID
metric_id	UUID
mapping_strength	VARCHAR(50)
created_at	TIMESTAMPTZ
________________________________________
Example:
GRI 305-1
      ↓
SCOPE_1_EMISSIONS

ISSB S2
      ↓
SCOPE_1_EMISSIONS
This enables:
Collect Once
Report Everywhere
which is a core CorpStage value proposition.
________________________________________
Table 5 — metric_values
Purpose:
Stores actual ESG data.
metric_values
Column	Type
id	UUID PK
tenant_id	UUID
metric_id	UUID
reporting_period	VARCHAR(50)
value_numeric	DECIMAL(20,6)
value_text	TEXT
confidence_score	DECIMAL(5,2)
source_type	VARCHAR(50)
created_at	TIMESTAMPTZ
________________________________________
Source Types:
MANUAL
DOCUMENT_EXTRACTION
API_IMPORT
CALCULATED
________________________________________
Table 6 — metric_evidence_links
Purpose:
Trace every metric to evidence.
metric_evidence_links
Column	Type
id	UUID PK
metric_value_id	UUID
document_id	UUID
extraction_reference	UUID
evidence_page	INTEGER
confidence_score	DECIMAL(5,2)
created_at	TIMESTAMPTZ
________________________________________
This supports:
Auditability
Explainability
Evidence Traceability
One of the strongest differentiators for CorpStage.
________________________________________
Table 7 — materiality_assessments
Purpose:
Double materiality.
materiality_assessments
Column	Type
id	UUID PK
tenant_id	UUID
assessment_name	VARCHAR(255)
methodology	VARCHAR(255)
status	VARCHAR(50)
completed_at	TIMESTAMPTZ
created_at	TIMESTAMPTZ
________________________________________
Table 8 — material_topics
Purpose:
Topics evaluated during assessment.
material_topics
Column	Type
id	UUID PK
assessment_id	UUID
topic_name	VARCHAR(255)
impact_score	DECIMAL(10,2)
financial_score	DECIMAL(10,2)
overall_score	DECIMAL(10,2)
created_at	TIMESTAMPTZ
________________________________________
Examples:
Climate Change

Human Rights

Water Stewardship

Data Privacy
________________________________________
Table 9 — kpis
Purpose:
Tenant KPI catalog.
kpis
Column	Type
id	UUID PK
tenant_id	UUID
kpi_code	VARCHAR(100)
kpi_name	VARCHAR(255)
metric_id	UUID
target_value	DECIMAL
unit_of_measure	VARCHAR(100)
created_at	TIMESTAMPTZ
________________________________________
Examples:
Net Zero Target

Women Leadership %

Energy Reduction %

Waste Diversion %
________________________________________
Table 10 — benchmark_sets
Purpose:
Industry benchmarks.
benchmark_sets
Column	Type
id	UUID PK
benchmark_name	VARCHAR(255)
industry	VARCHAR(255)
region	VARCHAR(255)
source	VARCHAR(255)
created_at	TIMESTAMPTZ
________________________________________
Table 11 — benchmark_values
Purpose:
Benchmark values for metrics.
benchmark_values
Column	Type
id	UUID PK
benchmark_set_id	UUID
metric_id	UUID
benchmark_value	DECIMAL
created_at	TIMESTAMPTZ
________________________________________
Table 12 — sdg_mappings
Purpose:
Map ESG metrics to UN SDGs.
sdg_mappings
Column	Type
id	UUID PK
metric_id	UUID
sdg_number	INTEGER
sdg_target	VARCHAR(255)
created_at	TIMESTAMPTZ
________________________________________
Example:
SCOPE_1_EMISSIONS
      ↓
SDG 13
Climate Action
________________________________________
ESGCoreService Relationship Model
frameworks
    │
    └── framework_disclosures
            │
            └── disclosure_metric_mappings
                    │
                    └── canonical_metrics
                            │
                            ├── metric_values
                            │       │
                            │       └── metric_evidence_links
                            │
                            ├── kpis
                            │
                            ├── benchmark_values
                            │
                            └── sdg_mappings

materiality_assessments
    │
    └── material_topics
________________________________________
Critical Architectural Decision
Metric Values belong in ESGCoreService, not AIService.
AI extracts.
ESGCore owns truth.
Document
    ↓
IngestionService

Extraction
    ↓
AIService

Validated Metric
    ↓
ESGCoreService

Report
    ↓
ReportingService
This separation will save us enormous complexity later.
________________________________________
Decision Locked for B-001
Rule B-001-ESG-001
ESGCoreService is the system of record for ESG data.
Rule B-001-ESG-002
Canonical metrics are the foundation of all reporting.
Rule B-001-ESG-003
Framework mappings are many-to-many.
Rule B-001-ESG-004
Every metric must support evidence traceability.
Rule B-001-ESG-005
AI extracts data; ESGCore owns validated ESG truth.
Rule B-001-ESG-006
Materiality assessments are first-class entities.
Rule B-001-ESG-007
Collect once, report everywhere is enabled through canonical metrics.

B-001 Part 7 – IngestionService Database Schema Design
This part is extremely important because every ESG platform ultimately lives or dies by evidence quality.
Most ESG products focus on reporting.
CorpStage's differentiator is:
Evidence First
AI Second
Reporting Third
Everything starts with documents.
________________________________________
IngestionService Mission
Own the complete lifecycle of:
Document Upload
Document Storage References
Document Classification
OCR
Versioning
Processing Pipelines
Evidence Tracking
Extraction Requests
IngestionService does NOT own:
AI prompts
Knowledge Graph
Canonical Metrics
Reports
Those belong elsewhere.
________________________________________
Service Boundary
User Upload
     ↓
IngestionService
     ↓
AIService
     ↓
ESGCoreService
     ↓
ReportingService
________________________________________
Database
ingestion_db
________________________________________
Design Principle
A document is a corporate asset.
We must assume:
One document
may generate
hundreds of ESG metrics
thousands of extracted facts
multiple reports
Therefore document lineage must never be lost.
________________________________________
Table 1 — documents
Master document record.
documents
Column	Type
id	UUID PK
tenant_id	UUID
document_code	VARCHAR(100) UNIQUE
file_name	VARCHAR(500)
original_file_name	VARCHAR(500)
content_type	VARCHAR(255)
file_size_bytes	BIGINT
storage_url	TEXT
checksum_sha256	VARCHAR(255)
upload_status	VARCHAR(50)
uploaded_by	UUID
uploaded_at	TIMESTAMPTZ
created_at	TIMESTAMPTZ
updated_at	TIMESTAMPTZ
________________________________________
Upload Status
UPLOADED
PROCESSING
COMPLETED
FAILED
ARCHIVED
________________________________________
Why checksum?
Same file uploaded twice
can be detected instantly.
Useful for:
•	Deduplication 
•	Audit 
•	Version control 
________________________________________
Table 2 — document_versions
A single document may be re-uploaded.
Example:
BRSR FY2025 Draft
BRSR FY2025 Final
BRSR FY2025 Approved
Therefore:
document_versions
Column	Type
id	UUID PK
document_id	UUID
version_number	INTEGER
storage_url	TEXT
checksum_sha256	VARCHAR(255)
uploaded_by	UUID
uploaded_at	TIMESTAMPTZ
________________________________________
Rule
Never overwrite files.
Always create a version.
________________________________________
Table 3 — document_categories
Master category catalog.
document_categories
Column	Type
id	UUID PK
category_code	VARCHAR(100)
category_name	VARCHAR(255)
description	TEXT
________________________________________
Examples:
SUSTAINABILITY_REPORT
ANNUAL_REPORT
POLICY
INVOICE
UTILITY_BILL
HR_REPORT
SUPPLIER_DATA
AUDIT_REPORT
CERTIFICATION
________________________________________
Table 4 — document_classifications
Documents may belong to multiple categories.
document_classifications
Column	Type
id	UUID PK
document_id	UUID
category_id	UUID
confidence_score	DECIMAL(5,2)
classified_by	VARCHAR(50)
created_at	TIMESTAMPTZ
________________________________________
Classified By:
USER
AI
SYSTEM
________________________________________
Table 5 — document_metadata
Flexible metadata.
document_metadata
Column	Type
id	UUID PK
document_id	UUID
metadata_json	JSONB
created_at	TIMESTAMPTZ
________________________________________
Example:
{
  "reporting_year": "2025",
  "country": "India",
  "business_unit": "Manufacturing",
  "framework": "BRSR"
}
________________________________________
Table 6 — processing_jobs
Tracks processing lifecycle.
processing_jobs
Column	Type
id	UUID PK
document_id	UUID
job_type	VARCHAR(100)
status	VARCHAR(50)
started_at	TIMESTAMPTZ
completed_at	TIMESTAMPTZ
error_message	TEXT
created_at	TIMESTAMPTZ
________________________________________
Job Types:
OCR
TEXT_EXTRACTION
CLASSIFICATION
AI_EXTRACTION
EMBEDDING_GENERATION
________________________________________
Table 7 — extracted_pages
Store extracted text per page.
extracted_pages
Column	Type
id	UUID PK
document_id	UUID
page_number	INTEGER
extracted_text	TEXT
extraction_method	VARCHAR(100)
confidence_score	DECIMAL(5,2)
created_at	TIMESTAMPTZ
________________________________________
Purpose:
Allows:
Page-level evidence traceability
which is essential for auditors.
________________________________________
Table 8 — extraction_requests
Requests sent to AIService.
extraction_requests
Column	Type
id	UUID PK
document_id	UUID
request_type	VARCHAR(100)
status	VARCHAR(50)
requested_at	TIMESTAMPTZ
completed_at	TIMESTAMPTZ
________________________________________
Examples:
ESG_METRIC_EXTRACTION

FRAMEWORK_MAPPING

POLICY_ANALYSIS

MATERIALITY_DETECTION
________________________________________
Important Note
The actual extraction results do NOT belong here.
Those belong to:
AIService
This keeps responsibilities clean.
________________________________________
Table 9 — document_tags
User-defined tags.
document_tags
Column	Type
id	UUID PK
tenant_id	UUID
tag_name	VARCHAR(100)
created_at	TIMESTAMPTZ
________________________________________
Examples:
Energy
Water
Scope1
Scope2
HR
Governance
________________________________________
Table 10 — document_tag_mappings
document_tag_mappings
Column	Type
id	UUID PK
document_id	UUID
tag_id	UUID
created_at	TIMESTAMPTZ
________________________________________
Table 11 — evidence_collections
This table directly supports R-003.
Purpose:
Group documents into evidence packages.
evidence_collections
Column	Type
id	UUID PK
tenant_id	UUID
collection_name	VARCHAR(255)
description	TEXT
created_by	UUID
created_at	TIMESTAMPTZ
________________________________________
Example:
BRSR FY2025 Evidence Package

GRI Water Disclosure Evidence

CSRD Climate Evidence
________________________________________
Table 12 — evidence_collection_documents
evidence_collection_documents
Column	Type
id	UUID PK
collection_id	UUID
document_id	UUID
added_at	TIMESTAMPTZ
________________________________________
Critical Future Capability
To support R-003 Gap Remediation, I recommend one additional table.
Table 13 — evidence_requests
Purpose:
Request missing evidence from users.
evidence_requests
Column	Type
id	UUID PK
tenant_id	UUID
request_title	VARCHAR(255)
request_description	TEXT
required_by_date	TIMESTAMPTZ
assigned_to_user_id	UUID
status	VARCHAR(50)
created_at	TIMESTAMPTZ
________________________________________
Status:
OPEN
IN_PROGRESS
SUBMITTED
CLOSED
________________________________________
IngestionService Relationship Model
documents
    │
    ├── document_versions
    │
    ├── document_metadata
    │
    ├── document_classifications
    │       │
    │       └── document_categories
    │
    ├── processing_jobs
    │
    ├── extracted_pages
    │
    ├── extraction_requests
    │
    ├── document_tag_mappings
    │       │
    │       └── document_tags
    │
    └── evidence_collection_documents
            │
            └── evidence_collections

evidence_requests
________________________________________
Critical Architectural Decisions
Documents are immutable
Upload New Version
Never Replace
________________________________________
Page-level extraction is mandatory
This enables:
Metric
    ↓
Evidence
    ↓
Document
    ↓
Page Number
which auditors will demand.
________________________________________
AI results are not stored here
IngestionService
     sends request

AIService
     owns extraction output
________________________________________
Evidence packages are first-class entities
Supports:
•	BRSR audits 
•	CSRD audits 
•	Assurance reviews 
•	Internal reviews 
________________________________________
Decision Locked for B-001
Rule B-001-INGEST-001
Documents are immutable assets.
Rule B-001-INGEST-002
Every document supports versioning.
Rule B-001-INGEST-003
Page-level evidence traceability is mandatory.
Rule B-001-INGEST-004
AI extraction requests originate from IngestionService.
Rule B-001-INGEST-005
AI extraction results belong to AIService.
Rule B-001-INGEST-006
Evidence collections are first-class entities.
Rule B-001-INGEST-007
Evidence remediation requests are tracked independently.
________________________________________
At this stage, we have defined the four most important data domains:
AuthService
TenantService
ESGCoreService
IngestionService
B-001 Part 8 – AIService Database Schema Design
This is the intelligence layer of CorpStage.
A critical principle before we start:
AIService is not the system of record for ESG data.
We locked that decision in Part 6.
Document
    ↓
IngestionService

Extraction
    ↓
AIService

Validated ESG Fact
    ↓
ESGCoreService

Report
    ↓
ReportingService
AIService is responsible for:
LLM Orchestration
Prompt Management
Knowledge Graph
Embeddings
Vector Search
AI Extraction
Confidence Scoring
Explainability
AI Lineage
Model Management
________________________________________
AIService Database
ai_db
________________________________________
Design Principle
Every AI-generated output must be:
Traceable
Explainable
Auditable
Reproducible
If an auditor asks:
"Where did this Scope 1 emission value come from?"
CorpStage must answer:
Metric
  ↓
Extraction Result
  ↓
Prompt Version
  ↓
Model Version
  ↓
Document
  ↓
Page
This becomes one of CorpStage's strongest competitive advantages.
________________________________________
Table 1 — llm_models
Purpose:
Registry of AI models available in the platform.
llm_models
Column	Type
id	UUID PK
model_code	VARCHAR(100) UNIQUE
provider	VARCHAR(100)
model_name	VARCHAR(255)
model_version	VARCHAR(100)
context_window	INTEGER
active	BOOLEAN
created_at	TIMESTAMPTZ
________________________________________
Examples:
GPT-5
Claude
Gemini
Llama
Mistral
________________________________________
Table 2 — prompts
Purpose:
Master prompt catalog.
prompts
Column	Type
id	UUID PK
prompt_code	VARCHAR(100) UNIQUE
prompt_name	VARCHAR(255)
prompt_type	VARCHAR(100)
description	TEXT
active_version_id	UUID
created_at	TIMESTAMPTZ
________________________________________
Examples:
ESG_METRIC_EXTRACTION

FRAMEWORK_MAPPING

POLICY_ANALYSIS

MATERIALITY_DETECTION

RISK_EXTRACTION
________________________________________
Table 3 — prompt_versions
Purpose:
Prompt version control.
prompt_versions
Column	Type
id	UUID PK
prompt_id	UUID
version_number	INTEGER
prompt_template	TEXT
change_notes	TEXT
created_at	TIMESTAMPTZ
________________________________________
Rule:
Prompts are versioned.
Never overwrite.
________________________________________
Table 4 — ai_jobs
Purpose:
Track AI execution.
ai_jobs
Column	Type
id	UUID PK
tenant_id	UUID
job_type	VARCHAR(100)
document_id	UUID
model_id	UUID
prompt_version_id	UUID
status	VARCHAR(50)
started_at	TIMESTAMPTZ
completed_at	TIMESTAMPTZ
processing_time_ms	BIGINT
created_at	TIMESTAMPTZ
________________________________________
Examples:
METRIC_EXTRACTION

POLICY_ANALYSIS

MATERIALITY_ANALYSIS

FRAMEWORK_MAPPING
________________________________________
Table 5 — extraction_results
This is the most important AI table.
Purpose:
Store extracted ESG facts.
extraction_results
Column	Type
id	UUID PK
ai_job_id	UUID
document_id	UUID
page_number	INTEGER
extracted_label	VARCHAR(500)
extracted_value	TEXT
confidence_score	DECIMAL(5,2)
extraction_reasoning	TEXT
status	VARCHAR(50)
created_at	TIMESTAMPTZ
________________________________________
Example:
Label:
Scope 1 Emissions

Value:
12500

Confidence:
94.6%
________________________________________
Important:
This is still:
AI OUTPUT
Not ESG truth.
Truth is created only after validation and promotion into ESGCoreService.
________________________________________
Table 6 — extraction_candidates
Purpose:
Bridge AI output to ESGCore.
extraction_candidates
Column	Type
id	UUID PK
extraction_result_id	UUID
canonical_metric_id	UUID
mapping_confidence	DECIMAL(5,2)
validation_status	VARCHAR(50)
validated_by	UUID
validated_at	TIMESTAMPTZ
created_at	TIMESTAMPTZ
________________________________________
Status:
PENDING

AUTO_APPROVED

HUMAN_APPROVED

REJECTED
________________________________________
This table enables:
Human-In-The-Loop AI
which is essential for ESG assurance.
________________________________________
Table 7 — embeddings
Purpose:
Vector storage metadata.
embeddings
Column	Type
id	UUID PK
document_id	UUID
page_number	INTEGER
chunk_identifier	VARCHAR(255)
vector_store_reference	VARCHAR(500)
embedding_model	VARCHAR(255)
created_at	TIMESTAMPTZ
________________________________________
Important:
Actual vectors should reside in:
pgvector
or
Dedicated Vector Store
Not in standard relational tables.
________________________________________
Table 8 — knowledge_graph_nodes
Purpose:
Knowledge Graph entities.
knowledge_graph_nodes
Column	Type
id	UUID PK
tenant_id	UUID NULL
node_type	VARCHAR(100)
node_name	VARCHAR(500)
source_reference	UUID
metadata_json	JSONB
created_at	TIMESTAMPTZ
________________________________________
Examples:
Metric

Policy

Facility

Emission Source

Risk

Control

Supplier
________________________________________
Table 9 — knowledge_graph_edges
Purpose:
Relationships.
knowledge_graph_edges
Column	Type
id	UUID PK
source_node_id	UUID
target_node_id	UUID
relationship_type	VARCHAR(100)
confidence_score	DECIMAL(5,2)
created_at	TIMESTAMPTZ
________________________________________
Examples:
Facility
     EMITS
Scope 1

Policy
     CONTROLS
Water Usage

Supplier
     CONTRIBUTES_TO
Scope 3
________________________________________
Table 10 — ai_explanations
Purpose:
Explainability.
ai_explanations
Column	Type
id	UUID PK
extraction_result_id	UUID
explanation_text	TEXT
source_page	INTEGER
source_excerpt	TEXT
created_at	TIMESTAMPTZ
________________________________________
Supports:
Why was this value extracted?
________________________________________
Table 11 — model_evaluations
Purpose:
Track AI quality.
model_evaluations
Column	Type
id	UUID PK
model_id	UUID
prompt_version_id	UUID
evaluation_dataset	VARCHAR(255)
precision_score	DECIMAL(5,2)
recall_score	DECIMAL(5,2)
f1_score	DECIMAL(5,2)
evaluated_at	TIMESTAMPTZ
________________________________________
This becomes extremely important as CorpStage builds proprietary ESG extraction capabilities.
________________________________________
Table 12 — ai_feedback
Purpose:
User feedback loop.
ai_feedback
Column	Type
id	UUID PK
extraction_result_id	UUID
user_id	UUID
feedback_type	VARCHAR(50)
comments	TEXT
created_at	TIMESTAMPTZ
________________________________________
Examples:
CORRECT

INCORRECT

PARTIAL

NEEDS_REVIEW
________________________________________
AIService Relationship Model
llm_models
      │
      └── ai_jobs
              │
              ├── extraction_results
              │       │
              │       ├── extraction_candidates
              │       ├── ai_explanations
              │       └── ai_feedback
              │
              └── embeddings

prompts
      │
      └── prompt_versions
              │
              └── ai_jobs

knowledge_graph_nodes
      │
      └── knowledge_graph_edges

model_evaluations
________________________________________
Critical Architectural Decisions
Decision 1
AIService never owns ESG truth.
AI Output
     ≠
ESG Truth
________________________________________
Decision 2
Every extraction is explainable.
Metric
   ↓
Source Page
   ↓
Prompt Version
   ↓
Model Version
________________________________________
Decision 3
Knowledge Graph is a strategic asset.
The Knowledge Graph should become:
CorpStage ESG Intelligence Layer
not merely a search feature.
________________________________________
Decision 4
Human validation is built in from Day 1.
This supports:
Limited Assurance

Reasonable Assurance

Audit Readiness
which many ESG platforms fail to address.
________________________________________
One Additional Recommendation
I strongly recommend introducing:
WorkflowService
later in implementation.
Why?
R-003 and R-006 contain:
Evidence Requests
Approvals
Remediation Tasks
Review Cycles
Assignments
Escalations
These will eventually become large enough to deserve their own service.
Not required now.
Just note it for future evolution.
________________________________________
Decision Locked for B-001
Rule B-001-AI-001
AIService owns AI outputs, not ESG truth.
Rule B-001-AI-002
All prompts are versioned.
Rule B-001-AI-003
All model executions are traceable.
Rule B-001-AI-004
Every extraction supports explainability.
Rule B-001-AI-005
Knowledge Graph is a first-class platform capability.
Rule B-001-AI-006
Human validation is mandatory-capable.
Rule B-001-AI-007
AI lineage must be preserved end-to-end.
B-001 Part 9 – ReportingService Database Schema Design
This service delivers the final outcome that customers consume:
Data
  ↓
Evidence
  ↓
AI Intelligence
  ↓
Validated ESG Metrics
  ↓
Reports & Disclosures
However, an important architectural rule:
ReportingService does not own ESG data.
ReportingService owns the presentation, assembly, generation, versioning, and distribution of reports.
The ESG truth remains in ESGCoreService.
________________________________________
ReportingService Mission
Own:
Report Templates
Report Generation
Disclosure Assembly
Narrative Generation
Report Versions
Exports
Assurance Packages
Regulatory Submission Packages
Do NOT own:
Metrics
Materiality
Evidence
Documents
Knowledge Graph
Users
________________________________________
Database
reporting_db
________________________________________
Design Principle
A report is not data.
A report is:
A generated view
of ESG truth
at a specific point in time.
Therefore:
Reports are versioned snapshots.
This is critical.
________________________________________
Table 1 — report_templates
Purpose:
Reusable report structures.
report_templates
Column	Type
id	UUID PK
template_code	VARCHAR(100) UNIQUE
template_name	VARCHAR(255)
framework_code	VARCHAR(100)
version	VARCHAR(50)
description	TEXT
is_system_template	BOOLEAN
created_at	TIMESTAMPTZ
updated_at	TIMESTAMPTZ
________________________________________
Examples:
GRI_2025

BRSR_2025

ISSB_S2

CSRD_ESRS

INTEGRATED_REPORT
________________________________________
Table 2 — report_template_sections
Purpose:
Template structure definition.
report_template_sections
Column	Type
id	UUID PK
template_id	UUID
section_code	VARCHAR(100)
section_title	VARCHAR(500)
display_order	INTEGER
section_type	VARCHAR(100)
configuration_json	JSONB
created_at	TIMESTAMPTZ
________________________________________
Section Types:
METRIC
DISCLOSURE
NARRATIVE
TABLE
CHART
APPENDIX
________________________________________
Table 3 — reports
Master report entity.
reports
Column	Type
id	UUID PK
tenant_id	UUID
report_code	VARCHAR(100) UNIQUE
report_name	VARCHAR(255)
reporting_period	VARCHAR(50)
template_id	UUID
status	VARCHAR(50)
generated_at	TIMESTAMPTZ
generated_by	UUID
created_at	TIMESTAMPTZ
updated_at	TIMESTAMPTZ
________________________________________
Status:
DRAFT
IN_REVIEW
APPROVED
PUBLISHED
ARCHIVED
________________________________________
Table 4 — report_versions
Purpose:
Immutable report snapshots.
report_versions
Column	Type
id	UUID PK
report_id	UUID
version_number	INTEGER
generated_by	UUID
generation_reason	VARCHAR(255)
created_at	TIMESTAMPTZ
________________________________________
Rule:
Never overwrite reports.
Always create a new version.
________________________________________
Table 5 — report_sections
Purpose:
Actual generated content.
report_sections
Column	Type
id	UUID PK
report_version_id	UUID
section_code	VARCHAR(100)
section_title	VARCHAR(500)
content_json	JSONB
generated_by_ai	BOOLEAN
created_at	TIMESTAMPTZ
________________________________________
Examples:
Climate Strategy

Scope 1 Emissions

Board Diversity

Water Usage
________________________________________
Table 6 — disclosures
Purpose:
Generated disclosures.
disclosures
Column	Type
id	UUID PK
report_version_id	UUID
disclosure_code	VARCHAR(100)
disclosure_title	VARCHAR(500)
disclosure_text	TEXT
status	VARCHAR(50)
created_at	TIMESTAMPTZ
________________________________________
Examples:
GRI 305-1

ISSB S2

BRSR E1
________________________________________
Table 7 — disclosure_evidence_links
Purpose:
Trace disclosure back to evidence.
disclosure_evidence_links
Column	Type
id	UUID PK
disclosure_id	UUID
metric_value_id	UUID
document_id	UUID
evidence_reference	VARCHAR(255)
created_at	TIMESTAMPTZ
________________________________________
This enables:
Disclosure
   ↓
Metric
   ↓
Evidence
   ↓
Document
which is vital for assurance.
________________________________________
Table 8 — narrative_generations
Purpose:
Store AI-generated narrative text.
narrative_generations
Column	Type
id	UUID PK
report_version_id	UUID
section_code	VARCHAR(100)
prompt_version_id	UUID
model_id	UUID
generated_text	TEXT
approved_by	UUID
approved_at	TIMESTAMPTZ
created_at	TIMESTAMPTZ
________________________________________
Purpose:
Maintain lineage of narrative content.
________________________________________
Table 9 — report_exports
Purpose:
Track generated files.
report_exports
Column	Type
id	UUID PK
report_version_id	UUID
export_format	VARCHAR(50)
storage_url	TEXT
file_size_bytes	BIGINT
generated_at	TIMESTAMPTZ
________________________________________
Formats:
PDF
DOCX
XLSX
HTML
JSON
XBRL
________________________________________
Table 10 — assurance_packages
Purpose:
Prepare audit/assurance submissions.
assurance_packages
Column	Type
id	UUID PK
tenant_id	UUID
package_name	VARCHAR(255)
report_version_id	UUID
status	VARCHAR(50)
created_at	TIMESTAMPTZ
________________________________________
Examples:
BRSR FY2025 Assurance

ISSB Limited Assurance

CSRD Audit Package
________________________________________
Table 11 — assurance_package_items
Purpose:
Contents of assurance package.
assurance_package_items
Column	Type
id	UUID PK
package_id	UUID
item_type	VARCHAR(100)
reference_id	UUID
created_at	TIMESTAMPTZ
________________________________________
Item Types:
DOCUMENT
DISCLOSURE
METRIC
EVIDENCE
REPORT_SECTION
________________________________________
Table 12 — regulatory_submissions
Purpose:
Track external filing submissions.
regulatory_submissions
Column	Type
id	UUID PK
tenant_id	UUID
framework_code	VARCHAR(100)
reporting_period	VARCHAR(50)
submission_reference	VARCHAR(255)
submission_status	VARCHAR(50)
submitted_at	TIMESTAMPTZ
created_at	TIMESTAMPTZ
________________________________________
Examples:
BRSR Filing

CSRD Filing

ISSB Submission

CDP Submission
________________________________________
ReportingService Relationship Model
report_templates
      │
      └── report_template_sections

reports
      │
      └── report_versions
              │
              ├── report_sections
              │
              ├── disclosures
              │       │
              │       └── disclosure_evidence_links
              │
              ├── narrative_generations
              │
              └── report_exports

assurance_packages
      │
      └── assurance_package_items

regulatory_submissions
________________________________________
Critical Architectural Decisions
Decision 1
Reports are immutable snapshots.
Report Version 1
      ≠
Report Version 2
Historical reports must never change.
________________________________________
Decision 2
Evidence lineage survives reporting.
Every disclosure can be traced back to:
Disclosure
   ↓
Metric
   ↓
Evidence
   ↓
Document
   ↓
Page
This directly supports auditability.
________________________________________
Decision 3
Narrative AI output is stored separately.
Why?
Because:
Metric Data
      ≠
Narrative Text
Narratives evolve independently and require approval workflows.
________________________________________
Decision 4
Assurance is a first-class capability.
Most ESG platforms treat assurance as an afterthought.
CorpStage should treat:
Auditability
Explainability
Assurance Readiness
as core product differentiators.
________________________________________
One Important Refinement Before Part 10
Now that we have completed all major service schemas, the platform landscape is:
AuthService
TenantService
ESGCoreService
IngestionService
AIService
ReportingService
Looking at R-003 and R-006, there is still one cross-cutting capability:
Tasks
Approvals
Reviews
Remediation
Assignments
Escalations
I do not recommend adding a WorkflowService now.
Instead:
Phase 1
Keep workflow-related tables inside ESGCoreService.
Phase 2
If workflow volume grows significantly, extract them into WorkflowService later.
This avoids premature microservice fragmentation.
________________________________________
Decision Locked for B-001
Rule B-001-REPORT-001
ReportingService owns report assembly, not ESG truth.
Rule B-001-REPORT-002
Reports are immutable and versioned.
Rule B-001-REPORT-003
Disclosure lineage must be preserved.
Rule B-001-REPORT-004
Narrative generation maintains AI lineage.
Rule B-001-REPORT-005
Assurance packages are first-class entities.
Rule B-001-REPORT-006
Regulatory submissions are tracked independently.
B-001 Part 10 – Event Contracts & Integration Blueprint
This is arguably the most important implementation section of B-001.
Up to Part 9 we defined:
AuthService
TenantService
ESGCoreService
IngestionService
AIService
ReportingService
Now we must define:
How do these services communicate?
Without this section, developers will start creating:
Service A
    ↓
Direct Database Read
    ↓
Service B Database
which violates the architecture we established.
________________________________________
Core Rule
Rule B-001-EVENT-001
Services never access another service's database.
Allowed:
API Calls
Events
Read Models
Caches
Not Allowed:
SELECT * FROM other_service_table
________________________________________
Communication Model
CorpStage will use a hybrid approach:
Synchronous
     +
Asynchronous
________________________________________
Synchronous Communication
Used when an immediate response is required.
Example:
User Login
Flow:
Frontend
    ↓
AuthService
    ↓
JWT Token
    ↓
Frontend
No event required.
________________________________________
Examples of synchronous APIs:
Login
User Profile
Tenant Details
Report Retrieval
Metric Retrieval
________________________________________
Asynchronous Communication
Used for long-running operations.
Example:
Document Upload
Flow:
Upload
   ↓
IngestionService

DocumentUploaded Event
   ↓
AIService

ExtractionCompleted Event
   ↓
ESGCoreService

MetricValidated Event
   ↓
ReportingService
This is where scalability comes from.
________________________________________
Event Bus Standard
Rule B-001-EVENT-002
Platform Event Bus:
Apache Kafka
Preferred.
Alternatives:
Azure Service Bus
AWS EventBridge
RabbitMQ
For CorpStage:
Kafka
is the recommended target architecture.
________________________________________
Event Naming Convention
Rule B-001-EVENT-003
Format:
Domain.Entity.Action
Examples:
Auth.User.Created

Auth.User.Locked

Tenant.WorkspaceMember.Added

Document.Uploaded

Document.Classified

AI.Extraction.Completed

ESG.Metric.Validated

Report.Generated
________________________________________
Event Envelope Standard
Every event must contain:
{
  "event_id": "UUID",
  "event_type": "Document.Uploaded",
  "event_version": "1.0",
  "timestamp": "2026-05-30T12:00:00Z",
  "tenant_id": "TEN-123",
  "correlation_id": "UUID",
  "source_service": "IngestionService",
  "payload": {}
}
________________________________________
Why Correlation ID?
Because one user action may trigger:
Upload
 ↓
Classification
 ↓
Extraction
 ↓
Validation
 ↓
Reporting
All linked together.
Example:
CORR-12345
appears in every event.
This becomes essential for:
Tracing
Debugging
Audit
Observability
________________________________________
Core Platform Events
________________________________________
Event Group 1
Auth Events
Auth.User.Created
Published by:
AuthService
Payload:
{
  "user_id": "USR-123",
  "email": "user@company.com"
}
Consumers:
TenantService
________________________________________
Auth.User.Deactivated
Consumers:
TenantService
ReportingService
________________________________________
Event Group 2
Tenant Events
Tenant.Created
Published by:
TenantService
Payload:
{
  "tenant_id": "TEN-001",
  "tenant_name": "ABC Manufacturing"
}
Consumers:
ESGCoreService
IngestionService
ReportingService
________________________________________
Tenant.Member.Added
Consumers:
AuthService
ESGCoreService
________________________________________
Event Group 3
Document Events
Document.Uploaded
Published by:
IngestionService
Payload:
{
  "document_id": "DOC-123",
  "tenant_id": "TEN-001"
}
Consumers:
AIService
________________________________________
Document.Classified
Consumers:
AIService
________________________________________
Document.Version.Created
Consumers:
AIService
ESGCoreService
________________________________________
Event Group 4
AI Events
AI.Extraction.Completed
Published by:
AIService
Payload:
{
  "document_id": "DOC-123",
  "extraction_job_id": "JOB-123"
}
Consumers:
ESGCoreService
________________________________________
AI.Candidate.Created
Consumers:
ESGCoreService
________________________________________
AI.Model.Updated
Consumers:
Monitoring
Admin Console
________________________________________
Event Group 5
ESG Events
ESG.Metric.Validated
Published by:
ESGCoreService
Payload:
{
  "metric_id": "MET-001",
  "tenant_id": "TEN-001"
}
Consumers:
ReportingService
________________________________________
ESG.Materiality.Completed
Consumers:
ReportingService
________________________________________
ESG.KPI.Target.Breached
Consumers:
Notifications
Dashboards
________________________________________
Event Group 6
Reporting Events
Report.Generated
Published by:
ReportingService
Consumers:
Notifications
Audit
Export Services
________________________________________
Report.Published
Consumers:
Dashboard
Investor Portal
________________________________________
Event Delivery Rules
Rule B-001-EVENT-004
Events are:
At-Least-Once Delivered
Not:
Exactly Once
Reason:
Exactly-once adds enormous complexity.
Consumers must therefore be:
Idempotent
________________________________________
Idempotency Rule
Example:
Document.Uploaded
may arrive twice.
Consumer must safely handle:
Duplicate Event
without corruption.
________________________________________
Rule B-001-EVENT-005
Every event contains:
event_id
Consumers track processed events.
________________________________________
Event Versioning
Rule B-001-EVENT-006
Never break existing event contracts.
Example:
Version 1:
{
  "document_id": "DOC-123"
}
Version 2:
{
  "document_id": "DOC-123",
  "category": "BRSR"
}
Allowed.
Removing fields:
NOT ALLOWED
________________________________________
Integration Pattern
Preferred:
Publish Event
instead of:
Call 5 Services
Example:
Bad:
Ingestion
 ↓
AI
 ↓
ESG
 ↓
Reporting
via chained APIs.
Good:
Document.Uploaded
event.
Each service reacts independently.
________________________________________
Read Model Strategy
Some screens need data from multiple services.
Example:
Dashboard
Needs:
Metrics
Reports
Documents
Do NOT perform:
20 API Calls
Instead:
Aggregated Read Models
built from events.
We will define this further in Part 11.
________________________________________
Runtime Flow Example
Upload Sustainability Report
User
 ↓
Upload PDF

IngestionService
 ↓
Document.Uploaded

AIService
 ↓
AI.Extraction.Completed

ESGCoreService
 ↓
ESG.Metric.Validated

ReportingService
 ↓
Report.Generated
This becomes the canonical CorpStage workflow.
________________________________________
Decision Locked for B-001
Rule B-001-EVENT-001
No service accesses another service database.
Rule B-001-EVENT-002
Kafka is the target event platform.
Rule B-001-EVENT-003
Events follow Domain.Entity.Action naming.
Rule B-001-EVENT-004
At-least-once delivery.
Rule B-001-EVENT-005
Consumers must be idempotent.
Rule B-001-EVENT-006
Events are versioned and backward compatible.
Rule B-001-EVENT-007
Long-running workflows are event-driven.
Rule B-001-EVENT-008
Read models are preferred over API fan-out.

B-001 Part 11 – API Standards, Security, Observability & DevOps Blueprint
At this point, we have completed:
Services
Schemas
Events
Ownership Boundaries
Now we define the rules that every service must follow.
This section is critical because it prevents:
AuthService → Style A
TenantService → Style B
AIService → Style C
which eventually creates an unmaintainable platform.
________________________________________
1. API Standards
Rule B-001-API-001
All external and internal APIs are:
REST + OpenAPI 3.x
Every service must expose:
openapi.json
swagger ui
redoc
Example:
/auth/openapi.json
/tenant/openapi.json
/ingestion/openapi.json
________________________________________
Rule B-001-API-002
Version APIs from Day 1.
Pattern:
/api/v1/...
Examples:
/api/v1/auth/login

/api/v1/users

/api/v1/tenants

/api/v1/documents
Never:
/api/login
________________________________________
Rule B-001-API-003
Resource naming.
Use:
Plural nouns
Examples:
/users
/tenants
/documents
/reports
/metrics
Avoid:
/getUser
/createTenant
________________________________________
Rule B-001-API-004
HTTP verbs.
GET     Read
POST    Create
PUT     Replace
PATCH   Partial Update
DELETE  Soft Delete
Example:
GET    /users/{id}

POST   /users

PATCH  /users/{id}

DELETE /users/{id}
________________________________________
Standard Response Contract
Rule B-001-API-005
Success Response
{
  "success": true,
  "data": {},
  "metadata": {}
}
________________________________________
Error Response
{
  "success": false,
  "error": {
    "code": "USER_NOT_FOUND",
    "message": "User not found"
  }
}
Every service uses identical structure.
________________________________________
Pagination Standard
Rule B-001-API-006
List endpoints support:
page
page_size
sort
filter
Response:
{
  "success": true,
  "data": [],
  "metadata": {
    "page": 1,
    "page_size": 50,
    "total_records": 1000
  }
}
________________________________________
2. Authentication & Security
Rule B-001-SEC-001
Authentication mechanism:
JWT Access Token
+
Refresh Token
Issued by:
AuthService
________________________________________
JWT Claims
Minimum:
{
  "sub": "USR-123",
  "email": "user@company.com",
  "tenant_context": "TEN-001",
  "roles": []
}
________________________________________
Rule B-001-SEC-002
Passwords:
Argon2id
Only.
No exceptions.
________________________________________
Rule B-001-SEC-003
Secrets management.
Never store:
API Keys
Passwords
Certificates
Tokens
inside:
appsettings
yaml
source code
Use:
Azure Key Vault
AWS Secrets Manager
HashiCorp Vault
________________________________________
Rule B-001-SEC-004
Service-to-Service Authentication.
Internal services authenticate using:
Client Credentials
Machine Identity
Never anonymous calls.
________________________________________
Rule B-001-SEC-005
Mandatory security headers.
Examples:
X-Correlation-ID

X-Request-ID
Every request carries them.
________________________________________
3. Authorization Model
Rule B-001-SEC-006
Authorization is:
RBAC
+
Tenant Context
Not:
Role only
Example:
Ashit

Tenant A
→ ESG Manager

Tenant B
→ Auditor
Access is determined by:
User
Role
Tenant
Together.
________________________________________
Permission Format
Rule B-001-SEC-007
Format:
RESOURCE.ACTION
Examples:
DOCUMENT.READ

DOCUMENT.UPLOAD

REPORT.GENERATE

TENANT.MANAGE

USER.INVITE
________________________________________
4. Observability
A major mistake in startups:
Build First
Observe Later
We will do the opposite.
________________________________________
Rule B-001-OBS-001
Every service must support:
Structured Logging
Format:
{
  "timestamp": "...",
  "service": "AuthService",
  "correlation_id": "...",
  "level": "INFO",
  "message": "User authenticated"
}
________________________________________
Rule B-001-OBS-002
All logs include:
correlation_id
tenant_id
user_id
where available.
________________________________________
Rule B-001-OBS-003
Distributed Tracing.
Standard:
OpenTelemetry
Across:
API Calls
Kafka Events
Background Jobs
________________________________________
Rule B-001-OBS-004
Metrics.
Expose:
/metrics
Prometheus format.
Track:
API Latency
Error Rate
Request Count
Queue Depth
Job Duration
________________________________________
Rule B-001-OBS-005
Health Endpoints.
Every service exposes:
/health

/health/live

/health/ready
________________________________________
5. DevOps Standards
Rule B-001-DEVOPS-001
Every service containerized.
Standard:
Docker
Structure:
AuthService
TenantService
AIService
...
each has:
Dockerfile
________________________________________
Rule B-001-DEVOPS-002
Environment strategy.
Local

Dev

QA

UAT

Prod
________________________________________
Rule B-001-DEVOPS-003
Configuration via environment variables.
Never hardcoded.
Examples:
DATABASE_URL

JWT_SECRET

KAFKA_BROKERS

STORAGE_ACCOUNT
________________________________________
Rule B-001-DEVOPS-004
CI/CD Pipeline.
Minimum stages:
Build
Test
Security Scan
Package
Deploy
________________________________________
Rule B-001-DEVOPS-005
Database migrations run automatically.
Alembic Upgrade
during deployment.
No manual schema updates.
________________________________________
6. Testing Standards
Rule B-001-TEST-001
Required test layers:
Unit Tests

Integration Tests

API Tests
________________________________________
Rule B-001-TEST-002
Minimum coverage target:
80%
for business logic.
________________________________________
Rule B-001-TEST-003
Contract testing for events.
Example:
Document.Uploaded
Producer and consumer contracts must be validated.
________________________________________
7. Repository Standards
Current repository:
corpstage-platform
Recommended structure:
Backend/
    Services/
        AuthService/
        TenantService/
        ESGCoreService/
        IngestionService/
        AIService/
        ReportingService/

Shared/
    Events/
    Contracts/
    Common/
    SDK/

Infrastructure/
    Docker/
    Kubernetes/
    Terraform/

Architecture/
    A-xxx
    R-xxx
    B-001
This aligns with everything already committed.
________________________________________
Critical Decision
API Gateway
Introduce from Day 1.
Recommended:
API Gateway
Future options:
Kong
NGINX
Azure APIM
AWS API Gateway
Client traffic:
Frontend
    ↓
API Gateway
    ↓
Services
Never expose services directly to the internet.
________________________________________
Decision Locked for B-001
Rule B-001-API-001
OpenAPI-first development.
Rule B-001-API-002
Version all APIs.
Rule B-001-API-003
Standard response contract.
Rule B-001-SEC-001
JWT + Refresh Token security model.
Rule B-001-SEC-002
Argon2id password hashing.
Rule B-001-SEC-003
Vault-based secret management.
Rule B-001-OBS-001
Structured logging mandatory.
Rule B-001-OBS-002
OpenTelemetry standard.
Rule B-001-DEVOPS-001
Dockerized services.
Rule B-001-DEVOPS-002
Alembic-only schema migration.
Rule B-001-TEST-001
Multi-layer testing strategy.
Rule B-001-ARCH-001
API Gateway is mandatory.
B-001 Part 12 – Implementation Roadmap & Execution Plan
This is the final section of B-001.
After this, B-001 is complete and we move from architecture into implementation.
________________________________________
Objective
Transform:
Architecture
Requirements
Blueprints
into:
Working Code
Running Services
Deployable Platform
________________________________________
Guiding Principle
We are not building:
6 Services
We are building:
1 Platform
Therefore implementation order matters.
Bad sequence:
AI First
Reporting First
Good sequence:
Identity
Tenant
Documents
ESG Core
AI
Reporting
________________________________________
Phase 0 – Foundation
Duration:
1 Sprint
Goal:
Create platform foundation.
________________________________________
Deliverables
Repository structure:
Backend/
    Services/
        AuthService/
        TenantService/
        ESGCoreService/
        IngestionService/
        AIService/
        ReportingService/

Shared/
    Common/
    Events/
    Contracts/
    SDK/
________________________________________
Create:
Docker Compose
PostgreSQL
Kafka
MinIO
Local development environment.
________________________________________
Output:
All services boot successfully
No business logic yet.
________________________________________
Phase 1 – Identity Platform
Priority:
Highest
Reason:
Nothing else works without users.
________________________________________
Service
AuthService
Implement:
Database
users
user_credentials
roles
permissions
role_permissions
user_sessions
mfa_settings
login_audit
________________________________________
APIs
POST /auth/register

POST /auth/login

POST /auth/logout

POST /auth/refresh

GET /users/{id}
________________________________________
Security
JWT
Refresh Tokens
Argon2id
________________________________________
Deliverable
User can login
User receives JWT
User can call protected APIs
________________________________________
Phase 2 – Multi-Tenant Platform
Service:
TenantService
Implement:
tenants
workspace_members
business_units
departments
locations
tenant_settings
________________________________________
APIs
POST /tenants

GET /tenants

POST /workspace-members

GET /workspace-members
________________________________________
Deliverable
User belongs to company

User can switch tenant context
________________________________________
MVP Milestone 1
At this point:
Authentication Works

Tenants Work

Membership Works
Platform becomes usable.
________________________________________
Phase 3 – Document Platform
Service:
IngestionService
Implement:
documents
document_versions
document_metadata
processing_jobs
extracted_pages
________________________________________
Integrations:
MinIO Storage
PDF Processing
OCR Pipeline
________________________________________
APIs:
POST /documents

GET /documents

GET /documents/{id}
________________________________________
Deliverable:
Upload PDF
Store PDF
Version PDF
Extract Text
________________________________________
MVP Milestone 2
User can:
Login

Create Tenant

Upload Sustainability Report
Huge milestone.
________________________________________
Phase 4 – ESG Core Platform
Service:
ESGCoreService
Implement:
frameworks
canonical_metrics
metric_values
evidence_links
materiality
kpis
________________________________________
Deliverable:
Store ESG Metrics

Map Metrics To Frameworks

Trace Metrics To Evidence
________________________________________
MVP Milestone 3
Platform now owns:
Identity
Tenants
Documents
ESG Data
This is the first truly valuable version of CorpStage.
________________________________________
Phase 5 – AI Platform
Service:
AIService
Implement:
prompts
prompt_versions
llm_models
ai_jobs
extraction_results
embeddings
knowledge_graph
________________________________________
Integrations:
OpenAI
Claude
Gemini
through abstraction layer.
________________________________________
Deliverable:
Upload Document

Extract ESG Metrics

Generate Candidates

Human Validation
________________________________________
MVP Milestone 4
First AI-powered ESG extraction.
This is the first investor-demo-ready version.
________________________________________
Phase 6 – Reporting Platform
Service:
ReportingService
Implement:
reports
versions
disclosures
exports
assurance packages
________________________________________
Deliverable:
Generate BRSR

Generate GRI

Generate ISSB
from canonical metrics.
________________________________________
MVP Milestone 5
This is the first commercial release candidate.
________________________________________
Event Implementation Sequence
Implement events gradually.
________________________________________
Stage 1
Auth.User.Created

Tenant.Created
________________________________________
Stage 2
Document.Uploaded
________________________________________
Stage 3
AI.Extraction.Completed
________________________________________
Stage 4
ESG.Metric.Validated
________________________________________
Stage 5
Report.Generated
________________________________________
Database Migration Sequence
Never create all databases at once.
Create in order:
AuthService

TenantService

IngestionService

ESGCoreService

AIService

ReportingService
________________________________________
Frontend Sequence
Frontend starts only after:
AuthService
TenantService
are stable.
________________________________________
Frontend Sprint 1
Login

Tenant Selection

User Profile
________________________________________
Frontend Sprint 2
Document Upload

Document List
________________________________________
Frontend Sprint 3
Metrics Dashboard
________________________________________
Frontend Sprint 4
AI Validation Console
________________________________________
Frontend Sprint 5
Reporting Workbench
________________________________________
Infrastructure Sequence
Phase 1:
Docker Compose
Only.
Do not start with Kubernetes.
________________________________________
Phase 2:
Dev Environment
________________________________________
Phase 3:
Kubernetes
after MVP.
________________________________________
Technology Stack Locked
Backend
Python 3.13+

FastAPI

SQLAlchemy 2.x

Alembic

Pydantic v2
________________________________________
Database
PostgreSQL
________________________________________
Messaging
Kafka
________________________________________
Storage
MinIO
local
Future:
Azure Blob
AWS S3
________________________________________
AI
Model Abstraction Layer

OpenAI
Claude
Gemini
________________________________________
Frontend
Next.js

TypeScript

Tailwind
________________________________________
Observability
OpenTelemetry

Prometheus

Grafana
________________________________________
CorpStage Release Roadmap
Release 0.1
Identity
Tenant Management
________________________________________
Release 0.2
Document Management
________________________________________
Release 0.3
ESG Data Platform
________________________________________
Release 0.4
AI Extraction
________________________________________
Release 0.5
Reporting
________________________________________
Release 1.0
Production ESG Intelligence Platform
________________________________________
Final B-001 Decisions
B-001-EXEC-001
Build foundation first.
B-001-EXEC-002
AuthService is implemented first.
B-001-EXEC-003
TenantService is implemented second.
B-001-EXEC-004
Documents before AI.
B-001-EXEC-005
ESG Core before Reporting.
B-001-EXEC-006
AI outputs require human validation.
B-001-EXEC-007
Reporting consumes validated ESG data only.
B-001-EXEC-008
Start with Docker Compose, not Kubernetes.
B-001-EXEC-009
Release incrementally through defined milestones.
B-001-EXEC-010
Architecture is now frozen unless a material implementation issue is discovered.
________________________________________
B-001 Status
✅ Part 1 – Service Boundaries & Ownership
✅ Part 2 – Database Boundaries & Schema Ownership
✅ Part 3 – PostgreSQL Design Standards
✅ Part 4 – AuthService Schema
✅ Part 5 – TenantService Schema
✅ Part 6 – ESGCoreService Schema
✅ Part 7 – IngestionService Schema
✅ Part 8 – AIService Schema
✅ Part 9 – ReportingService Schema
✅ Part 10 – Event Contracts & Integration Blueprint
✅ Part 11 – API, Security, DevOps & Observability
✅ Part 12 – Implementation Roadmap

