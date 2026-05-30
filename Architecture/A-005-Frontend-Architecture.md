Most ESG/Sustainability platforms fail not because of backend architecture, but because the UX becomes a nightmare.
A-005 is actually one of the most important documents because it answers:
How does a user actually experience CorpStage?

How does a Sustainability Manager work?

How does a CFO work?

How does a Supplier work?

How does an Approver work?

How does an Auditor work?

How does an AI Copilot work?
________________________________________
A-005
FRONTEND ARCHITECTURE & UX ARCHITECTURE
Recommended Structure
Section 1
Frontend Vision & Design Principles
Section 2
User Personas
Section 3
Experience Architecture
Section 4
Navigation Architecture
Section 5
Workspace Experience
Section 6
Entity Experience
Section 7
Discovery Experience
Section 8
Evidence Experience
Section 9
Business Fact Experience
Section 10
Governance & Action Center Experience
Section 11
Reporting Experience
Section 12
Knowledge Graph Experience
Section 13
AI Copilot Experience
Section 14
Supplier Experience
Section 15
Mobile Experience
Section 16
Accessibility & Internationalization
Section 17
Frontend Technical Architecture
Section 18
State Management Architecture
Section 19
Component Architecture
Section 20
Design System & UX Standards
________________________________________
A-005 Part 1
Sections 1–5
________________________________________
SECTION 1
FRONTEND VISION & DESIGN PRINCIPLES
1.1 Vision
CorpStage shall deliver a consumer-grade experience for enterprise sustainability management.
Users should never feel they are completing ESG questionnaires.
Users should feel they are:
Managing their organization

Managing evidence

Managing sustainability intelligence

Managing actions

Generating outcomes
not filling forms.
________________________________________
1.2 UX Philosophy
UX-001
Discover First, Ask Later
The UI should show:
We found this

Please confirm
instead of:
Please enter everything manually
________________________________________
UX-002
Business Language First
Avoid:
GRI 302-1
ISSB S2
ESRS E1
Prefer:
Electricity Consumption
Renewable Energy
Board Diversity
Water Usage
________________________________________
UX-003
Evidence First
Every metric should answer:
Where did this come from?
within one click.
________________________________________
UX-004
Action Driven
Users should primarily see:
Pending Work

Approvals

Missing Information

Risk Areas
not static dashboards.
________________________________________
SECTION 2
USER PERSONAS
Persona 1
Workspace Owner
Responsibilities:
•	Organization Setup 
•	Licensing 
•	Governance 
________________________________________
Persona 2
Sustainability Manager
Responsibilities:
•	ESG Program 
•	Data Validation 
•	Reporting 
Primary User
________________________________________
Persona 3
Contributor
Responsibilities:
•	Data Entry 
•	Evidence Upload 
•	Task Completion 
________________________________________
Persona 4
Approver
Responsibilities:
•	Review 
•	Approvals 
•	Signoff 
________________________________________
Persona 5
Supplier
Responsibilities:
•	Provide Evidence 
•	Complete Requests 
Limited Access
________________________________________
Persona 6
Auditor
Responsibilities:
•	Traceability 
•	Validation 
•	Evidence Review 
Read Mostly
________________________________________
Persona 7
Executive
Responsibilities:
•	Dashboards 
•	Risk 
•	Reports 
Minimal Data Entry
________________________________________
SECTION 3
EXPERIENCE ARCHITECTURE
3.1 Core Experiences
CorpStage shall provide six primary experiences.
________________________________________
Experience 1
Workspace Management
________________________________________
Experience 2
Entity Management
________________________________________
Experience 3
Evidence & Discovery
________________________________________
Experience 4
Sustainability Intelligence
________________________________________
Experience 5
Governance & Action Center
________________________________________
Experience 6
Reporting & Copilot
________________________________________
3.2 User Journey
Create Workspace

↓

Create Entities

↓

Discover Information

↓

Validate Findings

↓

Resolve Gaps

↓

Approve Data

↓

Generate Reports

↓

Gain Insights
________________________________________
SECTION 4
NAVIGATION ARCHITECTURE
4.1 Primary Navigation
Home

Workspaces

Entities

Discovery

Evidence

Intelligence

Action Center

Reports

Knowledge Graph

Copilot

Administration
________________________________________
4.2 Home Dashboard
Home becomes the operational cockpit.
Displays:
Assigned Tasks

Pending Approvals

Discovery Status

Validation Status

Reporting Status

AI Recommendations
________________________________________
4.3 Context Switching
User can switch:
Workspace

↓

Entity

↓

Reporting Period
from a global context selector.
________________________________________
SECTION 5
WORKSPACE EXPERIENCE
Workspace Overview Page
Displays:
Organization Profile

