import React, { useState } from "react";
import { 
  Boxes, 
  Database, 
  Server, 
  Cloud, 
  FileSpreadsheet, 
  TrendingUp, 
  FileText, 
  BarChart3, 
  ShieldCheck, 
  Zap, 
  ArrowRight, 
  Layers, 
  Activity, 
  Cpu, 
  BellRing,
  Info,
  CheckCircle,
  ExternalLink,
  Lock
} from "lucide-react";

interface NodeDetail {
  id: string;
  name: string;
  category: string;
  gcpService: string;
  description: string;
  iamRole: string;
  latencySlo: string;
  inputFormat: string;
  outputFormat: string;
  codeSnippet: string;
}

const ARCHITECTURE_NODES: Record<string, NodeDetail> = {
  gcs: {
    id: "gcs",
    name: "Cloud Storage (GCS)",
    category: "Ingestion Storage",
    gcpService: "Google Cloud Storage",
    description: "Ingests raw high-resolution CAD drawings, structural PDF blueprints, legal FIDIC contracts, and environmental compliance forms with uniform bucket-level access.",
    iamRole: "roles/storage.objectViewer",
    latencySlo: "< 150ms TTFB",
    inputFormat: "application/pdf, application/dwg, application/dxf",
    outputFormat: "GCS URI (gs://megaproject-bucket/...)",
    codeSnippet: `gcs_client = storage.Client()
blob = gcs_client.bucket("megaproject-blueprints").get_blob("Level_04_Structural.pdf")
file_bytes = blob.download_as_bytes()`
  },
  docai: {
    id: "docai",
    name: "Document AI",
    category: "OCR & Document Processing",
    gcpService: "Cloud Document AI",
    description: "Leverages Layout Parser to extract high-density spatial text, tables, dimensions, and custom contract extractors for legal clause entity recognition.",
    iamRole: "roles/documentai.viewer",
    latencySlo: "~1.2s per 10-page document",
    inputFormat: "GCS PDF Document URI",
    outputFormat: "documentai.Document (Text, Tables, Bounding Boxes)",
    codeSnippet: `client = documentai.DocumentProcessorServiceClient()
request = documentai.ProcessRequest(
    name=client.processor_path(PROJECT_ID, "us", "proc_layout_01"),
    gcs_document=documentai.GcsDocument(gcs_uri=uri, mime_type="application/pdf")
)
result = client.process_document(request=request)`
  },
  vertex_gemini: {
    id: "vertex_gemini",
    name: "Vertex AI Gemini 1.5 Pro",
    category: "Multimodal Foundation Model",
    gcpService: "Google Cloud Vertex AI",
    description: "Performs complex spatial reasoning on CAD dimensions, calculates material volumes (concrete m³, rebar steel tonnage), and parses legal indemnity risks.",
    iamRole: "roles/aiplatform.user",
    latencySlo: "1.4s - 2.8s (Streaming / JSON)",
    inputFormat: "Multimodal Bounding Boxes + OCR Context Prompt",
    outputFormat: "Strict Pydantic JSON Schema (CSI MasterFormat Takeoffs)",
    codeSnippet: `vertexai.init(project=PROJECT_ID, location="us-central1")
model = GenerativeModel("gemini-1.5-pro-002")
response = model.generate_content(
    prompt,
    generation_config=GenerationConfig(
        temperature=0.2,
        response_mime_type="application/json"
    )
)`
  },
  cloud_run: {
    id: "cloud_run",
    name: "Google Cloud Run",
    category: "Serverless Container Runtime",
    gcpService: "Cloud Run v2",
    description: "Hosts the unified Python FastAPI application with automatic zero-to-N autoscaling, sub-second cold starts, and concurrency handling up to 80 requests/container.",
    iamRole: "roles/run.invoker (or service-to-service auth)",
    latencySlo: "< 25ms internal overhead",
    inputFormat: "HTTP REST / JSON (OpenAPI 3.0)",
    outputFormat: "HTTP 200 OK + JSON Payload + X-Trace Headers",
    codeSnippet: `app = FastAPI(title="Mega-Project AI Unified Pipeline")
app.include_router(takeoffs_router, prefix="/api/v1/takeoffs")
app.include_router(analytics_router, prefix="/api/v1/analytics")
app.include_router(contracts_router, prefix="/api/v1/contracts")`
  },
  bqml: {
    id: "bqml",
    name: "BigQuery & BigQuery ML",
    category: "Data Warehouse & In-Database ML",
    gcpService: "BigQuery ML + Storage",
    description: "Stores partitioned takeoff item tables, historical milestone datasets, and executes ARIMA_PLUS and Boosted Tree models for cost overrun & schedule delay prediction.",
    iamRole: "roles/bigquery.dataEditor, roles/bigquery.jobUser",
    latencySlo: "200ms - 800ms per analytical query",
    inputFormat: "Streaming JSON rows & historical SQL tables",
    outputFormat: "Forecast trajectory arrays & P10-P90 confidence bounds",
    codeSnippet: `SELECT * FROM ML.PREDICT(
  MODEL \`construction_intelligence.model_project_risk\`,
  (SELECT budget_spent_pct, schedule_elapsed_pct, weather_delay_days)
)`
  },
  cloud_sql: {
    id: "cloud_sql",
    name: "Cloud SQL (PostgreSQL)",
    category: "Transactional Relational Database",
    gcpService: "Cloud SQL for PostgreSQL",
    description: "Stores live contract records, SLA countdown deadlines, active milestone registries, and real-time compliance alert states for operational queries.",
    iamRole: "roles/cloudsql.client",
    latencySlo: "< 10ms indexed transactional query",
    inputFormat: "SQL DDL / ACID Transactions",
    outputFormat: "PostgreSQL Rows (contracts_registry, compliance_alerts)",
    codeSnippet: `async with pool.acquire() as conn:
    await conn.execute("""
        INSERT INTO contracts_registry (contract_id, risk_score, liquidated_damages)
        VALUES ($1, $2, $3)
    """, contract_id, risk_score, l_damages)`
  },
  pubsub: {
    id: "pubsub",
    name: "Cloud Pub/Sub",
    category: "Asynchronous Messaging",
    gcpService: "Google Cloud Pub/Sub",
    description: "Dispatches critical compliance violations (e.g. 72h Weather Notice deadline expiring, OSHA safety alerts) to Slack, PagerDuty, and email webhooks.",
    iamRole: "roles/pubsub.publisher",
    latencySlo: "< 50ms publish latency",
    inputFormat: "JSON Alert Payload",
    outputFormat: "Pub/Sub Message to Push/Pull Subscribers",
    codeSnippet: `publisher = pubsub_v1.PublisherClient()
topic_path = publisher.topic_path(PROJECT_ID, "compliance-alerts-topic")
publisher.publish(topic_path, json.dumps(alert_data).encode("utf-8"))`
  },
  looker_studio: {
    id: "looker_studio",
    name: "Looker Studio",
    category: "BI & Executive Visualization",
    gcpService: "Looker Studio Enterprise",
    description: "Visualizes live cross-module intelligence: Bill of Quantities budget vs actuals, BigQuery ML forecast curves, and contract legal risk exposure gauges.",
    iamRole: "BigQuery Viewer on semantic dataset",
    latencySlo: "Real-time auto-refreshing dashboard",
    inputFormat: "Direct BigQuery Views (v_takeoff_procurement, v_project_risk)",
    outputFormat: "Interactive Executive Cockpit & Embeddable Reports",
    codeSnippet: `-- Semantic SQL View for Looker Studio
CREATE OR REPLACE VIEW \`construction_intelligence.v_pm_executive_overview\` AS
SELECT * FROM \`construction_intelligence.v_takeoff_procurement_variance\`
JOIN \`construction_intelligence.v_project_risk_forecast\` USING (project_id)`
  }
};

