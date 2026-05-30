CorpStage Requirement Specification
R-001 – ESG Workspace Creation, Discovery, Collaboration & Governance
Document Information
Field	Value
Requirement ID	R-001
Requirement Name	ESG Workspace Creation, Discovery, Collaboration & Governance
Priority	Critical
Release	MVP / Foundation Release
Status	Approved
Owner	CorpStage Product Team
________________________________________
1. Purpose
This requirement defines the foundational workflow that begins after a user successfully authenticates into the CorpStage platform.
The objective of this workflow is to enable organizations to establish an ESG workspace, provide available evidence, automatically discover company information, collect ESG-related data, manage collaboration, and govern the review and approval process.
The platform shall follow a:
Discover First, Ask Later
approach where CorpStage attempts to discover information automatically before requesting manual input from users.
________________________________________
2. Business Objectives
The platform shall:
•	Minimize manual data collection.
•	Minimize onboarding friction.
•	Discover information from documents and public sources.
•	Support organizations of all sizes.
•	Support first-time ESG reporters.
•	Maintain complete auditability.
•	Enable collaborative ESG data collection.
•	Support configurable governance workflows.
•	Avoid duplicate data collection.
•	Support internal and external contributors.
________________________________________
3. Supported Organization Types
The platform shall support:
•	Startups
•	LLPs
•	SMEs
•	Mid-Market Enterprises
•	Large Enterprises
•	Global Enterprises
•	Public Companies
•	Private Companies
•	First-Time ESG Reporters
The platform shall not assume the existence of:
•	A company website
•	ESG reports
•	Sustainability reports
•	ESG teams
•	Public disclosures
________________________________________
4. Identity Model
CorpStage is the platform provider.
CorpStage shall not distinguish between:
•	Employee
•	Consultant
•	Supplier
•	Vendor
•	Auditor
•	Contractor
•	Board Member
•	Partner
These are business relationships maintained by the customer organization.
CorpStage shall manage:
•	Identity
•	Workspace Membership
•	Permissions
•	Licensing
________________________________________
5. User Identity Requirements
Each user shall possess:
•	One Identity
•	One Login
•	One Profile
A user may participate in multiple organizations and workspaces.
Example:
User:
ashit@abc.com
Workspace Memberships:
ABC Manufacturing
Role: Corporate Admin
XYZ Chemicals
Role: Contractor
PQR Limited
Role: Auditor
The same email address shall not require multiple user accounts.
________________________________________
6. Workspace Membership Model
A user may belong to:
•	One Workspace
•	Multiple Workspaces
•	No Workspace
A workspace may contain:
•	One User
•	Multiple Users
Workspace participation shall be controlled through memberships.
________________________________________
7. Workspace Context Switching
Users with access to multiple workspaces shall be able to switch context without reauthentication.
Example:
Current Workspace
ABC Manufacturing
XYZ Chemicals
PQR Limited
Workspace switching shall preserve security boundaries and permissions.
________________________________________
8. Licensing Model
Licensing shall not be employee-based.
Licensing shall be membership-based.
Organizations may allocate licenses to any participant including:
•	Employees
•	Consultants
•	Auditors
•	Suppliers
•	Vendors
•	Contractors
•	Partners
Corporate administrators shall manage license allocation.
________________________________________
9. Workspace Creation
After successful login, users may create an ESG workspace.
Mandatory Input:
•	Company Name
Optional Input:
•	Company Website
Workspace creation shall not require a website.
________________________________________
10. Document Upload
The workspace creation screen shall provide document upload capability.
Document upload shall be optional.
Supported document categories include:
•	Annual Reports
•	Sustainability Reports
•	ESG Reports
•	BRSR Reports
•	Policies
•	HR Reports
•	Energy Reports
•	Utility Reports
•	Audit Reports
•	Supplier Reports
•	Supporting Evidence Documents
Users may proceed without uploading documents.
________________________________________
11. Analyze Company
The platform shall provide an:
Analyze Company
action.
Upon initiation, CorpStage shall simultaneously execute:
•	Public Web Discovery
•	Document Discovery
•	AI Extraction
•	Company Profile Discovery
No additional user interaction shall be required.
________________________________________
12. Evidence-Based Discovery Architecture
CorpStage shall operate using an evidence-first architecture.
The platform shall not generate ESG values without supporting evidence.
Each discovered data element shall contain:
•	Data Point Name
•	Value
•	Source
•	Evidence
•	Confidence Score
•	Discovery Timestamp
•	Validation Status
________________________________________
13. Source Traceability
Every discovered value shall be traceable.
Users shall be able to identify:
•	Source Document
•	Source Page
•	Source URL
•	Extraction Method
•	Discovery Timestamp
•	Confidence Level
No discovered value may exist without source attribution.
________________________________________
14. Company Profile Discovery
CorpStage shall attempt to discover:
•	Industry
•	Countries
•	Subsidiaries
•	Business Units
•	Manufacturing Facilities
•	Employee Counts
•	Reporting Boundaries
•	Operational Locations
using:
•	Uploaded Documents
•	Public Information Sources
•	Previously Validated Data
________________________________________
15. Progressive Organization Validation
Organization structures shall be validated progressively.
Validation sequence:
Company
↓
Subsidiaries
↓
Business Units
↓
Facilities
↓
Countries
The platform shall avoid presenting a single complex validation screen.
________________________________________
16. Support for First-Time ESG Reporters
The platform shall support organizations with:
•	No ESG Reports
•	No Sustainability Reports
•	No ESG Team
•	No Public ESG Data
CorpStage shall gradually request information as required.
The platform shall not present large questionnaires.
________________________________________
17. Data Conflict Detection
The platform shall automatically identify conflicting values.
Example:
Employee Count
Annual Report:
12,500
Website:
13,200
The system shall:
•	Flag conflicts
•	Present supporting evidence
•	Present source references
•	Request human review
The platform shall not automatically select a winning value.
________________________________________
18. Evidence Evolution
When newer evidence is discovered:
Old Value:
12,500
New Value:
13,200
The platform shall:
•	Preserve historical values
•	Promote newer candidate values
•	Flag conflicts
•	Trigger review workflows
________________________________________
19. Missing Information Identification
The platform shall continuously evaluate completeness.
The platform shall identify:
•	Missing Information
•	Conflicting Information
•	Low Confidence Information
Suggested actions may include:
•	Upload Additional Documents
•	Provide Manual Inputs
•	Assign To Responsible Users
________________________________________
20. Confidence-Based Visualization
The platform shall visually indicate confidence levels.
Example:
Green:
High Confidence
Amber:
Medium Confidence
Red:
Low Confidence
Confidence shall guide decisions but shall not automatically determine outcomes.
Humans remain responsible for acceptance and approval decisions.
________________________________________
21. Work Item Model
Every data point may become a managed work item.
Examples:
•	Missing Data
•	Conflicting Data
•	Low Confidence Data
•	Validation Requests
•	Clarification Requests
Work items may be:
•	Assigned
•	Reassigned
•	Reviewed
•	Approved
•	Rejected
•	Escalated
________________________________________
22. Assignment Model
Assignment rights shall be permission-based.
Examples:
•	Can Assign Work
•	Can Reassign Work
•	Can Review
•	Can Approve
•	Can Escalate
Assignments shall not be role-dependent.
________________________________________
23. Reassignment Workflow
Users may reassign work items.
Audit history shall maintain:
•	Created By
•	Assigned By
•	Assigned To
•	Reassigned By
•	Completed By
•	Approved By
•	Timestamps
Complete workflow history shall remain visible.
________________________________________
24. Review Lifecycle
Default lifecycle:
Discovered
↓
Assigned
↓
Under Review
↓
Validated
↓
Approved
Organizations may configure alternate workflows.
________________________________________
25. Approval Workflow
Approval workflows shall be tenant configurable.
Example:
Reviewer
↓
ESG Manager
↓
CFO
↓
Approved
Organizations may define:
•	Approval Stages
•	Approval Roles
•	Escalation Rules
•	Approval Deadlines
________________________________________
26. External Approval Support
Approvers shall not be required to log into CorpStage.
The platform shall support secure approval workflows via email.
________________________________________
27. One-Click Approval
Approvers may approve via secure signed links.
Approval records shall capture:
•	Approver Name
•	Approver Email
•	Timestamp
•	Approval Token
•	Source IP Address
•	Browser Metadata
•	Package Version
•	Approval Action
________________________________________
28. Approval Integrity
Any modification to approved content shall invalidate prior approvals.
Example:
Approved:
Scope 1 Emissions = 12,500
Modified:
Scope 1 Emissions = 13,200
Result:
•	Approval Revoked
•	Workflow Restarted
•	Reapproval Required
________________________________________
29. Document Governance
All uploaded documents shall be fingerprinted.
Example:
SHA-256 Hash
The platform shall:
•	Detect duplicates
•	Prevent unnecessary reprocessing
•	Maintain document history
•	Track document versions
Duplicate detection shall function even when filenames differ.
________________________________________
30. External Data Collection
Organizations may request information from:
•	Suppliers
•	Vendors
•	Contractors
•	Partners
•	Service Providers
Recipients may respond through secure external portals.
External participants shall not require platform licenses.
________________________________________
31. Auditability
All actions shall be auditable.
Examples:
•	Workspace Creation
•	Document Upload
•	Discovery
•	Extraction
•	Assignment
•	Reassignment
•	Review
•	Approval
•	Rejection
•	Data Modification
•	Workflow Modification
Each audit event shall record:
•	User
•	Timestamp
•	Action
•	Previous Value
•	New Value
•	Source Reference
________________________________________
Success Criteria
A user shall be able to:
1.	Create an ESG workspace with minimal information.
2.	Upload supporting documents.
3.	Initiate automated discovery.
4.	Review evidence-backed company information.
5.	Validate organization structure progressively.
6.	Resolve conflicts.
7.	Assign work items.
8.	Collaborate with internal and external participants.
9.	Route data through configurable approval workflows.
10.	Maintain complete auditability and governance throughout the process.
The platform shall maximize automated discovery while minimizing manual data collection.
Module: R-001 – ESG Workspace Creation, Discovery, Collaboration & Governance
Status: Approved for Implementation
Target Environment: PostgreSQL System of Record + Async AI Extraction Service
1. Purpose & Vision
This module defines the foundational workflow executed immediately following user authentication. The objective is to enable organizations to establish an ESG workspace, upload initial evidence documents, trigger automated information discovery, and establish multi-tenant security boundaries.
The platform follows a "Discover First, Ask Later" approach, maximizing automated data extraction to eliminate standard corporate onboarding friction.
2. Foundational Core Rules
•	Evidence-First Architecture: No ESG data point or value shall exist within reporting calculation matrices without directly traceable, verifiable supporting evidence.
•	Progressive Organization Validation: The system shall avoid massive onboarding forms. It will discover and present organization trees step-by-step for confirmation: Company ──► Subsidiaries ──► Business Units ──► Facilities ──► Countries.
•	Role-Agnostic Identity: CorpStage manages absolute identity boundaries, permissions, and licensing. It treats roles (Employee, Consultant, Supplier, Auditor) purely as flexible workspace metadata.
•	The Link-Scan Safe Wall: Out-of-band email notifications with secure links must never execute state changes (approvals) via an standard HTTP GET request. This prevents automated corporate security scanners from accidentally auto-approving data. Links must point to a secure landing page requiring a physical action that triggers a signed cryptographic HTTP POST mutation.
3. Integrated Workspace Identity & Licensing Model
User Cross-Workspace Profile
Each individual user possesses a single global account identity mapped to a permanent email address. A user can belong to multiple completely separate tenant workspaces with entirely different operational roles.
Workspace	User Assigned Role	Licensing Impact	Security Boundary
ABC Manufacturing	Corporate Admin	Consumes Tenant Seat	Complete Data Isolation
XYZ Chemicals	Contractor	Allocated External Pass	Complete Data Isolation
PQR Limited	Auditor	Allocated Read-Only Pass	Complete Data Isolation
Context Switching
Users with multi-workspace access can switch operational contexts via the user interface without reauthenticating. The global session tokens will rotate workspace isolation parameters dynamically under strict Row Level Security (RLS) conditions.
4. Canonical PostgreSQL Structural DDL (System of Record)
SQL
-- GLOBAL CONTROL SCHEMA (Multi-Tenant Management)
CREATE SCHEMA IF NOT EXISTS global_identity;

