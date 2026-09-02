import React from "react";
import { 
  Boxes, 
  Cpu, 
  FileSpreadsheet, 
  TrendingUp, 
  FileText, 
  LayoutDashboard, 
  Code2, 
  BookOpen, 
  ShieldCheck, 
  Cloud, 
  Activity,
  ExternalLink
} from "lucide-react";
import { ActiveTab } from "../types/pipeline";

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  gcpStatus: {
    cloudRun: string;
    vertexAi: string;
    documentAi: string;
    bigQuery: string;
  };
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, gcpStatus }) => {
  const navItems = [
    { id: "overview", label: "Overview", icon: Cpu, badge: "System" },
    { id: "architecture", label: "Architecture", icon: Boxes, badge: "GCP Topology" },
    { id: "module1", label: "1. Takeoffs", icon: FileSpreadsheet, badge: "DocAI + Gemini" },
    { id: "module2", label: "2. Analytics", icon: TrendingUp, badge: "BQML + Vertex" },
    { id: "module3", label: "3. Contracts", icon: FileText, badge: "DocAI + CloudSQL" },
    { id: "executive_dashboard", label: "PM Dashboard", icon: LayoutDashboard, badge: "Looker Studio" },
    { id: "codebase", label: "Codebase", icon: Code2, badge: "FastAPI + CI/CD" },
    { id: "deployment_guide", label: "Setup Guide", icon: BookOpen, badge: "IaC & IAM" },
  ];

  return (
    <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Platform Info */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/20 text-white font-bold text-lg border border-blue-400/30">
              <Cloud className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-slate-100 tracking-tight text-base sm:text-lg">
                  Cloud Run <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-300">AI Pipeline</span>
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  Cloud Run v2.4
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                Automated Takeoffs • BigQuery ML Analytics • Contract Intelligence
              </p>
            </div>
          </div>

          {/* GCP Service Status Badges */}
          <div className="hidden lg:flex items-center gap-2 text-xs">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-800/80 border border-slate-700/60 text-slate-300">
              <span className="w-2 h-2 rounded-full bg-blue-400"></span>
              <span>Vertex AI</span>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-800/80 border border-slate-700/60 text-slate-300">
              <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
              <span>BigQuery ML</span>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-800/80 border border-slate-700/60 text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span>Document AI</span>
            </div>
          </div>

          {/* Quick Action / Status */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab("codebase")}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition shadow-sm cursor-pointer"
            >
              <Code2 className="w-4 h-4" />
              <span>Get Python Code</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs Bar */}
        <nav className="flex space-x-1 overflow-x-auto scrollbar-none py-2 border-t border-slate-800/60">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as ActiveTab)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? "bg-blue-600/15 text-blue-400 border border-blue-500/30 shadow-sm"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-blue-400" : "text-slate-400"}`} />
                <span>{item.label}</span>
                {isActive && (
                  <span className="hidden md:inline text-[10px] uppercase font-mono px-1.5 py-0.2 rounded bg-blue-500/20 text-blue-300">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
