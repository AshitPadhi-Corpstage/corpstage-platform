# CorpStage Frontend Design System & Enterprise UX Architecture
## Bloomberg-Terminal Precision, Palantir-Grade Auditing, and Deterministic Evidence-Linked Workspaces (v18.0.0-PROD)

This specification defines the overall frontend architecture, enterprise design system, layout paradigms, reusable component libraries, split-screen validation workflows, accessibility rules, performance optimizations, and design governance protocols for the **CorpStage ESG, Operational, and Financial Intelligence Platform**.

---

## 1. Overall Frontend Architecture

The CorpStage web application is organized as a high-performance **modular single-page application (SPA)** utilizing **React** (v19+), **TypeScript**, **Tailwind CSS** (v4.0 with native theme variables), and **Framer Motion** for micro-interactions. State management is bifurcated into localized transactional caches (**React Query**) and global interactive workspace states (**Zustand**).

```
+---------------------------------------------------------------------------------------------------+
|                                CORPSTAGE FRONTEND ARCHITECTURE LAYER                              |
+---------------------------------------------------------------------------------------------------+
|  [ LAYER 1: CLIENT PRESENTATION ]                                                                 |
|    - React 19 Components (Functional + Strict TypeScript Props)                                   |
|    - Tailwind CSS V4 Utility Classes (Synthesized via @import "tailwindcss")                      |
|    - Framer Motion (Targeted acceleration; strictly no gratuitous animation)                      |
|                                                                                                   |
|                                        | (Dynamic User/Data Interaction)                          |
|                                        v                                                          |
|  [ LAYER 2: CLIENT WORKSPACE EXECUTION & CACHE ]                                                 |
|    +----------------------------------+ +-----------------------------------+                     |
|    | ZUSTAND GLOBAL STATE             | | REACT QUERY SERVER CACHE          |                     |
|    | - Split-Screen Coordinate Sync   | | - Paginated Financial Datasets    |                     |
|    | - Active Document Highlighting   | | - Real-time Copilot Chat Streams  |                     |
|    | - Active Audit Review Queues     | | - Analytical ESG KPIs             |                     |
|    +----------------------------------+ +-----------------------------------+                     |
|                                                                                                   |
|                                        | (Secure Stateless JSON-RPC API Flows)                    |
|                                        v                                                          |
|  [ LAYER 3: API ROUTING & GATEWAY INTERACTION ]                                                   |
|    - Session Isolation Interceptors (Automated Tenant-Header Injection)                          |
|    - Event-Driven WebSockets (Real-time Extraction Monitoring Updates)                            |
+---------------------------------------------------------------------------------------------------+
```

---

## 2. Enterprise Design System & Visual Theme

The platform shifts away from the common "green-washing" and playful startup aesthetics, adopting a focused **"Bloomberg Terminal / Palantir Foundry"** theme. The visual model optimizes for **high text contrast, maximal information density, professional dark-first interfaces, and high analytical precision**.

### 2.1 Design Tokens (Tailwind CSS v4 Configuration)
These system variables are injected into `src/index.css` inside the `@theme` block:

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap');
@import "tailwindcss";

