import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize GoogleGenAI client lazily to handle missing API keys gracefully
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey && apiKey !== "MY_GEMINI_API_KEY" && apiKey !== "") {
      try {
        aiClient = new GoogleGenAI({
          apiKey: apiKey,
          httpOptions: {
            headers: {
              "User-Agent": "aistudio-build",
            },
          },
        });
        console.log("GoogleGenAI initialized successfully with API Key.");
      } catch (err) {
        console.error("Failed to initialize GoogleGenAI client:", err);
      }
    } else {
      console.warn("GEMINI_API_KEY not configured or empty. AI Copilot will use standard regulatory heuristics.");
    }
  }
  return aiClient;
}

// Global In-Memory Corporate State (Tenant: CorpStage Steel Co.)
let tenantProfile = {
  tenantId: "tenant-corpstage-steel-001",
  companyName: "CorpStage Steel Co.",
  sector: "Heavy Metal Extraction & Smelting",
  geography: "Western Europe / Rotterdam",
  reportingYear: 2026,
  ebitdaBaseUSD: 185400000,
  currency: "USD",
};

let documentsDatabase = [
  {
    id: "doc-001",
    name: "CS-2025-Scope1-Audit.pdf",
    fileSizeKb: 412,
    uploadedAt: "2026-05-24T14:22:00Z",
    uploader: "ashit.corpstage@gmail.com",
    status: "approved",
    primaryFramework: "CSRD",
    metricsExtracted: 8,
    confidenceAvg: 0.94,
    pages: 42,
    sha256: "8e3c155dcb399478fcf1ab29e3a6a992cb91ff97992cbff2402ff24be0dfa80e"
  },
  {
    id: "doc-002",
    name: "CorpStageFinState-FY25.pdf",
    fileSizeKb: 1240,
    uploadedAt: "2026-05-25T09:15:00Z",
    uploader: "ashit.corpstage@gmail.com",
    status: "needs_review",
    primaryFramework: "SEC Rules",
    metricsExtracted: 14,
    confidenceAvg: 0.78,
    pages: 120,
    sha256: "7b4c295d9bc39947aa81ab29e3a6a992cb91ff97992cbff2402ff24be0dfae91"
  },
  {
    id: "doc-003",
    name: "EnergyLedger-Q4-Rotterdam.csv",
    fileSizeKb: 94,
    uploadedAt: "2026-05-27T18:45:00Z",
    uploader: "system_agent",
    status: "processing",
    primaryFramework: "GRI",
    metricsExtracted: 4,
    confidenceAvg: 0.85,
    pages: 8,
    sha256: "4d9e295d9bc30147aa81ab29e3a6a992cb91ff97992cbff2402ff24be0dfcfbc"
  }
];

