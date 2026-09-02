import React, { useState, useEffect } from "react";
import { 
  FileText, 
  Play, 
  RefreshCw, 
  AlertTriangle, 
  ShieldAlert, 
  CheckCircle2, 
  Database, 
  Clock, 
  DollarSign, 
  BellRing, 
  Scale, 
  Layers,
  Sparkles,
  Check,
  Lock
} from "lucide-react";
import { CONTRACT_PRESETS, ContractPreset } from "../data/sampleData";
import { ContractResponse, ExtractedClause, ComplianceAlert } from "../types/pipeline";

export const Module3Contracts: React.FC = () => {
  const [selectedPreset, setSelectedPreset] = useState<ContractPreset>(CONTRACT_PRESETS[0]);
  const [customText, setCustomText] = useState(CONTRACT_PRESETS[0].text);
  const [isLoading, setIsLoading] = useState(false);
  const [contractData, setContractData] = useState<ContractResponse | null>(null);
  const [clauseFilter, setClauseFilter] = useState<string>("ALL");

  const handleSelectPreset = (preset: ContractPreset) => {
    setSelectedPreset(preset);
    setCustomText(preset.text);
  };

  const handleRunAnalysis = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/pipeline/contracts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contractName: selectedPreset.name,
          contractType: selectedPreset.type,
          contractText: customText,
          jurisdiction: selectedPreset.jurisdiction,
        }),
      });

      const data = await response.json();
      if (data.success && data.data) {
        setContractData(data.data);
      }
    } catch (err) {
      console.error("Contract analysis failed", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!contractData) {
      handleRunAnalysis();
    }
  }, []);

  const filteredClauses = contractData?.extracted_clauses?.filter((cl) => {
    if (clauseFilter === "ALL") return true;
    return cl.risk_level === clauseFilter;
  });

  return (
    <div className="space-y-6">
      {/* Module Title & Pipeline Description */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                MODULE 3
              </span>
              <h2 className="text-xl font-bold text-white tracking-tight">Contract Intelligence & Compliance</h2>
            </div>
            <p className="text-xs text-slate-400 mt-1 max-w-3xl">
              Ingests construction contracts and regulatory compliance documents, uses <strong>Document AI Custom Extractor</strong> + <strong>Vertex AI Gemini 1.5 Pro</strong> to extract critical clauses and liquidated damages, dual-stores in <strong>BigQuery & Cloud SQL</strong>, and dispatches automated compliance alerts via <strong>Cloud Pub/Sub</strong>.
            </p>
          </div>

          <button
            onClick={handleRunAnalysis}
            disabled={isLoading}
            className="flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-600/50 text-white font-semibold text-xs transition shadow-lg shadow-emerald-600/20 cursor-pointer self-start lg:self-auto"
          >
            {isLoading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Extracting Legal Clauses...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                <span>Run Contract Intelligence</span>
              </>
            )}
          </button>
        </div>

        {/* Contract Preset Selector */}
        <div className="mt-6 pt-5 border-t border-slate-800">
          <label className="text-xs font-semibold text-slate-300 block mb-2.5">
            Select Legal Agreement Preset from GCS:
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {CONTRACT_PRESETS.map((ctr) => {
              const isSelected = selectedPreset.id === ctr.id;
              return (
                <div
                  key={ctr.id}
                  onClick={() => handleSelectPreset(ctr)}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? "bg-emerald-600/15 border-emerald-500 shadow-sm"
                      : "bg-slate-800/60 border-slate-700/60 hover:border-slate-600"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-slate-800 text-emerald-300 border border-slate-700">
                      {ctr.type}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">{ctr.jurisdiction}</span>
                  </div>
                  <h4 className="text-xs font-bold text-white mt-2 leading-snug">{ctr.name}</h4>
                  <p className="text-[11px] text-slate-400 mt-1">{ctr.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Editable Contract Ingest Text */}
        <div className="mt-4 space-y-1.5">
          <label className="text-xs font-medium text-slate-400">
            Legal Contract Text / Excerpt for Document AI Parsing:
          </label>
          <textarea
            rows={5}
            value={customText}
            onChange={(e) => setCustomText(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs font-mono text-slate-200 focus:outline-none focus:border-emerald-500"
          />
        </div>
      </div>

      {/* Contract Risk Metrics Strip */}
      {contractData && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Overall Contract Risk</span>
              <span className="font-mono text-[10px] text-rose-400 px-2 py-0.5 rounded bg-rose-500/10 border border-rose-500/20">
                {contractData.risk_category}
              </span>
            </div>
            <div className="text-2xl font-extrabold text-white">
              {contractData.overall_risk_score} / 100
            </div>
            <div className="text-xs text-slate-400 font-mono">
              High indemnity exposure
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Daily Liquidated Damages</span>
              <Scale className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-2xl font-extrabold text-amber-400">
              ${(contractData.liquidated_damages_rate_daily_usd || 15000).toLocaleString()}
            </div>
            <div className="text-xs text-slate-400 font-mono">
              Per calendar day of milestone delay
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Financial Exposure Cap</span>
              <ShieldAlert className="w-4 h-4 text-rose-400" />
            </div>
            <div className="text-2xl font-extrabold text-slate-200">
              ${(contractData.financial_exposure_cap_usd || 3500000).toLocaleString()}
            </div>
            <div className="text-xs text-slate-400 font-mono">
              10% Contract Total Ceiling
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>DocAI Confidence</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-extrabold text-emerald-400">
              {Math.round((contractData.document_ai_extractor_confidence || 0.96) * 100)}%
            </div>
            <div className="text-xs text-slate-400 font-mono">
              Legal Entity Extraction Verified
            </div>
          </div>
        </div>
      )}

      {/* Compliance Alerts Feed (Pub/Sub Stream) */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BellRing className="w-4 h-4 text-rose-400" />
            <h3 className="text-sm font-bold text-white">Active Compliance Alerts & Critical Notice Windows</h3>
          </div>
          <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
            Pub/Sub Topic: compliance-alerts-topic
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {contractData?.compliance_alerts?.map((alert, idx) => {
            const isCrit = alert.severity === "CRITICAL";
            const isHigh = alert.severity === "HIGH";
            return (
              <div
                key={idx}
                className={`p-4 rounded-xl border space-y-2 ${
                  isCrit
                    ? "bg-rose-950/30 border-rose-800/80"
                    : isHigh
                    ? "bg-amber-950/30 border-amber-800/80"
                    : "bg-slate-800/50 border-slate-700/60"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold text-slate-300">{alert.alert_id}</span>
                  <span
                    className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded ${
                      isCrit
                        ? "bg-rose-500/20 text-rose-300 border border-rose-500/30"
                        : isHigh
                        ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                        : "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                    }`}
                  >
                    {alert.severity}
                  </span>
                </div>
                <p className="text-xs text-slate-200 font-medium leading-snug">{alert.description}</p>
                <div className="pt-2 border-t border-slate-700/40 text-[11px] space-y-1">
                  <div className="text-slate-400">
                    Action: <strong className="text-slate-200">{alert.action_required}</strong>
                  </div>
                  <div className="flex items-center justify-between text-slate-400 font-mono text-[10px]">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-amber-400" />
                      SLA: {alert.sla_hours} Hours
                    </span>
                    <span className="text-emerald-400">Auto-Dispatched</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Extracted Contract Clauses Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/60">
          <div className="flex items-center gap-2">
            <Scale className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-bold text-white">Extracted Clauses & Legal Risk Matrix</h3>
          </div>

          {/* Clause Filter Buttons */}
          <div className="flex items-center gap-1 text-xs">
            {["ALL", "CRITICAL", "HIGH", "MEDIUM"].map((lvl) => (
              <button
                key={lvl}
                onClick={() => setClauseFilter(lvl)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition cursor-pointer ${
                  clauseFilter === lvl
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "text-slate-400 hover:text-slate-200 bg-slate-800/60"
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950/60 text-slate-400 uppercase font-mono text-[10px] border-b border-slate-800">
              <tr>
                <th className="px-4 py-3">Clause #</th>
                <th className="px-4 py-3">Clause Title</th>
                <th className="px-4 py-3">Risk Level</th>
                <th className="px-4 py-3">Legal Obligation Summary</th>
                <th className="px-4 py-3">Trigger / Deadline</th>
                <th className="px-4 py-3">Potential Exposure</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 font-sans">
              {filteredClauses?.map((cl, idx) => (
                <tr key={idx} className="hover:bg-slate-800/40 transition">
                  <td className="px-4 py-3 font-mono font-bold text-emerald-400">{cl.clause_number}</td>
                  <td className="px-4 py-3 font-semibold text-white">{cl.clause_title}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                        cl.risk_level === "CRITICAL"
                          ? "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                          : cl.risk_level === "HIGH"
                          ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                          : "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                      }`}
                    >
                      {cl.risk_level}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-300 leading-relaxed">{cl.obligation_summary}</td>
                  <td className="px-4 py-3 font-mono text-[11px] text-amber-300">{cl.critical_deadline_or_trigger || "N/A"}</td>
                  <td className="px-4 py-3 font-mono text-slate-300 text-[11px]">{cl.potential_financial_impact || "N/A"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Dual Storage Synchronization Verification Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
        <div className="flex items-center justify-between text-xs text-slate-400 mb-3 font-mono">
          <span className="flex items-center gap-2 text-slate-200 font-semibold">
            <Database className="w-4 h-4 text-cyan-400" />
            <span>POLYGLOT DUAL-STORAGE SYNCHRONIZATION</span>
          </span>
          <span className="text-emerald-400 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Active Sync
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1">
            <span className="text-slate-400 text-[10px] block">Analytical Audit Stream:</span>
            <code className="text-cyan-300 block font-bold">
              {contractData?.database_sync_status?.bigquery_dataset || "construction_intelligence.contract_clauses_audit"}
            </code>
            <span className="text-[10px] text-emerald-400 block">Status: Synced to BigQuery</span>
          </div>

          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1">
            <span className="text-slate-400 text-[10px] block">Operational Transactional DB:</span>
            <code className="text-emerald-300 block font-bold">
              {contractData?.database_sync_status?.cloud_sql_table || "public.contracts_registry (Cloud SQL Postgres)"}
            </code>
            <span className="text-[10px] text-emerald-400 block">Status: ACID Transaction Committed</span>
          </div>
        </div>
      </div>
    </div>
  );
};
