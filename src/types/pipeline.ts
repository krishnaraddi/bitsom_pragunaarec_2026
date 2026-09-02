export type ActiveTab = 
  | "overview"
  | "architecture"
  | "module1"
  | "module2"
  | "module3"
  | "executive_dashboard"
  | "codebase"
  | "deployment_guide";

export interface TakeoffItem {
  item_code: string;
  category: string;
  component_name: string;
  dimensions: string;
  quantity: number;
  unit: string;
  unit_rate_usd: number;
  total_cost_usd: number;
  confidence_score: number;
  location_grid: string;
}

export interface TakeoffResponse {
  takeoff_id: string;
  project_id: string;
  blueprint_name: string;
  processing_timestamp: string;
  total_estimated_cost_usd: number;
  overall_confidence_score: number;
  summary_metrics: {
    concrete_volume_m3: number;
    structural_steel_tonnes: number;
    drywall_area_m2: number;
    glazing_area_m2: number;
    mep_component_count: number;
  };
  takeoff_items: TakeoffItem[];
  bigquery_target_table: string;
  document_ai_entities_matched: number;
  ai_architectural_notes: string;
}

export interface FeatureImportance {
  feature_name: string;
  impact_weight: number;
  risk_direction: string;
}

export interface ForecastPoint {
  month: string;
  baseline_cost_k: number;
  predicted_cost_k: number;
  p10_lower_k: number;
  p90_upper_k: number;
}

export interface PredictionResponse {
  prediction_id: string;
  model_pipeline: string;
  predicted_cost_overrun_pct: number;
  predicted_cost_overrun_usd: number;
  predicted_schedule_delay_days: number;
  confidence_interval_p90_delay_days: number;
  resource_utilization_risk_score: number;
  projected_completion_date_shift: string;
  risk_level: string;
  feature_importance_ranking: FeatureImportance[];
  forecast_trajectory_12_months: ForecastPoint[];
  executive_mitigation_actions: string[];
}

export interface ExtractedClause {
  clause_number: string;
  clause_title: string;
  risk_level: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  obligation_summary: string;
  critical_deadline_or_trigger?: string;
  potential_financial_impact?: string;
}

export interface ComplianceAlert {
  alert_id: string;
  severity: "INFO" | "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  description: string;
  action_required: string;
  sla_hours: number;
}

export interface ContractResponse {
  contract_id: string;
  contract_name: string;
  contract_type: string;
  overall_risk_score: number;
  risk_category: string;
  financial_exposure_cap_usd: number;
  liquidated_damages_rate_daily_usd: number;
  extracted_clauses: ExtractedClause[];
  compliance_alerts: ComplianceAlert[];
  database_sync_status: {
    bigquery_dataset: string;
    cloud_sql_table: string;
    looker_studio_view: string;
  };
  document_ai_extractor_confidence: number;
}

export interface UnifiedDashboardData {
  timestamp: string;
  project: {
    id: string;
    name: string;
    client: string;
    contract_value_usd: number;
    stage: string;
    overall_health_index: number;
  };
  module1_takeoffs_summary: {
    total_takeoffs_processed: number;
    total_items_in_bigquery: number;
    estimated_bill_of_quantities_usd: number;
    actual_procured_usd: number;
    variance_usd: number;
    variance_pct: number;
    data_freshness_seconds: number;
  };
  module2_predictive_summary: {
    cost_overrun_risk: string;
    predicted_overrun_pct: number;
    predicted_delay_days: number;
    active_bottlenecks: string[];
    arima_confidence_interval: string;
    bigquery_ml_models_active: number;
  };
  module3_contract_summary: {
    active_contracts: number;
    critical_clauses_monitored: number;
    open_compliance_alerts: number;
    liquidated_damages_exposure_usd: number;
    cloud_sql_sync_healthy: boolean;
  };
}

export interface CodeFile {
  filename: string;
  path: string;
  language: "python" | "dockerfile" | "yaml" | "sql" | "hcl" | "bash";
  category: "Backend API" | "Module 1" | "Module 2" | "Module 3" | "CI/CD & Docker" | "Terraform IaC" | "SQL Views";
  description: string;
  content: string;
}
