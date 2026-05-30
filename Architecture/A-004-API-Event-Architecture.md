A-004
API & EVENT CONTRACT SPECIFICATION
Version 1.0
PART 1
API FOUNDATION ARCHITECTURE
________________________________________
SECTION 1
API DESIGN PRINCIPLES
1.1 Purpose
This document defines the API contracts, communication standards, event contracts and integration standards for CorpStage.
All platform services shall expose standards-compliant APIs.
________________________________________
1.2 API Philosophy
CorpStage follows:
API First

↓

Contract First

↓

Implementation Second
API contracts must be defined before service implementation.
________________________________________
1.3 Design Principles
APIC-001
REST First
All platform APIs shall use REST.
________________________________________
APIC-002
Resource Oriented
Examples:
/users

/workspaces

/entities

/facts

/reports
________________________________________
APIC-003
Stateless Requests
No server-side session dependency.
________________________________________
APIC-004
JSON Standard
Request and response payloads shall use JSON.
________________________________________
APIC-005
Versioned APIs
Examples:
/api/v1/users

/api/v1/workspaces

/api/v1/entities
________________________________________
APIC-006
Secure By Default
All APIs require authentication unless explicitly marked public.
________________________________________
APIC-007
Idempotent Operations
Supported for:
PUT
PATCH
DELETE
Retryable Operations
________________________________________
SECTION 2
AUTHENTICATION & SECURITY STANDARDS
2.1 Authentication Model
CorpStage shall use:
JWT Access Token

+

Refresh Token
________________________________________
2.2 Authorization Model
Authorization shall be evaluated using:
User
    ↓
Membership
    ↓
Workspace
    ↓
Role
    ↓
Permission
________________________________________
2.3 Required Headers
Authorization
Authorization: Bearer <token>
________________________________________
Workspace Context
X-Workspace-Id: <workspace_id>
________________________________________
Correlation ID
X-Correlation-Id: <uuid>
Required for tracing.
________________________________________
2.4 Standard Error Codes
400 Bad Request

401 Unauthorized

403 Forbidden

404 Not Found

409 Conflict

422 Validation Error

429 Rate Limited

500 Internal Error
________________________________________
2.5 Standard Error Response
{
  "success": false,
  "error": {
    "code": "ENTITY_NOT_FOUND",
    "message": "Entity not found",
    "correlation_id": "uuid"
  }
}
________________________________________
SECTION 3
API CONVENTIONS
3.1 Naming Convention
Use plural nouns.
Examples:
/users

/workspaces

/entities

/facts

/reports
________________________________________
3.2 Standard Response Envelope
Success:
{
  "success": true,
  "data": {}
}
________________________________________
Failure:
{
  "success": false,
  "error": {}
}
________________________________________
3.3 Pagination Standard
Request:
GET /entities?page=1&page_size=50
Response:
{
  "success": true,
  "data": [],
  "pagination": {
    "page": 1,
    "page_size": 50,
    "total_records": 1250,
    "total_pages": 25
  }
}
________________________________________
3.4 Sorting Standard
Example:
GET /facts?sort=created_at:desc
________________________________________
3.5 Filtering Standard
Example:
GET /entities?country=IN&status=ACTIVE
________________________________________
3.6 Audit Metadata
Every response shall support:
{
  "created_at": "",
  "updated_at": "",
  "created_by": "",
  "updated_by": ""
}
________________________________________
SECTION 4
IDENTITY SERVICE API CONTRACTS
Base URL:
/api/v1/identity
________________________________________
4.1 Create User
Endpoint
POST /users
Request
{
  "first_name": "Nisha",
  "last_name": "Sharma",
  "email": "nisha@company.com"
}
Response
{
  "success": true,
  "data": {
    "user_id": "uuid"
  }
}
Permission
USER_CREATE
Published Events
UserCreated
________________________________________
4.2 Get User
GET /users/{user_id}
Published Events:
None
________________________________________
4.3 Invite User
POST /invitations
Request:
{
  "email": "nisha@company.com",
  "workspace_id": "uuid",
  "role": "CONTRIBUTOR"
}
Published Events:
InvitationCreated
________________________________________
4.4 Accept Invitation
POST /invitations/{id}/accept
Published Events:
InvitationAccepted
MembershipCreated
________________________________________
4.5 Login
POST /auth/login
Request:
{
  "email": "user@corpstage.com",
  "password": "*****"
}
Response:
{
  "access_token": "",
  "refresh_token": ""
}
Published Events:
UserLoggedIn
________________________________________
4.6 Logout
POST /auth/logout
Published Events:
UserLoggedOut
________________________________________
SECTION 5
WORKSPACE SERVICE API CONTRACTS
Base URL:
/api/v1/workspaces
________________________________________
5.1 Create Workspace
Endpoint
POST /workspaces
Request
{
  "workspace_name": "ABC Manufacturing",
  "industry": "Manufacturing",
  "country": "India"
}
Response
{
  "success": true,
  "data": {
    "workspace_id": "uuid"
  }
}
Permission
WORKSPACE_CREATE
Published Events
WorkspaceCreated
________________________________________
5.2 Get Workspace
GET /workspaces/{workspace_id}
Permission:
WORKSPACE_VIEW
________________________________________
5.3 Update Workspace
PATCH /workspaces/{workspace_id}
Published Events:
WorkspaceUpdated
________________________________________
5.4 Activate Workspace
POST /workspaces/{workspace_id}/activate
Published Events:
WorkspaceActivated
________________________________________
5.5 Suspend Workspace
POST /workspaces/{workspace_id}/suspend
Published Events:
WorkspaceSuspended
________________________________________
5.6 Workspace Memberships
Add Member
POST /workspaces/{workspace_id}/members
Remove Member
DELETE /workspaces/{workspace_id}/members/{member_id}
Published Events:
MembershipCreated

