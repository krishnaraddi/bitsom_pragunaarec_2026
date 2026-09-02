import React, { useState, useEffect } from "react";
import { ActiveTab } from "./types/pipeline";
import { Navbar } from "./components/Navbar";
import { Overview } from "./components/Overview";
import { ArchitectureDiagram } from "./components/ArchitectureDiagram";
import { Module1Takeoffs } from "./components/Module1Takeoffs";
import { Module2Analytics } from "./components/Module2Analytics";
import { Module3Contracts } from "./components/Module3Contracts";
import { ExecutiveDashboard } from "./components/ExecutiveDashboard";
import { CodeViewer } from "./components/CodeViewer";
import { DeploymentGuide } from "./components/DeploymentGuide";
import { Cloud, ShieldCheck, Heart, Sparkles } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("overview");
  const [gcpStatus, setGcpStatus] = useState({
    cloudRun: "HEALTHY",
    vertexAi: "ACTIVE",
    documentAi: "ACTIVE",
    bigQuery: "STREAMING",
  });

  useEffect(() => {
    // Health check ping to prototype backend
    fetch("/api/health")
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "ok") {
          setGcpStatus((prev) => ({ ...prev, cloudRun: "HEALTHY" }));
        }
      })
      .catch(() => {
        console.log("Local prototype backend initialized");
      });
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-blue-500/30 selection:text-blue-200">
      {/* Top Navbar */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        gcpStatus={gcpStatus} 
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16">
        {activeTab === "overview" && <Overview setActiveTab={setActiveTab} />}
        {activeTab === "architecture" && <ArchitectureDiagram />}
        {activeTab === "module1" && <Module1Takeoffs />}
        {activeTab === "module2" && <Module2Analytics />}
        {activeTab === "module3" && <Module3Contracts />}
        {activeTab === "executive_dashboard" && <ExecutiveDashboard />}
        {activeTab === "codebase" && <CodeViewer />}
        {activeTab === "deployment_guide" && <DeploymentGuide />}
      </main>

      {/* Global Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-8 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Cloud className="w-4 h-4 text-blue-400" />
            <span className="font-semibold text-slate-400">Google Cloud Run AI Pipeline</span>
            <span>•</span>
            <span>Vertex AI Gemini 1.5 Pro</span>
            <span>•</span>
            <span>Document AI</span>
            <span>•</span>
            <span>BigQuery ML</span>
            <span>•</span>
            <span>Looker Studio</span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <span className="text-emerald-400 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              All GCP Services Operational
            </span>
            <span>•</span>
            <span>Architecture v2.4 (Enterprise Production)</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
