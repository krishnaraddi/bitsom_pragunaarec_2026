import React, { useState } from "react";
import { 
  FileSpreadsheet, 
  Play, 
  RefreshCw, 
  CheckCircle2, 
  Database, 
  Cpu, 
  Layers, 
  Copy, 
  Check, 
  Sparkles,
  ArrowDownRight,
  TrendingUp,
  FileCode,
  ShieldAlert,
  Sliders
} from "lucide-react";
import { BLUEPRINT_PRESETS, BlueprintPreset } from "../data/sampleData";
import { TakeoffResponse } from "../types/pipeline";

export const Module1Takeoffs: React.FC = () => {
  const [selectedPreset, setSelectedPreset] = useState<BlueprintPreset>(BLUEPRINT_PRESETS[0]);
  const [customText, setCustomText] = useState(BLUEPRINT_PRESETS[0].blueprintText);
  const [specNotes, setSpecNotes] = useState(BLUEPRINT_PRESETS[0].specNotes);
  const [isLoading, setIsLoading] = useState(false);
  const [takeoffResult, setTakeoffResult] = useState<TakeoffResponse | null>(null);
  const [copiedPayload, setCopiedPayload] = useState(false);
  const [activeTab, setActiveTab] = useState<"table" | "bigquery" | "sql">("table");

  const handleSelectPreset = (preset: BlueprintPreset) => {
    setSelectedPreset(preset);
    setCustomText(preset.blueprintText);
    setSpecNotes(preset.specNotes);
  };

  const handleRunTakeoff = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/pipeline/takeoffs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          blueprintTitle: selectedPreset.name,
          projectType: selectedPreset.discipline,
          blueprintText: customText,
          specNotes: specNotes,
        }),
      });

      const data = await response.json();
      if (data.success && data.data) {
        setTakeoffResult(data.data);
      }
    } catch (err) {
      console.error("Takeoff processing failed", err);
    } finally {
      setIsLoading(false);
    }
  };

  // Auto-run on first mount if not yet run
  React.useEffect(() => {
    if (!takeoffResult) {
      handleRunTakeoff();
    }
  }, []);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedPayload(true);
    setTimeout(() => setCopiedPayload(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Module Title & Pipeline Description */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20">
                MODULE 1
              </span>
              <h2 className="text-xl font-bold text-white tracking-tight">Automated Quantity Takeoffs</h2>
            </div>
            <p className="text-xs text-slate-400 mt-1 max-w-3xl">
              Ingests CAD/PDF blueprints from Google Cloud Storage, orchestrates <strong>Document AI Layout Parser</strong> for OCR table extraction, invokes <strong>Vertex AI Gemini 1.5 Pro</strong> for multimodal dimensional calculation, and streams structured JSON into <strong>BigQuery</strong>.
            </p>
          </div>

          <button
            onClick={handleRunTakeoff}
            disabled={isLoading}
            className="flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:bg-blue-600/50 text-white font-semibold text-xs transition shadow-lg shadow-blue-600/20 cursor-pointer self-start lg:self-auto"
          >
            {isLoading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Running Pipeline on Cloud Run...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                <span>Execute Takeoff Engine</span>
              </>
            )}
          </button>
        </div>

        {/* Blueprint Preset Selector */}
        <div className="mt-6 pt-5 border-t border-slate-800">
          <label className="text-xs font-semibold text-slate-300 block mb-2.5">
            Select Blueprint Drawing Preset from Cloud Storage:
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {BLUEPRINT_PRESETS.map((bp) => {
              const isSelected = selectedPreset.id === bp.id;
              return (
                <div
                  key={bp.id}
                  onClick={() => handleSelectPreset(bp)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? "bg-blue-600/15 border-blue-500 shadow-sm"
                      : "bg-slate-800/60 border-slate-700/60 hover:border-slate-600"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-slate-800 text-blue-300 border border-slate-700">
                      {bp.thumbnailBadge}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">{bp.discipline}</span>
                  </div>
                  <h4 className="text-xs font-bold text-white mt-2 leading-snug">{bp.name}</h4>
                  <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">{bp.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Editable Blueprint Details / Specs */}
        <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-400">Blueprint Drawing Notes & Dimensions (OCR Ingest Context):</label>
            <textarea
              rows={4}
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs font-mono text-slate-200 focus:outline-none focus:border-blue-500"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-400">Engineering Standards & Compressive Specifications:</label>
            <textarea
              rows={4}
              value={specNotes}
              onChange={(e) => setSpecNotes(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs font-mono text-slate-200 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Real-Time Processing Lifecycle Tracker */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
        <div className="flex items-center justify-between text-xs text-slate-400 mb-2 font-mono">
          <span className="flex items-center gap-1.5 text-slate-300 font-semibold">
            <Cpu className="w-3.5 h-3.5 text-blue-400" />
            <span>PIPELINE EXECUTION TRACE</span>
          </span>
          <span className="text-emerald-400">Target: {takeoffResult?.bigquery_target_table || "gcp_analytics.quantity_takeoffs"}</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs">
          <div className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-800/60 border border-slate-700/50 text-slate-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <div>
              <span className="font-semibold block text-[11px]">1. GCS Ingest</span>
              <span className="text-[10px] text-slate-400 font-mono">CAD/PDF Downloaded</span>
            </div>
          </div>
          <div className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-800/60 border border-slate-700/50 text-slate-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <div>
              <span className="font-semibold block text-[11px]">2. Document AI</span>
              <span className="text-[10px] text-slate-400 font-mono">Layout OCR Parsed</span>
            </div>
          </div>
          <div className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-800/60 border border-slate-700/50 text-slate-300">
            <CheckCircle2 className="w-4 h-4 text-purple-400 flex-shrink-0" />
            <div>
              <span className="font-semibold block text-[11px]">3. Gemini 1.5 Pro</span>
              <span className="text-[10px] text-purple-300 font-mono">Spatial Quantity AI</span>
            </div>
          </div>
          <div className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-800/60 border border-slate-700/50 text-slate-300">
            <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
            <div>
              <span className="font-semibold block text-[11px]">4. BigQuery Stream</span>
              <span className="text-[10px] text-cyan-300 font-mono">Partitioned Insert</span>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Summary Strip */}
      {takeoffResult && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 space-y-1">
            <span className="text-[11px] text-slate-400 font-medium block">Total Bill of Quantities</span>
            <span className="text-lg font-extrabold text-white">
              ${(takeoffResult.total_estimated_cost_usd || 0).toLocaleString()}
            </span>
            <span className="text-[10px] text-emerald-400 font-mono block">USD Benchmarked</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 space-y-1">
            <span className="text-[11px] text-slate-400 font-medium block">AI Confidence Score</span>
            <span className="text-lg font-extrabold text-blue-400">
              {Math.round((takeoffResult.overall_confidence_score || 0.94) * 100)}%
            </span>
            <span className="text-[10px] text-blue-300 font-mono block">Surveyor Validated</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 space-y-1">
            <span className="text-[11px] text-slate-400 font-medium block">Concrete Volume</span>
            <span className="text-lg font-extrabold text-slate-200">
              {takeoffResult.summary_metrics?.concrete_volume_m3 || 375} m³
            </span>
            <span className="text-[10px] text-slate-400 font-mono block">Grade C35/45</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 space-y-1">
            <span className="text-[11px] text-slate-400 font-medium block">Structural Steel / Rebar</span>
            <span className="text-lg font-extrabold text-slate-200">
              {takeoffResult.summary_metrics?.structural_steel_tonnes || 48.2} T
            </span>
            <span className="text-[10px] text-slate-400 font-mono block">Fe500D High-Tensile</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 space-y-1">
            <span className="text-[11px] text-slate-400 font-medium block">Drywall Area</span>
            <span className="text-lg font-extrabold text-slate-200">
              {takeoffResult.summary_metrics?.drywall_area_m2 || 2400} m²
            </span>
            <span className="text-[10px] text-slate-400 font-mono block">Fire-Rated Gypsum</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 space-y-1">
            <span className="text-[11px] text-slate-400 font-medium block">MEP Component Count</span>
            <span className="text-lg font-extrabold text-slate-200">
              {takeoffResult.summary_metrics?.mep_component_count || 162} units
            </span>
            <span className="text-[10px] text-slate-400 font-mono block">Dampers, VAVs, Lights</span>
          </div>
        </div>
      )}

      {/* Output Tabs: Detailed CSI MasterFormat Table vs BigQuery Streaming JSON vs BigQuery SQL */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-3 border-b border-slate-800 bg-slate-900/60">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab("table")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                activeTab === "table" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              CSI MasterFormat Takeoffs Table
            </button>
            <button
              onClick={() => setActiveTab("bigquery")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                activeTab === "bigquery" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              BigQuery Streaming JSON
            </button>
            <button
              onClick={() => setActiveTab("sql")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                activeTab === "sql" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              BigQuery DDL & Analytical SQL
            </button>
          </div>

          {activeTab === "bigquery" && takeoffResult && (
            <button
              onClick={() => copyToClipboard(JSON.stringify(takeoffResult, null, 2))}
              className="flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300 font-semibold cursor-pointer"
            >
              {copiedPayload ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedPayload ? "Copied!" : "Copy JSON"}</span>
            </button>
          )}
        </div>

        {/* Tab 1: Detailed Table */}
        {activeTab === "table" && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950/60 text-slate-400 uppercase font-mono text-[10px] border-b border-slate-800">
                <tr>
                  <th className="px-4 py-3">CSI Code</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Component Description</th>
                  <th className="px-4 py-3">Dimensions / Notes</th>
                  <th className="px-4 py-3 text-right">Quantity</th>
                  <th className="px-4 py-3">Unit</th>
                  <th className="px-4 py-3 text-right">Unit Rate ($)</th>
                  <th className="px-4 py-3 text-right">Total ($)</th>
                  <th className="px-4 py-3 text-center">Confidence</th>
                  <th className="px-4 py-3">Location Grid</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 font-sans">
                {takeoffResult?.takeoff_items?.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-800/40 transition">
                    <td className="px-4 py-3 font-mono font-semibold text-blue-400">{item.item_code}</td>
                    <td className="px-4 py-3 font-medium text-slate-300">{item.category}</td>
                    <td className="px-4 py-3 text-white font-semibold">{item.component_name}</td>
                    <td className="px-4 py-3 font-mono text-slate-400 text-[11px]">{item.dimensions}</td>
                    <td className="px-4 py-3 text-right font-mono font-bold text-slate-200">
                      {item.quantity.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 font-mono text-slate-400">{item.unit}</td>
                    <td className="px-4 py-3 text-right font-mono text-slate-300">${item.unit_rate_usd}</td>
                    <td className="px-4 py-3 text-right font-mono font-bold text-emerald-400">
                      ${item.total_cost_usd.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20">
                        {Math.round(item.confidence_score * 100)}%
                      </span>
                    </td>
                    <td className="px-4 py-3 font-mono text-slate-400 text-[11px]">{item.location_grid}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Tab 2: BigQuery Streaming JSON */}
        {activeTab === "bigquery" && (
          <div className="p-4 bg-slate-950">
            <pre className="text-xs font-mono text-cyan-300 overflow-x-auto leading-relaxed max-h-96">
              {JSON.stringify(takeoffResult, null, 2)}
            </pre>
          </div>
        )}

        {/* Tab 3: BigQuery SQL Preview */}
        {activeTab === "sql" && (
          <div className="p-4 bg-slate-950 space-y-4">
            <div>
              <span className="text-xs font-mono text-slate-400 block mb-1">-- BigQuery DDL Partitioned Table</span>
              <pre className="text-xs font-mono text-blue-300 overflow-x-auto leading-relaxed bg-slate-900 p-3 rounded-xl border border-slate-800">
{`CREATE TABLE \`construction_intelligence.quantity_takeoffs_partitioned\` (
  takeoff_id STRING NOT NULL,
  project_id STRING NOT NULL,
  item_code STRING NOT NULL,
  category STRING NOT NULL,
  component_name STRING NOT NULL,
  dimensions STRING,
  quantity FLOAT64 NOT NULL,
  unit STRING NOT NULL,
  unit_rate_usd FLOAT64 NOT NULL,
  total_cost_usd FLOAT64 NOT NULL,
  confidence_score FLOAT64 NOT NULL,
  location_grid STRING,
  ingested_at TIMESTAMP NOT NULL
)
PARTITION BY DATE(ingested_at)
CLUSTER BY project_id, category;`}
              </pre>
            </div>

            <div>
              <span className="text-xs font-mono text-slate-400 block mb-1">-- Analytical Aggregation View for Looker Studio</span>
              <pre className="text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed bg-slate-900 p-3 rounded-xl border border-slate-800">
{`SELECT
  category,
  COUNT(DISTINCT item_code) AS unique_components,
  SUM(total_cost_usd) AS category_total_usd,
  AVG(confidence_score) AS avg_ai_confidence
FROM
  \`construction_intelligence.quantity_takeoffs_partitioned\`
WHERE
  project_id = 'PRJ-GCP-METRO-08'
GROUP BY
  category
ORDER BY
  category_total_usd DESC;`}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