MembershipRevoked
________________________________________
5.7 Workspace License
Get License
GET /workspaces/{workspace_id}/license
Update License
PATCH /workspaces/{workspace_id}/license
Published Events:
LicenseUpdated
SECTION 6
ENTITY SERVICE API CONTRACTS
Base URL
/api/v1/entities
________________________________________
6.1 Create Entity
Endpoint
POST /entities
Request
{
  "workspace_id": "uuid",
  "entity_name": "ABC India Pvt Ltd",
  "entity_type": "SUBSIDIARY",
  "country": "IN"
}
Response
{
  "success": true,
  "data": {
    "entity_id": "uuid"
  }
}
Published Events
EntityCreated
________________________________________
6.2 Get Entity
GET /entities/{entity_id}
________________________________________
6.3 Update Entity
PATCH /entities/{entity_id}
Published Events:
EntityUpdated
________________________________________
6.4 Create Relationship
POST /entities/{entity_id}/relationships
Request
{
  "relationship_type": "OWNS",
  "target_entity_id": "uuid",
  "ownership_percent": 75
}
Published Events
EntityRelationshipCreated
________________________________________
6.5 Assign Framework
POST /entities/{entity_id}/frameworks
Request
{
  "framework_id": "uuid",
  "effective_date": "2026-01-01"
}
Published Events
FrameworkAssigned
________________________________________
6.6 Entity Hierarchy
GET /entities/{entity_id}/hierarchy
________________________________________
6.7 Entity Dashboard
GET /entities/{entity_id}/summary
________________________________________
SECTION 7
DISCOVERY SERVICE API CONTRACTS
Base URL
/api/v1/discovery
________________________________________
7.1 Company Discovery
POST /discover/company
Request
{
  "company_name": "ABC Manufacturing",
  "country": "India"
}
Response
{
  "job_id": "uuid",
  "status": "QUEUED"
}
Published Events
DiscoveryJobCreated
________________________________________
7.2 Website Discovery
POST /discover/website
Request
{
  "entity_id": "uuid",
  "website": "https://company.com"
}
________________________________________
7.3 Document Discovery
POST /discover/documents
________________________________________
7.4 Discovery Status
GET /discover/jobs/{job_id}
________________________________________
7.5 Discovery Results
GET /discover/results/{job_id}
________________________________________
Published Events
CompanyDiscovered

WebsiteDiscovered

DocumentDiscovered

DiscoveryCompleted

DiscoveryFailed
________________________________________
SECTION 8
EVIDENCE SERVICE API CONTRACTS
Base URL
/api/v1/evidence
________________________________________
8.1 Upload Document
POST /documents
Request
Multipart Upload
Metadata:
{
  "entity_id": "uuid",
  "document_type": "ANNUAL_REPORT",
  "reporting_year": 2025
}
Published Events
DocumentUploaded

DocumentQuarantined
________________________________________
8.2 Get Document
GET /documents/{document_id}
________________________________________
8.3 Get Document Versions
GET /documents/{document_id}/versions
________________________________________
8.4 Link Evidence
POST /evidence/link
Request
{
  "fact_id": "uuid",
  "evidence_id": "uuid"
}
________________________________________
8.5 Validate Evidence
POST /evidence/{evidence_id}/validate
Published Events
EvidenceValidated
________________________________________
8.6 Evidence Search
GET /evidence/search
Filters
entity

document_type

reporting_year

tag