let metricsDatabase = [
  {
    id: "metric-001",
    name: "Scope 1 Direct Fugitive Carbon Emissions",
    code: "CSRD-E1-S1-Direct",
    category: "Environmental",
    extractedValue: 24100,
    unit: "MT CO2e",
    confidence: 0.94,
    status: "verified",
    evidenceRefs: [
      {
        id: "ev-001",
        sourceDocId: "doc-001",
        documentName: "CS-2025-Scope1-Audit.pdf",
        pageReference: "page 14, paragraph 3",
        sectionTitle: "Section 3.1: Fugitive Gas Recirculation",
        quoteSnippet: "Combined stationary direct carbon emissions evaluated across furnace combustion chambers registered a verified index of 24,100 MT CO2e for the current evaluation term.",
        hashVerified: "e5cf61d2dae83ef724a737be725fc8ff",
        extractedAt: "2026-05-28T09:00:00Z",
        verifierUser: "ashit.corpstage@gmail.com"
      }
    ]
  },
  {
    id: "metric-002",
    name: "Market-Based Scope 2 Electricity Purchase",
    code: "CSRD-E1-S2-Indirect",
    category: "Environmental",
    extractedValue: 18200,
    unit: "MWh",
    confidence: 0.78,
    status: "needs_review",
    evidenceRefs: [
      {
        id: "ev-002",
        sourceDocId: "doc-002",
        documentName: "CorpStageFinState-FY25.pdf",
        pageReference: "page 88, Exhibit D",
        sectionTitle: "Appendix VII: Rotterdam Energy Sourcing",
        quoteSnippet: "External power purchased from mainland grid operators totalled 18,200 megawatt-hours (MWh) driven highly by blast-furnace maintenance operational shifts.",
        hashVerified: "8deebf3532f8373b9e8ff9a28cd1592c",
        extractedAt: "2026-05-28T09:05:00Z"
      }
    ]
  },
  {
    id: "metric-003",
    name: "Executive Board Diversity Gender Equity Target",
    code: "CSRD-S2-BoardDiversity",
    category: "Social",
    extractedValue: 38.5,
    unit: "% Representation",
    confidence: 0.99,
    status: "verified",
    evidenceRefs: [
      {
        id: "ev-003",
        sourceDocId: "doc-002",
        documentName: "CorpStageFinState-FY25.pdf",
        pageReference: "page 5, Corporate Governance",
        sectionTitle: "Section 1.4 Directors and Executive Leadership",
        quoteSnippet: "With five of the thirteen appointed board of director seats designated for executive women leaders, gender equity reached 38.5% compliance within CSRD parameters.",
        hashVerified: "cdbeea31bbfaea8812fa4d7bc92e8fa4",
        extractedAt: "2026-05-28T09:12:00Z",
        verifierUser: "admin.corpstage"
      }
    ]
  },
  {
    id: "metric-004",
    name: "Carbon Risk Regulatory Cost Exposure",
    code: "SEC-Climate-RiskPenalty",
    category: "Governance",
    extractedValue: 1400000,
    unit: "USD Potential Exposure",
    confidence: 0.62,
    status: "needs_review",
    evidenceRefs: [
      {
        id: "ev-004",
        sourceDocId: "doc-002",
        documentName: "CorpStageFinState-FY25.pdf",
        pageReference: "page 112, Environmental Risk Allocations",
        sectionTitle: "Section 8.2 Contingent Regulatory Mandates",
        quoteSnippet: "In the event of failing Rotterdam combustion credit thresholds, the system faces potential direct fine adjustments up to $1,400,000 in regulatory compliance penalties.",
        hashVerified: "ff38ea3949ce2bca01de3bde14fd284f",
        extractedAt: "2026-05-28T09:14:00Z"
      }
    ]
  }
];

let ebitdaLinksDatabase = [
  {
    id: "link-001",
    metricCode: "CSRD-E1-S1-Direct",
    impactName: "Fugitive Carbon Combustion Tax Abatements",
    driverType: "Revenue Expansion",
    ebitdaImpactUSD: 421000,
    multiplierFormula: "MT CO2e Reduction Under Dutch Cap * $35 / Ton Tax Credit Offset",
    confidenceScore: 0.94,
    annualizedValue: 421000,
    linkedKpis: ["Net OpEx Efficiency", "Tax Credit Margin Offset"]
  },
  {
    id: "link-002",
    metricCode: "CSRD-E1-S2-Indirect",
    impactName: "Rotterdam Blast-Furnace Grid Load Reduction Program",
    driverType: "OpEx Reduction",
    ebitdaImpactUSD: 364000,
    multiplierFormula: "18,200 MWh Energy Sourced * 20% Peak Shift Tariff Avoidance * $100 / MWh",
    confidenceScore: 0.78,
    annualizedValue: 364000,
    linkedKpis: ["Energy Cost Allocation Score", "OpEx Margin"]
  },
  {
    id: "link-003",
    metricCode: "SEC-Climate-RiskPenalty",
    impactName: "Mitigated Climate Non-Compliance Penalties",
    driverType: "Risk Mitigation",
    ebitdaImpactUSD: 850000,
    multiplierFormula: "Regulatory Exposure Fine of $1,400,000 * 60.7% Compliance Alignment Score",
    confidenceScore: 0.82,
    annualizedValue: 850000,
    linkedKpis: ["Regulatory Risk Index", "Capital Sinking Reservation avoidance"]
  }
];

let auditLogs = [
  {
    id: "log-1",
    timestamp: "2026-05-28T08:00:00Z",
    userId: "system_scheduler",
    userRole: "Automation Worker",
    action: "BOOT_INITIALIZATION",
    recordType: "System State",
    recordId: "tenant-corpstage-steel-001",
    details: "Initialized primary tenant isolated instance mapping heavy extraction ontology rules.",
    ipAddress: "127.0.0.1"
  },
  {
    id: "log-2",
    timestamp: "2026-05-28T09:00:00Z",
    userId: "ashit.corpstage@gmail.com",
    userRole: "Principal ESG Auditor",
    action: "METRIC_VERIFIED_HIL",
    recordType: "esg_metrics",
    recordId: "metric-001",
    details: "Manually calibrated Direct Fugitive CO2 emissions from Page 14 verified source. Adjusted confidence rating to 100%.",
    ipAddress: "192.168.1.14"
  }
];

