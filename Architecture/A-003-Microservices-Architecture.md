A-003
PLATFORM, MICROSERVICES, EVENTING, AI & DEPLOYMENT ARCHITECTURE
Version 1.0
Status: Draft
Prerequisites:
•	A-001 Master Platform Architecture v1.2
•	A-002 Canonical Data Model & Database Architecture v1.0
Purpose:
This document defines the service architecture, service boundaries, communication patterns, deployment model and implementation architecture for CorpStage.
This document serves as the blueprint for platform implementation.
________________________________________
SECTION 1
EXECUTIVE OVERVIEW
1.1 Purpose
CorpStage shall be implemented as a modular, API-first, event-driven microservices platform.
The architecture shall support:
•	Sustainability Intelligence
•	ESG Reporting
•	SDG Reporting
•	Regulatory Reporting
•	Supplier ESG
•	Executive Analytics
•	AI Copilot Experiences
while maintaining:
•	Scalability
•	Auditability
•	Security
•	Extensibility
________________________________________
1.2 Architectural Objectives
The platform shall:
•	Support thousands of organizations
•	Support millions of documents
•	Support billions of business facts
•	Support hundreds of reporting frameworks
•	Enable AI-driven intelligence
•	Maintain enterprise-grade governance
________________________________________
1.3 High-Level Architecture
Frontend Applications

        ↓

API Gateway

        ↓

Platform Services

        ↓

Domain Services

        ↓

PostgreSQL

        ↓

Event Bus

        ↓

Graph / Search / AI / Analytics
________________________________________
1.4 Architecture Philosophy
CorpStage follows:
API First
↓
Domain Driven Design
↓
Event Driven Architecture
↓
Microservices
↓
Intelligence Services
↓
Experience Layer
________________________________________
SECTION 2
MICROSERVICES ARCHITECTURE PRINCIPLES
MP-01
Database Per Service Ownership
Every service owns its data model.
Cross-service database access is prohibited.
________________________________________
MP-02
API Communication First
Services communicate through:
•	REST APIs
•	Internal APIs
•	Events
Direct table access is prohibited.
________________________________________
MP-03
Event Driven Integration
Domain events shall be published through the event bus.
Examples:
EntityCreated
DocumentUploaded
FactApproved
ReportGenerated
________________________________________
MP-04
Asynchronous By Default
Long-running operations shall execute asynchronously.
Examples:
•	Discovery
•	OCR
•	AI Extraction
•	Report Generation
•	Graph Synchronization
________________________________________
MP-05
Stateless Services
Application services shall remain stateless.
State is persisted in PostgreSQL.
________________________________________
MP-06
Idempotent Processing
All consumers shall support retries without duplication.
________________________________________
MP-07
Observability By Design
Every service shall expose:
•	Metrics
•	Logs
•	Traces
•	Health Checks
________________________________________
MP-08
AI Isolation
AI capabilities shall be centralized through dedicated AI services.
Business services shall not directly invoke LLMs.
________________________________________
SECTION 3
SERVICE LANDSCAPE
CorpStage shall implement the following service groups.
________________________________________
Platform Services
API Gateway Service
Single entry point.
Responsibilities:
•	Authentication
•	Authorization
•	Routing
•	Rate Limiting
________________________________________
Notification Service
Responsibilities:
•	Email
•	In-App Notifications
•	Reminders
•	Escalations
________________________________________
Audit Service
Responsibilities:
•	Audit Logging
•	Compliance Records
•	Event Capture
________________________________________
Configuration Service
Responsibilities:
•	System Configuration
•	Feature Flags
•	Platform Settings
________________________________________
Core Business Services
Identity Service
User management.
________________________________________
Workspace Service
Workspace lifecycle.
________________________________________
Entity Service
Enterprise hierarchy management.
________________________________________
Discovery Service
Company and document discovery.
________________________________________
Evidence Service
Evidence repository management.
________________________________________
Business Fact Service
Canonical business fact management.
________________________________________
Governance Service
Workflow and approvals.
________________________________________
Framework Service
Framework management.
________________________________________
Reporting Service
Report generation.
________________________________________
Action Center Service
Task and work queue management.
________________________________________
Intelligence Services
AI Gateway Service
Central AI orchestration.
________________________________________
Extraction Service
Document extraction.
________________________________________
Knowledge Graph Service
Graph generation.
________________________________________
Search Service
Semantic and full-text search.
________________________________________
Analytics Service
Insights and benchmarking.
________________________________________
Copilot Service
Conversational intelligence.
________________________________________
Integration Services
Integration Hub Service
External system connectivity.
Examples:
•	ERP
•	HRMS
•	Finance Systems
•	Utility Systems
________________________________________
SECTION 4
IDENTITY & ACCESS SERVICES
4.1 Identity Service
Purpose:
Manage platform identities.
________________________________________
Responsibilities
User Management
•	Registration
•	Profile Management
•	Invitations
________________________________________
Authentication
•	Local Login
•	SSO
•	SAML
•	OAuth
________________________________________
Membership Management
User
↓
Workspace
↓
Role
↓
Permission
________________________________________
Session Management
Responsibilities:
•	Session Tokens
•	Refresh Tokens
•	MFA Sessions
________________________________________
Core APIs
Examples:
POST /users

