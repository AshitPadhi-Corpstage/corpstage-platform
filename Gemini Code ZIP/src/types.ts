/**
 * CorpStage Intelligence Platform - Canonical Shared TypeScript Types
 */

export interface AuditEvidence {
  id: string;
  sourceDocId: string;
  documentName: string;
  pageReference: string;
  sectionTitle: string;
  quoteSnippet: string;
  hashVerified: string; // SHA-256 for audit traceability
  extractedAt: string;
  verifierUser?: string;
}

export interface EsgMetric {
  id: string;
  name: string;
  code: string; // Canonical ontology code (e.g., CSRD-1.2, Grizzly-Scope-2)
  category: "Environmental" | "Social" | "Governance";
  extractedValue: number | string;
  unit: string;
  confidence: number; // 0.0 - 1.0
  status: "extracted" | "verified" | "flagged";
  evidenceRefs: AuditEvidence[];
}

export interface EbitdaLink {
  id: string;
  metricCode: string; // Links back to EsgMetric.code
  impactName: string;
  driverType: "Revenue Expansion" | "OpEx Reduction" | "Capital Efficiency" | "Risk Mitigation";
  ebitdaImpactUSD: number;
  multiplierFormula: string;
  confidenceScore: number; // 0.0 - 1.0
  annualizedValue: number;
  linkedKpis: string[];
}

export interface DocumentOnboarding {
  id: string;
  name: string;
  fileSizeKb: number;
  uploadedAt: string;
  uploader: string;
  status: "processing" | "needs_review" | "approved" | "rejected";
  primaryFramework: "CSRD" | "SFDR" | "GRI" | "IFRS S1/S2" | "SEC Rules";
  metricsExtracted: number;
  confidenceAvg: number;
  pages: number;
  sha256: string;
}

export interface CorpStageTenant {
  tenantId: string;
  companyName: string;
  sector: string;
  geography: string;
  reportingYear: number;
  ebitdaBaseUSD: number;
  currency: string;
}

export interface CopilotMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: string;
  suggestedPrompts?: string[];
  referenceMetrics?: string[];
  referenceDocs?: string[];
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  userId: string;
  userRole: string;
  action: string;
  recordType: string;
  recordId: string;
  details: string;
  ipAddress: string;
}