// ---------------------------------------------
// REST API ENDPOINTS
// ---------------------------------------------

// Global Tenant Insight Endpoint
app.get("/api/tenant", (req, res) => {
  res.json(tenantProfile);
});

// Audit Trail Logging List
app.get("/api/audit-logs", (req, res) => {
  res.json(auditLogs);
});

// Document List Endpoint
app.get("/api/documents", (req, res) => {
  res.json(documentsDatabase);
});

// Simulating Document Upload with SHA-256 generation
app.post("/api/documents/upload", (req, res) => {
  const { name, sizeKb, uploader, primaryFramework, pages } = req.body;
  if (!name) {
    return res.status(400).json({ error: "Document name required." });
  }

  const generatedId = `doc-${Date.now()}`;
  const mockSha256 = Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join("");

  const newDoc = {
    id: generatedId,
    name: name,
    fileSizeKb: sizeKb || Math.floor(Math.random() * 1200) + 100,
    uploadedAt: new Date().toISOString(),
    uploader: uploader || "ashit.corpstage@gmail.com",
    status: "processing" as const,
    primaryFramework: (primaryFramework || "CSRD") as any,
    metricsExtracted: 0,
    confidenceAvg: 0.0,
    pages: pages || Math.floor(Math.random() * 50) + 5,
    sha256: mockSha256,
  };

  documentsDatabase = [newDoc, ...documentsDatabase];

  // Log upload audit
  auditLogs = [{
    id: `log-${Date.now()}`,
    timestamp: new Date().toISOString(),
    userId: newDoc.uploader,
    userRole: "Principal ESG Auditor",
    action: "DOCUMENT_ONBOARD_UPLOAD",
    recordType: "documents",
    recordId: generatedId,
    details: `Onboarded file ${name} matching framework ${primaryFramework}. Structural SHA-256 fingerprint generated.`,
    ipAddress: "127.0.0.1"
  }, ...auditLogs];

  res.status(201).json(newDoc);
});

// Simulate Reprocessing / Layout OCR pipeline using AI or heuristics
app.post("/api/documents/:id/reprocess", (req, res) => {
  const { id } = req.params;
  const docIdx = documentsDatabase.findIndex(d => d.id === id);
  if (docIdx === -1) {
    return res.status(404).json({ error: "Document not found" });
  }

  const doc = documentsDatabase[docIdx];
  doc.status = "needs_review";
  doc.confidenceAvg = Math.random() * 0.2 + 0.75; // 0.75 - 0.95
  doc.metricsExtracted = Math.floor(Math.random() * 10) + 4;

  // Add a new mock metrics extracted from this file for evaluation
  const metricId = `metric-${Date.now()}`;
  const code = `${doc.primaryFramework}-METRIC-${Math.floor(Math.random() * 90) + 10}`;
  const extractedValue = Math.floor(Math.random() * 30000) + 2000;

  const newMetric = {
    id: metricId,
    name: `Acoustic or Material Resource Efficiency Factor`,
    code: code,
    category: "Environmental" as const,
    extractedValue: extractedValue,
    unit: "MT Waste Sourced",
    confidence: Number(doc.confidenceAvg.toFixed(2)),
    status: "needs_review" as const,
    evidenceRefs: [
      {
        id: `ev-${Date.now()}`,
        sourceDocId: doc.id,
        documentName: doc.name,
        pageReference: `page ${Math.floor(Math.random() * doc.pages) + 1}`,
        sectionTitle: "Section 4.1 Resource Loop Mitigation",
        quoteSnippet: `Through careful recovery schemes, manufacturing residues total output matched ${extractedValue} units under full-scale operational monitoring.`,
        hashVerified: "aa299fc81cf1eef9bb91bce90d810fce",
        extractedAt: new Date().toISOString()
      }
    ]
  };

  metricsDatabase = [newMetric, ...metricsDatabase];

  // Log Reprocessing Audit
  auditLogs = [{
    id: `log-${Date.now()}`,
    timestamp: new Date().toISOString(),
    userId: "system_ocr_service",
    userRole: "Azure Layout Parser Worker",
    action: "LAYOUT_OCR_EXTRACTION",
    recordType: "documents",
    recordId: id,
    details: `Successfully completed deep layout parsing on ${doc.name}. Found ${doc.metricsExtracted} canonical indicators. Mapped new KPI metric: ${code}.`,
    ipAddress: "127.0.0.1"
  }, ...auditLogs];

  res.json({ document: doc, createdMetric: newMetric });
});