GET /users/{id}

POST /invitations

POST /auth/login

POST /auth/logout
________________________________________
Published Events
UserCreated
UserUpdated
InvitationAccepted
MembershipCreated
MembershipRevoked
________________________________________
Dependencies
Identity Service shall be consumed by all platform services.
________________________________________
SECTION 5
WORKSPACE & ENTITY SERVICES
5.1 Workspace Service
Purpose:
Manage tenant workspaces.
________________________________________
Responsibilities
Workspace Lifecycle
Create
Activate
Suspend
Archive
________________________________________
License Management
Track:
•	User Limits
•	Entity Limits
•	Storage Limits
________________________________________
Configuration Management
Examples:
•	Reporting Settings
•	Approval Settings
•	AI Settings
________________________________________
Core APIs
Examples:
POST /workspaces

GET /workspaces/{id}

PATCH /workspaces/{id}

POST /workspaces/{id}/activate
________________________________________
Published Events
WorkspaceCreated
WorkspaceActivated
WorkspaceSuspended
WorkspaceArchived
LicenseUpdated
________________________________________
5.2 Entity Service
Purpose:
Manage enterprise structures.
________________________________________
Responsibilities
Entity Management
•	Create Entity
•	Update Entity
•	Archive Entity
________________________________________
Hierarchy Management
Examples:
Group
↓
Subsidiary
↓
Plant
↓
Supplier
________________________________________
Ownership Management
Support:
•	Financial Control
•	Operational Control
•	Equity Share
________________________________________
Framework Assignment
Assign:
•	GRI
•	BRSR
•	ISSB
•	CSRD
to entities.
________________________________________
Consolidation Support
Support:
•	Rollups
•	Aggregations
•	Reporting Boundaries
________________________________________
Core APIs
Examples:
POST /entities

GET /entities/{id}

POST /entities/{id}/relationships

POST /entities/{id}/frameworks
________________________________________
Published Events
EntityCreated
EntityUpdated
EntityArchived
EntityRelationshipCreated
FrameworkAssigned
FrameworkRemoved
________________________________________
Service Interaction Model
Identity Service
↓
Workspace Service
↓
Entity Service
↓
Discovery Service
↓
Evidence Service
↓
Business Fact Service
This forms the primary operational backbone of CorpStage.
________________________________________
END OF A-003 PART 1
Sections Completed:
✓ Section 1 – Executive Overview
✓ Section 2 – Microservices Principles
✓ Section 3 – Service Landscape
✓ Section 4 – Identity & Access Services
✓ Section 5 – Workspace & Entity Services
A-003
PLATFORM, MICROSERVICES, EVENTING, AI & DEPLOYMENT ARCHITECTURE
Version 1.0
PART 2
BUSINESS SERVICES ARCHITECTURE
SECTION 6
DISCOVERY & INTELLIGENCE SERVICES
6.1 Discovery Service
Purpose:
Automatically discover organizations, websites, disclosures, reports and sustainability information.
________________________________________
Responsibilities
Company Discovery
Discover:
•	Legal Entity
•	Parent Organization
•	Subsidiaries
•	Industry
•	Geography
________________________________________
Website Discovery
Discover:
•	Corporate Websites
•	Sustainability Pages
•	Governance Pages
•	Investor Relations Pages
________________________________________
Document Discovery
Discover:
•	Annual Reports
•	ESG Reports
•	Sustainability Reports
•	Integrated Reports
•	Policies
•	Certifications
________________________________________
Discovery Orchestration
Coordinate:
•	Crawlers
•	Search Engines
•	Public Registries
•	Upload Pipelines
________________________________________
Core APIs
POST /discover/company

