# 🏗️ Praguna Arec AI Transformation MVP

## 📌 Overview
This repository contains the MVP for **Praguna Arec’s AI‑Driven Transformation Suite**, built on Google Cloud.  
It integrates three modules:
1. **Automated Quantity Takeoffs** – AI‑powered blueprint parsing and material estimation  
2. **Predictive Project Analytics** – Forecasting costs, risks, and schedules  
3. **Contract Intelligence & Compliance** – Clause extraction, risk alerts, and compliance monitoring  

---

## 🧩 Architecture Diagram
![Architecture Diagram](docs/architecture.png)

**Flow:**
- **Data Sources:** CAD/PDF blueprints, project records, contracts  
- **AI Processing:** Vertex AI Gemini 1.5 Pro + Document AI + BigQuery ML  
- **Storage:** BigQuery + Cloud SQL  
- **Visualization:** Looker Studio dashboards & alerts  
- **Governance:** IAM, Responsible AI, Monitoring  

---

## ⚙️ Setup Instructions

### 1. Clone Repository
```bash
git clone https://github.com/<your-username>/praguna-arec-ai-mvp.git
cd praguna-arec-ai-mvp