License Information

Reporting Progress

Entities

Framework Assignments

Open Actions
________________________________________
Workspace Health Score
Composite score based on:
Data Completeness

Evidence Coverage

Validation Status

Approval Status

Reporting Readiness
________________________________________
Workspace Timeline
Displays:
Discovery Activities

Uploads

Approvals

Report Generation

Major Changes
________________________________________
Workspace Quick Actions
Start Discovery

Add Entity

Upload Evidence

Assign Task

Generate Report
________________________________________
Workspace Command Center
Every workspace should have a single command center view showing:
What is complete

What is missing

Who owns it

What is blocked

What needs attention now
SECTION 6
ENTITY EXPERIENCE
6.1 Purpose
The Entity Experience enables organizations to manage legal entities, subsidiaries, plants, suppliers and reporting boundaries.
________________________________________
6.2 Entity Workspace
Every entity shall have its own workspace view.
Displays:
Entity Profile

Entity Hierarchy

Framework Assignments

Reporting Status

Health Score

Open Actions
________________________________________
6.3 Entity Overview Dashboard
Displays:
•	Entity Information
•	Location
•	Ownership Structure
•	Reporting Frameworks
•	Reporting Periods
•	Key Metrics
________________________________________
6.4 Hierarchy Explorer
Interactive visualization.
Examples:
Group

 ↓

Subsidiary

 ↓

Plant

 ↓

Supplier
Capabilities:
•	Expand/Collapse
•	Relationship Details
•	Ownership %
•	Reporting Boundaries
________________________________________
6.5 Entity Health Score
Calculated from:
Data Completeness

Evidence Coverage

Approval Status

Reporting Readiness

Compliance Readiness
________________________________________
6.6 Entity Command Center
Displays:
•	Missing Data
•	Overdue Actions
•	Pending Approvals
•	Reporting Gaps
•	AI Recommendations
________________________________________
SECTION 7
DISCOVERY EXPERIENCE
7.1 Purpose
The Discovery Experience is the heart of the "Discover First, Ask Later" philosophy.
________________________________________
7.2 Discovery Dashboard
Displays:
Discovery Jobs

Discovery Status

Documents Found

Facts Extracted

Confidence Levels

Pending Validation
________________________________________
7.3 Discovery Wizard
Guided experience.
Steps:
Company

↓

Website

↓

Discovery Sources

↓

Review Findings

↓

Approve Discovery
________________________________________
7.4 Discovery Results Screen
Displays:
Company Profile
•	Industry
•	Revenue
•	Employees
•	Geography
________________________________________
Sustainability Profile
•	Policies
•	Certifications
•	Commitments
________________________________________
Reporting Profile
•	Available Reports
•	Framework References
________________________________________
7.5 Confidence Visualization
Use color coding:
🟢 Green
🟠 Amber
🔴 Red
Every discovered item displays:
Value

Confidence

Source

Evidence Link

Owner

Status
________________________________________
7.6 Gap Analysis Screen
Displays:
Discovered

Missing

Conflicting

Needs Review
Only missing items generate actions.
________________________________________
SECTION 8
EVIDENCE EXPERIENCE
8.1 Purpose
Evidence is the foundation of trust.
Every sustainability fact must be traceable.
________________________________________
8.2 Evidence Explorer
Displays:
Documents

Images

Policies

Certificates

Reports

URLs
________________________________________
8.3 Evidence Details Screen
Displays:
•	Source
•	Upload Date
•	Owner
•	Classification
•	Validation Status
•	Chain Of Custody
________________________________________
8.4 Evidence Viewer
Capabilities:
•	PDF Viewing
•	Image Viewing
•	Highlighted Extractions
•	Page Navigation
•	Search
________________________________________
8.5 Evidence Traceability
From any metric:
Metric

↓

Business Fact

↓

Evidence

↓

Source Page
within one click.
________________________________________
8.6 Evidence Timeline
Displays:
Uploaded

Validated

Approved

Referenced

Archived
________________________________________
SECTION 9
BUSINESS FACT EXPERIENCE
9.1 Purpose
Business Facts are the primary working objects inside CorpStage.
Users manage facts, not framework disclosures.
________________________________________
9.2 Fact Workspace
Displays:
Business Fact

Evidence

Confidence

Owner

Status

Approval State
________________________________________
9.3 Fact Details Screen
Displays:
Fact Information
Example:
Electricity Consumption

1000 KWH

January 2025
________________________________________
Confidence Information
Displays:
•	Score
•	Extraction Method
•	Validation Status
________________________________________
Evidence Information
Displays:
•	Source
•	Document
•	Page
•	Highlight
________________________________________
9.4 Fact Lifecycle Visualization
Discovered