POST /discover/website

POST /discover/documents

GET /discover/jobs/{id}
________________________________________
Published Events
CompanyDiscovered
WebsiteDiscovered
DocumentDiscovered
DiscoveryCompleted
DiscoveryFailed
________________________________________
Consumed Events
WorkspaceCreated
EntityCreated
________________________________________
SECTION 7
EVIDENCE SERVICES
7.1 Evidence Service
Purpose:
Manage all platform evidence.
Evidence is the foundation of trust.
________________________________________
Responsibilities
Evidence Repository
Manage:
•	Documents
•	URLs
•	Images
•	Certificates
•	Reports
________________________________________
Document Versioning
Support:
•	Version History
•	Source Tracking
•	Change Tracking
________________________________________
Chain Of Custody
Maintain:
•	Source
•	Uploader
•	Timestamp
•	Validation Status
________________________________________
Fingerprinting
Generate:
•	SHA256
•	Duplicate Signature
•	Tamper Metadata
________________________________________
Core APIs
POST /documents

GET /documents/{id}

GET /evidence/{id}

POST /documents/{id}/versions
________________________________________
Published Events
DocumentUploaded
DocumentVersionCreated
EvidenceCreated
EvidenceValidated
________________________________________
Consumed Events
DocumentDiscovered
SupplierDocumentUploaded
________________________________________
7.2 Quarantine Service
Purpose:
Secure external uploads.
________________________________________
Responsibilities
Virus Scanning
Malware Scanning
Content Validation
Risk Classification
________________________________________
Processing Flow
Upload
↓
Quarantine
↓
Scan
↓
Approve
↓
Evidence Repository
________________________________________
Published Events
DocumentQuarantined
DocumentApproved
DocumentRejected
SecurityThreatDetected
________________________________________
SECTION 8
BUSINESS FACT SERVICES
8.1 Business Fact Service
Purpose:
Manage canonical business facts.
This is the most important service in CorpStage.
________________________________________
Responsibilities
Fact Management
Create
Update
Version
Retire
Business Facts
________________________________________
Metric Mapping
Business Fact
↓
Canonical Metric
↓
ESG Metric
________________________________________
Fact Validation
Support:
•	Human Validation
•	Workflow Validation
•	Rule Validation
________________________________________
Bitemporal Management
Manage:
Valid Time
System Time
________________________________________
Core APIs
POST /facts

GET /facts/{id}

POST /facts/{id}/versions

POST /facts/{id}/approve
________________________________________
Published Events
FactCreated
FactUpdated
FactValidated
FactApproved
FactRejected
________________________________________
Consumed Events
EvidenceValidated
ExtractionCompleted
________________________________________
8.2 Metric Service
Purpose:
Manage canonical metrics.
________________________________________
Responsibilities
Metric Registry
Metric Definitions
Calculation Rules
Unit Definitions
________________________________________
Core Objects
Canonical Metrics
ESG Metrics
Financial Metrics
SDG Metrics
________________________________________
Published Events
MetricCreated
MetricUpdated
MetricRetired
________________________________________
8.3 Unit Conversion Service
Purpose:
Normalize measurements globally.
________________________________________
Responsibilities
Manage:
•	Units
•	Conversion Rules
•	Normalized Values
________________________________________
Examples
kWh → MWh
Gallons → Litres
USD → Reporting Currency
________________________________________
Published Events
UnitConverted
ConversionRuleUpdated
________________________________________
8.4 Emission Factor Service
Purpose:
Manage greenhouse gas factors.
________________________________________
Responsibilities
Maintain:
•	Grid Factors
•	Fuel Factors
•	Regional Factors
________________________________________
Version Governance
Every factor shall be versioned.
Historical calculations remain reproducible.
________________________________________
Published Events
EmissionFactorCreated
EmissionFactorUpdated
EmissionFactorRetired
________________________________________
SECTION 9
GOVERNANCE SERVICES
9.1 Governance Service
Purpose:
Manage validation, approval and trust workflows.
________________________________________
Responsibilities
Assignment
Validation
Approval
Escalation
RACI
________________________________________
Core APIs
POST /tasks