@theme {
  /* Dynamic Palette: Slate Charcoal Dark Mode First with Crimson Warning Accents */
  --color-canvas-underlay: #090b0f;      /* Immersive outer frame background */
  --color-canvas-surface: #11141a;       /* Card, workflow panels, and menu background */
  --color-canvas-elevated: #181d26;      /* Active selection, modal overlays, dropdown pools */
  
  --color-border-subtle: #222936;        /* Structural borders for alignment grids */
  --color-border-interactive: #38465d;   /* Active boundaries, interactive outlines */
  
  --color-brand-primary: #3b82f6;        /* Bloomberg Executive Royal Blue */
  --color-brand-emerald: #10b981;        /* Unbiased Audit Success Green (Non-saturated ESG) */
  --color-brand-crimson: #ef4444;        /* Critical Variance Exception Red */
  --color-brand-gold: #f59e0b;           /* Warning, discrepancy hold yellow */
  
  /* Precision Typography Pairings */
  --font-sans: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --font-mono: "JetBrains Mono", SFMono-Regular, Consolas, monospace;
}
```

---

## 3. Typography Hierarchy & Spatial Scaling

To prevent cognitive fatigue over long investigation sessions, text formatting enforces explicit styling roles:

| Classification | Font Family | Size | Tracking | Weight | Core Use-Case |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **DISPLAY HEADING** | Sans-Serif | `1.5rem (24px)` | `-0.025em` | `600` | Platform Board & CFO Board KPI titles |
| **PANEL HEADER** | Sans-Serif | `0.875rem (14px)`| `+0.05em` | `700` (All Caps) | Queue Headers, Sidebar categories |
| **TABLE CELL DATA** | Monospace | `0.8125rem (13px)`| `normal` | `500` | Ledger entry grids, actuals, targets |
| **EVIDENCE ANCHORS**| Monospace | `0.75rem (12px)` | `normal` | `700` | Match confidence hashes, coordinate indices|
| **COPILOT FEEDBACK**| Sans-Serif | `0.875rem (14px)`| `normal` | `400` | Executive summaries and prompt replies |

### Spacing Scale
A system of **strict 4px units** guarantees geometric predictability:
- `4px (0.25rem)`: Base structural padding within list rows.
- `8px (0.5rem)`: Interactive element spacing inside complex widgets.
- `12px (0.75rem)`: Gap sizes for grid elements under split-screen loads.
- `16px (1.0rem)`: Standard horizontal layout boundaries.
- `24px (1.5rem)`: Main interface edge boundaries.

---

## 4. Multi-Workspace Layout System

The platform leverages React layout modules designed around a flexible **Split-Screen Grid Template** that scales horizontally across dual analytical monitors.

```
+---------------------------------------------------------------------------------------------------+
| [ UNIVERSAL GLOBAL HEADER REGISTRY ]                                                              |
| Platform Scope: Supplier | Date: FY18 - FY26 | Region: LATAM/EU | Active Tenant ID: CS-AZ-99122   |
+---------------------------------------------------------------------------------------------------+
|  [ PANEL A: AUDITOR QUEUE CONTROLS ]   | [ PANEL B: ACTIVE SPLIT-SCREEN WORKSPACE ]               |
|  - Workflow state selector.             | +---------------------------+---------------------------+ |
|  - KPI validation queues.               | | VIEWPORT 1: EVIDENCE SOURCE | VIEWPORT 2: REVIEW PANEL  | |
|  - Processing status tracking items.    | | - Interactive PDF Canvas. | - Calculated KPI Ledger.  | |
|                                         | | - Segment coordinate highlight| - Variance inputs overlay.| |
|                                         | | - Confidence metrics card | - Signed authorization node| |
|                                         | +---------------------------+---------------------------+ |
+---------------------------------------------------------------------------------------------------+
```

### 4.1 Page Context Wrapper (Tailwind & Grid Structures)
```tsx
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  id: string;
}

export const EnterpriseWorkspaceLayout: React.FC<LayoutProps> = ({ children, id }) => {
  return (
    <div 
      id={id}
      className="min-h-screen w-full bg-canvas-underlay text-gray-100 flex flex-col font-sans select-none antialiased"
    >
      {/* Platform Metadata Header */}
      <header className="h-[48px] w-full bg-canvas-surface border-b border-border-subtle px-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <span className="font-sans font-bold text-sm tracking-wider text-white uppercase">CORPSTAGE // SYSTEM COCKPIT</span>
          <span className="h-4 w-px bg-border-interactive"></span>
          <span className="font-mono text-xs text-gray-400">SESSION: v18.0.0-PROD</span>
        </div>
        <div className="flex items-center space-x-6 font-mono text-xxs text-gray-500">
          <span>HOST: api.us.corpstage.azure</span>
          <span className="text-emerald-500 flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            ACTIVE TENANT METRIC TUNNEL
          </span>
        </div>
      </header>

      {/* Primary Workspace Stage */}
      <main className="flex-1 w-full grid grid-cols-12 overflow-hidden h-[calc(100vh-48px)] p-2 gap-2">
        {children}
      </main>
    </div>
  );
};
```

---

## 5. Enterprise Component Library Architecture

The core of the interface is a suite of decoupled, accessible, and high-performance components:

### 5.1 Component Typologies & Contracts

```
                                  [ REUSABLE PRIMITIVE ELEMENTS ]
                                                |
                 +------------------------------+------------------------------+
                 |                                                             |
                 v                                                             v
    [ INTERACTIVE COMPLEX PANELS ]                                [ ANALYTICAL VISUAL COMPONENTS ]
    - Split-Screen Auditing Layout.                              - KPI Ledger & Variance Grids.
    - PDF Coordinate Marker Highlighters.                         - Recharts Exposure Plotters.
    - Grounded Citations Sidebar.                                 - Dynamic Timeline Checkers.