export const ArchitectureDiagram: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<"all" | "module1" | "module2" | "module3">("all");
  const [activeNode, setActiveNode] = useState<NodeDetail>(ARCHITECTURE_NODES.cloud_run);

  return (
    <div className="space-y-6">
      {/* Header & Flow Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-2xl p-5">
        <div>
          <div className="flex items-center gap-2 text-white font-bold text-lg">
            <Boxes className="w-5 h-5 text-blue-400" />
            <span>End-to-End Google Cloud Platform Architecture</span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Interactive topology illustrating how the three AI modules connect through Cloud Run into BigQuery and Looker Studio.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 bg-slate-800/80 p-1 rounded-xl border border-slate-700/60 self-start sm:self-auto">
          <button
            onClick={() => setSelectedFilter("all")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
              selectedFilter === "all" ? "bg-blue-600 text-white shadow-sm" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            All Services
          </button>
          <button
            onClick={() => setSelectedFilter("module1")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
              selectedFilter === "module1" ? "bg-blue-500/20 text-blue-400 border border-blue-500/30" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            1. Takeoffs Flow
          </button>
          <button
            onClick={() => setSelectedFilter("module2")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
              selectedFilter === "module2" ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            2. Analytics Flow
          </button>
          <button
            onClick={() => setSelectedFilter("module3")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
              selectedFilter === "module3" ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            3. Contracts Flow
          </button>
        </div>
      </div>

      {/* Interactive Visual Canvas */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 relative overflow-hidden shadow-xl">
        <div className="text-[11px] font-mono text-slate-500 mb-4 flex items-center justify-between">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            CLICK ANY COMPONENT NODE TO INSPECT IAM ROLES, LATENCY & CODE
          </span>
          <span className="text-slate-400 font-sans">Region: us-central1 (Iowa)</span>
        </div>

        {/* 4 Architectural Columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 sm:gap-6 relative">
          {/* Column 1: Ingestion */}
          <div className="space-y-4">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800 pb-2 flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-slate-800 text-slate-300 text-[10px] flex items-center justify-center font-mono">1</span>
              <span>Ingestion Layer</span>
            </div>

            {/* GCS Node */}
            <div
              onClick={() => setActiveNode(ARCHITECTURE_NODES.gcs)}
              className={`p-4 rounded-xl border transition-all cursor-pointer ${
                activeNode.id === "gcs"
                  ? "bg-blue-900/30 border-blue-500 shadow-lg shadow-blue-500/10 ring-1 ring-blue-500"
                  : "bg-slate-800/60 border-slate-700/60 hover:border-slate-600"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-blue-500/20 text-blue-400">
                  <Cloud className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Cloud Storage (GCS)</h4>
                  <p className="text-[10px] text-slate-400">Raw CAD, PDFs & Contracts</p>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between text-[10px] text-slate-400 border-t border-slate-700/40 pt-2 font-mono">
                <span>gs://blueprints-bucket</span>
                <span className="text-emerald-400">Uniform Access</span>
              </div>
            </div>

            {/* Document AI Node */}
            <div
              onClick={() => setActiveNode(ARCHITECTURE_NODES.docai)}
              className={`p-4 rounded-xl border transition-all cursor-pointer ${
                activeNode.id === "docai"
                  ? "bg-indigo-900/30 border-indigo-500 shadow-lg shadow-indigo-500/10 ring-1 ring-indigo-500"
                  : "bg-slate-800/60 border-slate-700/60 hover:border-slate-600"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-indigo-500/20 text-indigo-400">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Document AI</h4>
                  <p className="text-[10px] text-slate-400">Layout Parser & OCR Tables</p>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between text-[10px] text-slate-400 border-t border-slate-700/40 pt-2 font-mono">
                <span>Custom Extractor</span>
                <span className="text-indigo-400">v1.0-GA</span>
              </div>
            </div>
          </div>

          {/* Column 2: AI Core Intelligence */}
          <div className="space-y-4">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800 pb-2 flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-slate-800 text-slate-300 text-[10px] flex items-center justify-center font-mono">2</span>
              <span>AI Intelligence Layer</span>
            </div>

            {/* Vertex AI Gemini Node */}
            <div
              onClick={() => setActiveNode(ARCHITECTURE_NODES.vertex_gemini)}
              className={`p-4 rounded-xl border transition-all cursor-pointer ${
                activeNode.id === "vertex_gemini"
                  ? "bg-purple-900/30 border-purple-500 shadow-lg shadow-purple-500/10 ring-1 ring-purple-500"
                  : "bg-slate-800/60 border-slate-700/60 hover:border-slate-600"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-purple-500/20 text-purple-400">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Vertex AI Gemini 1.5 Pro</h4>
                  <p className="text-[10px] text-slate-400">Spatial Takeoffs & Legal AI</p>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between text-[10px] text-slate-400 border-t border-slate-700/40 pt-2 font-mono">
                <span>Multimodal 2M Context</span>
                <span className="text-purple-400">Pydantic Schema</span>
              </div>
            </div>

            {/* BigQuery ML Engine Node */}
            <div
              onClick={() => setActiveNode(ARCHITECTURE_NODES.bqml)}
              className={`p-4 rounded-xl border transition-all cursor-pointer ${
                activeNode.id === "bqml"
                  ? "bg-cyan-900/30 border-cyan-500 shadow-lg shadow-cyan-500/10 ring-1 ring-cyan-500"
                  : "bg-slate-800/60 border-slate-700/60 hover:border-slate-600"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-cyan-500/20 text-cyan-400">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">BigQuery ML & Vertex</h4>
                  <p className="text-[10px] text-slate-400">ARIMA_PLUS & Boosted Trees</p>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between text-[10px] text-slate-400 border-t border-slate-700/40 pt-2 font-mono">
                <span>Cost & Delay Forecast</span>
                <span className="text-cyan-400">P10-P90 Bands</span>
              </div>
            </div>
          </div>

          {/* Column 3: Cloud Run Microservices */}
          <div className="space-y-4">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800 pb-2 flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-slate-800 text-slate-300 text-[10px] flex items-center justify-center font-mono">3</span>
              <span>Unified Microservice</span>
            </div>

            {/* Cloud Run Service Node */}
            <div
              onClick={() => setActiveNode(ARCHITECTURE_NODES.cloud_run)}
              className={`p-4 rounded-xl border transition-all cursor-pointer relative overflow-hidden ${
                activeNode.id === "cloud_run"
                  ? "bg-blue-900/40 border-blue-400 shadow-lg shadow-blue-500/20 ring-2 ring-blue-500"
                  : "bg-slate-800/70 border-slate-700/70 hover:border-slate-600"
              }`}
            >
              <div className="absolute top-2 right-2 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                <span className="text-[9px] font-mono font-bold bg-blue-500/20 text-blue-300 px-1.5 py-0.5 rounded">
                  PORT 8080
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-blue-500/20 text-blue-400">
                  <Server className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Google Cloud Run</h4>
                  <p className="text-[10px] text-slate-400">FastAPI Unified Pipeline</p>
                </div>
              </div>

              <div className="mt-3 space-y-1 text-[10px] font-mono text-slate-300 bg-slate-900/80 p-2 rounded-lg border border-slate-800">
                <div className="flex items-center justify-between text-blue-300">
                  <span>POST /api/v1/takeoffs</span>
                  <span className="text-emerald-400">200 OK</span>
                </div>
                <div className="flex items-center justify-between text-cyan-300">
                  <span>POST /api/v1/analytics</span>
                  <span className="text-emerald-400">200 OK</span>
                </div>
                <div className="flex items-center justify-between text-emerald-300">
                  <span>POST /api/v1/contracts</span>
                  <span className="text-emerald-400">200 OK</span>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between text-[10px] text-slate-400 border-t border-slate-700/40 pt-2 font-mono">
                <span>Concurrency: 80</span>
                <span className="text-emerald-400">Auto-scale 1-20</span>
              </div>
            </div>

            {/* Cloud SQL Node */}
            <div
              onClick={() => setActiveNode(ARCHITECTURE_NODES.cloud_sql)}
              className={`p-4 rounded-xl border transition-all cursor-pointer ${
                activeNode.id === "cloud_sql"
                  ? "bg-emerald-900/30 border-emerald-500 shadow-lg shadow-emerald-500/10 ring-1 ring-emerald-500"
                  : "bg-slate-800/60 border-slate-700/60 hover:border-slate-600"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Cloud SQL PostgreSQL</h4>
                  <p className="text-[10px] text-slate-400">Contracts Registry & Live SLAs</p>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between text-[10px] text-slate-400 border-t border-slate-700/40 pt-2 font-mono">
                <span>Postgres 15</span>
                <span className="text-emerald-400">ACID Storage</span>
              </div>
            </div>
          </div>

          {/* Column 4: Alerting & BI Presentation */}
          <div className="space-y-4">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800 pb-2 flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-slate-800 text-slate-300 text-[10px] flex items-center justify-center font-mono">4</span>
              <span>Presentation & Alerts</span>
            </div>

            {/* Looker Studio Node */}
            <div
              onClick={() => setActiveNode(ARCHITECTURE_NODES.looker_studio)}
              className={`p-4 rounded-xl border transition-all cursor-pointer ${
                activeNode.id === "looker_studio"
                  ? "bg-amber-900/30 border-amber-500 shadow-lg shadow-amber-500/10 ring-1 ring-amber-500"
                  : "bg-slate-800/60 border-slate-700/60 hover:border-slate-600"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Looker Studio</h4>
                  <p className="text-[10px] text-slate-400">Unified PM Cockpit</p>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between text-[10px] text-slate-400 border-t border-slate-700/40 pt-2 font-mono">
                <span>BigQuery Views</span>
                <span className="text-amber-400">Real-time BI</span>
              </div>
            </div>

            {/* Pub/Sub Node */}
            <div
              onClick={() => setActiveNode(ARCHITECTURE_NODES.pubsub)}
              className={`p-4 rounded-xl border transition-all cursor-pointer ${
                activeNode.id === "pubsub"
                  ? "bg-rose-900/30 border-rose-500 shadow-lg shadow-rose-500/10 ring-1 ring-rose-500"
                  : "bg-slate-800/60 border-slate-700/60 hover:border-slate-600"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-rose-500/20 text-rose-400">
                  <BellRing className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Cloud Pub/Sub</h4>
                  <p className="text-[10px] text-slate-400">Compliance & Risk Webhooks</p>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between text-[10px] text-slate-400 border-t border-slate-700/40 pt-2 font-mono">
                <span>Slack / PagerDuty</span>
                <span className="text-rose-400">&lt;50ms Delivery</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Selected Node Deep-Dive Inspector */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-400">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase text-blue-400 font-semibold">{activeNode.category}</span>
              <h3 className="text-base font-bold text-white">{activeNode.name}</h3>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <div className="px-2.5 py-1 rounded-md bg-slate-800 border border-slate-700 font-mono text-slate-300">
              Latency SLO: <strong className="text-emerald-400">{activeNode.latencySlo}</strong>
            </div>
            <div className="px-2.5 py-1 rounded-md bg-slate-800 border border-slate-700 font-mono text-slate-300">
              GCP Product: <strong className="text-cyan-400">{activeNode.gcpService}</strong>
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed">
          {activeNode.description}
        </p>

        {/* Technical Specs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/40 space-y-1">
            <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
              <Lock className="w-3.5 h-3.5 text-amber-400" />
              <span>Required IAM Role</span>
            </div>
            <code className="text-xs font-mono text-amber-300 block">{activeNode.iamRole}</code>
          </div>

          <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/40 space-y-1">
            <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
              <Layers className="w-3.5 h-3.5 text-blue-400" />
              <span>Input Ingestion Format</span>
            </div>
            <code className="text-xs font-mono text-blue-300 block truncate">{activeNode.inputFormat}</code>
          </div>

          <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/40 space-y-1">
            <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>Output / Analytical Contract</span>
            </div>
            <code className="text-xs font-mono text-emerald-300 block truncate">{activeNode.outputFormat}</code>
          </div>
        </div>

        {/* Live Python Integration Code Snippet */}
        <div className="space-y-2 pt-2">
          <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
            <span>Production SDK Integration Code:</span>
            <span className="font-mono text-[10px] text-slate-500">Google Cloud SDK (Python 3.11)</span>
          </div>
          <pre className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs font-mono text-cyan-300 overflow-x-auto leading-relaxed">
            {activeNode.codeSnippet}
          </pre>
        </div>
      </div>
    </div>
  );
};
