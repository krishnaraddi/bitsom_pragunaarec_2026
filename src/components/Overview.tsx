import React from "react";
import { 
  Cpu, 
  Boxes, 
  FileSpreadsheet, 
  TrendingUp, 
  FileText, 
  LayoutDashboard, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Database, 
  Server, 
  GitBranch, 
  Zap,
  Lock,
  Layers,
  BarChart3
} from "lucide-react";
import { ActiveTab } from "../types/pipeline";

interface OverviewProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export const Overview: React.FC<OverviewProps> = ({ setActiveTab }) => {
  return (
    <div className="space-y-8 pb-12">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950 border border-slate-800 p-6 sm:p-10 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-96 h-96 rounded-full bg-blue-500/10 blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-1/3 -mb-12 w-80 h-80 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-4xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold">
            <Cpu className="w-3.5 h-3.5" />
            <span>Production Architecture Prototype • Google Cloud Run & Vertex AI</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            Unified Mega-Project AI Pipeline on <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-300">Google Cloud Platform</span>
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-3xl">
            A comprehensive, production-grade cloud solution integrating <strong>Automated Quantity Takeoffs</strong>, <strong>Predictive Project Analytics</strong>, and <strong>Contract Intelligence</strong> into a unified high-concurrency FastAPI microservice on Google Cloud Run, powered by Vertex AI Gemini, Document AI, BigQuery ML, and Looker Studio.
          </p>

          {/* Quick Metrics Banner */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-800/80">
            <div className="bg-slate-800/60 rounded-xl p-3 border border-slate-700/40">
              <span className="text-xs text-slate-400 block font-medium">Pipeline Modules</span>
              <span className="text-lg font-bold text-white">3 Integrated</span>
            </div>
            <div className="bg-slate-800/60 rounded-xl p-3 border border-slate-700/40">
              <span className="text-xs text-slate-400 block font-medium">Compute Engine</span>
              <span className="text-lg font-bold text-cyan-400">Google Cloud Run</span>
            </div>
            <div className="bg-slate-800/60 rounded-xl p-3 border border-slate-700/40">
              <span className="text-xs text-slate-400 block font-medium">Core AI Models</span>
              <span className="text-lg font-bold text-blue-400">Gemini + BQML</span>
            </div>
            <div className="bg-slate-800/60 rounded-xl p-3 border border-slate-700/40">
              <span className="text-xs text-slate-400 block font-medium">CI/CD Automation</span>
              <span className="text-lg font-bold text-emerald-400">GitHub Actions</span>
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => setActiveTab("architecture")}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition shadow-lg shadow-blue-600/25 cursor-pointer"
            >
              <Boxes className="w-4 h-4" />
              <span>Explore Architecture Diagram</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveTab("executive_dashboard")}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-sm font-semibold transition cursor-pointer"
            >
              <LayoutDashboard className="w-4 h-4 text-cyan-400" />
              <span>Open PM Dashboard</span>
            </button>
            <button
              onClick={() => setActiveTab("codebase")}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800/70 hover:bg-slate-800 border border-slate-700/60 text-slate-300 text-sm font-semibold transition cursor-pointer"
            >
              <GitBranch className="w-4 h-4 text-purple-400" />
              <span>Inspect Python Codebase</span>
            </button>
          </div>
        </div>
      </div>

      {/* The 3 Core Modules Cards Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white tracking-tight">Three Integrated AI Intelligence Engines</h2>
            <p className="text-xs text-slate-400">Click any engine to launch the interactive live execution environment.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Module 1 */}
          <div 
            onClick={() => setActiveTab("module1")}
            className="group relative rounded-2xl bg-slate-900 border border-slate-800 hover:border-blue-500/50 p-6 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                <FileSpreadsheet className="w-6 h-6" />
              </div>

              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-blue-400 font-semibold">Module 1</span>
                <h3 className="text-lg font-bold text-white mt-1 group-hover:text-blue-300 transition-colors">
                  Automated Quantity Takeoffs
                </h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Ingests multi-discipline CAD/PDF blueprints from GCS, leverages <strong>Document AI OCR</strong> + <strong>Vertex AI Gemini 1.5 Pro</strong> multimodal spatial reasoning to extract dimensions, quantities, rebar tonnage, and streams into BigQuery.
                </p>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-800/80">
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                  <span>Multimodal dimension & CSI classification</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                  <span>Direct streaming into partitioned BigQuery</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                  <span>Confidence scoring & surveyor verification</span>
                </div>
              </div>
            </div>

