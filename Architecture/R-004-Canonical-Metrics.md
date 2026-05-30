R-004
ESG, SDG, FINANCIAL METRICS, CANONICAL METRIC REGISTRY & FRAMEWORK MAPPING ENGINE
Version 1.0
Status: Draft
Prerequisites:
•	A-001 Master Platform Architecture
•	A-002 Canonical Data Model
•	A-003 Platform Architecture
•	R-001 Workspace & Governance
•	R-002 Discovery & Intelligence
•	R-003 Evidence Collection & Gap Remediation
________________________________________
SECTION 1
PURPOSE & SCOPE
1.1 Purpose
The purpose of this requirement is to establish a single canonical metric architecture that enables CorpStage to support multiple sustainability frameworks, reporting standards, analytics models and AI capabilities without duplicating data collection.
________________________________________
1.2 Business Problem
Organizations currently collect the same information multiple times for:
•	GRI
•	ISSB
•	CSRD
•	ESRS
•	BRSR
•	CDP
•	TCFD
•	Internal ESG Programs
This creates:
•	Data Duplication
•	Data Inconsistency
•	High Reporting Cost
•	Low Trust
________________________________________
1.3 Business Objective
Capture information once.
Reuse everywhere.
Evidence

↓

Business Facts

↓

Canonical Metrics

↓

Framework Mappings

↓

Disclosures

↓

Reports

↓

Analytics

↓

AI Intelligence
________________________________________
1.4 Scope
This requirement governs:
ESG Metrics
Environmental
Social
Governance
________________________________________
SDG Metrics
17 Goals
169 Targets
________________________________________
Financial Metrics
Revenue
EBITDA
CAPEX
OPEX
Cash Flow
________________________________________
Operational Metrics
Energy
Water
Waste
Production
Employees
Facilities
Suppliers
________________________________________
Framework Mapping
Disclosure Mapping
Metric Translation
Metric Reuse
________________________________________
1.5 Out Of Scope
Governed elsewhere:
•	Evidence Collection (R-003)
•	Discovery (R-002)
•	Report Generation (Future R-005)
________________________________________
SECTION 2
METRIC ARCHITECTURE PRINCIPLES
MP-001
Business Facts Are Primary
Framework disclosures shall never be stored as primary data.
________________________________________
MP-002
Canonical Metrics Are The Single Source Of Truth
Every framework shall consume canonical metrics.
________________________________________
MP-003
Collect Once, Use Many Times
One metric may support:
•	ESG
•	SDG
•	Financial
•	Reporting
•	Benchmarking
•	AI
simultaneously.
________________________________________
MP-004
Framework Independence
Metrics shall exist independently of:
•	GRI
•	ISSB
•	CSRD
•	BRSR
•	CDP
________________________________________
MP-005
Metrics Are Versioned
Metric definitions may evolve.
Historical reports must remain reproducible.
________________________________________
MP-006
Evidence Traceability
Every metric shall support:
Metric

↓

Business Fact

↓

Evidence

↓

Source
________________________________________
MP-007
Human Governed
AI may create or suggest metrics.
Humans approve metrics.
________________________________________
SECTION 3
METRIC HIERARCHY ARCHITECTURE
3.1 Purpose
Define the relationship between facts, metrics and disclosures.
________________________________________
3.2 Canonical Hierarchy
Evidence

↓

Business Facts

↓

Canonical Metrics

↓

Metric Families

↓

Framework Mappings

↓

Disclosures
________________________________________
3.3 Example
Electricity Bill

↓

Electricity Consumption

↓

Energy Category

↓

GRI 302-1

ISSB Climate

BRSR P6

CSRD E1

SDG 7
________________________________________
3.4 Metric Layers
Layer 1
Business Facts
Raw information.
Examples:
Electricity Consumption

Water Consumption

Employee Count
________________________________________
Layer 2
Canonical Metrics
Normalized enterprise metrics.
Examples:
TOTAL_ELECTRICITY_CONSUMPTION

TOTAL_WATER_CONSUMPTION

TOTAL_EMPLOYEES
________________________________________
Layer 3
Derived Metrics
Calculated metrics.
Examples:
Energy Intensity

Water Intensity

Carbon Intensity
________________________________________
Layer 4
Framework Metrics
Framework-specific disclosures.
Examples:
GRI 302-1

ISSB Climate

BRSR P6
________________________________________
3.5 Metric Families
CorpStage shall support:
Operational

ESG

SDG

Financial

Derived

