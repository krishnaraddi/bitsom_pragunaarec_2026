import React, { useState, useEffect } from "react";
import { 
  LayoutDashboard, 
  TrendingUp, 
  FileSpreadsheet, 
  FileText, 
  AlertTriangle, 
  CheckCircle2, 
  BarChart3, 
  DollarSign, 
  Clock, 
  Activity, 
  ArrowUpRight, 
  Download, 
  ExternalLink,
  ShieldCheck,
  RefreshCw,
  Filter
} from "lucide-react";
import { UnifiedDashboardData } from "../types/pipeline";

export const ExecutiveDashboard: React.FC = () => {
  const [dashboardData, setDashboardData] = useState<UnifiedDashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedTrade, setSelectedTrade] = useState<string>("ALL");

  const fetchDashboardData = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/pipeline/unified-dashboard");
      const data = await res.json();
      setDashboardData(data);
    } catch (err) {
      console.error("Dashboard fetch failed", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleExportJSON = () => {
    if (!dashboardData) return;
    const blob = new Blob([JSON.stringify(dashboardData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `MegaProject_PM_Executive_Report_${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header with Project Profile & Actions */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                EXECUTIVE COCKPIT
              </span>
              <span className="text-xs text-slate-400 font-mono">Looker Studio Semantic View</span>
            </div>
            <h2 className="text-2xl font-extrabold text-white tracking-tight mt-1">
              {dashboardData?.project?.name || "OmniMetro Tower & Infrastructure Transit Hub"}
            </h2>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 mt-2 font-medium">
              <span>Client: <strong className="text-slate-200">Global Infrastructure Partners</strong></span>
              <span>•</span>
              <span>Contract Value: <strong className="text-emerald-400">$48,500,000 USD</strong></span>
              <span>•</span>
              <span>Stage: <strong className="text-slate-200">{dashboardData?.project?.stage || "Phase 2 Framing"}</strong></span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={fetchDashboardData}
              disabled={isLoading}
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition cursor-pointer"
              title="Refresh Telemetry"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin text-blue-400" : ""}`} />
            </button>
            <button
              onClick={handleExportJSON}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition shadow-md shadow-blue-600/20 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Export Executive Brief</span>
            </button>
          </div>
        </div>
      </div>

      {/* Unified 4-Pillar KPI Dashboard */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1: Overall Project Health Index */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2 relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Integrated AI Health Index</span>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
          </div>
          <div className="text-3xl font-extrabold text-white">
            {dashboardData?.project?.overall_health_index || 82.4} <span className="text-sm font-normal text-slate-400">/ 100</span>
          </div>
          <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
            <div
              style={{ width: `${dashboardData?.project?.overall_health_index || 82.4}%` }}
              className="h-full bg-gradient-to-r from-blue-500 to-emerald-400 rounded-full"
            ></div>
          </div>
          <div className="text-[11px] text-slate-400 font-mono">
            Nominal stability • 3 alerts flagged
          </div>
        </div>

        {/* Metric 2: Module 1 Takeoff vs Incurred Variance */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Module 1: Takeoff BOQ Variance</span>
            <FileSpreadsheet className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-3xl font-extrabold text-blue-400">
            +{dashboardData?.module1_takeoffs_summary?.variance_pct || 4.58}%
          </div>
          <div className="text-xs text-slate-300 font-mono">
            +${(dashboardData?.module1_takeoffs_summary?.variance_usd || 1570000).toLocaleString()} USD vs Budget
          </div>
          <div className="text-[11px] text-slate-400 font-mono">
            {dashboardData?.module1_takeoffs_summary?.total_items_in_bigquery || 1840} items in BigQuery
          </div>
        </div>

        {/* Metric 3: Module 2 Predictive Schedule Delay */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Module 2: ML Predicted Delay</span>
            <TrendingUp className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-3xl font-extrabold text-amber-400">
            +{dashboardData?.module2_predictive_summary?.predicted_delay_days || 19} Days
          </div>
          <div className="text-xs text-slate-300 font-mono">
            BQML ARIMA P90: 24 days
          </div>
          <div className="text-[11px] text-rose-400 font-mono">
            Overrun Risk: {dashboardData?.module2_predictive_summary?.cost_overrun_risk || "MEDIUM-HIGH"}
          </div>
        </div>

        {/* Metric 4: Module 3 Contract Risk Exposure */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Module 3: Contract Exposure</span>
            <FileText className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-3xl font-extrabold text-rose-400">
            ${(dashboardData?.module3_contract_summary?.liquidated_damages_exposure_usd || 285000).toLocaleString()}
          </div>
          <div className="text-xs text-slate-300 font-mono">
            {dashboardData?.module3_contract_summary?.open_compliance_alerts || 3} Active SLA Alerts
          </div>
          <div className="text-[11px] text-slate-400 font-mono">
            {dashboardData?.module3_contract_summary?.active_contracts || 14} contracts monitored
          </div>
        </div>
      </div>

      {/* Looker Studio Semantic Dashboard Simulator */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/30">
              <BarChart3 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Looker Studio Integrated Project Cockpit</h3>
              <p className="text-xs text-slate-400">Live BI feeds combining Takeoffs, Forecast Curves, and Compliance Risk</p>
            </div>
          </div>

          {/* Trade Filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={selectedTrade}
              onChange={(e) => setSelectedTrade(e.target.value)}
              className="bg-slate-950 border border-slate-700 text-xs text-slate-300 rounded-lg px-3 py-1.5 focus:outline-none focus:border-blue-500"
            >
              <option value="ALL">All CSI Divisions</option>
              <option value="CONCRETE">CSI-03 Concrete & Rebar</option>
              <option value="ENVELOPE">CSI-08 Facade & Glazing</option>
              <option value="MEP">CSI-15 Mechanical & Fire</option>
            </select>
          </div>
        </div>

        {/* 3 Cross-Module Synthesis Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Panel 1: Material Quantities Budget vs Actual */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                Takeoff Budget vs Procurement
              </span>
              <span className="text-[10px] font-mono text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded">
                Module 1 Feed
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <div className="flex justify-between text-slate-400 mb-1">
                  <span>Cast-in-place Concrete (m³)</span>
                  <span className="font-mono text-slate-200">14,200 / 14,800 m³</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div style={{ width: "95%" }} className="h-full bg-blue-500 rounded-full"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-slate-400 mb-1">
                  <span>Structural Rebar Steel (Tonnes)</span>
                  <span className="font-mono text-slate-200">1,820 / 1,750 T (+4%)</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div style={{ width: "104%" }} className="h-full bg-amber-500 rounded-full"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-slate-400 mb-1">
                  <span>Curtain Wall Facade Glazing (m²)</span>
                  <span className="font-mono text-slate-200">22,400 / 22,400 m²</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div style={{ width: "100%" }} className="h-full bg-emerald-500 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Panel 2: Predictive Delay & Overrun Drivers */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                Critical Path & Risk Bottlenecks
              </span>
              <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded">
                Module 2 Feed
              </span>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                <div>
                  <h5 className="font-bold text-slate-200">Structural Steel Supply Chain</h5>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Lead time extended +12 days due to mill backlog. Forecast indicates +$420k cost escalation.
                  </p>
                </div>
              </div>

              <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-rose-400 mt-0.5 flex-shrink-0" />
                <div>
                  <h5 className="font-bold text-slate-200">HVAC Trade Labor Deficit</h5>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    18% journeyman shortage risking Milestone 4 ceiling close-in deadline.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Panel 3: Active Legal Notices & Liquidated Damages */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                Contract Compliance Status
              </span>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                Module 3 Feed
              </span>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="p-2.5 rounded-lg bg-rose-950/30 border border-rose-800/60 flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-rose-400 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="flex items-center justify-between">
                    <h5 className="font-bold text-rose-300">Clause 8.4 Weather Notice</h5>
                    <span className="text-[9px] font-mono font-bold text-rose-400">18h REMAINING</span>
                  </div>
                  <p className="text-[11px] text-slate-300 mt-0.5">
                    File written extension claim with NOAA meteorological logs before 72h expiry.
                  </p>
                </div>
              </div>

              <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                <div>
                  <h5 className="font-bold text-slate-200">OSHA Safety Daily Logs</h5>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    100% compliant across last 14 consecutive site workdays.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
