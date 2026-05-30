A-002
CANONICAL DATA MODEL & DATABASE ARCHITECTURE
Version 1.0
Status: Draft
Prerequisite:
A-001 Master Platform Architecture v1.2
Purpose:
This document defines the canonical database architecture, domain model, tenancy strategy and data governance architecture for CorpStage.
PostgreSQL is the authoritative System of Record for all business facts, governance activities, evidence, framework mappings and reporting outputs.
________________________________________
SECTION 1
PURPOSE
1.1 Objective
The objective of A-002 is to establish a scalable, auditable and framework-agnostic data architecture capable of supporting:
•	Sustainability Intelligence
•	ESG Reporting
•	SDG Reporting
•	Financial Intelligence
•	Regulatory Reporting
•	Supplier ESG
•	Executive Analytics
across thousands of organizations and multiple reporting frameworks.
________________________________________
1.2 Design Goals
The database architecture shall:
•	Support multi-tenancy
•	Support multi-entity reporting
•	Support framework abstraction
•	Preserve evidence lineage
•	Support historical reconstruction
•	Enable auditability
•	Support AI-assisted intelligence
•	Support future scalability
________________________________________
1.3 Architectural Scope
This document governs:
•	Database schemas
•	Domain boundaries
•	Entity ownership
•	Tenant isolation
•	Versioning
•	Auditability
•	Knowledge graph integration
•	Event generation
________________________________________
SECTION 2
DATABASE PRINCIPLES
DP-01
PostgreSQL Is The System Of Record
PostgreSQL shall be the authoritative source for:
•	Users
•	Workspaces
•	Entities
•	Business Facts
•	Evidence
•	Governance
•	Frameworks
•	Reports
All secondary systems derive from PostgreSQL.
Examples:
•	Knowledge Graph
•	Search Index
•	Vector Store
•	Analytics
________________________________________
DP-02
Business Facts Are Canonical
The database shall store business facts as primary data.
Examples:
•	Electricity Consumption
•	Water Consumption
•	Revenue
•	Employee Count
The database shall not use framework disclosures as primary facts.
________________________________________
DP-03
Evidence Before Intelligence
No business fact shall exist without traceable evidence.
Every fact must support:
•	Source
•	Lineage
•	Confidence
•	Audit History
________________________________________
DP-04
No Destructive Updates
Records shall never be physically overwritten.
Changes shall create new versions.
Historical state shall remain reproducible.
________________________________________
DP-05
Bitemporal Architecture
Every critical business fact shall support:
Valid Time
When information was true.
System Time
When the platform learned or modified information.
________________________________________
DP-06
Framework Agnostic Design
Database objects shall remain independent of:
•	GRI
•	ISSB
•	CSRD
•	BRSR
•	CDP
Frameworks consume canonical metrics.
________________________________________
DP-07
Multi-Tenant By Design
Every business object shall belong to:
Workspace
↓
Entity
↓
Domain Object
________________________________________
SECTION 3
POSTGRESQL ARCHITECTURE
3.1 Database Strategy
PostgreSQL shall operate as:
•	System of Record
•	Transaction Engine
•	Governance Engine
•	Audit Engine
________________________________________
3.2 Logical Schema Architecture
The platform shall utilize domain-oriented schemas.
identity
workspace
entity
discovery
evidence
facts
governance
framework
reporting
audit
graph
integration
platform
________________________________________
3.3 Schema Responsibilities
identity
Users and authentication.
________________________________________
workspace
Tenant and workspace management.
________________________________________
entity
Enterprise hierarchy.
________________________________________
discovery
Discovery jobs and extraction activities.
________________________________________
evidence
Evidence repository.
________________________________________
facts
Canonical business facts.
________________________________________
governance
Approvals and workflow controls.
________________________________________
framework
Framework registry and mappings.
________________________________________
reporting
Reports and disclosures.
________________________________________
audit
Immutable audit ledger.
________________________________________
graph
Knowledge graph staging.
________________________________________
integration
External system integration.
________________________________________
platform
Reference and master data.
________________________________________
3.4 UUID Strategy
All primary entities shall use UUIDs.
Example:
workspace_id