Custom
________________________________________
SECTION 4
CANONICAL METRIC REGISTRY
4.1 Purpose
The Canonical Metric Registry becomes the master catalog of all metrics.
________________________________________
4.2 Registry Objectives
Provide:
•	Standard Definitions
•	Governance
•	Reuse
•	Mapping
•	Versioning
________________________________________
4.3 Core Registry Objects
METRIC_MASTER
Master metric definition.
________________________________________
METRIC_VERSION
Version history.
________________________________________
METRIC_CATEGORY
Classification.
________________________________________
METRIC_FAMILY
Metric family assignment.
________________________________________
METRIC_TAG
Search and classification.
________________________________________
METRIC_OWNER
Governance ownership.
________________________________________
4.4 Metric Metadata
Every metric shall support:
Identity
metric_id

metric_code

metric_name
________________________________________
Classification
family

category

subcategory
________________________________________
Governance
owner

steward

approver
________________________________________
Technical
unit

data_type

calculation_rule
________________________________________
4.5 Example Metric
Metric Code

TOTAL_ELECTRICITY_CONSUMPTION

Metric Family

Operational

Category

Energy

Unit

kWh

Data Type

Numeric
________________________________________
4.6 Metric Ownership
Every metric shall have:
•	Business Owner
•	Data Steward
•	Governance Owner
________________________________________
SECTION 5
BUSINESS FACT → METRIC MODEL
5.1 Purpose
Define how business facts become metrics.
________________________________________
5.2 Conceptual Flow
Evidence

↓

Business Fact

↓

Canonical Metric

↓

Framework Mapping

↓

Disclosure
________________________________________
5.3 Example
Evidence:
Electricity Bill
Business Fact:
1000 kWh
Canonical Metric:
TOTAL_ELECTRICITY_CONSUMPTION
Framework Mapping:
GRI 302-1

ISSB Climate

BRSR Principle 6

CSRD E1
________________________________________
5.4 Fact-to-Metric Relationships
A business fact may support:
One Metric
Example:
Employee Count

↓

TOTAL_EMPLOYEES
________________________________________
Multiple Metrics
Example:
Electricity Consumption

↓

Energy Consumption

↓

Scope 2 Emissions

↓

Energy Intensity
________________________________________
5.5 Metric Derivation
Metrics may be:
Direct
Directly observed.
Example:
Water Consumption
________________________________________
Derived
Calculated.
Example:
Carbon Intensity
________________________________________
Composite
Built from multiple metrics.
Example:
ESG Score
________________________________________
5.6 Traceability
Every metric shall support full lineage:
Metric

↓

Business Fact

↓

Evidence

↓

Source

↓

User

↓

Approval History
________________________________________
5.7 Governance Rules
No metric may become reportable until:
Evidence Exists

✓

Validation Complete

✓

Approval Complete

✓
________________________________________
END OF R-004 PART 1
Completed:
✓ Section 1 – Purpose & Scope
✓ Section 2 – Metric Architecture Principles
✓ Section 3 – Metric Hierarchy Architecture
✓ Section 4 – Canonical Metric Registry
✓ Section 5 – Business Fact → Metric Model
R-004
ESG, SDG, FINANCIAL METRICS, CANONICAL METRIC REGISTRY & FRAMEWORK MAPPING ENGINE
Version 1.0
PART 2
METRIC FAMILY ARCHITECTURE
SECTION 6
ESG METRIC ARCHITECTURE
6.1 Purpose
Provide a canonical ESG metric model that supports all major sustainability frameworks.
________________________________________
6.2 ESG Metric Hierarchy
Environmental

Social

Governance
________________________________________
6.3 Environmental Metrics
Energy
Examples:
TOTAL_ELECTRICITY_CONSUMPTION

TOTAL_FUEL_CONSUMPTION

RENEWABLE_ENERGY_USAGE

ENERGY_INTENSITY
________________________________________
Emissions
Examples:
SCOPE_1_EMISSIONS

SCOPE_2_EMISSIONS

SCOPE_3_EMISSIONS

TOTAL_GHG_EMISSIONS

CARBON_INTENSITY
________________________________________
Water
Examples:
TOTAL_WATER_WITHDRAWAL

TOTAL_WATER_CONSUMPTION

TOTAL_WATER_DISCHARGE

WATER_INTENSITY
________________________________________
Waste
Examples:
TOTAL_WASTE_GENERATED

TOTAL_WASTE_RECYCLED

HAZARDOUS_WASTE

WASTE_DIVERTED
________________________________________
Biodiversity
Examples:
LAND_IMPACT

PROTECTED_AREA_IMPACT

BIODIVERSITY_PROJECTS
________________________________________
6.4 Social Metrics
Workforce
TOTAL_EMPLOYEES

