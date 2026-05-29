import React, { useMemo } from "react";
import { 
  DollarSign, 
  TrendingUp, 
  Leaf, 
  Layers, 
  Scale, 
  FileText, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowUpRight 
} from "lucide-react";
import { EsgMetric, EbitdaLink } from "../types";

interface OverviewDashboardProps {
  metrics: EsgMetric[];
  ebitdaLinks: EbitdaLink[];
  tenant: {
    companyName: string;
    ebitdaBaseUSD: number;
    sector: string;
    geography: string;
  };
  onSelectMetric: (metric: EsgMetric) => void;
}

export function OverviewDashboard({ metrics, ebitdaLinks, tenant, onSelectMetric }: OverviewDashboardProps) {
  // Aggregate Calculations
  const totalEbitdaOffset = useMemo(() => {
    return ebitdaLinks.reduce((sum, link) => sum + link.annualizedValue, 0);
  }, [ebitdaLinks]);

  const avgConfidence = useMemo(() => {
    if (metrics.length === 0) return 0;
    const total = metrics.reduce((sum, m) => sum + m.confidence, 0);
    return Math.round((total / metrics.length) * 100);
  }, [metrics]);

  const verifiedCount = useMemo(() => {
    return metrics.filter(m => m.status === "verified").length;
  }, [metrics]);

  // Construct Data points for SVG EBITDA Bridge chart
  // Base EBITDA $185.4M -> Scope 1 Carbon Offset -> S2 Grid peak load -> Risk Penalty Mitigated -> Combined Improved EBITDA
  const bridgeData = useMemo(() => {
    const base = tenant.ebitdaBaseUSD;
    const s1 = ebitdaLinks.find(l => l.metricCode === "CSRD-E1-S1-Direct")?.annualizedValue || 0;
    const s2 = ebitdaLinks.find(l => l.metricCode === "CSRD-E1-S2-Indirect")?.annualizedValue || 0;
    const risk = ebitdaLinks.find(l => l.metricCode === "SEC-Climate-RiskPenalty")?.annualizedValue || 0;
    const improved = base + s1 + s2 + risk;

    return [
      { name: "Base EBITDA", value: base, display: `$${(base / 1000000).toFixed(1)}M`, color: "#1E3E62" },
      { name: "Scope 1 Credit", value: s1, display: `+$${(s1 / 1000).toFixed(0)}K`, color: "#0D9488" },
      { name: "Grid peak shift", value: s2, display: `+$${(s2 / 1000).toFixed(0)}K`, color: "#06B6D4" },
      { name: "Risk Mitigated", value: risk, display: `+$${(risk / 1000).toFixed(0)}K`, color: "#3B82F6" },
      { name: "Total EBITDA", value: improved, display: `$${(improved / 1000000).toFixed(2)}M`, color: "#0F172A" }
    ];
  }, [tenant, ebitdaLinks]);

  return (
    <div className="flex-1 overflow-y-auto bg-slate-50 p-6 space-y-6" id="overview-dashboard-container">
      {/* Top Banner Context block */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 flex flex-col md:flex-row justify-between items-start md:items-center shadow-xs">
        <div>
          <h2 className="text-xl font-bold text-[#0F172A] tracking-tight">Executive Operational Intelligence Console</h2>
          <p className="text-slate-500 text-xs mt-1">
            Measuring compliance impact coordinates aligned against corporate profitability loops at the Rotterdam Smelting Plant.
          </p>
        </div>
        <div className="mt-3 md:mt-0 flex space-x-2 text-xs font-mono">
          <span className="bg-blue-50 text-blue-700 px-2.5 py-1 rounded-md border border-blue-100 flex items-center space-x-1">
            <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
            <span>Framework: CSRD / SEC / GRI</span>
          </span>
          <span className="bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-md border border-emerald-100 flex items-center space-x-1">
            <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-pulse"></span>
            <span>Audit Trust Link: ACTIVE</span>
          </span>
        </div>
      </div>

      {/* KPI Key Figures Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4" id="kpi-grid">
        {/* EBITDA Baseline */}
        <div className="bg-[#0B192C] hover:bg-[#0e213a] text-white p-5 rounded-xl border border-[#1E3046] transition-all cursor-default relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-500/10 to-transparent rounded-full -mr-5 -mt-5"></div>
          <div className="flex items-center justify-between">
            <span className="text-slate-400 text-xs font-medium uppercase tracking-wider">Baseline Corporate EBITDA</span>
            <span className="bg-[#1E3E62] text-slate-200 p-1.5 rounded-lg">
              <DollarSign className="w-4 h-4 text-teal-400" />
            </span>
          </div>
          <div className="mt-4">
            <div className="text-2xl font-bold font-mono tracking-tight text-white leading-none">
              ${(tenant.ebitdaBaseUSD / 1000000).toFixed(1)}M
            </div>
            <div className="text-[11px] text-slate-400 mt-1 flex items-center space-x-1">
              <span className="text-teal-400">Rotterdam site baseline</span>
              <span>• base accounting currency: USD</span>
            </div>
          </div>
        </div>

        {/* ESG EBITDA Cumulative Savings */}
        <div className="bg-white hover:border-slate-300 p-5 rounded-xl border border-slate-200 transition-all cursor-default relative overflow-hidden group shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-slate-500 text-xs font-medium uppercase tracking-wider">ESG-Linked Optimization Benefit</span>
            <span className="bg-teal-50 text-teal-700 p-1.5 rounded-lg border border-teal-100">
              <TrendingUp className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-4">
            <div className="text-2xl font-bold font-mono tracking-tight text-teal-600 leading-none">
              +${(totalEbitdaOffset).toLocaleString()}
            </div>
            <div className="text-[11px] text-slate-500 mt-1 flex items-center space-x-1">
              <span className="font-semibold text-teal-600 font-mono">
                +{((totalEbitdaOffset / tenant.ebitdaBaseUSD) * 100).toFixed(2)}%
              </span>
              <span>EBITDA operating yield value</span>
            </div>
          </div>
        </div>

        {/* Extracted ESG Metrics Status */}
        <div className="bg-white hover:border-slate-300 p-5 rounded-xl border border-slate-200 transition-all cursor-default relative overflow-hidden group shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-slate-500 text-xs font-medium uppercase tracking-wider">Metric Onboarding Integrity</span>
            <span className="bg-blue-50 text-blue-700 p-1.5 rounded-lg border border-blue-100">
              <Layers className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-4">
            <div className="text-2xl font-bold font-mono tracking-tight text-[#0F172A] leading-none">
              {verifiedCount} / {metrics.length}
            </div>
            <div className="text-[11px] text-slate-500 mt-1 flex items-center space-x-1">
              <span className="text-blue-600 font-semibold">{verifiedCount} Direct Verified</span>
              <span>• {metrics.length - verifiedCount} Pending Human Calibrator</span>
            </div>
          </div>
        </div>

        {/* Traceability Confidence Rating */}
        <div className="bg-white hover:border-slate-300 p-5 rounded-xl border border-slate-200 transition-all cursor-default relative overflow-hidden group shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-slate-500 text-xs font-medium uppercase tracking-wider">Audit Evidence Trust Factor</span>
            <span className={`p-1.5 rounded-lg border ${
              avgConfidence >= 80 
                ? "bg-emerald-50 text-emerald-700 border-emerald-100" 
                : "bg-amber-50 text-amber-700 border-amber-100"
            }`}>
              <CheckCircle2 className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-4">
            <div className="text-2xl font-bold font-mono tracking-tight text-[#0F172A] leading-none">
              {avgConfidence}%
            </div>
            <div className="text-[11px] text-slate-500 mt-1 flex items-center space-x-1">
              <span className={avgConfidence >= 80 ? "text-emerald-600 font-semibold" : "text-amber-600 font-semibold"}>
                {avgConfidence >= 80 ? "Audit-Grade Certainty" : "Needs Review"}
              </span>
              <span>based on document verification</span>
            </div>
          </div>
        </div>
      </div>

      {/* Two-Column Mid-Section: ESG-to-EBITDA Bridge Chart & Financial Multipliers details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* EBITDA Margin Bridge analysis Chart (SVG-based) */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs lg:col-span-7">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="text-xs uppercase font-mono tracking-wider text-slate-400">EBITDA Margin Bridge Analysis</h3>
              <h4 className="text-sm font-semibold text-[#0F172A]">Quantified EBITDA Impact Waterfall (USD)</h4>
            </div>
            <span className="text-[10px] font-mono text-slate-500">Live Calibration Metrics</span>
          </div>

          {/* SVG Custom Bridge Presentation */}
          <div className="h-64 flex flex-col justify-between">
            <div className="w-full flex-1 flex items-end justify-between px-4 pt-4 border-b border-slate-100 relative">
              {/* Background Guideline markers */}
              <div className="absolute left-0 right-0 top-1/4 border-t border-slate-100 border-dashed pointer-events-none"></div>
              <div className="absolute left-0 right-0 top-2/3 border-t border-slate-100 border-dashed pointer-events-none"></div>

              {/* Loop bars */}
              {bridgeData.map((bar, index) => {
                // Determine heights proportionally
                // Base is high: $185.4M. To show a meaningful waterfall, we'll magnify the offsets
                let heightPercent = 20; // Default min height
                if (index === 0 || index === bridgeData.length - 1) {
                  heightPercent = 90; // The major totals
                } else {
                  // Increments are small, represent proportionally but visually exaggerated so they are visible!
                  const offsetUSD = bar.value;
                  const ratio = offsetUSD / 1000000; // e.g., 421k is 0.42
                  heightPercent = Math.max(30, Math.min(65, ratio * 60)); // Visual offset
                }

                return (
                  <div key={bar.name} className="flex flex-col items-center flex-1 mx-2 h-full justify-end group">
                    {/* Tooltip value */}
                    <span className="text-[11px] font-semibold font-mono mb-2 px-1.5 py-0.5 rounded-sm bg-slate-900 text-white leading-none">
                      {bar.display}
                    </span>
                    {/* Bar graphic */}
                    <div 
                      className="w-full rounded-t-sm transition-all duration-300 flex items-center justify-center text-white text-[10px] font-mono"
                      style={{ 
                        height: `${heightPercent}%`, 
                        backgroundColor: bar.color,
                        opacity: 0.95
                      }}
                    >
                      {/* Vertical text inside totals */}
                      {index === 0 && <span className="transform -rotate-90 origin-center whitespace-nowrap text-[9px] text-[#A6C0D9] uppercase font-bold">BASE</span>}
                      {index === bridgeData.length - 1 && <span className="transform -rotate-90 origin-center whitespace-nowrap text-[9px] text-teal-300 uppercase font-bold">CALIBRATED</span>}
                    </div>
                    {/* Bar Label */}
                    <span className="text-[10px] text-slate-500 font-medium truncate mt-2 w-full text-center">
                      {bar.name}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="p-3 bg-slate-50 rounded-b-lg border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>* Waterfall values utilize amplified scaling indexes.</span>
              <span className="text-[#1E3E62] font-semibold flex items-center">
                Calibrated EBITDA: ${( (tenant.ebitdaBaseUSD + totalEbitdaOffset) / 1000000 ).toFixed(2)}M
                <ArrowUpRight className="w-3.5 h-3.5 ml-0.5" />
              </span>
            </div>
          </div>
        </div>

        {/* EBITDA Link Drivers list Card */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs lg:col-span-5 flex flex-col justify-between">
          <div>
            <h3 className="text-xs uppercase font-mono tracking-wider text-slate-400">Financial Multiplier Models</h3>
            <h4 className="text-sm font-semibold text-[#0F172A] mb-3">Active Corporate Performance Channels</h4>
            <div className="space-y-3">
              {ebitdaLinks.map((link) => (
                <div key={link.id} className="p-3 rounded-lg bg-slate-50 border border-slate-200 hover:border-slate-300 transition-colors">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[9px] font-mono font-bold text-slate-100 bg-slate-800 px-1.5 py-0.5 rounded-sm uppercase tracking-wider mb-1 inline-block">
                        {link.driverType}
                      </span>
                      <h5 className="text-xs font-bold text-slate-800">{link.impactName}</h5>
                    </div>
                    <span className="text-xs font-bold font-mono text-teal-600">
                      +${link.annualizedValue.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-500 font-mono leading-relaxed mt-1.5 border-t border-slate-100 pt-1.5">
                    <span className="text-slate-400">Formula:</span> {link.multiplierFormula}
                  </p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {link.linkedKpis.map(kpi => (
                      <span key={kpi} className="text-[9px] bg-[#E3F2FD] text-blue-700 px-1.5 py-0.5 rounded-xs font-mono">
                        {kpi}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Corporate ESG Ontology Metrics Table Section */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs" id="ontology-metrics-table">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b border-slate-100 pb-3 mb-4">
          <div>
            <h3 className="text-xs uppercase font-mono tracking-wider text-slate-400">Canonical ESG Ontology Registry</h3>
            <h4 className="text-md font-semibold text-[#0F172A]">Extracted Document Coordinates Aligned by Strategy</h4>
          </div>
          <span className="text-xs text-slate-500 mt-2 sm:mt-0 font-medium">
            * Click table row to calibrate Human-In-The-Loop coordinates instantly.
          </span>
        </div>

        {/* Dense Table Layout */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse" id="esg-metrics-table">
            <thead>
              <tr className="border-b border-slate-200 text-[10px] uppercase font-mono tracking-wider text-slate-400">
                <th className="pb-2.5">Ontology Code</th>
                <th className="pb-2.5">Metric description</th>
                <th className="pb-2.5">Category</th>
                <th className="pb-2.5 text-right">Extracted Value</th>
                <th className="pb-2.5">Confidence</th>
                <th className="pb-2.5">Status</th>
                <th className="pb-2.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-800">
              {metrics.map((metric) => (
                <tr 
                  key={metric.id} 
                  className="hover:bg-slate-50/70 transition-colors group cursor-pointer"
                  onClick={() => onSelectMetric(metric)}
                >
                  <td className="py-3 font-mono font-medium text-slate-900 group-hover:text-blue-700 transition-colors">
                    {metric.code}
                  </td>
                  <td className="py-3 pr-4">
                    <div className="font-semibold text-slate-900">{metric.name}</div>
                    <div className="text-[10px] text-slate-500 truncate mt-0.5 font-mono">
                      Cite: {metric.evidenceRefs[0]?.documentName} ({metric.evidenceRefs[0]?.pageReference})
                    </div>
                  </td>
                  <td className="py-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                      metric.category === "Environmental" 
                        ? "bg-teal-50 text-teal-700 border border-teal-100" 
                        : metric.category === "Social"
                        ? "bg-purple-50 text-purple-700 border border-purple-100"
                        : "bg-blue-50 text-blue-700 border border-blue-100"
                    }`}>
                      {metric.category}
                    </span>
                  </td>
                  <td className="py-3 text-right font-bold text-slate-900 font-mono">
                    {typeof metric.extractedValue === "number" 
                      ? metric.extractedValue.toLocaleString() 
                      : metric.extractedValue}
                    <span className="text-[10px] text-slate-400 font-normal ml-1">{metric.unit}</span>
                  </td>
                  <td className="py-3">
                    <div className="flex items-center space-x-1.5">
                      <div className="w-12 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${
                            metric.confidence >= 0.9 
                              ? "bg-emerald-500" 
                              : metric.confidence >= 0.75 
                              ? "bg-blue-500" 
                              : "bg-amber-500"
                          }`}
                          style={{ width: `${metric.confidence * 100}%` }}
                        ></div>
                      </div>
                      <span className="font-mono text-[10px] text-slate-600">
                        {Math.round(metric.confidence * 100)}%
                      </span>
                    </div>
                  </td>
                  <td className="py-3">
                    <span className={`inline-flex items-center space-x-1 px-2 py-0.5 rounded-md text-[10px] font-medium uppercase font-mono ${
                      metric.status === "verified"
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                        : "bg-amber-50 text-amber-700 border border-amber-100"
                    }`}>
                      <span className={`w-1 h-1 rounded-full ${metric.status === "verified" ? "bg-emerald-600" : "bg-amber-600"}`}></span>
                      <span>{metric.status.replace("_", " ")}</span>
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectMetric(metric);
                      }}
                      className="text-[11px] font-semibold text-blue-600 hover:text-blue-800 hover:underline border border-blue-100 bg-blue-50 hover:bg-blue-100 px-2 py-1 rounded-md transition-colors"
                    >
                      Audit View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
