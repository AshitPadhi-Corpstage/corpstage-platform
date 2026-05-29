import React from "react";
import { ShieldAlert, Terminal, Clock, RefreshCw } from "lucide-react";
import { AuditLogEntry } from "../types";

interface AuditLogsViewProps {
  logs: AuditLogEntry[];
  onRefresh: () => void;
}

export function AuditLogsView({ logs, onRefresh }: AuditLogsViewProps) {
  return (
    <div className="flex-1 overflow-y-auto bg-slate-50 p-6 space-y-6" id="audit-logs-workspace">
      
      {/* View Header */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 flex flex-col sm:flex-row justify-between sm:items-center shadow-xs">
        <div>
          <span className="text-[10px] font-mono text-slate-400 block uppercase tracking-wider">IMMUTABLE SYSTEMS TRACE</span>
          <h2 className="text-md font-bold text-slate-900 mt-1">Tamper-Evident Security & Compliance Logs</h2>
          <p className="text-xs text-slate-500 mt-1">
            Chronological audit record documenting regulatory evaluations, user overrides, and system OCR extractions for compliance tracing.
          </p>
        </div>
        
        <button 
          onClick={onRefresh}
          className="mt-3 sm:mt-0 bg-[#0B192C] text-white hover:bg-[#1E3E62] transition-colors border border-slate-700 rounded-lg py-2 px-3 text-xs font-semibold flex items-center space-x-1.5 cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Refresh Audit Trail</span>
        </button>
      </div>

      {/* Compliance Warning banner */}
      <div className="bg-amber-50 border border-amber-200 text-amber-900 rounded-xl p-4 flex items-start space-x-3 text-xs leading-relaxed">
        <ShieldAlert className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h4 className="font-bold">Cryptographically Bound Ledger Activated</h4>
          <p className="text-amber-800">
            All user operations involving ESG calibration values, metric standardizations, or file onboarding are immediately committed to append-only database logs in isolated tenant schemas. This data satisfies financial auditing requirements.
          </p>
        </div>
      </div>

      {/* High density Logs visual list */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <span className="text-xs font-bold text-slate-800">Audit Trail History</span>
          <span className="text-[10px] bg-slate-200 px-20 text-slate-700 py-0.5 rounded-md font-semibold font-mono">
            {logs.length} Sequential Events
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse font-mono text-[11px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-100 text-[10px] uppercase font-bold text-slate-400">
                <th className="p-3">Event Timestamp</th>
                <th className="p-3">Origin Identity</th>
                <th className="p-3">Audit Role</th>
                <th className="p-3">Action Flag</th>
                <th className="p-3">Target Table</th>
                <th className="p-3">Trace Details</th>
                <th className="p-3 text-right">Client Host Address</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700 bg-white">
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-3 whitespace-nowrap text-slate-500 flex items-center space-x-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>{log.timestamp.replace("T", " ").replace("Z", "")}</span>
                  </td>
                  <td className="p-3 font-semibold text-slate-800">{log.userId}</td>
                  <td className="p-3">
                    <span className="bg-blue-50 text-blue-800 border border-blue-100 px-1.5 py-0.5 rounded-sm text-[10px] font-bold uppercase">
                      {log.userRole}
                    </span>
                  </td>
                  <td className="p-3">
                    <span className={`px-1.5 py-0.5 rounded-sm text-[10px] font-bold ${
                      log.action.includes("VERIFY") 
                        ? "bg-emerald-50 text-emerald-800 border border-emerald-100" 
                        : log.action.includes("OCR") 
                        ? "bg-purple-50 text-purple-800 border border-purple-100" 
                        : "bg-slate-50 text-slate-800 border border-slate-150"
                    }`}>
                      {log.action}
                    </span>
                  </td>
                  <td className="p-3 font-semibold text-slate-800">{log.recordType}</td>
                  <td className="p-3 text-slate-600 max-w-sm font-sans truncate" title={log.details}>
                    {log.details}
                  </td>
                  <td className="p-3 text-right text-slate-400">{log.ipAddress}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
