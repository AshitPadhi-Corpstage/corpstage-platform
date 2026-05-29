import React, { useState } from "react";
import { 
  Terminal, 
  Map, 
  Database, 
  Layers, 
  FolderTree, 
  Cloud, 
  Check, 
  Copy, 
  Calendar, 
  HelpCircle,
  Code
} from "lucide-react";

interface BlueprintCenterProps {}

export function BlueprintCenter({}: BlueprintCenterProps) {
  const [activeTab, setActiveTab] = useState("project-architecture");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  const tabs = [
    { id: "project-architecture", name: "1. Project Architecture", icon: Map },
    { id: "folders-frontend", name: "2 & 3. Folder Structures", icon: FolderTree },
    { id: "microservices", name: "4. Microservices", icon: Layers },
    { id: "database-schema", name: "5. Database Schema", icon: Database },
    { id: "api-structure", name: "6. REST Structure", icon: Code },
    { id: "env-docker", name: "7 & 8. DevOps Blueprints", icon: Terminal },
    { id: "azure-cicd", name: "9 & 10. Azure Cloud Deployment", icon: Cloud },
    { id: "mvp-build", name: "15. MVP Build Order", icon: Calendar }
  ];

  return (
    <div className="flex-1 flex overflow-hidden bg-slate-50" id="blueprint-center-panel">
      
      {/* Blueprint Sidebar Selection (Width 220px) */}
      <div className="w-64 bg-slate-100 border-r border-slate-200 flex flex-col pt-4">
        <div className="px-4 pb-3 border-b border-slate-200">
          <span className="text-[10px] font-mono text-slate-400 block uppercase tracking-wider">ARCHITECT CATALOGUE</span>
          <h3 className="text-xs font-bold text-[#0F172A] mt-0.5">CorpStage System Blueprint</h3>
        </div>
        
        <nav className="flex-1 overflow-y-auto px-2 py-3 space-y-1">
          {tabs.map((tab) => {
            const IconComponent = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center space-x-2.5 px-3 py-2 rounded-md text-[11px] font-semibold transition-all ${
                  isActive
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
                }`}
                id={`blueprint-tab-${tab.id}`}
              >
                <IconComponent className="w-3.5 h-3.5" />
                <span className="truncate">{tab.name}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Blueprint Presentation Area */}
      <div className="flex-1 overflow-y-auto bg-white p-6 relative">
        
        {/* Active View Selector */}
        {activeTab === "project-architecture" && (
          <div className="space-y-6">
            <div>
              <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold">SECTION 1</span>
              <h2 className="text-md font-bold text-slate-900 mt-1">Enterprise Project Design Architecture</h2>
              <p className="text-xs text-slate-500 mt-1">
                The Core Platform Architecture combines a synchronized React client layer with double-isolated Python-based FastAPI backends which partition transactional assets using Row-Level Security parameters.
              </p>
            </div>

            {/* Simulated System architecture layout */}
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <h4 className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-3 block">High-Level Event Isolation Flow</h4>
              <div className="grid grid-cols-3 gap-3 text-center text-[10px] font-mono">
                <div className="p-3.5 bg-white border border-slate-200 rounded-lg">
                  <span className="bg-[#1E3E62] text-white px-2 py-0.5 rounded-sm font-bold">CLIENT PORTAL</span>
                  <p className="text-slate-500 mt-2">React 19 / Tailwind SPA handles split-screen verification workloads.</p>
                </div>
                <div className="p-3.5 bg-[#F0F7FF] border border-blue-200 rounded-lg">
                  <span className="bg-blue-600 text-white px-2 py-0.5 rounded-sm font-bold">FASTAPI GATEWAY</span>
                  <p className="text-blue-700 mt-2">Azure API Management brokers token interceptors to isolated clusters.</p>
                </div>
                <div className="p-3.5 bg-[#E6FFFA] border border-teal-200 rounded-lg">
                  <span className="bg-teal-600 text-white px-2 py-0.5 rounded-sm font-bold">RLS COGNITIVE INDEX</span>
                  <p className="text-teal-700 mt-2">Row-Level Security isolates documents, mapping indicators onto EBITDA channels.</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute right-3 top-3">
                <button 
                  onClick={() => handleCopy("arch-txt", `Client Layer (React) <-> APIM <-> FastAPI Microservices <-> pg_vector/Azure AI Search <-> Immutability Blob Storage`)}
                  className="bg-slate-100 hover:bg-slate-200 text-[#0F172A] p-2 rounded-md transition-all text-xs flex items-center space-x-1"
                >
                  {copiedId === "arch-txt" ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                  <span>Copy Sequence</span>
                </button>
              </div>
              <pre className="bg-slate-950 p-4 rounded-xl text-slate-300 text-xs font-mono overflow-x-auto leading-relaxed border border-slate-800">
{`Core Enterprise System Integrity:
+-------------------------------------------------------------+
|               SECURE ENTERPRISE INGRESS GATEWAY              |
|        Azure AD OAuth Integration via Microsoft APIM         |
+-------------------------------------------------------------+
                               |
                               v
+-------------------------+         +-------------------------+
|   COMPLIANCE SCHEDULER   |  (Sync) |  CANONICAL PARSER       |
|   Database Isolation API|<========|  Azure Document Intel   |
+-------------------------+         +-------------------------+
                               |
                               v
+-------------------------------------------------------------+
|         POSTGRESQL ROW-LEVEL ISOLATION SCHEMAS (RLS)        |
+-------------------------------------------------------------+`}
              </pre>
            </div>
          </div>
        )}

        {activeTab === "folders-frontend" && (
          <div className="space-y-6">
            <div>
              <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold">SECTIONS 2 & 3</span>
              <h2 className="text-md font-bold text-slate-900 mt-1">Recommended Directory Folder Structure</h2>
              <p className="text-xs text-slate-500 mt-1">
                Structural layouts built on domain isolation principles, decoupling API routers, models, and workers so groups can commit concurrently.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Frontend side file tree */}
              <div className="relative">
                <div className="absolute right-3 top-3">
                  <button 
                    onClick={() => handleCopy("tree-front", `src/layout/Sidebar.tsx, src/dashboard/OverviewGrid.tsx, src/components/common/Table.tsx`)}
                    className="bg-slate-100 hover:bg-slate-200 text-[#0F172A] p-1.5 rounded-md text-[10px]"
                  >
                    Copy Tree Info
                  </button>
                </div>
                <h4 className="text-[10px] uppercase font-mono tracking-wider font-bold mb-2 text-slate-400">Frontend UI Structure</h4>
                <pre className="bg-slate-950 p-4 rounded-xl text-slate-300 text-xs font-mono overflow-x-auto border border-slate-800">
{`src/
├── main.tsx
├── App.tsx
├── types.ts
├── config/
│   └── authConfig.ts
├── components/
│   ├── common/
│   │   ├── Table.tsx
│   │   └── SearchBar.tsx
│   ├── layout/
│   │   ├── Sidebar.tsx
│   │   └── Header.tsx
│   └── dashboard/
│       ├── EbitdaBridge.tsx
│       └── WorkflowQueue.tsx`}
                </pre>
              </div>

              {/* Backend side file tree */}
              <div>
                <h4 className="text-[10px] uppercase font-mono tracking-wider font-bold mb-2 text-slate-400">Backend FastAPI Structure</h4>
                <pre className="bg-slate-950 p-4 rounded-xl text-slate-300 text-xs font-mono overflow-x-auto border border-slate-800">
{`app/
├── core/
│   ├── config.py
│   └── database.py
├── api/
│   ├── v1/
│   │   ├── auth.py
│   │   ├── metrics.py
│   │   └── copilot.py
├── workers/
│   ├── extractor.py
│   └── embedder.py
└── services/
    ├── azure_client.py
    └── ai_engine.py`}
                </pre>
              </div>
            </div>
          </div>
        )}

        {activeTab === "microservices" && (
          <div className="space-y-6">
            <div>
              <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold">SECTION 4</span>
              <h2 className="text-md font-bold text-slate-900 mt-1">Primary Operational Microservices</h2>
              <p className="text-xs text-slate-500 mt-1">
                By segmenting execution lines into standalone pods, CoreStage scales independently across spikes in document volumes.
              </p>
            </div>

            <div className="space-y-3">
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
                <h4 className="text-xs font-bold text-slate-800">1. Compliance Gatekeeper Service</h4>
                <p className="text-[11px] text-slate-500 mt-1">
                  Handles Entra ID authentication and intercepts mutable requests to write cryptographically immutable system event logs.
                </p>
              </div>
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
                <h4 className="text-xs font-bold text-slate-800">2. Ingestion & Vector RAG Pipeline Worker</h4>
                <p className="text-[11px] text-slate-500 mt-1">
                  Monitors file ingress events inside Azure Storage containers. Triggers deep layout OCR via Azure Document Intelligence, segments pages, computes text embeddings, and indexes them inside Azure Search.
                </p>
              </div>
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
                <h4 className="text-xs font-bold text-slate-800">3. Human-in-the-Loop Ontology engine</h4>
                <p className="text-[11px] text-slate-500 mt-1">
                  Exposes calibration panels to verify extracted parameters, immediately refreshing EBITDA multiplier relationships.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "database-schema" && (
          <div className="space-y-6">
            <div>
              <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold">SECTION 5</span>
              <h2 className="text-md font-bold text-slate-900 mt-1">Relational Database Schemas & Row-Level Security</h2>
              <p className="text-xs text-slate-500 mt-1">
                Ensuring tenant workspace isolation using Postgres RLS, routing every query through current tenant session contexts.
              </p>
            </div>

            <div className="relative">
              <div className="absolute right-3 top-3">
                <button 
                  onClick={() => handleCopy("schema-sql", `ALTER TABLE documents ENABLE ROW LEVEL SECURITY;\nCREATE POLICY isolation ON documents USING (tenant_id = current_setting('app.tenant_id'))`)}
                  className="bg-slate-100 hover:bg-slate-200 text-[#0F172A] p-2 rounded-md transition-all text-xs flex items-center space-x-1"
                >
                  {copiedId === "schema-sql" ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                  <span>Copy SQL Code</span>
                </button>
              </div>
              <pre className="bg-slate-950 p-4 rounded-xl text-slate-300 text-xs font-mono overflow-x-auto leading-relaxed border border-slate-800">
{`-- Relational Postgres Isolation setup
CREATE TABLE tenants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_name VARCHAR(255) NOT NULL,
    ebitda_baseline NUMERIC(15,2) NOT NULL
);

CREATE TABLE esg_metrics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id),
    code VARCHAR(50) NOT NULL,
    metric_value VARCHAR(100) NOT NULL,
    confidence NUMERIC(4,3) NOT NULL
);

-- Row-Level Security parameters
ALTER TABLE esg_metrics ENABLE ROW LEVEL SECURITY;

CREATE POLICY tenant_isolation_policy ON esg_metrics
    FOR ALL
    USING (tenant_id = current_setting('app.current_tenant_uuid')::UUID);`}
              </pre>
            </div>
          </div>
        )}

        {activeTab === "api-structure" && (
          <div className="space-y-6">
            <div>
              <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold">SECTION 6</span>
              <h2 className="text-md font-bold text-slate-900 mt-1">REST API-First Gateway Routes</h2>
              <p className="text-xs text-slate-500 mt-1">
                The core platform exposes prefix endpoints for smooth multi-tenant UI synchronization.
              </p>
            </div>

            <pre className="bg-slate-950 p-4 rounded-xl text-slate-300 text-xs font-mono overflow-x-auto leading-relaxed border border-slate-800">
{`GET   /api/v1/tenant             # Returns isolation sector base metadata
GET   /api/v1/documents          # List ingested files queue
POST  /api/v1/documents/upload   # Requests pre-signed Blob upload URI with hash checks
POST  /api/v1/documents/{id}/ocr # Trigger background layout OCR processing
GET   /api/v1/metrics            # Fetch canonical verified ESG indicators
PATCH /api/v1/metrics/{id}       # Auditor manual calibration & HITL verification
GET   /api/v1/ebitda/links       # Computes live margins offsets savings`}
            </pre>
          </div>
        )}

        {activeTab === "env-docker" && (
          <div className="space-y-6">
            <div>
              <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold">SECTIONS 7 & 8</span>
              <h2 className="text-md font-bold text-slate-900 mt-1">DevOps Variable and Multi-Stage Container Blueprints</h2>
              <p className="text-xs text-slate-500 mt-1">
                Isolating environment configurations from underlying logic using secure Azure Vault strings and multi-stage container runtimes.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1 font-bold">FastAPI Container multi-stage build</h4>
                <pre className="bg-slate-950 p-4 rounded-xl text-slate-300 text-xs font-mono overflow-x-auto border border-slate-800">
{`FROM python:3.11-slim as builder
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir --user -r requirements.txt

FROM python:3.11-slim as runner
WORKDIR /app
COPY --from=builder /root/.local /root/.local
COPY . .
ENV PATH=/root/.local/bin:$PATH
EXPOSE 8000
USER 10001
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]`}
                </pre>
              </div>
            </div>
          </div>
        )}

        {activeTab === "azure-cicd" && (
          <div className="space-y-6">
            <div>
              <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold">SECTIONS 9-14</span>
              <h2 className="text-md font-bold text-slate-900 mt-1">Azure Deployment Topology & CI/CD Pipelines</h2>
              <p className="text-xs text-slate-500 mt-1">
                CI/CD workflows audit the repository files on pull-request events, compile assets into Azure Container Registry, and trigger AKS cluster rolling updates.
              </p>
            </div>

            <div className="border border-slate-200 p-4 rounded-lg bg-slate-50 space-y-3 text-xs">
              <div className="flex items-start space-x-2">
                <span className="bg-blue-600 text-white font-mono px-1.5 py-0.5 rounded-sm text-[10px] font-bold mt-0.5">VNET</span>
                <div>
                  <h4 className="font-bold text-slate-800">Private Endpoint Links</h4>
                  <p className="text-slate-500 mt-0.5">Locks down Cosmos database instance access to AKS clusters exclusively, refusing public request ranges.</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <span className="bg-teal-600 text-white font-mono px-1.5 py-0.5 rounded-sm text-[10px] font-bold mt-0.5">WORM</span>
                <div>
                  <h4 className="font-bold text-slate-800">Immutable Storage Retention policies</h4>
                  <p className="text-slate-500 mt-0.5">Satisfies strict financial auditing rules. Ensures uploaded supporting materials cannot be modified during active timelines.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "mvp-build" && (
          <div className="space-y-6">
            <div>
              <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold">SECTION 15</span>
              <h2 className="text-md font-bold text-slate-900 mt-1">MVP Implementation Order</h2>
              <p className="text-xs text-slate-500 mt-1">
                Decomposing development into milestones to build foundational compliance and trust before adding generative AI elements.
              </p>
            </div>

            <div className="relative border-l-2 border-slate-200 ml-4 pl-6 space-y-6 text-xs shadow-xs p-4 rounded-lg bg-slate-50">
              <div className="relative">
                <div className="absolute -left-[31px] bg-slate-900 text-white w-4 h-4 rounded-full flex items-center justify-center font-mono text-[9px]">1</div>
                <h4 className="font-bold text-slate-800">Weeks 1-2: Multi-Tenant Compliance Foundations</h4>
                <p className="text-slate-500 mt-0.5">Enable Postgres RLS rules, build tenant database models, and map base corporate EBITDA parameters.</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[31px] bg-slate-900 text-white w-4 h-4 rounded-full flex items-center justify-center font-mono text-[9px]">2</div>
                <h4 className="font-bold text-slate-800">Weeks 3-4: Onboarding File OCR Pipeline</h4>
                <p className="text-slate-500 mt-0.5">Implement pre-signed secure asset Upload controllers and map layout OCR parsers.</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[31px] bg-slate-900 text-white w-4 h-4 rounded-full flex items-center justify-center font-mono text-[9px]">3</div>
                <h4 className="font-bold text-slate-800">Weeks 5-6: ESG-to-EBITDA Ontology Mapping</h4>
                <p className="text-slate-500 mt-0.5">Establish calculation mappings linking carbon emissions adjustments or risk profiles to OpEx factors.</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[31px] bg-slate-300 text-slate-700 w-4 h-4 rounded-full flex items-center justify-center font-mono text-[9px]">4</div>
                <h4 className="font-bold text-slate-800">Weeks 7-8: Human-in-the-Loop Interaction Consolidation</h4>
                <p className="text-slate-500 mt-0.5">Deploy split-screen layout workspaces containing manual calibration terminal inputs, logging events live.</p>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