CREATE TABLE global_identity.users (
    user_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE global_identity.workspaces (
    workspace_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_name VARCHAR(255) NOT NULL,
    website_url VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE global_identity.workspace_memberships (
    membership_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES global_identity.users(user_id) ON DELETE CASCADE,
    workspace_id UUID REFERENCES global_identity.workspaces(workspace_id) ON DELETE CASCADE,
    assigned_role VARCHAR(50) NOT NULL,
    is_licensed_seat BOOLEAN DEFAULT FALSE,
    joined_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT unique_user_workspace UNIQUE(user_id, workspace_id)
);

-- WORKSPACE TENANT STORAGE (Appended Data / Lineage Enforced)
CREATE TABLE evidence_documents (
    document_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    file_name VARCHAR(255) NOT NULL,
    sha256_hash CHAR(64) UNIQUE NOT NULL, -- Enforces Section 29 fingerprinting
    storage_bucket_path TEXT NOT NULL,
    uploaded_by UUID NOT NULL,
    uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE business_facts_ledger (
    fact_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    fact_key VARCHAR(100) NOT NULL, -- e.g., 'EMPLOYEE_COUNT', 'SCOPE_1_CO2'
    extracted_value TEXT NOT NULL,
    source_type VARCHAR(50) NOT NULL, -- 'DOCUMENT', 'WEB_DISCOVERY', 'MANUAL'
    source_document_id UUID REFERENCES evidence_documents(document_id),
    source_url TEXT,
    source_page_number INT,
    extraction_method VARCHAR(100),
    confidence_tier VARCHAR(10) CHECK (confidence_tier IN ('GREEN', 'AMBER', 'RED')),
    confidence_score NUMERIC(5,2) NOT NULL,
    lifecycle_state VARCHAR(30) DEFAULT 'AI_PROCESSING', 
    is_current_candidate BOOLEAN DEFAULT TRUE, -- Allows tracking of historic data evolutions
    parent_fact_id UUID REFERENCES business_facts_ledger(fact_id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE fact_approval_audit_trail (
    audit_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    fact_id UUID REFERENCES business_facts_ledger(fact_id),
    actor_email VARCHAR(255) NOT NULL,
    action_executed VARCHAR(50) NOT NULL, -- 'APPROVED', 'REJECTED', 'REVOKED'
    ip_address INET,
    browser_user_agent TEXT,
    system_version VARCHAR(20),
    security_token_hash CHAR(64),
    executed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
5. Automated Data Evolution & Conflict Rules
•	The Append-Only Rule: Background extraction workers must never execute UPDATE commands on existing fact entries. New facts or newer versions of existing variables (e.g., matching the EMPLOYEE_COUNT key) are appended as fresh candidates linked via parent_fact_id.
•	Data Variance Isolation: If the system extracts conflicting values across multiple data sources (e.g., Annual Report states 12,500 employees, Website states 13,200), the system preserves both records, flags a conflict state, and marks lifecycle_state = 'DISCOVERED'. It will never pick a winner automatically; it routes the dispute directly to a human reviewer.
•	Approval Revocation: Any direct modification made to a business fact value that has already acquired an APPROVED flag will instantly trigger an entry in the fact_approval_audit_trail, revoke previous permissions, change the status flag back to IN_PROGRESS, and restart the tenant's configured approval pipeline.
6. Ingestion and Extraction Workflow Sequence
1.Workspace Initialization & Cryptographic Checksumming:Time: Immediate.
The tenant inputs a Company Name. They upload optional evidence documents. The system runs an initial SHA-256 calculation on the files. If the hash already exists within the system database, the file upload aborts to prevent duplicate extraction computing costs, and links the existing node instead.
2.Parallelized Discovery Execution:Time: ~15-45 seconds (Async).
The application thread triggers the background ingestion workers. Public web discovery tools, layout parsers, and document LLM extraction microservices spin up concurrently. They write multi-source raw records directly to the business_facts_ledger as AI_PROCESSING states.
3.Conflict Processing & Matrix Construction:Time: ~1-3 seconds.
An isolated validation job evaluates the newly appended rows. If data variance across files is zero, values transition directly to clean states. If variations or low-confidence metrics are found, they are combined with references, maps, and sources, and pushed to the Action Center queue.
4.Human Review Gate (State Transition):Time: Human Dependent.
The system locks data entry elements. The human reviewer verifies conflicts or fills gaps inside the UI workspace. Once a fact is accepted, its state updates to APPROVED. An application outbox event is generated to asynchronously re-index the Neo4j Knowledge Graph and downstream disclosures.