            <div className="pt-5 flex items-center justify-between text-xs font-semibold text-blue-400 group-hover:text-blue-300">
              <span>Launch Takeoff Engine</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Module 2 */}
          <div 
            onClick={() => setActiveTab("module2")}
            className="group relative rounded-2xl bg-slate-900 border border-slate-800 hover:border-cyan-500/50 p-6 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/10 cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                <TrendingUp className="w-6 h-6" />
              </div>

              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-semibold">Module 2</span>
                <h3 className="text-lg font-bold text-white mt-1 group-hover:text-cyan-300 transition-colors">
                  Predictive Project Analytics
                </h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Applies <strong>BigQuery ML (Boosted Tree & ARIMA_PLUS)</strong> and <strong>Vertex AI Forecasting</strong> to historical telemetry to predict cost overrun percentages, critical schedule delays, and resource bottlenecks.
                </p>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-800/80">
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>ARIMA_PLUS 12-month cost forecast</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>P10-P90 delay confidence intervals</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>REST API on Cloud Run + Looker Studio views</span>
                </div>
              </div>
            </div>

            <div className="pt-5 flex items-center justify-between text-xs font-semibold text-cyan-400 group-hover:text-cyan-300">
              <span>Run Predictive Models</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Module 3 */}
          <div 
            onClick={() => setActiveTab("module3")}
            className="group relative rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 p-6 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/10 cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                <FileText className="w-6 h-6" />
              </div>

              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 font-semibold">Module 3</span>
                <h3 className="text-lg font-bold text-white mt-1 group-hover:text-emerald-300 transition-colors">
                  Contract Intelligence & Compliance
                </h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Ingests legal contracts, parses clauses with <strong>Document AI Custom Extractor</strong> + <strong>Gemini 1.5 Pro</strong>, dual-stores in BigQuery & Cloud SQL PostgreSQL, and triggers automated compliance alerts.
                </p>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-800/80">
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Liquidated damages & weather notice parsing</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Dual storage: BigQuery audit + Cloud SQL</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Pub/Sub automated SLA compliance triggers</span>
                </div>
              </div>
            </div>

            <div className="pt-5 flex items-center justify-between text-xs font-semibold text-emerald-400 group-hover:text-emerald-300">
              <span>Analyze Contracts</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </div>

      {/* Enterprise Architecture Highlights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4">
          <div className="flex items-center gap-2 text-white font-bold text-base">
            <Server className="w-5 h-5 text-blue-400" />
            <span>Cloud Run Integration Architecture</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            The solution packages a single unified Python FastAPI microservice running inside an unprivileged distroless container on Cloud Run with auto-scaling (1 to 20 instances), sub-second cold starts, and built-in concurrency handling up to 80 simultaneous requests per container.
          </p>

          <div className="space-y-2.5 pt-2">
            <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-800/50 border border-slate-700/40">
              <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 mt-0.5">
                <Zap className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">Unified REST API Endpoints</h4>
                <p className="text-[11px] text-slate-400">
                  Exposes <code className="text-blue-300">/api/v1/takeoffs</code>, <code className="text-cyan-300">/api/v1/analytics</code>, <code className="text-emerald-300">/api/v1/contracts</code>, and <code className="text-indigo-300">/api/v1/dashboard</code>.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-800/50 border border-slate-700/40">
              <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 mt-0.5">
                <Database className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">Polyglot Storage & Analytical Views</h4>
                <p className="text-[11px] text-slate-400">
                  Partitioned BigQuery for multi-terabyte analytical queries and BigQuery ML models; Cloud SQL PostgreSQL for operational contract state and live SLA monitoring.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-800/50 border border-slate-700/40">
              <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400 mt-0.5">
                <BarChart3 className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">Looker Studio Semantic Bridge</h4>
                <p className="text-[11px] text-slate-400">
                  Pre-compiled SQL views unify BOQ variance, predictive risk bands, and contract exposure into real-time executive dashboards.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4">
          <div className="flex items-center gap-2 text-white font-bold text-base">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <span>Security, CI/CD & Responsible AI</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Engineered with strict enterprise defense-in-depth principles: zero hardcoded secrets, Workload Identity Federation for keyless GitHub Actions deployments, and automated safety filters.
          </p>

          <div className="space-y-2.5 pt-2">
            <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-800/50 border border-slate-700/40">
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 mt-0.5">
                <Lock className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">IAM Least Privilege & Workload Identity</h4>
                <p className="text-[11px] text-slate-400">
                  Granular roles (<code className="text-slate-300">roles/aiplatform.user</code>, <code className="text-slate-300">roles/bigquery.dataEditor</code>) bound exclusively to the Cloud Run runtime service account.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-800/50 border border-slate-700/40">
              <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 mt-0.5">
                <Layers className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">Responsible AI Confidence Guardrails</h4>
                <p className="text-[11px] text-slate-400">
                  Automated confidence gating (&gt; 0.75 threshold) flags ambiguous blueprint dimensions or legal clauses for Human-in-the-Loop surveyor sign-off.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-800/50 border border-slate-700/40">
              <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 mt-0.5">
                <GitBranch className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">End-to-End GitHub Actions Pipeline</h4>
                <p className="text-[11px] text-slate-400">
                  Automated pytest suite, Black/Flake8 linting, Google Artifact Registry container build, and atomic blue/green deployment to Cloud Run.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