EMPLOYEE_TURNOVER

NEW_HIRES

RETENTION_RATE
________________________________________
Diversity
GENDER_DIVERSITY

BOARD_DIVERSITY

MANAGEMENT_DIVERSITY
________________________________________
Health & Safety
LTIFR

TRIR

FATALITIES

SAFETY_TRAINING_HOURS
________________________________________
Learning
TRAINING_HOURS

LEARNING_INVESTMENT

CERTIFICATIONS
________________________________________
6.5 Governance Metrics
Board
BOARD_INDEPENDENCE

BOARD_DIVERSITY

BOARD_MEETINGS
________________________________________
Ethics
ETHICS_TRAINING

CODE_OF_CONDUCT_COVERAGE

ANTI_CORRUPTION_CASES
________________________________________
Compliance
REGULATORY_VIOLATIONS

WHISTLEBLOWER_CASES

DATA_PRIVACY_INCIDENTS
________________________________________
SECTION 7
SDG METRIC ARCHITECTURE
7.1 Purpose
Map organizational activities to UN Sustainable Development Goals.
________________________________________
7.2 SDG Hierarchy
SDG

↓

Target

↓

Indicator

↓

Canonical Metric
________________________________________
7.3 Example Mapping
SDG 7
Affordable & Clean Energy
Examples:
RENEWABLE_ENERGY_USAGE

ENERGY_EFFICIENCY

ENERGY_INTENSITY
________________________________________
SDG 6
Clean Water
Examples:
WATER_CONSUMPTION

WATER_RECYCLING

WATER_DISCHARGE
________________________________________
SDG 13
Climate Action
Examples:
TOTAL_GHG_EMISSIONS

CARBON_INTENSITY

CLIMATE_TARGETS
________________________________________
7.4 Multi-SDG Mapping
One metric may support multiple SDGs.
Example:
RENEWABLE_ENERGY_USAGE

↓

SDG 7

SDG 9

SDG 13
________________________________________
7.5 SDG Registry
The platform shall maintain:
SDG_MASTER

SDG_TARGET

SDG_INDICATOR

SDG_MAPPING
________________________________________
SECTION 8
FINANCIAL METRIC ARCHITECTURE
8.1 Purpose
Support financial and sustainability convergence.
________________________________________
8.2 Financial Metric Categories
Revenue
TOTAL_REVENUE

RECURRING_REVENUE

REVENUE_GROWTH
________________________________________
Profitability
EBITDA

NET_PROFIT

OPERATING_MARGIN
________________________________________
Investment
CAPEX

OPEX

SUSTAINABILITY_CAPEX

GREEN_INVESTMENTS
________________________________________
Liquidity
CASH_FLOW

FREE_CASH_FLOW

WORKING_CAPITAL
________________________________________
8.3 Sustainability Finance Metrics
Examples:
GREEN_REVENUE

GREEN_CAPEX

CARBON_COST

CLIMATE_INVESTMENT
________________________________________
8.4 Financial-ESG Linkages
Example:
Revenue

+

Energy Consumption

↓

Energy Intensity
________________________________________
SECTION 9
INDUSTRY METRIC ARCHITECTURE
9.1 Purpose
Support industry-specific sustainability requirements.
________________________________________
9.2 Industry Framework
Industry

↓

Sector

↓

Industry Metrics
________________________________________
9.3 Manufacturing Metrics
Examples:
PRODUCTION_VOLUME

SCRAP_RATE

ENERGY_PER_UNIT

WATER_PER_UNIT
________________________________________
9.4 IT Services Metrics
Examples:
DATA_CENTER_ENERGY

SERVER_UTILIZATION

DIGITAL_CARBON_FOOTPRINT
________________________________________
9.5 Banking Metrics
Examples:
SUSTAINABLE_LOANS

GREEN_FINANCING

FINANCED_EMISSIONS
________________________________________
9.6 Healthcare Metrics
Examples:
PATIENT_SAFETY

MEDICAL_WASTE

HEALTHCARE_ACCESS
________________________________________
9.7 Industry Registry
The platform shall support:
INDUSTRY_MASTER

INDUSTRY_METRIC

INDUSTRY_MAPPING
________________________________________
SECTION 10
CUSTOM METRIC ARCHITECTURE
10.1 Purpose
Allow organizations to define proprietary metrics.
________________________________________
10.2 Custom Metric Types
Operational
ESG
Financial
Strategic
________________________________________
10.3 Custom Metric Creation
Users may define:
Metric Name

Description

Formula

Unit

Owner
________________________________________
10.4 Derived Custom Metrics
Example:
Revenue Per Employee