↓

Assigned

↓

Validated

↓

Approved

↓

Reported
________________________________________
9.5 Fact Version History
Displays:
•	Previous Values
•	Valid Time
•	System Time
•	Changes
Supports historical reconstruction.
________________________________________
9.6 Fact Relationship Explorer
Example:
Electricity Consumption

↓

Scope 2 Emissions

↓

Carbon Intensity

↓

ESG Score
________________________________________
SECTION 10
GOVERNANCE & ACTION CENTER EXPERIENCE
10.1 Purpose
The Action Center becomes the operational hub of CorpStage.
Most users start their day here.
________________________________________
10.2 My Work Dashboard
Displays:
Assigned Tasks

Pending Reviews

Pending Approvals

Mentions

Escalations
________________________________________
10.3 Team Dashboard
Displays:
Team Workload

Overdue Items

Blocked Items

Approval Bottlenecks
________________________________________
10.4 Approval Center
Displays:
•	Items Awaiting Approval
•	Approval History
•	Due Dates
•	Escalations
________________________________________
10.5 Task Details Screen
Displays:
•	Task Description
•	Related Entity
•	Related Fact
•	Evidence
•	Due Date
•	Comments
________________________________________
10.6 Mentions & Collaboration
Supports:
@Nisha

@Approver

@Auditor
with contextual notifications.
________________________________________
10.7 Escalation Center
Displays:
Overdue Tasks

Stalled Approvals

Missing Evidence

Reporting Risks
________________________________________
10.8 Governance Timeline
Displays:
Assignment

Validation

Approval

Escalation

Completion
for every governed object.
________________________________________
10.9 Executive Action View
Displays:
What needs my approval

What is overdue

What blocks reporting

What creates risk
without exposing operational complexity.
________________________________________
10.10 Action Center Design Principle
Users should never search for work.
The platform should proactively surface:
What needs attention

Why it matters

Who owns it

What happens next
________________________________________
END OF A-005 PART 2
Completed:
✓ Section 6 – Entity Experience
✓ Section 7 – Discovery Experience
✓ Section 8 – Evidence Experience
✓ Section 9 – Business Fact Experience
✓ Section 10 – Governance & Action Center Experience
SECTION 11
REPORTING EXPERIENCE
11.1 Purpose
Reporting shall feel like the outcome of completed work, not a separate activity.
________________________________________
11.2 Reporting Dashboard
Displays:
Reporting Readiness

Framework Coverage

Open Gaps

Pending Approvals

Generated Reports
________________________________________
11.3 Report Workspace
Displays:
•	Framework
•	Entity
•	Reporting Period
•	Progress
•	Status
________________________________________
11.4 Disclosure Explorer
Displays:
Disclosure

Source Facts

Evidence

Confidence

Approval Status
________________________________________
11.5 Report Readiness Score
Calculated from:
Completeness

Evidence Coverage

Approval Status

Validation Status
________________________________________
11.6 Report Generation Wizard
Select Entity

↓

Select Framework

↓

Select Reporting Period

↓

Validate Readiness

↓

Generate Report

↓

Review

↓

Approve

↓

Publish
________________________________________
11.7 Report Explainability
Every disclosure shall support:
Disclosure

↓

Metric

↓

Business Fact

↓

Evidence
________________________________________
SECTION 12
KNOWLEDGE GRAPH EXPERIENCE
12.1 Purpose
Visualize relationships across sustainability data.
________________________________________
12.2 Graph Explorer
Displays:
Entities

Suppliers

Facilities

Evidence

Metrics

Frameworks
________________________________________
12.3 Interactive Graph
Capabilities:
•	Zoom
•	Pan
•	Expand
•	Collapse
•	Relationship Filters
________________________________________
12.4 Impact Analysis View
Example:
Energy Consumption

↓

Scope 2

↓

Carbon Footprint

↓

SDG 13

↓

Disclosure Impact
________________________________________
12.5 Supplier Relationship View
Displays:
Company

↓

Tier 1 Suppliers

↓

Tier 2 Suppliers

↓

Risk Exposure
________________________________________
SECTION 13
AI COPILOT EXPERIENCE
13.1 Vision
Copilot becomes the primary intelligence assistant for sustainability teams.
________________________________________
13.2 Copilot Modes
Workspace Mode
Questions about organization.
________________________________________
Entity Mode
Questions about entity.
________________________________________
Reporting Mode
Questions about disclosures.
________________________________________
Audit Mode
Questions about evidence.
________________________________________
13.3 Example Queries
What data is still missing?

Show overdue validations.

Why is Scope 2 increasing?

Generate BRSR report.

