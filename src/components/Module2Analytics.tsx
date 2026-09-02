import React, { useState, useEffect } from "react";
import { 
  TrendingUp, 
  Play, 
  RefreshCw, 
  AlertTriangle, 
  Sliders, 
  BarChart3, 
  Cpu, 
  ArrowUpRight, 
  CheckCircle2, 
  ShieldCheck, 
  Clock, 
  DollarSign, 
  Percent,
  ExternalLink
} from "lucide-react";
import { TELEMETRY_PRESETS, TelemetryPreset } from "../data/sampleData";
import { PredictionResponse } from "../types/pipeline";

export const Module2Analytics: React.FC = () => {
  const [selectedPreset, setSelectedPreset] = useState<TelemetryPreset>(TELEMETRY_PRESETS[0]);
  const [budgetSpentPct, setBudgetSpentPct] = useState(TELEMETRY_PRESETS[0].budgetSpentPct);
  const [scheduleElapsedPct, setScheduleElapsedPct] = useState(TELEMETRY_PRESETS[0].scheduleElapsedPct);
  const [weatherDelayDays, setWeatherDelayDays] = useState(TELEMETRY_PRESETS[0].weatherDelayDays);
  const [laborShortagePct, setLaborShortagePct] = useState(TELEMETRY_PRESETS[0].laborShortagePct);
  const [materialCostIndexDelta, setMaterialCostIndexDelta] = useState(TELEMETRY_PRESETS[0].materialCostIndexDelta);
  const [complexityScore, setComplexityScore] = useState(TELEMETRY_PRESETS[0].projectComplexityScore);

  const [isLoading, setIsLoading] = useState(false);
  const [prediction, setPrediction] = useState<PredictionResponse | null>(null);

  const handleSelectPreset = (preset: TelemetryPreset) => {
    setSelectedPreset(preset);
    setBudgetSpentPct(preset.budgetSpentPct);
    setScheduleElapsedPct(preset.scheduleElapsedPct);
    setWeatherDelayDays(preset.weatherDelayDays);
    setLaborShortagePct(preset.laborShortagePct);
    setMaterialCostIndexDelta(preset.materialCostIndexDelta);
    setComplexityScore(preset.projectComplexityScore);
  };

  const handleRunPrediction = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/pipeline/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          budgetSpentPct,
          scheduleElapsedPct,
          weatherDelayDays,
          laborShortagePct,
          materialCostIndexDelta,
          projectComplexityScore: complexityScore,
        }),
      });

      const data = await response.json();
      if (data.success && data.data) {
        setPrediction(data.data);
      }
    } catch (err) {
      console.error("Prediction failed", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!prediction) {
      handleRunPrediction();
    }
  }, []);

  return (
    <div className="space-y-6">
      {/* Module Title & Pipeline Description */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                MODULE 2
              </span>
              <h2 className="text-xl font-bold text-white tracking-tight">Predictive Project Analytics</h2>
            </div>
            <p className="text-xs text-slate-400 mt-1 max-w-3xl">
              Analyzes historical and real-time telemetry from BigQuery using <strong>BigQuery ML (Boosted Tree Regressors & ARIMA_PLUS)</strong> combined with <strong>Vertex AI Forecasting</strong> to predict cost overruns, schedule delays, and resource utilization bottlenecks.
            </p>
          </div>

          <button
            onClick={handleRunPrediction}
            disabled={isLoading}
            className="flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 disabled:bg-cyan-600/50 text-white font-semibold text-xs transition shadow-lg shadow-cyan-600/20 cursor-pointer self-start lg:self-auto"
          >
            {isLoading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Running BQML & Vertex AI...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                <span>Compute ML Predictions</span>
              </>
            )}
          </button>
        </div>

        {/* Presets Selector */}
        <div className="mt-6 pt-5 border-t border-slate-800">
          <label className="text-xs font-semibold text-slate-300 block mb-2.5">
            Select Telemetry & Risk Profile Scenario:
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {TELEMETRY_PRESETS.map((tp) => {
              const isSelected = selectedPreset.id === tp.id;
              return (
                <div
                  key={tp.id}
                  onClick={() => handleSelectPreset(tp)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? "bg-cyan-600/15 border-cyan-500 shadow-sm"
                      : "bg-slate-800/60 border-slate-700/60 hover:border-slate-600"
                  }`}
                >
                  <h4 className="text-xs font-bold text-white leading-snug">{tp.name}</h4>
                  <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">{tp.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Interactive Parameter Sliders */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-slate-800/80">
          {/* Slider 1: Budget Spent */}
          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400 font-medium">Budget Spent (%)</span>
              <span className="font-mono font-bold text-cyan-400">{budgetSpentPct}%</span>
            </div>
            <input
              type="range"
              min="10"
              max="90"
              step="1"
              value={budgetSpentPct}
              onChange={(e) => setBudgetSpentPct(parseFloat(e.target.value))}
              className="w-full accent-cyan-500 cursor-pointer"
            />
          </div>

          {/* Slider 2: Schedule Elapsed */}
          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400 font-medium">Schedule Elapsed (%)</span>
              <span className="font-mono font-bold text-cyan-400">{scheduleElapsedPct}%</span>
            </div>
            <input
              type="range"
              min="10"
              max="90"
              step="1"
              value={scheduleElapsedPct}
              onChange={(e) => setScheduleElapsedPct(parseFloat(e.target.value))}
              className="w-full accent-cyan-500 cursor-pointer"
            />
          </div>

          {/* Slider 3: Weather Delay */}
          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400 font-medium">Unscheduled Weather Days</span>
              <span className="font-mono font-bold text-amber-400">+{weatherDelayDays} Days</span>
            </div>
            <input
              type="range"
              min="0"
              max="35"
              step="1"
              value={weatherDelayDays}
              onChange={(e) => setWeatherDelayDays(parseInt(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          {/* Slider 4: Labor Shortage */}
          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400 font-medium">Trade Labor Shortage (%)</span>
              <span className="font-mono font-bold text-rose-400">-{laborShortagePct}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="40"
              step="0.5"
              value={laborShortagePct}
              onChange={(e) => setLaborShortagePct(parseFloat(e.target.value))}
              className="w-full accent-rose-500 cursor-pointer"
            />
          </div>

          {/* Slider 5: Material Escalation */}
          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400 font-medium">Material Cost Inflation (Δ %)</span>
              <span className="font-mono font-bold text-rose-400">+{materialCostIndexDelta}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="25"
              step="0.5"
              value={materialCostIndexDelta}
              onChange={(e) => setMaterialCostIndexDelta(parseFloat(e.target.value))}
              className="w-full accent-rose-500 cursor-pointer"
            />
          </div>

          {/* Slider 6: Project Complexity */}
          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400 font-medium">Complexity Score</span>
              <span className="font-mono font-bold text-purple-400">{complexityScore} / 10</span>
            </div>
            <input
              type="range"
              min="3"
              max="10"
              step="0.1"
              value={complexityScore}
              onChange={(e) => setComplexityScore(parseFloat(e.target.value))}
              className="w-full accent-purple-500 cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Prediction Output KPI Strip */}
      {prediction && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2 relative overflow-hidden">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Predicted Cost Overrun</span>
              <span className="font-mono text-[10px] text-rose-400 px-2 py-0.5 rounded bg-rose-500/10 border border-rose-500/20">
                {prediction.risk_level}
              </span>
            </div>
            <div className="text-2xl font-extrabold text-white">
              +{prediction.predicted_cost_overrun_pct}%
            </div>
            <div className="text-xs font-mono text-rose-300">
              ≈ ${(prediction.predicted_cost_overrun_usd || 620000).toLocaleString()} USD Variance
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Schedule Delay Forecast</span>
              <span className="font-mono text-[10px] text-amber-400">P90: +{prediction.confidence_interval_p90_delay_days || 42}d</span>
            </div>
            <div className="text-2xl font-extrabold text-amber-400">
              +{prediction.predicted_schedule_delay_days} Days
            </div>
            <div className="text-xs font-mono text-slate-400">
              {prediction.projected_completion_date_shift || "+4 Weeks Critical Path"}
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Resource Constraint Risk</span>
              <span className="font-mono text-[10px] text-cyan-400">Vertex AutoML</span>
            </div>
            <div className="text-2xl font-extrabold text-cyan-400">
              {prediction.resource_utilization_risk_score} / 100
            </div>
            <div className="text-xs text-slate-400">
              Subcontractor crew allocation bottleneck
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Active ML Models</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            </div>
            <div className="text-sm font-bold text-slate-200">
              BQML.BOOSTED_TREE
            </div>
            <div className="text-[11px] font-mono text-slate-400">
              VERTEX_FORECASTING_ARIMA
            </div>
          </div>
        </div>
      )}

      {/* Trajectory Forecast Chart & Feature Importance Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Forecast Trajectory Visualizer */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-cyan-400" />
              <h3 className="text-sm font-bold text-white">12-Month Cumulative Cost Forecast vs Baseline</h3>
            </div>
            <span className="text-[10px] font-mono text-slate-400 bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
              ARIMA_PLUS Confidence Envelope
            </span>
          </div>

          {/* CSS-based Bar / Trajectory Visualizer */}
          <div className="space-y-3 pt-2">
            {prediction?.forecast_trajectory_12_months?.slice(0, 6).map((pt, idx) => {
              const baselinePct = Math.min(100, (pt.baseline_cost_k / 4500) * 100);
              const predictedPct = Math.min(100, (pt.predicted_cost_k / 4500) * 100);
              return (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-slate-300 font-semibold">{pt.month} (Cumulative)</span>
                    <div className="flex items-center gap-3">
                      <span className="text-slate-400">Baseline: ${(pt.baseline_cost_k * 1000).toLocaleString()}</span>
                      <span className="text-cyan-400 font-bold">Predicted: ${(pt.predicted_cost_k * 1000).toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="h-3 w-full bg-slate-950 rounded-full overflow-hidden flex relative">
                    <div
                      style={{ width: `${baselinePct}%` }}
                      className="h-full bg-slate-700 rounded-l-full"
                    ></div>
                    <div
                      style={{ width: `${Math.max(0, predictedPct - baselinePct)}%` }}
                      className="h-full bg-cyan-500 rounded-r-full"
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono pt-3 border-t border-slate-800">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-sm bg-slate-700 inline-block"></span>
              <span>Baseline Approved Budget</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-sm bg-cyan-500 inline-block"></span>
              <span>BigQuery ML Projected Escalation</span>
            </div>
          </div>
        </div>

        {/* Feature Importance Ranking */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <Cpu className="w-4 h-4 text-purple-400" />
            <span>Key Variance Drivers</span>
          </div>

          <div className="space-y-3">
            {prediction?.feature_importance_ranking?.map((feat, idx) => (
              <div key={idx} className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-200 font-medium">{feat.feature_name}</span>
                  <span className="font-mono text-purple-400 font-bold">
                    {Math.round(feat.impact_weight * 100)}% Weight
                  </span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div
                    style={{ width: `${feat.impact_weight * 100}%` }}
                    className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full"
                  ></div>
                </div>
                <span className="text-[10px] text-slate-400 font-mono block">
                  Impact: {feat.risk_direction}
                </span>
              </div>
            ))}
          </div>

          {/* AI Executive Mitigation */}
          <div className="pt-2 border-t border-slate-800 space-y-2">
            <span className="text-xs font-semibold text-slate-300 block">AI Recommended Mitigations:</span>
            <ul className="space-y-1.5 text-xs text-slate-400">
              {prediction?.executive_mitigation_actions?.map((act, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 mt-0.5 flex-shrink-0" />
                  <span>{act}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