=

Revenue

÷

Employee Count
________________________________________
10.5 Governance Rules
Custom metrics shall support:
•	Validation
•	Approval
•	Versioning
•	Auditability
________________________________________
10.6 AI Assistance
AI may recommend:
•	New Metrics
•	Industry Metrics
•	Benchmark Metrics
based on company profile and reporting objectives.
________________________________________
10.7 Registry Integration
Custom metrics become first-class citizens within the Canonical Metric Registry.
They shall support:
•	Framework Mapping
•	Reporting
•	Benchmarking
•	Analytics
•	Copilot Queries
________________________________________
END OF R-004 PART 2
Completed:
✓ Section 6 – ESG Metric Architecture
✓ Section 7 – SDG Metric Architecture
✓ Section 8 – Financial Metric Architecture
✓ Section 9 – Industry Metric Architecture
✓ Section 10 – Custom Metric Architecture
METRIC DIMENSIONS & ATTRIBUTES
11.1 Purpose
Provide contextual dimensions that enable a metric to be analyzed across multiple business perspectives.
________________________________________
11.2 Dimension Model
A metric value may be associated with:
Workspace

Entity

Facility

Department

Supplier

Product

Country

Business Unit

Reporting Period
________________________________________
11.3 Time Dimensions
Support:
Year

Quarter

Month

Week

Custom Period
________________________________________
11.4 Geographic Dimensions
Support:
Country

State

City

Region

Site
________________________________________
11.5 Organizational Dimensions
Support:
Entity

Business Unit

Plant

Department

Cost Center
________________________________________
11.6 Reporting Dimensions
Support:
Framework

Disclosure

Material Topic

SDG

Target
________________________________________
SECTION 12
UNIT MANAGEMENT & CONVERSION
12.1 Purpose
Ensure global consistency of sustainability metrics.
________________________________________
12.2 Unit Registry
The platform shall maintain:
UNIT_MASTER

UNIT_CATEGORY

UNIT_CONVERSION

UNIT_SYSTEM
________________________________________
12.3 Supported Categories
Examples:
Energy

Water

Mass

Volume

Distance

Currency

Emissions

Time
________________________________________
12.4 Standard Units
Examples:
Energy
kWh

MWh

GJ
________________________________________
Water
Litres

m³

Gallons
________________________________________
Emissions
kgCO2e

tCO2e
________________________________________
12.5 Conversion Rules
Raw values shall always be preserved.
Normalized values shall be calculated separately.
________________________________________
12.6 Currency Conversion
Support:
Transaction Currency

Reporting Currency

Exchange Rate Version
________________________________________
SECTION 13
DERIVED METRICS & CALCULATIONS
13.1 Purpose
Support calculated sustainability indicators.
________________________________________
13.2 Metric Types
Direct Metrics
Observed values.
________________________________________
Derived Metrics
Calculated values.
________________________________________
Composite Metrics
Aggregated indicators.
________________________________________
13.3 Calculation Engine
Support:
Addition

Subtraction

Multiplication

Division

Aggregation

Weighted Average
________________________________________
13.4 Example Calculations
Carbon Intensity
Total Emissions

÷

Revenue
________________________________________
Energy Intensity
Energy Consumption

÷

Production Volume
________________________________________
Revenue Per Employee
Revenue

÷

Employee Count
________________________________________
13.5 Dependency Tracking
The platform shall maintain metric dependency graphs.
Example:
Electricity Consumption

↓

Scope 2 Emissions

↓

Carbon Intensity

↓

ESG Score
________________________________________
13.6 Recalculation Rules
Changes in source metrics shall automatically trigger recalculation of dependent metrics.
________________________________________
SECTION 14
FRAMEWORK MAPPING ENGINE
14.1 Purpose
Map canonical metrics to multiple reporting frameworks.
________________________________________
14.2 Core Principle
One Metric
↓
Many Frameworks
________________________________________
14.3 Mapping Structure
Canonical Metric

↓

Framework

↓

Disclosure

↓

Question

↓

Report Section
________________________________________
14.4 Example
TOTAL_ELECTRICITY_CONSUMPTION

↓

GRI 302-1

↓

ISSB Climate

↓

BRSR Principle 6

↓

CSRD E1
________________________________________
14.5 Mapping Types
Direct Mapping
One metric to one disclosure.
________________________________________
Multi-Metric Mapping
Multiple metrics satisfy one disclosure.
________________________________________
Derived Mapping
Calculated metrics satisfy disclosures.
________________________________________
14.6 Mapping Governance
Mappings shall be versioned and auditable.
________________________________________
SECTION 15
DISCLOSURE MAPPING ENGINE
15.1 Purpose
Generate disclosure responses automatically from approved metrics.
________________________________________
15.2 Disclosure Assembly
Disclosure