status
________________________________________
SECTION 9
BUSINESS FACT SERVICE API CONTRACTS
Base URL
/api/v1/facts
________________________________________
9.1 Create Business Fact
POST /facts
Request
{
  "entity_id": "uuid",
  "metric_code": "TOTAL_ELECTRICITY_CONSUMPTION",
  "value": 1000,
  "unit": "KWH",
  "valid_from": "2025-01-01",
  "valid_to": "2025-01-31"
}
Published Events
FactCreated
________________________________________
9.2 Get Fact
GET /facts/{fact_id}
________________________________________
9.3 Update Fact
PATCH /facts/{fact_id}
Published Events
FactUpdated
________________________________________
9.4 Submit Fact
POST /facts/{fact_id}/submit
Published Events
FactSubmitted
________________________________________
9.5 Validate Fact
POST /facts/{fact_id}/validate
Published Events
FactValidated
________________________________________
9.6 Approve Fact
POST /facts/{fact_id}/approve
Published Events
FactApproved
________________________________________
9.7 Reject Fact
POST /facts/{fact_id}/reject
Published Events
FactRejected
________________________________________
9.8 Fact Versions
GET /facts/{fact_id}/versions
________________________________________
9.9 Fact History
GET /facts/{fact_id}/history
Returns:
•	Valid Time
•	System Time
•	Version History
•	Approval History
________________________________________
9.10 Search Facts
GET /facts/search
Filters
entity_id

metric_code

status

confidence

reporting_period
________________________________________
SECTION 10
GOVERNANCE SERVICE API CONTRACTS
Base URL
/api/v1/governance
________________________________________
10.1 Create Task
POST /tasks
Request
{
  "task_type": "VALIDATION",
  "assigned_to": "user_id",
  "fact_id": "uuid",
  "due_date": "2026-06-15"
}
Published Events
TaskCreated
________________________________________
10.2 Assign Task
POST /tasks/{task_id}/assign
Published Events
TaskAssigned
________________________________________
10.3 Complete Task
POST /tasks/{task_id}/complete
Published Events
TaskCompleted
________________________________________
10.4 Request Approval
POST /approvals
Request
{
  "object_type": "FACT",
  "object_id": "uuid",
  "approver_id": "user_id"
}
Published Events
ApprovalRequested
________________________________________
10.5 Approve
POST /approvals/{approval_id}/approve
Published Events
ApprovalGranted
________________________________________
10.6 Reject
POST /approvals/{approval_id}/reject
Published Events
ApprovalRejected
________________________________________
10.7 Escalate
POST /approvals/{approval_id}/escalate
Published Events
ApprovalEscalated
________________________________________
10.8 Action Center
GET /actions/my
Returns:
•	Assigned Tasks
•	Pending Approvals
•	Mentions
•	Escalations
•	Overdue Items
________________________________________
10.9 Comments
POST /comments
________________________________________
10.10 Mentions
POST /mentions
Published Events
UserMentioned
________________________________________
END OF A-004 PART 2
Completed:
✓ Section 6 – Entity Service APIs
✓ Section 7 – Discovery Service APIs
✓ Section 8 – Evidence Service APIs
✓ Section 9 – Business Fact Service APIs
✓ Section 10 – Governance Service APIs
Next:
A-004 Part 3 (Sections 11–20)
•	Framework APIs
•	Reporting APIs
•	Action Center APIs
•	Knowledge Graph APIs
•	AI Gateway APIs
•	Integration APIs
•	Event Standards
•	Event Catalog
•	Webhook Standards
•	API Versioning & Deprecation