entity_id

fact_id

document_id

report_id
Auto-increment integers shall not be used as business identifiers.
________________________________________
3.5 Reference Data Strategy
All controlled vocabularies shall reside in reference tables.
Examples:
•	Countries
•	Industries
•	Units
•	Currencies
•	Frameworks
•	Roles
•	Status Codes
________________________________________
SECTION 4
MULTI-TENANT ARCHITECTURE
4.1 Tenant Model
CorpStage shall implement shared database multi-tenancy.
Architecture:
Tenant
   ↓
Workspace
   ↓
Entity
   ↓
Business Object
________________________________________
4.2 Tenant Boundary
The primary tenant boundary shall be:
workspace_id
Every business object shall contain workspace_id.
________________________________________
4.3 Isolation Strategy
Isolation shall be enforced using:
•	PostgreSQL RLS
•	API Authorization
•	Workspace Membership Validation
•	Audit Monitoring
________________________________________
4.4 Required Ownership Columns
Most business entities shall contain:
workspace_id

entity_id

created_by

updated_by
________________________________________
4.5 Future Enterprise Isolation
Future enterprise editions may support:
•	Dedicated Databases
•	Dedicated Clusters
•	Regional Data Residency
•	Sovereign Cloud
These are not required for initial releases.
________________________________________
4.6 Cross-Workspace Security
Cross-workspace data access shall be prohibited unless explicitly authorized.
Examples:
•	Benchmarking
•	Anonymous Industry Analytics
shall utilize aggregated datasets only.
________________________________________
4.7 RLS Philosophy
Tenant security shall be enforced at database level.
Application-layer filtering alone shall not be considered sufficient.
________________________________________
SECTION 5
CORE DOMAIN ARCHITECTURE
5.1 Domain Model Overview
CorpStage shall utilize a domain-driven architecture.
Primary domains:
Identity Domain

Workspace Domain

Entity Domain

Discovery Domain

Evidence Domain

Business Fact Domain

Governance Domain

Framework Domain

Reporting Domain

Audit Domain

Knowledge Graph Domain
________________________________________
5.2 Identity Domain
Responsible for:
•	Users
•	Roles
•	Authentication
•	Memberships
Primary Objects:
USER

ROLE

PERMISSION

MEMBERSHIP

INVITATION
________________________________________
5.3 Workspace Domain
Responsible for:
•	Tenant Management
•	Licensing
•	Configuration
Primary Objects:
WORKSPACE

WORKSPACE_SETTINGS

WORKSPACE_LICENSE

WORKSPACE_CONFIGURATION
________________________________________
5.4 Entity Domain
Responsible for:
•	Enterprise Hierarchy
•	Ownership
•	Consolidation
Primary Objects:
ENTITY

ENTITY_RELATIONSHIP

ENTITY_TYPE

ENTITY_FRAMEWORK_ASSIGNMENT
________________________________________
5.5 Discovery Domain
Responsible for:
•	Company Discovery
•	Website Discovery
•	Document Discovery
Primary Objects:
DISCOVERY_JOB

DISCOVERY_SOURCE

DISCOVERY_RESULT

DISCOVERY_RUN
________________________________________
5.6 Evidence Domain
Responsible for:
•	Documents
•	URLs
•	Certificates
•	Bills
Primary Objects:
DOCUMENT

DOCUMENT_VERSION

DOCUMENT_PAGE

EVIDENCE

EVIDENCE_LINK
________________________________________
5.7 Business Fact Domain
The most important domain in CorpStage.
Responsible for:
•	Business Facts
•	Metrics
•	Measurements
Primary Objects:
BUSINESS_FACT

FACT_VERSION

FACT_VALUE

FACT_EVIDENCE

FACT_RELATIONSHIP
Business facts remain the primary source of truth.
________________________________________
5.8 Governance Domain
Responsible for:
•	Validation
•	Approvals
•	Assignments
•	Action Center
Primary Objects:
TASK

ASSIGNMENT

APPROVAL

WORKFLOW

COMMENT

MENTION
________________________________________
5.9 Framework Domain
Responsible for:
•	Framework Registry
•	Disclosures
•	Mappings
Primary Objects:
FRAMEWORK

