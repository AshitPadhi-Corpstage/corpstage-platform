import React, { useState } from "react";
import { 
  FileText, 
  Upload, 
  RefreshCw, 
  Search, 
  Activity, 
  CheckCircle2, 
  Compass, 
  AlertCircle, 
  Edit, 
  CornerDownRight,
  Fingerprint
} from "lucide-react";
import { DocumentOnboarding, EsgMetric } from "../types";

interface SplitScreenAuditProps {
  documents: DocumentOnboarding[];
  metrics: EsgMetric[];
  selectedMetric: EsgMetric | null;
  setSelectedMetric: (metric: EsgMetric | null) => void;
  onUploadDocument: (name: string, framework: string, pages: number) => Promise<void>;
  onReprocessDocument: (id: string) => Promise<void>;
  onVerifyMetric: (id: string, calibratedValue: number) => Promise<void>;
}

export function SplitScreenAudit({
  documents,
  metrics,
  selectedMetric,
  setSelectedMetric,
  onUploadDocument,
  onReprocessDocument,
  onVerifyMetric,
}: SplitScreenAuditProps) {
  // Local Upload State Form
  const [newDocName, setNewDocName] = useState("");
  const [newDocFramework, setNewDocFramework] = useState("CSRD");
  const [newDocPages, setNewDocPages] = useState(15);
  const [isUploading, setIsUploading] = useState(false);

  // Calibration Form Input
  const [calibratedValue, setCalibratedValue] = useState<string>("");

  React.useEffect(() => {
    if (selectedMetric) {
      setCalibratedValue(String(selectedMetric.extractedValue));
    }
  }, [selectedMetric]);

  // Selected Document Filter
  const [selectedDocId, setSelectedDocId] = useState<string>("doc-001");

  const filteredMetrics = React.useMemo(() => {
    return metrics.filter(m => m.evidenceRefs.some(ev => ev.sourceDocId === selectedDocId));
  }, [metrics, selectedDocId]);

  const activeDocument = React.useMemo(() => {
    return documents.find(d => d.id === selectedDocId) || null;
  }, [documents, selectedDocId]);

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDocName) return;
    setIsUploading(true);
    await onUploadDocument(newDocName, newDocFramework, Number(newDocPages));
    setNewDocName("");
    setIsUploading(false);
  };

  const handleVerifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMetric || calibratedValue === "") return;
    const num = Number(calibratedValue);
    if (isNaN(num)) return;
    await onVerifyMetric(selectedMetric.id, num);
  };

  return (
    <div className="flex-1 flex overflow-hidden bg-slate-100" id="splitscreen-audit-workspace">
      {/* LEFT COLUMN: Onboarded Files & Grid Tables (Width 45%) */}
      <div className="w-[45%] border-r border-slate-200 flex flex-col bg-white">
        
        {/* Workspace Title bar */}
        <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">INPUT SOURCE LAYER</span>
            <h3 className="text-xs font-bold text-slate-800">Tenant Document Ingestion Queue</h3>
          </div>
          <span className="text-[10px] bg-slate-950 text-white font-mono px-2 py-0.5 rounded-xs">
            {documents.length} Files Loaded
          </span>
        </div>

        {/* Upload Control Block */}
        <div className="p-4 border-b border-slate-200 bg-slate-50/50">
          <form onSubmit={handleUploadSubmit} className="space-y-3">
            <h4 className="text-[11px] font-bold text-slate-700 uppercase tracking-wide">Onboard Corporate File</h4>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="e.g. RotterdamCorpEmission-2025.pdf"
                value={newDocName}
                onChange={(e) => setNewDocName(e.target.value)}
                className="col-span-2 text-xs p-2 border border-slate-200 rounded-md focus:outline-none focus:border-blue-500 font-medium"
                id="doc-upload-name"
                required
              />
              <div>
                <label className="text-[9px] font-mono text-slate-400 block mb-0.5">Framework</label>
                <select
                  value={newDocFramework}
                  onChange={(e) => setNewDocFramework(e.target.value)}
                  className="w-full text-xs p-1.5 border border-slate-200 rounded-md focus:outline-none"
                >
                  <option value="CSRD">CSRD Directive</option>
                  <option value="SFDR">SFDR PAI</option>
                  <option value="GRI">GRI Index</option>
                  <option value="SEC Rules">SEC Climate Rule</option>
                </select>
              </div>
              <div>
                <label className="text-[9px] font-mono text-slate-400 block mb-0.5">Page Range</label>
                <input
                  type="number"
                  min={1}
                  value={newDocPages}
                  onChange={(e) => setNewDocPages(Number(e.target.value))}
                  className="w-full text-xs p-1.5 border border-slate-200 rounded-md focus:outline-none"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={isUploading || !newDocName}
              className="w-full bg-[#1E3E62] hover:bg-[#153456] transition-colors text-white text-xs font-bold p-2.5 rounded-md flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
              id="btn-upload-submit"
            >
              <Upload className="w-4 h-4" />
              <span>{isUploading ? "Streaming to Blob..." : "Ingest & Calibrate Document"}</span>
            </button>
          </form>
        </div>

        {/* Files Pipeline List container */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
          {documents.map((doc) => {
            const isSelected = selectedDocId === doc.id;
            return (
              <div
                key={doc.id}
                onClick={() => {
                  setSelectedDocId(doc.id);
                  const related = metrics.find(m => m.evidenceRefs.some(ev => ev.sourceDocId === doc.id));
                  if (related) {
                    setSelectedMetric(related);
                  } else {
                    setSelectedMetric(null);
                  }
                }}
                className={`p-3.5 rounded-lg border cursor-pointer transition-all ${
                  isSelected 
                    ? "bg-slate-50 border-blue-500 ring-1 ring-blue-500/20" 
                    : "bg-white border-slate-200 hover:border-slate-300"
                }`}
              >
                <div className="flex justify-between items-start">
                  <div className="flex items-start space-x-2.5">
                    <div className={`p-2 rounded-lg mt-0.5 ${isSelected ? "bg-blue-100 text-blue-700" : "bg-slate-100 text-slate-500"}`}>
                      <FileText className="w-4 h-4" />
                    </div>
                    <div className="w-[85%]">
                      <h4 className="text-xs font-bold text-slate-900 truncate">{doc.name}</h4>
                      <p className="text-[10px] text-slate-400 font-mono mt-0.5">
                        {doc.fileSizeKb} KB • {doc.pages} pages • upload: {doc.uploader}
                      </p>
                    </div>
                  </div>
                  <span className={`text-[9px] font-mono border rounded-sm px-1.5 py-0.5 whitespace-nowrap ${
                    doc.primaryFramework === "CSRD" 
                      ? "bg-teal-50 text-teal-700 border-teal-100" 
                      : "bg-indigo-50 text-indigo-700 border-indigo-100"
                  }`}>
                    {doc.primaryFramework}
                  </span>
                </div>

                {/* Status Indicator Bar */}
                <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5">
                  <div className="flex items-center space-x-1.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${
                      doc.status === "approved"
                        ? "bg-emerald-500"
                        : doc.status === "processing"
                        ? "bg-amber-500 animate-pulse"
                        : "bg-blue-500"
                    }`}></span>
                    <span className="text-[10px] font-mono uppercase tracking-wide text-slate-500">
                      {doc.status.replace("_", " ")}
                    </span>
                  </div>

                  {/* Processing triggers */}
                  {doc.status === "processing" && (
                    <button
                      onClick={async (e) => {
                        e.stopPropagation();
                        await onReprocessDocument(doc.id);
                      }}
                      className="text-[9px] font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-100 px-2 py-1 rounded-sm transition-all flex items-center space-x-1"
                    >
                      <RefreshCw className="w-2.5 h-2.5 animate-spin" />
                      <span>Execute OCR</span>
                    </button>
                  )}

                  {doc.status !== "processing" && (
                    <span className="text-[10px] text-slate-500 font-medium">
                      Extracted: <strong className="font-mono text-[11px] text-slate-950 font-bold">{doc.metricsExtracted}</strong> parameters
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* RIGHT COLUMN: Evidence Calibration & Audit-Trail Verification Panel (Width 55%) */}
      <div className="w-[55%] flex flex-col bg-slate-50 overflow-y-auto">
        
        {/* Workspace Title bar */}
        <div className="p-4 border-b border-slate-200 bg-white flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">HUMAN-IN-THE-LOOP CONTROL GRID</span>
            <h3 className="text-xs font-bold text-slate-800">Calibrator Calibration and Evidence Citation Panel</h3>
          </div>
          <span className="text-xs text-slate-400">Audit-Grade Traceability Index</span>
        </div>

        {selectedMetric ? (
          <div className="p-6 space-y-6">
            
            {/* Context Mapped Metric Information block */}
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-mono text-blue-600 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-md uppercase tracking-wider font-semibold">
                    {selectedMetric.code}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 mt-2">{selectedMetric.name}</h3>
                </div>
                <span className={`px-2 py-0.5 rounded-md text-[10px] font-mono tracking-wider px-2 py-0.5 text-xs text-slate-700 lowercase leading-relaxed ${
                  selectedMetric.status === "verified"
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-100 font-semibold"
                    : "bg-amber-50 text-amber-700 border border-amber-100"
                }`}>
                  {selectedMetric.status}
                </span>
              </div>

              {/* Summary Stats info */}
              <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-3">
                <div>
                  <span className="text-[10px] text-slate-400 font-mono block">Current Extracted Value:</span>
                  <strong className="text-lg font-mono text-slate-950 font-bold">
                    {selectedMetric.extractedValue.toLocaleString()} <span className="text-xs font-normal text-slate-500">{selectedMetric.unit}</span>
                  </strong>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-mono block">Extraction Confidence:</span>
                  <div className="flex items-center space-x-1.5 mt-1">
                    <strong className="text-md font-mono text-slate-950 font-bold">
                      {Math.round(selectedMetric.confidence * 100)}%
                    </strong>
                    <div className="flex-1 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${selectedMetric.confidence >= 0.9 ? "bg-emerald-500" : "bg-blue-500"}`}
                        style={{ width: `${selectedMetric.confidence * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Audit Traceability Section */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center space-x-1.5">
                <Compass className="w-3.5 h-3.5" />
                <span>Extracted Citation Coordinates</span>
              </h4>

              {selectedMetric.evidenceRefs.map((ev) => (
                <div key={ev.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-4">
                  <div className="flex justify-between items-center text-xs text-slate-500 border-b border-slate-100 pb-2.5">
                    <span className="font-semibold text-slate-800 flex items-center">
                      <FileText className="w-4 h-4 mr-1.5 text-blue-600" />
                      {ev.documentName}
                    </span>
                    <span className="font-mono bg-slate-100 px-2 py-0.5 rounded-md text-[10px]">
                      {ev.pageReference}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-400 font-mono">Mapped Section Name:</span>
                    <h5 className="text-xs font-bold text-slate-800 mt-0.5">{ev.sectionTitle}</h5>
                  </div>

                  {/* Absolute quote snippet - highlight block */}
                  <div className="p-4 bg-slate-50 rounded-lg border-l-4 border-blue-500 text-slate-700 text-xs italic leading-relaxed relative font-medium">
                    "{ev.quoteSnippet}"
                  </div>

                  {/* Verification Cryptography Details */}
                  <div className="bg-[#FAF9F6] p-3 rounded-lg border border-slate-150 flex items-center justify-between text-[10px] font-mono text-slate-500">
                    <div className="flex items-center space-x-1.5">
                      <Fingerprint className="w-4 h-4 text-emerald-600" />
                      <span className="font-bold text-slate-700">SHA-256 Digest Verified:</span>
                    </div>
                    <span className="lowercase select-all text-slate-600 font-semibold">{ev.hashVerified}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Human-in-The-Loop Calibration Form */}
            <div className="bg-slate-900 text-slate-100 p-5 rounded-xl border border-slate-800 shadow-md">
              <h4 className="text-xs font-bold uppercase tracking-wider text-teal-400 flex items-center space-x-1.5">
                <Edit className="w-4 h-4" />
                <span>Auditor Calibration Terminal</span>
              </h4>
              <p className="text-[11px] text-slate-400 mt-1">
                Recalibrate or override minor variances from automated OCR engines. Verifying resets extraction confidence to 100% and compiles an append-only transaction entry log.
              </p>

              <form onSubmit={handleVerifySubmit} className="mt-4 space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="flex-1">
                    <label className="text-[10px] font-mono text-slate-400 block mb-1">Calibrated Metric Value:</label>
                    <div className="relative">
                      <input
                        type="number"
                        step="any"
                        value={calibratedValue}
                        onChange={(e) => setCalibratedValue(e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2 text-xs font-mono font-bold focus:outline-none focus:border-teal-400"
                        id="form-calibration-value"
                        required
                      />
                      <span className="absolute right-3 top-2.5 text-[10px] text-slate-400 font-mono font-medium">
                        {selectedMetric.unit}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-2 pt-2">
                  <button
                    type="submit"
                    className="flex-1 bg-teal-500 hover:bg-teal-600 text-slate-950 font-extrabold text-xs py-2.5 px-4 rounded-lg transition-colors cursor-pointer flex items-center justify-center space-x-2"
                    id="btn-calibrate-submit"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Transcribe, Calibrate & Commit Audit</span>
                  </button>
                </div>
              </form>
            </div>

          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8 text-slate-400">
            <Compass className="w-12 h-12 text-slate-300 animate-pulse mb-3" />
            <h4 className="text-sm font-semibold text-slate-700">Review Pipeline Inactive</h4>
            <p className="text-xs text-slate-500 max-w-xs mt-1">
              Select any document in the ingestion queue or click "Audit View" next to an ESG ontology indicator in the main registry.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