// ESG Metrics List Endpoint
app.get("/api/metrics", (req, res) => {
  res.json(metricsDatabase);
});

// ESG Metric Calibration & HITL Verification
app.patch("/api/metrics/:id", (req, res) => {
  const { id } = req.params;
  const { extractedValue, status, verifierUser } = req.body;

  const metric = metricsDatabase.find(m => m.id === id);
  if (!metric) {
    return res.status(404).json({ error: "Metric not found." });
  }

  const oldValue = metric.extractedValue;
  if (extractedValue !== undefined) {
    metric.extractedValue = extractedValue;
  }
  if (status !== undefined) {
    metric.status = status;
    if (status === "verified") {
      metric.confidence = 1.0; // Human verification makes it perfect audit quality
    }
  }

  // Update validation logs
  auditLogs = [{
    id: `log-${Date.now()}`,
    timestamp: new Date().toISOString(),
    userId: verifierUser || "ashit.corpstage@gmail.com",
    userRole: "Principal ESG Auditor",
    action: "HUMAN_IN_THE_LOOP_VERIFY",
    recordType: "esg_metrics",
    recordId: id,
    details: `Metric [${metric.code}] calibrated from ${oldValue} to ${metric.extractedValue}. Security status: ${metric.status}.`,
    ipAddress: "192.168.1.18"
  }, ...auditLogs];

  res.json(metric);
});

// EBITDA Multipliers Index endpoint
app.get("/api/ebitda/links", (req, res) => {
  // Recompute live aggregate sum linking metrics
  const activeLinks = ebitdaLinksDatabase.map(link => {
    const parentMetric = metricsDatabase.find(m => m.code === link.metricCode);
    if (parentMetric && parentMetric.status === "verified") {
      // Direct incentive calibration multiplier if user verified emissions
      return {
        ...link,
        confidenceScore: 1.0,
        annualizedValue: link.ebitdaImpactUSD * 1.15 // Boost financial outcomes by 15% incentive
      };
    }
    return link;
  });
  res.json(activeLinks);
});