FRAMEWORK_VERSION

DISCLOSURE

DISCLOSURE_REQUIREMENT

FRAMEWORK_MAPPING
________________________________________
5.10 Reporting Domain
Responsible for:
•	Reports
•	Report Versions
•	Generated Disclosures
Primary Objects:
REPORT

REPORT_VERSION

REPORT_SECTION

REPORT_DISCLOSURE
________________________________________
5.11 Audit Domain
Responsible for:
•	Audit Trails
•	Compliance
•	Historical Reconstruction
Primary Objects:
AUDIT_EVENT

AUDIT_CHAIN

LEGAL_HOLD

PERIOD_LOCK
________________________________________
5.12 Knowledge Graph Domain
Responsible for:
•	Graph Nodes
•	Relationships
•	Synchronization
Primary Objects:
GRAPH_NODE

GRAPH_EDGE

GRAPH_SYNC_JOB
Knowledge Graph remains a derived intelligence layer.
PostgreSQL remains the authoritative source.
________________________________________
END OF A-002 PART 1
Sections Completed:
✓ Section 1 – Purpose
✓ Section 2 – Database Principles
✓ Section 3 – PostgreSQL Architecture
✓ Section 4 – Multi-Tenant Architecture
✓ Section 5 – Core Domain Architecture
SECTION 6
IDENTITY DOMAIN
6.1 Purpose
The Identity Domain manages:
•	Users
•	Authentication
•	Authorization
•	Roles
•	Memberships
•	Invitations
A user shall have a single global identity across CorpStage.
________________________________________
6.2 Core Principle
One User
↓
Many Workspaces
↓
Many Roles
↓
Many Permissions
A user may belong to multiple organizations without creating duplicate accounts.
________________________________________
6.3 Core Entities
USER
Master user record.
Key Attributes:
•	user_id
•	first_name
•	last_name
•	primary_email
•	status
•	timezone
•	locale
________________________________________
USER_AUTH
Authentication credentials.
Key Attributes:
•	auth_id
•	user_id
•	auth_provider
•	external_subject_id
________________________________________
ROLE
System-defined roles.
Examples:
•	Workspace Owner
•	Workspace Admin
•	ESG Manager
•	Contributor
•	Reviewer
•	Approver
•	Auditor
________________________________________
PERMISSION
Atomic platform permissions.
Examples:
•	Create Entity
•	Upload Evidence
•	Approve Data
•	Generate Reports
________________________________________
ROLE_PERMISSION
Maps roles to permissions.
________________________________________
MEMBERSHIP
Links users to workspaces.
________________________________________
INVITATION
Workspace invitation records.
________________________________________
6.4 Security Controls
Identity architecture shall support:
•	MFA
•	SSO
•	SAML
•	OAuth
•	Password Policies
________________________________________
SECTION 7
WORKSPACE DOMAIN
7.1 Purpose
The Workspace Domain represents the primary tenant boundary.
All business objects belong to a workspace.
________________________________________
7.2 Core Entities
WORKSPACE
Represents an organization environment.
Examples:
ABC Group
XYZ Manufacturing
Supplier Workspace
________________________________________
WORKSPACE_SETTINGS
Workspace-level configuration.
Examples:
•	Timezone
•	Currency
•	Fiscal Year
•	Language
________________________________________
WORKSPACE_LICENSE
Membership-based licensing.
Tracks:
•	License Plan
•	User Limits
•	Entity Limits
•	Storage Limits
________________________________________
WORKSPACE_CONFIGURATION
Platform feature configuration.
Examples:
•	Approval Models
•	Reporting Settings
•	AI Settings
________________________________________
7.3 Workspace Lifecycle
Draft
↓
Active
↓
Suspended
↓
Archived
________________________________________
7.4 Workspace Governance
Workspace supports:
•	Approval Models
•	Escalation Rules
•	Data Retention Policies
•	Reporting Policies
________________________________________
SECTION 8
ENTITY DOMAIN
8.1 Purpose
The Entity Domain manages enterprise structures and reporting boundaries.
________________________________________
8.2 Core Principle
Entity is the fundamental reporting unit.
Frameworks are assigned to entities.
Reports are generated for entities.
________________________________________
8.3 Core Entities
ENTITY
Represents:
•	Company
•	Subsidiary
•	Plant
•	Supplier
•	Business Unit
________________________________________
ENTITY_TYPE
Defines entity classification.
Examples:
•	Group
•	Subsidiary
•	Plant
•	Supplier
________________________________________
ENTITY_RELATIONSHIP
Maintains hierarchy.
Examples:
OWNS
OPERATES
SUPPLIES
REPORTS_TO
________________________________________
ENTITY_FRAMEWORK_ASSIGNMENT
Assigns frameworks to entities.
Examples:
India Entity
→ BRSR
→ GRI
Germany Entity
→ CSRD
→ ESRS
________________________________________
ENTITY_LOCATION
Stores:
•	Country
•	State
•	City
•	Region
________________________________________
ENTITY_OWNERSHIP
Tracks:
•	Financial Control
•	Operational Control
•	Equity Share
________________________________________
8.4 Historical Tracking
Entity ownership changes shall be versioned.
Examples:
•	Mergers
•	Acquisitions
•	Divestitures
________________________________________
SECTION 9
DISCOVERY DOMAIN
9.1 Purpose
The Discovery Domain manages automated information acquisition.
________________________________________
9.2 Core Entities
DISCOVERY_JOB
Represents a discovery request.
Examples:
•	Company Discovery
•	Website Discovery
•	Report Discovery
________________________________________
DISCOVERY_RUN
Tracks execution instances.
________________________________________
DISCOVERY_SOURCE
Source catalog.
Examples:
•	Website
•	Upload
•	Registry
•	Public Filing
________________________________________
DISCOVERY_RESULT
Stores discovered artifacts.
________________________________________
DISCOVERY_EXCEPTION
Stores failures and anomalies.
________________________________________
9.3 Processing States
Queued
↓
Running
↓
Completed
↓
Failed
↓
Cancelled
________________________________________
9.4 Auditability
Every discovery activity shall be traceable.
________________________________________
SECTION 10
EVIDENCE DOMAIN
10.1 Purpose
Evidence is the foundation of trust.
No business fact may exist without evidence.
________________________________________
10.2 Core Entities
DOCUMENT
Represents uploaded or discovered documents.
Examples:
•	Annual Report
•	Sustainability Report
•	Policy
•	Utility Bill
________________________________________
DOCUMENT_VERSION
Maintains document history.
________________________________________
DOCUMENT_PAGE
Stores page metadata.
________________________________________
EVIDENCE
Logical evidence object.
May represent:
•	Document
•	Website
•	Image
•	Certificate
________________________________________
EVIDENCE_LINK
Associates evidence with business facts.
________________________________________
EVIDENCE_TAG
Supports classification.
Examples:
•	Energy
•	Water
•	Governance
________________________________________
10.3 Chain of Custody
Evidence shall maintain:
•	Source
•	Uploader
•	Timestamp
•	Classification
•	Validation Status
________________________________________
10.4 Supplier Quarantine
External documents pass through:
DMZ
↓
Virus Scan
↓
Malware Scan
↓
Classification
↓
Evidence Repository
________________________________________
10.5 Fingerprinting
Every document shall maintain:
•	SHA256 Hash
•	Duplicate Signature
•	Source Identifier
________________________________________
SECTION 11
BUSINESS FACT DOMAIN
11.1 Purpose
The Business Fact Domain is the most important domain in CorpStage.
All sustainability intelligence originates from business facts.
________________________________________
11.2 Core Principle
Business Facts
↓
Canonical Metrics
↓
ESG Intelligence
↓
Framework Responses
Business facts remain the source of truth.
________________________________________
11.3 Core Entities
BUSINESS_FACT
Canonical business fact.
Examples:
•	Electricity Consumption
•	Revenue
•	Employee Count
________________________________________
FACT_VERSION
Stores fact history.
Supports bitemporal architecture.
________________________________________
FACT_VALUE
Stores actual measurements.
Supports:
•	Numeric
•	Boolean
•	Text
•	Percentage
•	Currency
________________________________________
FACT_EVIDENCE
Links facts to evidence.
________________________________________
FACT_RELATIONSHIP
Associates related facts.
Examples:
Energy Consumption
→ Scope 2
Revenue
→ Carbon Intensity
________________________________________
FACT_CALCULATION
Stores derived values.
________________________________________
11.4 Bitemporal Attributes
Every fact shall support:
Valid Time
•	valid_from
•	valid_to
System Time
•	recorded_at
•	superseded_at
________________________________________
11.5 Unit Management
Every measurement shall support:
•	Raw Unit
•	Normalized Unit
•	Conversion Rule
________________________________________
11.6 Confidence Model
Stores:
•	Confidence Score
•	Confidence Level
•	Extraction Method
________________________________________
11.7 Fact Status
Discovered
Assigned
In Progress
Submitted
Validated
Approved
Rejected
Waived
________________________________________
11.8 No Destructive Updates
Facts shall never be overwritten.
New versions supersede previous versions.
________________________________________
SECTION 12
GOVERNANCE DOMAIN
12.1 Purpose
Governance converts discovered information into trusted information.
________________________________________
12.2 Core Entities
TASK
Represents work items.
Examples:
•	Validation
•	Evidence Request
•	Data Collection
________________________________________
ASSIGNMENT
Assigns ownership.
Supports:
•	Owner
•	Reviewer
•	Approver
________________________________________
WORKFLOW
Workflow definitions.
Examples:
•	Validation Workflow
•	Approval Workflow
________________________________________
APPROVAL
Approval records.
________________________________________
COMMENT
Collaboration discussions.
________________________________________
MENTION
User notifications.
________________________________________
ESCALATION
Escalation tracking.
________________________________________
12.3 Action Center
Built from:
•	TASK
•	ASSIGNMENT
•	APPROVAL
•	ESCALATION
________________________________________
12.4 RACI Support
Every metric may support:
Responsible
Accountable
Consulted
Informed
________________________________________
12.5 Four-Eyes Governance
The platform shall prevent:
Uploader = Validator
Validator = Approver
Submitter = Final Signatory
unless explicitly permitted.
________________________________________
12.6 Due Date Management
Governance records support:
•	Due Date
•	Reminder Date
•	Escalation Date
________________________________________
12.7 Period Locking
Governance shall support:
•	Monthly Close
•	Quarterly Close
•	Annual Close
•	Regulatory Freeze
________________________________________
12.8 Legal Hold
The platform shall support legal hold for:
•	Evidence
•	Facts
•	Reports
•	Audit Records
________________________________________
END OF A-002 PART 2
Sections Completed:
✓ Section 6 – Identity Domain
✓ Section 7 – Workspace Domain
✓ Section 8 – Entity Domain
✓ Section 9 – Discovery Domain
✓ Section 10 – Evidence Domain
✓ Section 11 – Business Fact Domain
✓ Section 12 – Governance Domain
SECTION 13
FRAMEWORK DOMAIN
13.1 Purpose
The Framework Domain manages sustainability frameworks, disclosure requirements, framework mappings and reporting obligations.
Frameworks are governed master data.
Frameworks are not primary business data.
________________________________________
13.2 Core Principle
Business Facts
↓
Canonical Metrics
↓
Framework Mapping
↓
Framework Disclosures
↓
Reports
________________________________________
13.3 Core Entities
FRAMEWORK
Examples:
•	GRI
•	BRSR
•	ISSB
•	CSRD
•	ESRS
•	CDP
•	TCFD
________________________________________
FRAMEWORK_VERSION
Examples:
•	GRI 2021
•	BRSR 2024
•	ISSB S1
•	ISSB S2
Supports:
•	Effective Date
•	Retirement Date
•	Status
________________________________________
FRAMEWORK_SECTION
Examples:
•	Governance
•	Environment
•	Social
________________________________________
FRAMEWORK_DISCLOSURE
Represents individual disclosure requirements.
Examples:
GRI 302-1
GRI 305-1
BRSR Principle 6
________________________________________
DISCLOSURE_REQUIREMENT
Stores disclosure-specific requirements.
________________________________________
FRAMEWORK_MAPPING
Maps:
Canonical Metric
↓
Disclosure Requirement
________________________________________
13.4 Framework Version Governance
Historical reports shall remain tied to the framework version used during report generation.
________________________________________
13.5 Future Framework Onboarding
New frameworks shall be added through configuration.
Hardcoded framework logic shall be minimized.
________________________________________
SECTION 14
REPORTING DOMAIN
14.1 Purpose
The Reporting Domain manages report generation, report versions, disclosures and report lifecycle management.
________________________________________
14.2 Core Entities
REPORT
Represents a reporting package.
Examples:
•	ESG Report
•	GRI Report
•	BRSR Report
•	ISSB Report
________________________________________
REPORT_VERSION
Stores report history.
Supports:
•	Draft
•	Submitted
•	Approved
•	Published
________________________________________
REPORT_SECTION
Represents report structure.
________________________________________
REPORT_DISCLOSURE
Stores generated disclosures.
________________________________________
REPORT_EVIDENCE
Links disclosures to supporting evidence.
________________________________________
REPORT_SIGNOFF
Approval and certification records.
________________________________________
14.3 Report Lifecycle
Draft
↓
Review
↓
Approval
↓
Published
↓
Archived
________________________________________
14.4 Reproducibility
Reports shall be reproducible at any future date using:
•	Historical Facts
•	Historical Framework Versions
•	Historical Emission Factors
________________________________________
SECTION 15
AUDIT DOMAIN
15.1 Purpose
The Audit Domain provides complete traceability and compliance support.
________________________________________
15.2 Core Principle
Nothing is deleted.
Everything is traceable.
________________________________________
15.3 Core Entities
AUDIT_EVENT
Stores all auditable events.
Examples:
•	Login
•	Fact Creation
•	Approval
•	Report Generation
________________________________________
AUDIT_CHAIN
Supports immutable event sequencing.
________________________________________
LEGAL_HOLD
Protects records from modification.
________________________________________
PERIOD_LOCK
Controls reporting freezes.
________________________________________
AUDIT_EXPORT
Supports regulator and auditor exports.
________________________________________
15.4 Immutable Audit Ledger
Audit records shall be append-only.
Updates and deletions are prohibited.
________________________________________
15.5 Chain of Custody
Audit shall preserve:
Who
What
When
Why
Source
Target
________________________________________
SECTION 16
KNOWLEDGE GRAPH DOMAIN
16.1 Purpose
The Knowledge Graph provides contextual sustainability intelligence.
________________________________________
16.2 Design Principle
PostgreSQL remains the system of record.
Knowledge Graph remains a derived intelligence layer.
________________________________________
16.3 Core Entities
GRAPH_NODE
Represents graph entities.
Examples:
•	Company
•	Facility
•	Supplier
•	SDG
•	Framework
•	Evidence
________________________________________
GRAPH_EDGE
Represents relationships.
Examples:
OWNS
OPERATES
SUPPLIES
SUPPORTS
ALIGNS_WITH
________________________________________
GRAPH_SYNC_JOB
Tracks graph synchronization.
________________________________________
GRAPH_PROJECTION
Stores graph-ready views.
________________________________________
16.4 Synchronization Model
Relational Data
↓
CDC
↓
Graph Projection
↓
Knowledge Graph
________________________________________
16.5 Usage
Supports:
•	Copilot
•	Impact Analysis
•	Materiality Analysis
•	Relationship Discovery
•	Supplier Intelligence
________________________________________
SECTION 17
EVENT DOMAIN
17.1 Purpose
The Event Domain supports asynchronous processing.
________________________________________
17.2 Core Principle
Transactional Systems
↓
Outbox
↓
Event Bus
↓
Consumers
________________________________________
17.3 Core Entities
EVENT_OUTBOX
Stores pending events.
________________________________________
EVENT_MESSAGE
Published event record.
________________________________________
EVENT_SUBSCRIPTION
Consumer registration.
________________________________________
EVENT_DEADLETTER
Failed event handling.
________________________________________
17.4 Example Events
WorkspaceCreated
EntityCreated
DocumentUploaded
FactDiscovered
FactApproved
ReportGenerated
FrameworkAssigned
________________________________________
17.5 Delivery Guarantees
At-Least-Once Delivery
Idempotent Consumers
Retry Mechanisms
Dead Letter Processing
________________________________________
SECTION 18
PARTITIONING STRATEGY
18.1 Purpose
Support large-scale data growth.
________________________________________
18.2 High Volume Tables
Partition candidates:
BUSINESS_FACT
FACT_VERSION
DOCUMENT
AUDIT_EVENT
EVENT_OUTBOX
REPORT
________________________________________
18.3 Partition Dimensions
Workspace
workspace_id
________________________________________
Reporting Period
reporting_year
reporting_period
________________________________________
Date
created_date
________________________________________
18.4 Archive Strategy
Older data may be moved to archive partitions.
Audit history remains accessible.
________________________________________
18.5 Future Scale
Future releases may support:
•	Sharding
•	Regional Databases
•	Dedicated Enterprise Clusters
________________________________________
SECTION 19
INDEXING STRATEGY
19.1 Purpose
Provide efficient retrieval across transactional and analytical workloads.
________________________________________
19.2 Standard Indexes
Every major entity shall include indexes on:
id
workspace_id
entity_id
status
created_at
updated_at
________________________________________
19.3 Fact Domain Indexes
BUSINESS_FACT
FACT_VERSION
Indexes:
workspace_id
entity_id
metric_id
valid_from
valid_to
recorded_at
________________________________________
19.4 Evidence Indexes
DOCUMENT
EVIDENCE
Indexes:
document_hash
document_type
workspace_id
________________________________________
19.5 Audit Indexes
AUDIT_EVENT
Indexes:
workspace_id
event_type
event_timestamp
________________________________________
19.6 Full Text Search
Supported for:
•	Documents
•	Policies
•	Reports
•	Comments
________________________________________
19.7 Future Search Architecture
Future releases may utilize:
•	OpenSearch
•	Elasticsearch
•	Vector Search Engines
without changing canonical storage.
________________________________________
SECTION 20
RLS & PHYSICAL DATABASE ARCHITECTURE
20.1 Purpose
Provide tenant isolation and enterprise security.
________________________________________
20.2 Row Level Security
RLS shall be mandatory.
All business tables shall enforce workspace-based access.
________________________________________
20.3 RLS Boundary
Primary boundary:
workspace_id
Secondary boundary:
entity_id
________________________________________
20.4 Access Model
User
↓
Membership
↓
Workspace
↓
Entity Permissions
↓
Data Access
________________________________________
20.5 Security Enforcement
Security shall be enforced through:
•	Database Policies
•	API Authorization
•	Permission Validation
•	Audit Monitoring
________________________________________
20.6 Physical Architecture
Primary Database
↓
Read Replica
↓
Analytics Replica
↓
CDC Pipeline
↓
Graph / Search / AI Systems
________________________________________
20.7 Backup Strategy
Support:
•	Daily Backups
•	Point-In-Time Recovery
•	Disaster Recovery
________________________________________
20.8 Data Retention
Configurable retention policies shall support:
•	Evidence
•	Reports
•	Audit Records
•	Events
________________________________________
20.9 Compliance Support
Architecture shall support:
•	Auditability
•	Legal Hold
•	Data Residency
•	Regulatory Retention
________________________________________
SECTION 21
CANONICAL ENTITY INVENTORY
The initial canonical model shall include approximately:
Identity Domain
5–10 entities
Workspace Domain
5–10 entities
Entity Domain
10–15 entities
Discovery Domain
5–10 entities
Evidence Domain
10–15 entities
Business Fact Domain
15–20 entities
Governance Domain
10–15 entities
Framework Domain
10–15 entities
Reporting Domain
10–15 entities
Audit Domain
5–10 entities
Graph Domain
5–10 entities
Total Estimated Core Entities:
80–120
This inventory may expand through future requirements.
________________________________________
END OF A-002
CORPSTAGE
CANONICAL DATA MODEL & DATABASE ARCHITECTURE
Version 1.0
Status: Baseline Architecture Complete