POST /approvals

POST /workflows

GET /tasks/my
________________________________________
Published Events
TaskAssigned
ApprovalRequested
ApprovalGranted
ApprovalRejected
WorkflowCompleted
________________________________________
Consumed Events
FactCreated
FactValidated
ReportSubmitted
________________________________________
9.2 Action Center Service
Purpose:
Provide unified work queues.
________________________________________
Responsibilities
Assigned Tasks
Approvals
Escalations
Mentions
Overdue Items
________________________________________
Published Events
ActionCreated
ActionCompleted
ActionOverdue
________________________________________
9.3 Notification Service
Purpose:
Deliver communications.
________________________________________
Channels
Email
In-App
SMS (Future)
Teams (Future)
Slack (Future)
________________________________________
Published Events
NotificationSent
ReminderSent
EscalationSent
________________________________________
SECTION 10
FRAMEWORK & REPORTING SERVICES
10.1 Framework Service
Purpose:
Manage framework master data.
________________________________________
Responsibilities
Framework Registry
Disclosure Registry
Framework Versions
Framework Mapping
________________________________________
Core APIs
GET /frameworks

GET /frameworks/{id}

POST /frameworks

POST /framework-mappings
________________________________________
Published Events
FrameworkCreated
FrameworkUpdated
FrameworkAssigned
FrameworkRetired
________________________________________
10.2 Disclosure Service
Purpose:
Generate disclosure-ready responses.
________________________________________
Responsibilities
Disclosure Assembly
Disclosure Validation
Disclosure Completeness
Framework Translation
________________________________________
Processing Flow
Business Fact
↓
Canonical Metric
↓
Disclosure Mapping
↓
Disclosure Response
________________________________________
Published Events
DisclosureGenerated
DisclosureUpdated
DisclosureValidated
________________________________________
10.3 Reporting Service
Purpose:
Generate reports.
________________________________________
Responsibilities
Report Generation
Version Management
Approval Workflow
Publication
________________________________________
Supported Reports
ESG
GRI
BRSR
ISSB
CSRD
Supplier ESG
Custom Reports
________________________________________
Core APIs
POST /reports

GET /reports/{id}

POST /reports/{id}/generate

POST /reports/{id}/publish
________________________________________
Published Events
ReportCreated
ReportGenerated
ReportApproved
ReportPublished
________________________________________
Consumed Events
DisclosureGenerated
ApprovalGranted
PeriodLocked
________________________________________
10.4 Report Rendering Service
Purpose:
Generate final artifacts.
________________________________________
Output Formats
PDF
DOCX
Excel
JSON
XBRL (Future)
________________________________________
Responsibilities
Formatting
Branding
Pagination
Packaging
________________________________________
Published Events
ReportRendered
ReportExported
________________________________________
Service Dependency Chain
Discovery Service
↓
Evidence Service
↓
Business Fact Service
↓
Governance Service
↓
Framework Service
↓
Reporting Service
This chain represents the primary sustainability intelligence lifecycle within CorpStage.
________________________________________
END OF A-003 PART 2
Sections Completed:
✓ Section 6 – Discovery Services
✓ Section 7 – Evidence Services
✓ Section 8 – Business Fact Services
✓ Section 9 – Governance Services
✓ Section 10 – Framework & Reporting Services
SECTION 11
KNOWLEDGE GRAPH SERVICES
11.1 Knowledge Graph Service
Purpose:
Provide relationship intelligence across enterprises, suppliers, metrics, evidence, frameworks and sustainability outcomes.
________________________________________
Responsibilities
Graph Construction
Build graph projections from canonical relational data.
________________________________________
Relationship Management
Support:
•	Ownership Relationships
•	Supplier Relationships
•	Facility Relationships
•	Framework Relationships
•	SDG Relationships
________________________________________
Graph Analytics
Support:
•	Impact Analysis
•	Materiality Analysis
•	Relationship Discovery
•	Supplier Dependency Analysis
________________________________________
Core APIs
GET /graph/entities/{id}