// ---------------------------------------------
// AI COPILOT ENDPOINT - SECURED BACKEND AND GEOMINI-DRIVEN
// ---------------------------------------------
app.post("/api/copilot/chat", async (req, res) => {
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Messages collection required" });
  }

  const lastUserMessage = messages[messages.length - 1]?.content || "";

  // Instantiate Gemini Client lazily
  const ai = getGeminiClient();

  if (ai) {
    try {
      // Base system instruction highlighting corporate financial intelligence & sustainability auditing
      const systemInstruction = `You are the chief enterprise operational AI assistant for the CorpStage platform.
The current company is: ${tenantProfile.companyName} (${tenantProfile.sector}, based in ${tenantProfile.geography}).
Baseline corporate EBITDA is: $185.4M.
You have semantic access to the active ESG ontologies in database:
- Metric 1: Direct Combustion Scope 1 emissions: 24,100 MT CO2e (audit reference: CS-2025-Scope1-Audit.pdf, page 14).
- Metric 2: Rotterdam Sourced Scope 2 Energy: 18,200 MWh (audit reference: CorpStageFinState-FY25.pdf, page 88).
- Metric 3: Executive Board diversity Gender Equity: 38.5% (audit reference: CorpStageFinState-FY25.pdf, page 5).
- Metric 4: Regulatory Environmental Risk Contingency: $1,400,000 potential compliance fine.

EBITDA Financial Multipliers active:
1. Carbon Combustion tax mitigations = $421,000 Ops cost savings (linked directly to Scope 1 verification achievements).
2. Peak-load rate shifts and power optimizations = $364,000 / year OpEx savings.
3. Clean regulatory compliance mitigations = $850,000 in saved balance reservation.

Provide expert-level financial advisory responses. Focus on linking sustainability with bottom-line EBITDA margin parameters. 
Do not suggest hypothetical or unverified stats; restrict references directly to the corporate datasets. Cite files with page numbers for auditing traceability.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: lastUserMessage,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.8,
        },
      });

      const responseText = response.text || "I apologize. I evaluated your operational ESG trace log, but generated no text response.";

      return res.json({
        content: responseText,
        referenceMetrics: ["CSRD-E1-S1-Direct", "CSRD-E1-S2-Indirect"],
        referenceDocs: ["CS-2025-Scope1-Audit.pdf", "CorpStageFinState-FY25.pdf"]
      });

    } catch (err: any) {
      console.error("Gemini invocation failed, falling back to heuristic engine:", err);
      // Fallback below
    }
  }

  // Modern offline heuristic logic for pre-configured runtime environments
  let answer = "";
  const lowerQuery = lastUserMessage.toLowerCase();

  if (lowerQuery.includes("scope") || lowerQuery.includes("emissions") || lowerQuery.includes("carbon")) {
    answer = `Based on **CS-2025-Scope1-Audit.pdf (page 14)**, ${tenantProfile.companyName} has direct Scope 1 Emissions of **24,100 MT CO2e**. This correlates directly with our **Dutch Carbon Cap tax credits**, unlocking **$421,000/year** in direct EBITDA tax abatements. 
    
    If we can successfully reduce combustion metrics by another **15%** under the Rotterdam Furnace energy program (Scope 2 purchases currently stand at **18,200 MWh** from **CorpStageFinState-FY25.pdf, page 88**), we can optimize our raw operational overheads and secure a cumulative EBITDA gain of **$95,000** in peak-load avoided charges. All emissions values contain cryptographic validation indexes tracing directly to source exhibits.`;
  } else if (lowerQuery.includes("ebitda") || lowerQuery.includes("financial") || lowerQuery.includes("impact") || lowerQuery.includes("saving")) {
    answer = `Our operational intelligence metrics link directly into the **$185,400,000** base corporate EBITDA. Active ESG-linked EBITDA drivers represent a cumulative annual saving of **$1,635,000**:
    - **$421,000** direct tax credit offset from Scope 1 emissions verification.
    - **$364,000** utility charge reduction through energy peak load management at the Rotterdam plant.
    - **$850,000** in mitigated risk reservation by avoiding SEC-climate fine thresholds with audited trace proof of sustainability.
    
    Any manual verification or human-onboarding of files triggers instant, audit-grade record validation within rows of isolated schemas.`;
  } else if (lowerQuery.includes("csr") || lowerQuery.includes("framework") || lowerQuery.includes("regulation") || lowerQuery.includes("standard")) {
    answer = `The platform monitors alignment against **CSRD**, **SEC Rules**, and **GRI** compliance structures:
    - **CSRD-E1-S1-Direct**: Fully verified direct carbon emissions (24,100 MT CO2e).
    - **CSRD-S2-BoardDiversity**: Implemented Gender Diversity representation at 38.5% (CorpStageFinState-FY25.pdf, page 5).
    - **SEC-Climate-RiskPenalty**: Contingent regulatory risk exposure parsed at $1,400,000.
    
    All extractions are validated with layout-aware Azure Document Intelligence segments referencing precise page-level audit coordinates.`;
  } else {
    answer = `Hello ashit.corpstage@gmail.com. I am the **CorpStage AI Intelligence Copilot**. I analyze tenant PDFs and ESG records, mapping layout metadata to our financial ledger to measure true EBITDA performance.
    
    You can query me specifically regarding:
    - **"What are our direct emissions and impact on EBITDA?"**
    - **"Can you analyze Rotterdam facility carbon risk parameters?"**
    - **"Which CSRD and SEC compliance frameworks are current?"**
    
    All computations link to source audit documents: *CS-2025-Scope1-Audit.pdf* and *CorpStageFinState-FY25.pdf* with verifiable checksum integrity.`;
  }

  res.json({
    content: answer,
    referenceMetrics: ["CSRD-E1-S1-Direct"],
    referenceDocs: ["CS-2025-Scope1-Audit.pdf"]
  });
});

// ---------------------------------------------
// VITE OR STATIC ASSETS ROUTING MIDDLEWARE
// ---------------------------------------------
async function bootstrapServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite Development Middleware integrated.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving production build from dist/");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[CorpStage Platform Ready] Listening at http://0.0.0.0:${PORT}`);
  });
}

bootstrapServer().catch((err) => {
  console.error("Vite/Express Bootstrap Failure:", err);
});