SECTION 11
FRAMEWORK SERVICE API CONTRACTS
Base URL
/api/v1/frameworks
________________________________________
11.1 Get Frameworks
GET /frameworks
Returns:
•	Frameworks
•	Versions
•	Status
________________________________________
11.2 Get Framework
GET /frameworks/{framework_id}
________________________________________
11.3 Create Framework
POST /frameworks
Published Events:
FrameworkCreated
________________________________________
11.4 Create Disclosure
POST /frameworks/{framework_id}/disclosures
Published Events:
DisclosureCreated
________________________________________
11.5 Create Framework Mapping
POST /framework-mappings
Request
{
  "metric_code": "TOTAL_ELECTRICITY_CONSUMPTION",
  "framework_id": "uuid",
  "disclosure_code": "GRI-302-1"
}
Published Events:
FrameworkMappingCreated
________________________________________
SECTION 12
REPORTING SERVICE API CONTRACTS
Base URL
/api/v1/reports
________________________________________
12.1 Create Report
POST /reports
________________________________________
12.2 Generate Report
POST /reports/{report_id}/generate
Published Events:
ReportGenerationStarted
________________________________________
12.3 Get Report Status
GET /reports/{report_id}/status
________________________________________
12.4 Approve Report
POST /reports/{report_id}/approve
Published Events:
ReportApproved
________________________________________
12.5 Publish Report
POST /reports/{report_id}/publish
Published Events:
ReportPublished
________________________________________
12.6 Export Report
POST /reports/{report_id}/export
Formats:
PDF
DOCX
XLSX
JSON
Published Events:
ReportExported
________________________________________
SECTION 13
ACTION CENTER API CONTRACTS
Base URL
/api/v1/actions
________________________________________
13.1 My Work Queue
GET /actions/my
Returns:
•	Tasks
•	Approvals
•	Mentions
•	Escalations
________________________________________
13.2 Team Work Queue
GET /actions/team
________________________________________
13.3 Overdue Items
GET /actions/overdue
________________________________________
13.4 Dashboard Summary
GET /actions/dashboard
________________________________________
SECTION 14
KNOWLEDGE GRAPH API CONTRACTS
Base URL
/api/v1/graph
________________________________________
14.1 Entity Relationships
GET /graph/entities/{entity_id}
________________________________________
14.2 Relationship Explorer
GET /graph/relationships/{entity_id}
________________________________________
14.3 Impact Analysis
POST /graph/impact-analysis
________________________________________
14.4 Materiality Analysis
POST /graph/materiality-analysis
________________________________________
14.5 Supplier Network
GET /graph/suppliers/{entity_id}
________________________________________
SECTION 15
AI GATEWAY API CONTRACTS
Base URL
/api/v1/ai
________________________________________
15.1 Extraction Request
POST /ai/extract
Request
{
  "document_id": "uuid",
  "extraction_profile": "ESG"
}
Published Events:
ExtractionStarted
ExtractionCompleted
________________________________________
15.2 Copilot Query
POST /ai/copilot/query
Request
{
  "workspace_id": "uuid",
  "question": "Show all pending ESG validations"
}
________________________________________
15.3 Gap Analysis
POST /ai/gap-analysis
________________________________________
15.4 Materiality Assessment
POST /ai/materiality
________________________________________
15.5 Benchmark Analysis
POST /ai/benchmark
________________________________________
SECTION 16
INTEGRATION API CONTRACTS
Base URL
/api/v1/integrations
________________________________________
16.1 Create Integration
POST /integrations
________________________________________
16.2 Sync Data
POST /integrations/{integration_id}/sync
________________________________________
16.3 Get Sync Status
GET /integrations/{integration_id}/status
________________________________________
Supported Integrations
SAP
Oracle
Workday
SuccessFactors
Microsoft Dynamics
NetSuite
Custom APIs
________________________________________
SECTION 17
EVENT STANDARDS
17.1 Event Format
All events shall comply with CloudEvents 1.0.
Example:
{
  "specversion": "1.0",
  "type": "FactApproved",
  "source": "business-fact-service",
  "id": "evt_123",
  "time": "2026-05-29T12:00:00Z",
  "subject": "fact_id",
  "data": {}
}
________________________________________
17.2 Required Fields
specversion
type
source
id
time
subject
data
________________________________________
SECTION 18
EVENT CATALOG
Identity Events
UserCreated
UserUpdated
UserLoggedIn
MembershipCreated
MembershipRevoked
________________________________________
Workspace Events
WorkspaceCreated
WorkspaceActivated
WorkspaceSuspended
________________________________________
Entity Events
EntityCreated
EntityUpdated
FrameworkAssigned
________________________________________
Discovery Events
DiscoveryStarted
DiscoveryCompleted
DocumentDiscovered
________________________________________
Evidence Events
DocumentUploaded
EvidenceValidated
DocumentRejected
________________________________________
Fact Events
FactCreated
FactSubmitted
FactValidated
FactApproved
FactRejected
________________________________________
Governance Events
TaskAssigned
ApprovalRequested
ApprovalGranted
ApprovalRejected
________________________________________
Reporting Events
ReportGenerated
ReportApproved
ReportPublished
ReportExported
________________________________________
SECTION 19
WEBHOOK STANDARDS
19.1 Purpose
Allow external systems to receive real-time notifications.
________________________________________
Webhook Registration
POST /webhooks
________________________________________
Webhook Payload
{
  "event_type": "FactApproved",
  "event_id": "evt_123",
  "timestamp": "2026-05-29T12:00:00Z",
  "data": {}
}
________________________________________
Security
Support:
HMAC Signature
Webhook Secret
Replay Protection
________________________________________
Retry Policy
5 Retries

Exponential Backoff

Dead Letter Queue
________________________________________
SECTION 20
API VERSIONING & DEPRECATION
20.1 Versioning Strategy
All APIs shall be versioned.
Example:
/api/v1

/api/v2
________________________________________
20.2 Backward Compatibility
Breaking changes require:
•	New API Version
•	Migration Plan
•	Deprecation Notice
________________________________________
20.3 Deprecation Policy
Minimum notice period:
12 Months
before removal.
________________________________________
20.4 OpenAPI Standard
Every service shall publish:
/openapi.json
/swagger
________________________________________
20.5 Contract Governance
All API changes require:
•	Architecture Review
•	Version Review
•	Backward Compatibility Review
•	Security Review