```

---

## 6. Split-Screen Evidence Validation Workflow

This core component provides an interactive ledger of extracted KPI metrics next to the highlighted source document coordinates. Auditors can verify calculations efficiently by tracking exactly which words and figures in the PDF contributed to each data point.

```tsx
// ============================================================================
// SPLIT-SCREEN WORKSPACE COORDINATOR WITH AUTOMATED HIGHLIGHT TARGETING (v18)
// ============================================================================
import React, { useState, useTransition } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Crosshair, HelpCircle, FileText, ChevronRight } from 'lucide-react';

export interface BoundingBox {
  pageIndex: number;
  coordinates: {
    topPercent: number;
    leftPercent: number;
    widthPercent: number;
    heightPercent: number;
  };
}

export interface VerificationKPIRecord {
  id: string;
  sourceMetricName: string;
  extractedValue: string;
  auditDigest: string;
  confidenceScore: number;
  boundingBox: BoundingBox;
}

interface SplitScreenWorkspaceProps {
  id: string;
  kpiRecords: VerificationKPIRecord[];
  pdfDocumentUrl: string;
  onApproveKPI: (id: string) => void;
}

export const SplitScreenWorkspace: React.FC<SplitScreenWorkspaceProps> = ({
  id,
  kpiRecords,
  pdfDocumentUrl,
  onApproveKPI,
}) => {
  const [activeKpiId, setActiveKpiId] = useState<string | null>(kpiRecords[0]?.id || null);
  const [, startTransition] = useTransition();

  const activeRecord = kpiRecords.find((r) => r.id === activeKpiId);

  const handleKPIActivation = (kpiId: string) => {
    startTransition(() => {
      setActiveKpiId(kpiId);
    });
  };

  return (
    <div id={id} className="col-span-12 grid grid-cols-12 gap-2 h-full min-h-0">
      {/* Viewport 1: PDF Document Representation Container */}
      <section 
        id="document-viewport" 
        className="col-span-7 bg-canvas-surface border border-border-subtle rounded flex flex-col overflow-hidden relative"
      >
        <div className="h-10 border-b border-border-subtle bg-canvas-underlay flex items-center justify-between px-3">
          <div className="flex items-center space-x-2">
            <FileText className="h-4 w-4 text-emerald-500" />
            <span className="font-sans font-bold text-xs uppercase tracking-wider text-gray-200">
              ORIGINAL SIGNED EVIDENCE SPECIFICATION
            </span>
          </div>
          <div className="flex items-center space-x-2 text-xxs font-mono text-gray-500 bg-canvas-elevated px-2 py-0.5 rounded">
            <span>ZOOM: DYNAMIC STAGE CONTAINER</span>
          </div>
        </div>

        {/* Interactive PDF Emulation Layer */}
        <div id="pdf-container-element" className="flex-1 overflow-auto bg-canvas-underlay p-4 relative select-none">
          <div className="mx-auto max-w-full aspect-[1/1.414] bg-white text-gray-900 rounded p-6 shadow-2xl relative">
            <div className="border-b-2 border-gray-100 pb-3 mb-4">
              <span className="text-xs uppercase font-serif text-gray-500 tracking-widest font-black">
                REPSOL S.A. ENVIRONMENTAL REGISTRATION BOARD
              </span>
              <p className="text-xxs font-mono text-gray-400">DOC_REF: REP-99214-ESG-F18</p>
            </div>
            
            <div className="space-y-4 text-xs font-serif leading-relaxed text-gray-800">
              <p>
                As declared in the standard operations checklist, Repsol’s physical facility in Madrid, Spain
                monitored operational carbon outputs during fiscal monitoring lines. The cumulative physical output 
                reached an aggregate index of <span className="underline decoration-indigo-500 font-bold">14,242.11 Metric Tonnes</span> (MTCO2e) 
                across our reporting facilities.
              </p>
              <p>
                Calculations have been reviewed and verified by internal compliance channels as conforming precisely 
                to EU statutory ESG reporting criteria.
              </p>
            </div>

            {/* Dynamic Canvas Highlighting Layer managed by active coordinate indexes */}
            <AnimatePresence mode="popLayout">
              {activeRecord && (
                <motion.div
                  key={activeRecord.id}
                  id={`pdf-coordinate-marker-${activeRecord.id}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 0.28, scale: 1.05 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  style={{
                    position: 'absolute',
                    top: `${activeRecord.boundingBox.coordinates.topPercent}%`,
                    left: `${activeRecord.boundingBox.coordinates.leftPercent}%`,
                    width: `${activeRecord.boundingBox.coordinates.widthPercent}%`,
                    height: `${activeRecord.boundingBox.coordinates.heightPercent}%`,
                  }}
                  className="bg-brand-primary border-2 border-blue-600 rounded mix-blend-multiply pointer-events-none"
                />
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Viewport 2: Verification Panel List */}
      <section 
        id="verification-ledgers" 
        className="col-span-5 bg-canvas-surface border border-border-subtle rounded flex flex-col overflow-hidden"
      >
        <div className="h-10 border-b border-border-subtle bg-canvas-underlay flex items-center justify-between px-3">
          <span className="font-sans font-bold text-xs uppercase tracking-wider text-gray-200">
            COMPLIANCE EXTRACTION VERIFIER
          </span>
          <span className="font-mono text-xxs text-gray-500 flex items-center gap-1">
            QUEUE STATUS: (UNVERIFIED: {kpiRecords.length})
          </span>
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-2">
          {kpiRecords.map((item) => {
            const isActive = activeKpiId === item.id;
            return (
              <div
                id={`kpi-extraction-card-${item.id}`}
                key={item.id}
                onClick={() => handleKPIActivation(item.id)}
                className={`p-3 rounded border transition-all duration-150 cursor-pointer flex flex-col ${
                  isActive 
                    ? 'border-brand-primary bg-canvas-elevated text-white' 
                    : 'border-border-subtle bg-canvas-underlay hover:border-gray-700 text-gray-400 hover:text-gray-200'
                }`}
              >
                <div className="flex items-center justify-between pb-1.5">
                  <span className="font-mono text-xxs font-semibold uppercase tracking-wider text-gray-400">
                    {item.sourceMetricName}
                  </span>
                  <div className="flex items-center space-x-2">
                    <span className={`font-mono text-xxs px-1.5 py-0.5 rounded ${
                      item.confidenceScore >= 90 ? 'bg-emerald-950 text-emerald-400' : 'bg-amber-950 text-gold-400'
                    }`}>
                      {item.confidenceScore}% CONFIDENCE
                    </span>
                    <ChevronRight className={`h-3.5 w-3.5 transition-transform ${isActive ? 'rotate-90' : ''}`} />
                  </div>
                </div>

                <div className="flex items-baseline space-x-2 mb-2">
                  <span className="text-xl font-sans tracking-tight font-bold text-white">
                    {item.extractedValue}
                  </span>
                </div>

                {isActive && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    className="border-t border-border-subtle pt-2 mt-2 space-y-2 text-xs"
                  >
                    <p className="text-gray-300 font-sans leading-relaxed">{item.auditDigest}</p>
                    
                    <div className="flex items-center justify-between pt-2">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          onApproveKPI(item.id);
                        }}
                        className="py-1 px-3 bg-emerald-700 hover:bg-emerald-600 active:bg-emerald-850 text-white rounded font-mono text-xxs flex items-center justify-center gap-1.5 font-bold transition-colors"
                        id={`btn-approve-${item.id}`}
                      >
                        <ShieldCheck className="h-3.5 w-3.5" />
                        SIGN & COMMIT ESG METRIC
                      </button>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          alert('Metric flagged for operational review queue.');
                        }}
                        className="py-1 px-1.5 bg-canvas-elevated hover:bg-red-950/40 hover:text-red-400 text-gray-400 rounded font-mono text-xxs border border-border-interactive flex items-center justify-center gap-1 transition-all"
                        id={`btn-flag-${item.id}`}
                      >
                        <Crosshair className="h-3.5 w-3.5" />
                        FLAG METRIC
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
```

---

## 7. Executive Dashboard UX Architecture

To align with the needs of executive teams, dashboard pages focus on **strategic indicators, operational risk, and direct EBITDA implications**. The interfaces are clean and focused, avoiding gratuitous charts or cluttered layouts.

```
+---------------------------------------------------------------------------------------------------+
| CFO STRATEGIC LIQUIDITY & CO2 EXPOSURE RUNTIME                                                    |
+---------------------------------------------------------------------------------------------------+
|  [ WIDGET 1: EU ETS LIQUIDITY GAP ]         |  [ WIDGET 2: CARBON EXTRACTION EXPOSURE ]           |
|    - Variance: -$1.42M deficit.             |    - Trendline: Upwards trend.                      |
|    - Exposure Rate: High exposure hazard.   |    - Actionable target check.                       |
|                                             |                                                     |
|  [ WIDGET 3: CLIMATE LEVY RUN TIME ]        |  [ WIDGET 4: CORE EBITDA SHIELD COMPLIANCE ]        |
|    - Current: $242,111 / Year.              |    - Safety Index rating: 98.42% certified.         |
|    - Predicted escalation target.           |    - Audit trail coverage metrics.                  |
+---------------------------------------------------------------------------------------------------+
```

### 7.1 Recharts Implementation Pattern for Executive Visualization
Large-scale ESG analytical trends are rendered with high visual contrast to ensure clarity of information:

```tsx
import React from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

interface ChartProps {
  id: string;
  historicalPayload: Array<{ fiscalQuarter: string; liabilityActuals: number; targetLimit: number }>;
}

export const ExposureCarbonLiabilityChart: React.FC<ChartProps> = ({ id, historicalPayload }) => {
  return (
    <div id={id} className="w-full h-[220px] bg-canvas-surface p-4 border border-border-subtle rounded flex flex-col justify-between">
      <div className="flex items-center justify-between pb-3">
        <span className="font-sans font-bold text-xs uppercase tracking-wider text-gray-400">
          EU ETS CARBON TARIFF EXPOSURE HISTORICALS
        </span>
      </div>
      <div className="flex-1 min-h-0 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={historicalPayload} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#222936" />
            <XAxis 
              dataKey="fiscalQuarter" 
              stroke="#4b5563" 
              fontSize={10} 
              fontFamily="monospace"
              tickLine={false} 
            />
            <YAxis 
              stroke="#4b5563" 
              fontSize={10} 
              fontFamily="monospace"
              tickLine={false} 
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#11141a', borderColor: '#38465d' }}
              labelStyle={{ fontSize: '11px', fontFamily: 'monospace', color: '#9ca3af' }}
            />
            <Line 
              type="monotone" 
              dataKey="liabilityActuals" 
              stroke="#3b82f6" 
              strokeWidth={2}
              dot={false}
            />
            <Line 
              type="monotone" 
              dataKey="targetLimit" 
              stroke="#ef4444" 
              strokeWidth={1}
              strokeDasharray="4 4"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
```

---

## 8. Conversational Copilot UX Design

The platform's Copilot focuses on **transparency and traceability**. It provides clear citations and visual confidence indicators with every response, allowing users to drill down into the underlying audit trail with a single click.

```
+----------------------------------------------------------------------------------------------------+
| CONVERSATIONAL ENTERPRISE COPILOT RUNTIME                                                         |
+----------------------------------------------------------------------------------------------------+
|  User: "Determine scope-1 emission deviations inside Repsol's Madrid branch."                     |
|                                                                                                    |
|  AI Assistant Response:                                                                            |
|  "According to Repsol's Carbon Emissions Report (FY24), scope-1 operational outputs reached      |
|  14,242.11 MTCO2e [Citation Anchor #R-112-9A]. This exceeds safe targets by 4.2%."                 |
|                                                                                                    |
|  +-----------------------------------------------------------------------------------------------+ |
|  | CITATION AUDIT ANCHORS                                                                        | |
|  | - FILE: rep_madrid_cop24.pdf          | SOURCE LINE INDEX: Pag 12, P-3                        | |
|  | - EXTRACTED MATCH CONFIDENCE: 98.42%  | PIPELINE MODEL: gpt-4o (Verified extraction context)  | |
|  +-----------------------------------------------------------------------------------------------+ |
+----------------------------------------------------------------------------------------------------+
```

### 8.1 Grounded Response Rendering Component
```tsx
import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Landmark } from 'lucide-react';

export interface CitationRef {
  refId: string;
  fileName: string;
  confidenceScore: number;
  highlightCoordinates: BoundingBox;
}

interface CopilotMessageProps {
  id: string;
  responseMarkdown: string;
  citationsList: CitationRef[];
  onSelectCitation: (citation: CitationRef) => void;
}

export const CopilotMessage: React.FC<CopilotMessageProps> = ({
  id,
  responseMarkdown,
  citationsList,
  onSelectCitation,
}) => {
  return (
    <div 
      id={id} 
      className="p-4 bg-canvas-surface border border-border-subtle rounded-lg flex flex-col space-y-3"
    >
      {/* Response Header */}
      <div className="flex items-center space-x-2 text-xs">
        <Sparkles className="h-4 w-4 text-brand-primary animate-pulse" />
        <span className="font-sans font-bold uppercase tracking-wider text-gray-200">
          CORPSTAGE AI SYSTEM RESPONSE
        </span>
      </div>

      {/* Answer Content */}
      <p className="font-sans text-xs text-gray-300 leading-relaxed">
        {responseMarkdown}
      </p>

      {/* Citations Panel */}
      {citationsList.length > 0 && (
        <div className="mt-2 border-t border-dashed border-border-subtle pt-3">
          <span className="font-mono text-xxs text-gray-500 uppercase tracking-widest block mb-2">
            STRICT AUDIT EVIDENCE CITATIONS
          </span>
          <div className="grid grid-cols-1 gap-2">
            {citationsList.map((ref) => (
              <div 
                key={ref.refId} 
                onClick={() => onSelectCitation(ref)}
                className="p-2.5 bg-canvas-underlay border border-border-subtle rounded hover:border-brand-primary cursor-pointer transition-colors flex items-center justify-between"
                id={`citation-anchor-${ref.refId}`}
              >
                <div className="flex items-center space-x-3">
                  <Landmark className="h-4 w-4 text-emerald-500" />
                  <div className="flex flex-col">
                    <span className="font-sans text-xxs font-bold text-white uppercase">
                      [{ref.refId}] {ref.fileName}
                    </span>
                    <span className="font-mono text-xxs text-gray-500">
                      CONFIDENCE: {ref.confidenceScore}% (VERIFIED CLOUD RUNTIME)
                    </span>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-gray-600" />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
```

---

## 9. Disclosure & Reporting Workspace

The reporting workspace supports collaborative ESG and financial document compilation, allowing team members to review, verify, and export investor-ready disclosures.

- **Dynamic Collaborative Editor**: Provides inline compliance formatting that automatically flags anomalies or uncited metrics.
- **Interactive Checklist Progression**: Guides users through standard disclosure protocols, ensuring reports meet requirements before final sign-off.
- **Deterministic Presentation Exports**: Formats disclosures into clean, high-precision styles designed for easy printing or digital review.

---

## 10. Operational Investigation Grid Workflow

To support rapid triage, the operational investigation view organizes metrics and anomalies into high-density interactive lists.

* **Audit Trailing Check**:
  Allows auditors to review verification histories, tracking the who, when, and why behind metric approvals.
* **Filter Context Sidebar**:
  Provides drill-down search capabilities across facilities, date ranges, and target compliance classes.
* **Queue Triage Pipeline**:
  Allows compliance managers to assign flagged issues to specific specialists for faster resolution.

---

## 11. Accessibility Architecture & Compliance Roadmap

The platform enforces strict accessibility standards, aiming for **WCAG 2.2 AA Compliance** to ensure usability across enterprise environments:

1. **Explicit Keyboard Traversal Map**:
   All interactive control elements, ledger cards, and active triage selectors specify clear tab order coordinates:
   - `Tab`: Sequential navigation down the ledger.
   - `Space` / `Enter`: Focuses document viewport rendering, matching coordinate highlighting styles.
   - `Esc`: Closes details overlays and clears selected highlights.
2. **Screen Reader Target Identifiers (ARIA-Labels)**:
   All visual icons, metric tags, and charts declare precise semantic labels to maintain clear context.
3. **Contrast Verification Rules**:
   Maintains a minimum **4.5:1 text contrast ratio** across all functional layouts to ensure legibility.

---

## 12. Frontend State Machine Design (Zustand & React Query)

To manage multi-pane coordinate highlights, PDF zooms, and document triage lists efficiently, the workspace uses a structured Zustand storage pattern.

```typescript
// ==========================================
// CANONICAL ZUSTAND WORKSPACE STATE ENGINE
// ==========================================
import { create } from 'zustand';

export interface ClientCoordinateState {
  activeDocumentId: string | null;
  activeKpiId: string | null;
  activeCoordinateRef: BoundingBox | null;
  reviewedKpiIdsList: string[];
  
  setActiveDocument: (docId: string) => void;
  selectKpiExtraction: (kpiId: string, box: BoundingBox) => void;
  commitVerifiedKpiId: (kpiId: string) => void;
  resetWorkspaceState: () => void;
}

export const useWorkspaceStore = create<ClientCoordinateState>((set) => ({
  activeDocumentId: null,
  activeKpiId: null,
  activeCoordinateRef: null,
  reviewedKpiIdsList: [],

  setActiveDocument: (docId) => set({
    activeDocumentId: docId,
    activeKpiId: null,
    activeCoordinateRef: null,
  }),

  selectKpiExtraction: (kpiId, box) => set({
    activeKpiId: kpiId,
    activeCoordinateRef: box,
  }),

  commitVerifiedKpiId: (kpiId) => set((state) => ({
    reviewedKpiIdsList: [...state.reviewedKpiIdsList, kpiId],
    activeKpiId: null,
    activeCoordinateRef: null,
  })),

  resetWorkspaceState: () => set({
    activeDocumentId: null,
    activeKpiId: null,
    activeCoordinateRef: null,
    reviewedKpiIdsList: [],
  }),
}));
```

---

## 13. Frontend Performance Optimization Strategy

To keep complex, data-heavy workspaces responsive, the presentation layer implements dedicated client-side optimizations:

* **Virtualized Core Rendering (`react-window`)**:
  Ensures the interface remains responsive by rendering only visible table rows and ledger cards.
* **Lazy-Buffer PDF Rendering**:
  Splits heavy compliance reports into paginated subsets, prioritizing render processing for the active view range.
* **Debounced State Synchronizations**:
  Debounces state updates from user zoom and pan interactions to avoid unnecessary redraw cycles on complex highlight overlays.

---

## 14. Observability-First Frontend Telemetry

To resolve rendering bottlenecks and track system stability, client-side actions compile and submit performance logs to our monitoring monitors:

```json
{
  "timestamp": "2026-05-28T14:23:48.001Z",
  "client_environment": "production_web_canary",
  "device_class": "Desktop_FHD",
  "user_session_id": "usr_ss_88319_ax928b",
  "performance_metrics": {
    "first_contentful_paint_ms": 280,
    "interactive_readiness_delay_ms": 110,
    "pdf_canvas_lazy_render_cycle_ms": 320,
    "highlight_coordinate_match_latency_ms": 12
  },
  "user_workflow_telemetry": {
    "active_page_module": "SPLIT_SCREEN_AUDITOR_WORKSPACE",
    "clicks_conducted_on_citations_count": 8,
    "metrics_marked_compliance_percentage": 94.12
  }
}
```

---

## 15. Frontend Design System Governance Workflows

The design system remains aligned and accurate through automated parity checks:

* **Automated Design Token Verification**:
  Pre-commit hooks check Tailwind configurations automatically, identifying and flagged unmapped color overrides.
* **Strict Interface Boundary Checks (ESLint rules)**:
  Prunes unused imports and prevents complex component definitions from creeping into shared layout packages.
* **System-Wide Component Scopes**:
  Before releasing component updates, automated visual regression suites test rendering across browsers to verify visual consistency.