GET /graph/relationships/{id}

POST /graph/query

POST /graph/rebuild
________________________________________
Published Events
GraphNodeCreated
GraphEdgeCreated
GraphProjectionUpdated
GraphRebuildCompleted
________________________________________
Consumed Events
EntityCreated
FactApproved
FrameworkAssigned
EvidenceValidated
________________________________________
SECTION 12
AI & AGENT ARCHITECTURE
12.1 AI Architecture Principles
AI shall be centralized.
Business services shall not directly invoke LLM providers.
________________________________________
12.2 AI Gateway Service
Purpose:
Provide a single controlled entry point to AI capabilities.
________________________________________
Responsibilities
•	Prompt Governance
•	Model Routing
•	Cost Control
•	Rate Limiting
•	Response Auditing
•	Provider Abstraction
________________________________________
Supported Providers
Examples:
•	OpenAI
•	Anthropic
•	Gemini
•	Azure OpenAI
•	Future Models
________________________________________
12.3 Extraction Service
Purpose:
Convert evidence into business facts.
________________________________________
Pipeline
OCR
↓
Document Understanding
↓
Entity Recognition
↓
Fact Extraction
↓
Confidence Scoring
↓
Business Fact Generation
________________________________________
12.4 Copilot Service
Purpose:
Provide conversational sustainability intelligence.
________________________________________
Capabilities
•	ESG Q&A
•	Report Assistance
•	Gap Analysis
•	Framework Guidance
•	Evidence Search
________________________________________
12.5 Agent Framework
Future releases may support specialized agents.
Examples:
Discovery Agent
Evidence Agent
Framework Agent
Reporting Agent
Supplier ESG Agent
Audit Agent
________________________________________
Published Events
ExtractionCompleted
ExtractionFailed
CopilotConversationCreated
AgentTaskCompleted
________________________________________
SECTION 13
API ARCHITECTURE
13.1 API Philosophy
All platform capabilities shall be accessible through APIs.
________________________________________
API Categories
Public APIs
Customer-facing APIs.
________________________________________
Internal APIs
Service-to-service APIs.
________________________________________
Administrative APIs
Platform operations.
________________________________________
13.2 API Standards
•	REST First
•	OpenAPI Specification
•	Versioned APIs
•	JSON Payloads
•	JWT Security
________________________________________
API Versioning
Examples:
/api/v1/entities

/api/v1/reports

/api/v1/facts
________________________________________
API Gateway Responsibilities
•	Authentication
•	Authorization
•	Rate Limiting
•	Request Logging
•	Routing
________________________________________
SECTION 14
EVENT ARCHITECTURE
14.1 Event Philosophy
Events are the primary integration mechanism.
________________________________________
Event Flow
Transactional Update
↓
Outbox Table
↓
RabbitMQ
↓
Consumers
↓
Secondary Systems
________________________________________
Event Categories
Identity Events
UserCreated
MembershipCreated
________________________________________
Workspace Events
WorkspaceCreated
WorkspaceActivated
________________________________________
Entity Events
EntityCreated
FrameworkAssigned
________________________________________
Evidence Events
DocumentUploaded
EvidenceValidated
________________________________________
Fact Events
FactCreated
FactApproved
________________________________________
Reporting Events
ReportGenerated
ReportPublished
________________________________________
Event Guarantees
•	At Least Once Delivery
•	Idempotent Consumers
•	Retry Handling
•	Dead Letter Queues
________________________________________
SECTION 15
INTEGRATION ARCHITECTURE
15.1 Integration Hub Service
Purpose:
Manage all external integrations.
________________________________________
Supported Integrations
Enterprise Systems
ERP
HRMS
Procurement
Finance
EHS Systems
________________________________________
Sustainability Sources
CDP
GRI
Government Registries
Industry Databases
________________________________________
Productivity Platforms
Microsoft 365
Google Workspace
Slack
Teams
________________________________________
Integration Patterns
•	REST APIs
•	Webhooks
•	File Exchange
•	Event-Based Integration
________________________________________
SECTION 16
OBSERVABILITY ARCHITECTURE
16.1 Purpose
Provide complete operational visibility.
________________________________________
Monitoring Pillars
Metrics
Performance monitoring.
________________________________________
Logs
Operational diagnostics.
________________________________________
Traces
Distributed transaction tracing.
________________________________________
Health Checks
Service availability monitoring.
________________________________________
Recommended Stack
Prometheus
Grafana
OpenTelemetry
Loki
Jaeger
________________________________________
Service Requirements
Every service shall expose:
/health