Show evidence for water consumption.
________________________________________
13.4 Explainability Panel
Every AI response must display:
Answer

↓

Reasoning Summary

↓

Facts Used

↓

Evidence Used
________________________________________
13.5 AI Actions
AI may:
•	Recommend
•	Summarize
•	Search
•	Explain
•	Analyze
AI may not:
•	Approve
•	Sign Off
•	Override Governance
________________________________________
SECTION 14
SUPPLIER EXPERIENCE
14.1 Purpose
Enable suppliers to participate without requiring full platform access.
________________________________________
14.2 Supplier Portal
Displays:
Assigned Requests

Pending Uploads

Due Dates

Completed Tasks
________________________________________
14.3 Supplier Upload Experience
Simple workflow:
Request

↓

Upload

↓

Validation

↓

Submit
________________________________________
14.4 Supplier Scorecard
Displays:
•	Completion Rate
•	Response Time
•	Data Quality
•	ESG Readiness
________________________________________
14.5 Restricted Visibility
Suppliers shall only see:
•	Their Requests
•	Their Documents
•	Their Actions
________________________________________
SECTION 15
MOBILE EXPERIENCE
15.1 Mobile Strategy
Mobile shall support action-oriented workflows.
Complex reporting remains desktop-first.
________________________________________
Supported Mobile Activities
Approvals

Evidence Upload

Task Completion

Comments

Notifications
________________________________________
Mobile Dashboard
Displays:
•	Assigned Tasks
•	Pending Approvals
•	Critical Alerts
________________________________________
Mobile Evidence Capture
Support:
•	Camera Upload
•	Image Capture
•	PDF Upload
•	QR Scan (Future)
________________________________________
SECTION 16
ACCESSIBILITY & INTERNATIONALIZATION
16.1 Accessibility
Comply with:
WCAG 2.1 AA
________________________________________
Requirements
•	Keyboard Navigation
•	Screen Reader Support
•	Contrast Compliance
•	Focus Indicators
________________________________________
16.2 Internationalization
Support:
•	Multi-Language
•	Multi-Currency
•	Multi-Timezone
•	Regional Formats
________________________________________
16.3 Localization
Examples:
English

French

German

Spanish

Japanese

Arabic
________________________________________
SECTION 17
FRONTEND TECHNICAL ARCHITECTURE
Recommended Stack
Framework
Next.js
________________________________________
Language
TypeScript
________________________________________
UI Components
ShadCN UI
________________________________________
Styling
Tailwind CSS
________________________________________
Charts
Apache ECharts
________________________________________
Graph Visualization
React Flow

Cytoscape
________________________________________
Frontend Layers
Pages

↓

Features

↓

Components

↓

API Clients

↓

Backend Services
________________________________________
SECTION 18
STATE MANAGEMENT ARCHITECTURE
Global State
Recommended:
Zustand
________________________________________
Server State
Recommended:
TanStack Query
________________________________________
State Categories
Authentication

Workspace Context

Entity Context

UI State

Cached Data
________________________________________
Context Switching
Global selectors:
Workspace

Entity

Reporting Period
must remain synchronized across screens.
________________________________________
SECTION 19
COMPONENT ARCHITECTURE
Component Hierarchy
Pages

↓

Layouts

↓

Feature Components

↓

Shared Components

↓

Design System
________________________________________
Shared Components
Examples:
Data Grid

Evidence Viewer

Metric Card

Approval Panel

Timeline

Graph Viewer

Copilot Panel
________________________________________
Feature Components
Examples:
Discovery Dashboard

Fact Workspace

Report Generator

Action Center
________________________________________
SECTION 20
DESIGN SYSTEM & UX STANDARDS
20.1 Design System
CorpStage shall maintain a centralized design system.
________________________________________
Design Principles
Clarity
Users understand status immediately.
________________________________________
Consistency
Identical actions behave identically.
________________________________________
Traceability
Every metric traceable to evidence.
________________________________________
Actionability
Always show next action.
________________________________________
Standard Status Colors
Green
Approved

Complete

High Confidence
________________________________________
Amber
Needs Review

Medium Confidence

Pending Action
________________________________________
Red
Missing

Rejected

High Risk
________________________________________
Blue
Information

Discovery

AI Recommendation
________________________________________
Universal Object Header
Every major object shall display:
Name

Status

Owner

Confidence

Evidence Count

Last Updated
________________________________________
Universal Timeline
Every major object shall provide:
Created

Updated

Validated

Approved

Reported
________________________________________
FRONTEND SUCCESS CRITERIA
A user should be able to:
Discover Information

Validate Information

Resolve Gaps

Approve Data

Generate Reports

Understand Risks
without needing ESG framework expertise.