↓

Required Metrics

↓

Approved Facts

↓

Evidence

↓

Response
________________________________________
15.3 Disclosure Completeness
Each disclosure shall display:
•	Complete
•	Partial
•	Missing
•	Blocked
________________________________________
15.4 Explainability
Every disclosure shall support:
Disclosure

↓

Metric

↓

Fact

↓

Evidence
________________________________________
15.5 Multi-Framework Reuse
One approved metric may satisfy multiple disclosures simultaneously.
________________________________________
SECTION 16
METRIC VERSIONING & GOVERNANCE
16.1 Purpose
Maintain historical accuracy and reproducibility.
________________________________________
16.2 Versioned Objects
Support versioning for:
Metric Definitions

Formulas

Mappings

Units

Validation Rules
________________________________________
16.3 Version Attributes
Version Number

Effective Date

Retirement Date

Status
________________________________________
16.4 Governance Roles
Support:
Business Owner

Data Steward

Framework Owner

Approver
________________________________________
16.5 Change Management
Metric changes require:
•	Review
•	Approval
•	Audit Record
________________________________________
SECTION 17
METRIC QUALITY & VALIDATION RULES
17.1 Purpose
Ensure metric quality and consistency.
________________________________________
17.2 Validation Types
Data Type Validation
Unit Validation
Range Validation
Business Rule Validation
Cross-Metric Validation
________________________________________
17.3 Example Rules
Water Consumption >= 0

Employee Count >= 0

Female Employees <= Total Employees
________________________________________
17.4 Data Quality Indicators
Every metric shall support:
Completeness

Accuracy

Freshness

Consistency

Approval Status
________________________________________
17.5 Quality Score
A configurable quality score shall be maintained.
________________________________________
SECTION 18
BENCHMARKING & PEER COMPARISON
18.1 Purpose
Enable performance comparison against peers and industry standards.
________________________________________
18.2 Benchmark Types
Internal
Entity vs Entity
________________________________________
Industry
Company vs Industry
________________________________________
Geographic
Company vs Region
________________________________________
Framework
Company vs Disclosure Expectations
________________________________________
18.3 Benchmark Eligibility
Only approved metrics may be used.
________________________________________
18.4 Anonymization
Cross-company benchmarking shall utilize anonymized and aggregated data.
________________________________________
18.5 Benchmark Outputs
Examples:
Industry Percentile

Quartile Ranking

Peer Comparison

Trend Analysis
________________________________________
SECTION 19
METRIC APIS & SERVICES
19.1 Metric Registry Service
Responsibilities:
•	Metric Catalog
•	Metric Search
•	Metric Governance
________________________________________
19.2 Calculation Service
Responsibilities:
•	Formula Execution
•	Dependency Resolution
•	Recalculation
________________________________________
19.3 Mapping Service
Responsibilities:
•	Framework Mapping
•	Disclosure Mapping
•	Version Management
________________________________________
19.4 Benchmark Service
Responsibilities:
•	Benchmark Computation
•	Peer Analysis
•	Trend Analysis
________________________________________
19.5 AI Metric Service
Responsibilities:
•	Metric Recommendations
•	Mapping Suggestions
•	Gap Analysis Support
________________________________________
SECTION 20
ACCEPTANCE CRITERIA
AC-001
The platform shall maintain a canonical metric registry.
________________________________________
AC-002
Business facts shall be mapped to canonical metrics.
________________________________________
AC-003
Canonical metrics shall support ESG, SDG, Financial and Operational reporting.
________________________________________
AC-004
One metric shall support multiple framework disclosures.
________________________________________
AC-005
The platform shall support metric versioning and governance.
________________________________________
AC-006
The platform shall support unit normalization and conversion.
________________________________________
AC-007
The platform shall support derived and composite metrics.
________________________________________
AC-008
Every disclosure shall be traceable to metrics, facts and evidence.
________________________________________
AC-009
The platform shall support benchmarking and peer comparison.
________________________________________
AC-010
The platform shall provide complete auditability of metric definitions, mappings and calculations.
________________________________________
R-004 SUCCESS CRITERIA
CorpStage shall enable organizations to:
Capture Facts Once

↓

Create Canonical Metrics

↓

Map To Multiple Frameworks

↓

Generate Reports

↓

Benchmark Performance

↓

Power AI Intelligence
without duplicating data collection or maintaining framework-specific datasets.