/ready

/metrics
________________________________________
SECTION 17
SECURITY ARCHITECTURE
17.1 Security Principles
•	Least Privilege
•	Zero Trust
•	Defense In Depth
•	Secure By Default
________________________________________
17.2 Authentication
Support:
•	SSO
•	SAML
•	OAuth
•	MFA
________________________________________
17.3 Authorization
Support:
•	RBAC
•	Workspace Membership
•	Entity-Level Permissions
________________________________________
17.4 Data Security
•	TLS Everywhere
•	Encryption At Rest
•	Secret Management
•	Secure Token Handling
________________________________________
17.5 Security Monitoring
Track:
•	Login Failures
•	Privilege Escalation
•	Suspicious Access
•	Security Events
________________________________________
17.6 Supplier Security
External uploads must pass through:
Quarantine Zone
↓
Security Scan
↓
Evidence Repository
________________________________________
SECTION 18
DEPLOYMENT ARCHITECTURE
18.1 Deployment Philosophy
Cloud Native
Containerized
Automated
Scalable
________________________________________
Environment Strategy
Local
Developer Workstations
________________________________________
Dev
Continuous Development
________________________________________
Test
Integration Testing
________________________________________
UAT
Business Validation
________________________________________
Production
Customer Workloads
________________________________________
Deployment Stack
Docker
↓
Kubernetes
↓
Cloud Infrastructure
________________________________________
Core Components
API Gateway
Microservices
RabbitMQ
PostgreSQL
Object Storage
Search Platform
Knowledge Graph
Observability Stack
________________________________________
SECTION 19
SCALABILITY ARCHITECTURE
19.1 Growth Strategy
Support growth from:
SME
↓
Mid-Market
↓
Enterprise
↓
Global Enterprise
________________________________________
Scaling Patterns
Horizontal Service Scaling
Scale service replicas.
________________________________________
Database Scaling
Read Replicas
Partitioning
Archiving
________________________________________
AI Scaling
Model Routing
Caching
Budget Controls
________________________________________
Search Scaling
Dedicated Search Infrastructure
________________________________________
Future Scale Options
Kafka
Database Sharding
Regional Clusters
Dedicated Enterprise Deployments
________________________________________
SECTION 20
ARCHITECTURE DECISION REGISTER
ADR-001
Microservices Architecture
________________________________________
ADR-002
API First Design
________________________________________
ADR-003
Event Driven Integration
________________________________________
ADR-004
RabbitMQ For Initial Event Bus
________________________________________
ADR-005
Transactional Outbox Pattern
________________________________________
ADR-006
PostgreSQL As System Of Record
________________________________________
ADR-007
AI Gateway Service Required
________________________________________
ADR-008
Knowledge Graph As Derived Layer
________________________________________
ADR-009
Database-Level Tenant Isolation
________________________________________
ADR-010
Containerized Kubernetes Deployment
________________________________________
ADR-011
Observability Mandatory For All Services
________________________________________
ADR-012
No Direct Service-To-Database Access Across Domains
________________________________________
ADR-013
Business Facts Are Canonical
________________________________________
ADR-014
Frameworks Are Master Data
________________________________________
ADR-015
Human-In-The-Loop Governance
________________________________________
ADR-016
Event-Driven Synchronization For Graph, Search And Analytics
________________________________________
END OF A-003
CORPSTAGE
PLATFORM, MICROSERVICES, EVENTING, AI & DEPLOYMENT ARCHITECTURE
Version 1.0
Status: Architecture Baseline Complete


