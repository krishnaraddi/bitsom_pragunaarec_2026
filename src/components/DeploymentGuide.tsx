import React, { useState } from "react";
import { 
  BookOpen, 
  Terminal, 
  Copy, 
  Check, 
  ShieldCheck, 
  Server, 
  Database, 
  Cloud, 
  GitBranch, 
  BarChart3, 
  CheckCircle2, 
  Layers, 
  Lock,
  ExternalLink
} from "lucide-react";

export const DeploymentGuide: React.FC = () => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const copyCode = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const steps = [
    {
      title: "1. Google Cloud Project Setup & API Enablement",
      description: "Initialize your GCP project environment and enable the required AI, Serverless, and Data APIs.",
      command: `# Set your target GCP Project and default region
gcloud config set project YOUR_GCP_PROJECT_ID
gcloud config set run/region us-central1

# Enable all required APIs for Cloud Run, Vertex AI, Document AI, BigQuery, and Cloud SQL
gcloud services enable \\
  run.googleapis.com \\
  aiplatform.googleapis.com \\
  documentai.googleapis.com \\
  bigquery.googleapis.com \\
  sqladmin.googleapis.com \\
  pubsub.googleapis.com \\
  artifactregistry.googleapis.com \\
  cloudbuild.googleapis.com \\
  iamcredentials.googleapis.com`,
    },
    {
      title: "2. IAM Least-Privilege Runtime Service Account",
      description: "Provision a dedicated service account for the Cloud Run microservice with strictly scoped role grants.",
      command: `# Create runtime service account
gcloud iam service-accounts create sa-cloudrun-ai-pipeline \\
  --display-name="Cloud Run AI Pipeline Runtime SA"

# Grant Vertex AI User role
gcloud projects add-iam-policy-binding YOUR_GCP_PROJECT_ID \\
  --member="serviceAccount:sa-cloudrun-ai-pipeline@YOUR_GCP_PROJECT_ID.iam.gserviceaccount.com" \\
  --role="roles/aiplatform.user"

# Grant Document AI Viewer / Processor role
gcloud projects add-iam-policy-binding YOUR_GCP_PROJECT_ID \\
  --member="serviceAccount:sa-cloudrun-ai-pipeline@YOUR_GCP_PROJECT_ID.iam.gserviceaccount.com" \\
  --role="roles/documentai.viewer"

# Grant BigQuery Data Editor and Job User
gcloud projects add-iam-policy-binding YOUR_GCP_PROJECT_ID \\
  --member="serviceAccount:sa-cloudrun-ai-pipeline@YOUR_GCP_PROJECT_ID.iam.gserviceaccount.com" \\
  --role="roles/bigquery.dataEditor"

gcloud projects add-iam-policy-binding YOUR_GCP_PROJECT_ID \\
  --member="serviceAccount:sa-cloudrun-ai-pipeline@YOUR_GCP_PROJECT_ID.iam.gserviceaccount.com" \\
  --role="roles/bigquery.jobUser"

# Grant Cloud Pub/Sub Publisher
gcloud projects add-iam-policy-binding YOUR_GCP_PROJECT_ID \\
  --member="serviceAccount:sa-cloudrun-ai-pipeline@YOUR_GCP_PROJECT_ID.iam.gserviceaccount.com" \\
  --role="roles/pubsub.publisher"`,
    },
    {
      title: "3. Provision Cloud Infrastructure via Terraform",
      description: "Deploy Cloud Storage buckets, BigQuery datasets, Cloud SQL Postgres, and Pub/Sub topics declaratively.",
      command: `# Navigate to the terraform directory in the codebase
cd terraform/

# Initialize Terraform providers
terraform init

# Review execution plan
terraform plan -var="project_id=YOUR_GCP_PROJECT_ID" -var="region=us-central1"

# Apply infrastructure provisioning
terraform apply -auto-approve -var="project_id=YOUR_GCP_PROJECT_ID" -var="region=us-central1"`,
    },
    {
      title: "4. Train BigQuery ML Predictive Models",
      description: "Execute in-database machine learning queries in BigQuery to train the project risk and delay forecasting models.",
      command: `-- Train BigQuery ML Boosted Tree Regressor for Cost Overrun
CREATE OR REPLACE MODEL \`construction_intelligence.model_project_risk\`
OPTIONS(
  model_type='BOOSTED_TREE_REGRESSOR',
  input_label_cols=['cost_overrun_pct'],
  max_iterations=50,
  learn_rate=0.08,
  tree_method='HIST'
) AS
SELECT
  budget_spent_pct,
  schedule_elapsed_pct,
  weather_delay_days,
  labor_shortage_pct,
  material_cost_index_delta,
  project_complexity_score,
  cost_overrun_pct
FROM
  \`construction_intelligence.historical_project_telemetry\`
WHERE
  project_status = 'COMPLETED';`,
    },
    {
      title: "5. Configure Document AI Processors",
      description: "Create Layout Parser and Custom Extractor processors in Document AI for blueprint OCR and contract intelligence.",
      command: `# Create Layout Parser processor for Blueprint Ingestion
gcloud documentai processors create \\
  --project=YOUR_GCP_PROJECT_ID \\
  --location=us \\
  --display-name="proc-blueprint-layout" \\
  --type=LAYOUT_PARSER_PROCESSOR

# Create Custom Extractor for Legal Contracts
gcloud documentai processors create \\
  --project=YOUR_GCP_PROJECT_ID \\
  --location=us \\
  --display-name="proc-legal-contract-extractor" \\
  --type=CUSTOM_EXTRACTION_PROCESSOR`,
    },
    {
      title: "6. Deploy Container to Google Cloud Run",
      description: "Build the container image using Google Cloud Build and deploy directly to Cloud Run.",
      command: `# Build and submit container image to Google Artifact Registry
gcloud builds submit --tag us-central1-docker.pkg.dev/YOUR_GCP_PROJECT_ID/ai-pipeline-repo/megaproject-pipeline:v1.0.0 .

# Deploy to Cloud Run with 2 vCPU, 4Gi Memory, and auto-scaling
gcloud run deploy megaproject-ai-pipeline \\
  --image=us-central1-docker.pkg.dev/YOUR_GCP_PROJECT_ID/ai-pipeline-repo/megaproject-pipeline:v1.0.0 \\
  --platform=managed \\
  --region=us-central1 \\
  --service-account=sa-cloudrun-ai-pipeline@YOUR_GCP_PROJECT_ID.iam.gserviceaccount.com \\
  --cpu=2 \\
  --memory=4Gi \\
  --concurrency=80 \\
  --min-instances=1 \\
  --max-instances=20 \\
  --set-env-vars="GCP_PROJECT_ID=YOUR_GCP_PROJECT_ID,GCP_REGION=us-central1" \\
  --allow-unauthenticated`,
    },
    {
      title: "7. Connect Looker Studio to BigQuery Semantic Views",
      description: "Link Looker Studio directly to the pre-compiled analytical views for zero-latency executive dashboards.",
      command: `# Looker Studio Connector Steps:
1. Open Looker Studio (https://lookerstudio.google.com/)
2. Create New Data Source -> Select 'BigQuery' Connector
3. Select Project: YOUR_GCP_PROJECT_ID
4. Select Dataset: 'construction_intelligence'
5. Select View: 'v_pm_executive_overview'
6. Enable automatic 15-minute scheduled cache refresh
7. Import pre-configured dashboard template metrics for:
   - Bill of Quantities Material Variance (Module 1)
   - 12-Month Predictive Trajectory & P90 Bands (Module 2)
   - Active Contract Liquidated Damages & SLA Gauges (Module 3)`,
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20">
            DEPLOYMENT PLAYBOOK
          </span>
          <span className="text-xs text-slate-400 font-mono">Google Cloud Platform Production Guide</span>
        </div>
        <h2 className="text-xl font-bold text-white tracking-tight mt-1">
          Step-by-Step Production Deployment Playbook
        </h2>
        <p className="text-xs text-slate-400 mt-1 max-w-3xl">
          Follow this operational guide to provision the Google Cloud infrastructure, configure least-privilege IAM security, train BigQuery ML models, and deploy the FastAPI container to Cloud Run.
        </p>
      </div>

      {/* Steps List */}
      <div className="space-y-4">
        {steps.map((step, idx) => (
          <div key={idx} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3 shadow-lg">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-sm font-bold text-white leading-snug">{step.title}</h3>
                <p className="text-xs text-slate-400 mt-1">{step.description}</p>
              </div>

              <button
                onClick={() => copyCode(step.command, idx)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 transition cursor-pointer flex-shrink-0"
              >
                {copiedIndex === idx ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Commands</span>
                  </>
                )}
              </button>
            </div>

            <div className="relative">
              <pre className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs font-mono text-cyan-300 overflow-x-auto leading-relaxed max-h-72">
                {step.command}
              </pre>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
