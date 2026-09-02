import React, { useState } from "react";
import { 
  Code2, 
  Copy, 
  Check, 
  FileCode, 
  Terminal, 
  FileText, 
  Download, 
  Layers, 
  CheckCircle2, 
  FolderGit2,
  ExternalLink,
  ChevronRight
} from "lucide-react";
import { CODE_REPOSITORY } from "../data/codebase";
import { CodeFile } from "../types/pipeline";

export const CodeViewer: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<CodeFile>(CODE_REPOSITORY[0]);
  const [copied, setCopied] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(selectedFile.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadFile = () => {
    const blob = new Blob([selectedFile.content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = selectedFile.filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadAll = () => {
    const allContent = CODE_REPOSITORY.map(
      (f) => `/* ==========================================================================\n   FILE: ${f.path}\n   CATEGORY: ${f.category}\n   ========================================================================== */\n\n${f.content}\n\n`
    ).join("\n");

    const blob = new Blob([allContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "gcp_cloudrun_ai_pipeline_codebase.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  const lines = selectedFile.content.split("\n");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-purple-500/10 text-purple-400 border border-purple-500/20">
                PRODUCTION CODEBASE
              </span>
              <span className="text-xs text-slate-400 font-mono">FastAPI • Terraform • CI/CD • BigQuery SQL</span>
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight mt-1">
              Production Repository & Infrastructure Definitions
            </h2>
            <p className="text-xs text-slate-400 mt-1 max-w-2xl">
              Production-ready Python FastAPI application code, Dockerfile, Terraform IaC, GitHub Actions CI/CD workflow, and BigQuery analytics views.
            </p>
          </div>

          <button
            onClick={handleDownloadAll}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs transition shadow-md shadow-purple-600/20 cursor-pointer self-start sm:self-auto"
          >
            <Download className="w-4 h-4" />
            <span>Download Full Codebase</span>
          </button>
        </div>
      </div>

      {/* Explorer + Code Viewer Split Screen */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: File Tree Explorer */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3 lg:col-span-1">
          <div className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-2">
            <FolderGit2 className="w-4 h-4 text-purple-400" />
            <span>Project Explorer ({CODE_REPOSITORY.length} files)</span>
          </div>

          <div className="space-y-1">
            {CODE_REPOSITORY.map((file) => {
              const isSelected = selectedFile.filename === file.filename;
              return (
                <button
                  key={file.filename}
                  onClick={() => setSelectedFile(file)}
                  className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left text-xs transition cursor-pointer ${
                    isSelected
                      ? "bg-purple-600/20 text-purple-300 border border-purple-500/40 font-semibold"
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 border border-transparent"
                  }`}
                >
                  <div className="flex items-center gap-2 truncate">
                    <FileCode className={`w-4 h-4 flex-shrink-0 ${isSelected ? "text-purple-400" : "text-slate-500"}`} />
                    <div className="truncate">
                      <div className="truncate">{file.filename}</div>
                      <div className="text-[10px] text-slate-500 font-mono">{file.category}</div>
                    </div>
                  </div>
                  {isSelected && <ChevronRight className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Code Viewer */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden lg:col-span-3 flex flex-col">
          {/* File Tab Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between px-5 py-3.5 border-b border-slate-800 bg-slate-950/60 gap-3">
            <div className="flex items-center gap-2.5">
              <FileCode className="w-4 h-4 text-purple-400" />
              <div>
                <div className="text-xs font-mono font-bold text-white">{selectedFile.path}</div>
                <div className="text-[11px] text-slate-400">{selectedFile.description}</div>
              </div>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-auto">
              <span className="text-[10px] font-mono text-slate-500 bg-slate-900 px-2 py-1 rounded border border-slate-800">
                {lines.length} lines • {selectedFile.language.toUpperCase()}
              </span>
              <button
                onClick={handleCopyCode}
                className="flex items-center gap-1 px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 transition cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
              <button
                onClick={handleDownloadFile}
                className="flex items-center gap-1 px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 transition cursor-pointer"
                title="Download file"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Save</span>
              </button>
            </div>
          </div>

          {/* Syntax Code Canvas */}
          <div className="flex-1 bg-slate-950 p-4 overflow-x-auto font-mono text-xs text-slate-300 leading-relaxed max-h-[600px] select-text">
            <pre className="table">
              {lines.map((line, idx) => (
                <div key={idx} className="table-row hover:bg-slate-900/50">
                  <span className="table-cell pr-4 text-right select-none text-slate-600 font-mono text-[11px] w-10">
                    {idx + 1}
                  </span>
                  <span className="table-cell whitespace-pre text-slate-200">{line || " "}</span>
                </div>
              ))}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
