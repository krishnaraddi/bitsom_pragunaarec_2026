export interface BlueprintPreset {
  id: string;
  name: string;
  discipline: string;
  project: string;
  description: string;
  blueprintText: string;
  specNotes: string;
  thumbnailBadge: string;
}

export const BLUEPRINT_PRESETS: BlueprintPreset[] = [
  {
    id: "bp-struct-04",
    name: "Structural Framing & Slab Plan (Level 04)",
    discipline: "Structural Engineering",
    project: "PRJ-METRO-08 OmniTower",
    description: "Multi-bay post-tensioned reinforced concrete floor plate with 12 structural columns and shear core.",
    thumbnailBadge: "CSI-03000 Concrete",
    blueprintText: `DRAWING REF: S-401 REV C
PROJECT: OmniMetro High-Rise Tower (Level 04 Deck)
SCALE: 1:100 @ A1
SPECIFICATIONS:
- Columns C1-C12: 600mm x 600mm Cast-in-place C35/45 concrete, 3.8m clear height (12 units).
- Primary Beams B1-B8: 400mm x 700mm, span 8.5m with 6x T25 top & bottom steel rebar.
- Elevated Slab: 1500 m² overall floor plate, 250mm thickness, Post-Tensioned bonded tendons.
- Core Shear Walls: 300mm thick, 2x 14m length, double rebar curtain Fe500D.
- High-Tensile Steel Rebar: Calculated at 115 kg/m³ for slabs and 160 kg/m³ for columns/beams.
- Embedded Baseplates: 24 units Grade 8.8 galvanized anchors (M24x450mm).`,
    specNotes: "ACI 318-19 compliant. Minimum 28-day cylinder compressive strength f'c = 45 MPa."
  },
  {
    id: "bp-facade-01",
    name: "Perimeter Unitized Curtain Wall & Glazing",
    discipline: "Building Envelope",
    project: "PRJ-METRO-08 OmniTower",
    description: "Exterior high-performance double-glazed facade panels with thermal break aluminum mullions.",
    thumbnailBadge: "CSI-08000 Openings",
    blueprintText: `DRAWING REF: A-502 REV B
PROJECT: Facade Systems Level 02 to 24
SCALE: 1:50 Detail
SPECIFICATIONS:
- Unitized Curtain Wall Panels (Type CW-A): 1500mm x 3800mm modules, Total Area = 2850 m².
- Low-E Double Insulated Glass Units: 6mm Toughened Outer + 16mm Argon Cavity + 6mm Laminated Inner (SHGC < 0.28, U-value = 1.3 W/m²K).
- Extruded Aluminum Mullions: Anodized 6063-T6 alloy, 180mm depth, 480 linear meters.
- Silicone Weatherproofing Sealants: Dow Corning 795, 3200 linear meters.
- Louvered Spandrel Panels: 650 m² insulated aluminum composite panels (Rockwool core 50mm).`,
    specNotes: "ASTM E283 air infiltration and ASTM E330 structural performance tested."
  },
  {
    id: "bp-mep-02",
    name: "Central HVAC Mechanical & Fire Risers",
    discipline: "MEP Engineering",
    project: "PRJ-METRO-08 OmniTower",
    description: "HVAC ducting, chilled water risers, VAV terminal units, and fire suppression sprinklers.",
    thumbnailBadge: "CSI-15000 Mechanical",
    blueprintText: `DRAWING REF: M-301 REV A
PROJECT: Level 04 Mechanical Distribution
SCALE: 1:100
SPECIFICATIONS:
- Galvanized Steel Rectangular Ductwork: 1200mm x 600mm main headers (340 linear meters, 1.2mm sheet gauge).
- Variable Air Volume (VAV) Terminal Boxes: 28 units with DDC electric reheat coils (500-1200 CFM).
- Chilled Water Piping: 150mm Ø Schedule 40 seamless carbon steel (180 linear meters insulated with 25mm Armaflex).
- UL-555 Fire & Smoke Dampers: 42 motorized units with 24V actuators and micro-switch status indicators.
- Quick-Response Fire Sprinkler Heads: 180 pendent brass heads (K-factor 5.6, 68°C glass bulb).`,
    specNotes: "NFPA 13 & ASHRAE 90.1 standard. Pressure tested to 1.5x working head for 4 hours."
  }
];

export const DEFAULT_TAKEOFFS_BY_PRESET: Record<string, any> = {
  "bp-struct-04": {
    takeoff_id: "TKF-STRUCT-7841",
    project_id: "PRJ-GCP-METRO-08",
    blueprint_name: "Structural Framing & Slab Plan (Level 04)",
    processing_timestamp: new Date().toISOString(),
    total_estimated_cost_usd: 1485200,
    overall_confidence_score: 0.95,
    summary_metrics: {
      concrete_volume_m3: 375.5,
      structural_steel_tonnes: 48.2,
      drywall_area_m2: 2400.0,
      glazing_area_m2: 850.0,
      mep_component_count: 162
    },
    takeoff_items: [
      { item_code: "CSI-03300", category: "Concrete", component_name: "Cast-in-place Columns C1-C12 (600x600mm)", dimensions: "600x600x3800mm (x12)", quantity: 164.2, unit: "m³", unit_rate_usd: 480, total_cost_usd: 78816, confidence_score: 0.96, location_grid: "Grids A1-D4" },
      { item_code: "CSI-03200", category: "Structural Steel", component_name: "High-Tensile Rebar Fe500D", dimensions: "Ø16mm - Ø32mm Grade 60", quantity: 38.5, unit: "tonnes", unit_rate_usd: 1420, total_cost_usd: 54670, confidence_score: 0.93, location_grid: "Floor Slab & Beams" },
      { item_code: "CSI-03310", category: "Concrete", component_name: "Post-Tensioned Elevated Slab (250mm)", dimensions: "1500m² x 0.25m depth", quantity: 375.0, unit: "m³", unit_rate_usd: 440, total_cost_usd: 165000, confidence_score: 0.97, location_grid: "Level 04 Deck" },
      { item_code: "CSI-03100", category: "Concrete Formwork", component_name: "Modular Plywood Deck Shoring", dimensions: "High-load aluminum shores", quantity: 1850.0, unit: "m²", unit_rate_usd: 68, total_cost_usd: 125800, confidence_score: 0.94, location_grid: "Level 04 Decking" },
      { item_code: "CSI-03400", category: "Precast Concrete", component_name: "Core Shear Wall Elements", dimensions: "300mm thick x 14m continuous", quantity: 210.0, unit: "m³", unit_rate_usd: 520, total_cost_usd: 109200, confidence_score: 0.95, location_grid: "Core Elevator Shaft" },
      { item_code: "CSI-05120", category: "Structural Steel", component_name: "Embedded Column Baseplates (M24)", dimensions: "Galvanized Grade 8.8 anchors", quantity: 24, unit: "sets", unit_rate_usd: 650, total_cost_usd: 15600, confidence_score: 0.98, location_grid: "Column Base Plinths" }
    ],
    bigquery_target_table: "construction_intelligence.quantity_takeoffs_partitioned",
    document_ai_entities_matched: 92,
    ai_architectural_notes: "Layout Parser detected 12 distinct column schedules and 8 primary beam callouts. Post-tensioned tendon density cross-validated against PTI standards."
  },
  "bp-facade-01": {
    takeoff_id: "TKF-FACADE-9120",
    project_id: "PRJ-GCP-METRO-08",
    blueprint_name: "Perimeter Unitized Curtain Wall & Glazing",
    processing_timestamp: new Date().toISOString(),
    total_estimated_cost_usd: 2364000,
    overall_confidence_score: 0.93,
    summary_metrics: {
      concrete_volume_m3: 0,
      structural_steel_tonnes: 14.5,
      drywall_area_m2: 650.0,
      glazing_area_m2: 2850.0,
      mep_component_count: 24
    },
    takeoff_items: [
      { item_code: "CSI-08900", category: "Envelope", component_name: "Unitized Curtain Wall (Type CW-A)", dimensions: "1500x3800mm modules", quantity: 2850.0, unit: "m²", unit_rate_usd: 680, total_cost_usd: 1938000, confidence_score: 0.94, location_grid: "Levels 02-24 Perimeter" },
      { item_code: "CSI-08800", category: "Glazing", component_name: "Low-E Double Insulated Units", dimensions: "6mm + 16mm Argon + 6mm Lam", quantity: 2850.0, unit: "m²", unit_rate_usd: 95, total_cost_usd: 270750, confidence_score: 0.96, location_grid: "Vision Glass Sections" },
      { item_code: "CSI-08440", category: "Envelope", component_name: "Extruded Aluminum Mullions (6063-T6)", dimensions: "180mm depth, anodized finish", quantity: 480.0, unit: "lin. m", unit_rate_usd: 145, total_cost_usd: 69600, confidence_score: 0.91, location_grid: "Corner & Transition Bays" },
      { item_code: "CSI-07920", category: "Joint Sealants", component_name: "Silicone Structural Sealant Dow 795", dimensions: "25mm weather seal bead", quantity: 3200.0, unit: "lin. m", unit_rate_usd: 14, total_cost_usd: 44800, confidence_score: 0.95, location_grid: "Mullion Expansion Joints" },
      { item_code: "CSI-07420", category: "Composite Panels", component_name: "Insulated Spandrel Panels", dimensions: "Rockwool core 50mm fire-stop", quantity: 650.0, unit: "m²", unit_rate_usd: 63, total_cost_usd: 40950, confidence_score: 0.89, location_grid: "Inter-Floor Spandrels" }
    ],
    bigquery_target_table: "construction_intelligence.quantity_takeoffs_partitioned",
    document_ai_entities_matched: 76,
    ai_architectural_notes: "Facade schedule parsed with high confidence on thermal break profiles and ASTM E283 air tightness specifications."
  },
  "bp-mep-02": {
    takeoff_id: "TKF-MEP-3814",
    project_id: "PRJ-GCP-METRO-08",
    blueprint_name: "Central HVAC Mechanical & Fire Risers",
    processing_timestamp: new Date().toISOString(),
    total_estimated_cost_usd: 842600,
    overall_confidence_score: 0.96,
    summary_metrics: {
      concrete_volume_m3: 12.0,
      structural_steel_tonnes: 8.2,
      drywall_area_m2: 120.0,
      glazing_area_m2: 0,
      mep_component_count: 278
    },
    takeoff_items: [
      { item_code: "CSI-15810", category: "Mechanical HVAC", component_name: "Galvanized Steel Ductwork (1200x600)", dimensions: "1.2mm gauge, SMACNA Class C", quantity: 340.0, unit: "lin. m", unit_rate_usd: 240, total_cost_usd: 81600, confidence_score: 0.97, location_grid: "Ceiling Plenum Mains" },
      { item_code: "CSI-15820", category: "Mechanical HVAC", component_name: "VAV Terminal Reheat Units", dimensions: "DDC 24V electric coils (500-1200 CFM)", quantity: 28, unit: "units", unit_rate_usd: 1850, total_cost_usd: 51800, confidence_score: 0.95, location_grid: "Zone Perimeter Controls" },
      { item_code: "CSI-15180", category: "Hydronic Piping", component_name: "Chilled Water Risers (150mm Ø Sch 40)", dimensions: "Seamless carbon steel + Armaflex", quantity: 180.0, unit: "lin. m", unit_rate_usd: 390, total_cost_usd: 70200, confidence_score: 0.94, location_grid: "Shaft Riser 4B" },
      { item_code: "CSI-15850", category: "Fire Protection", component_name: "UL-555 Fire & Smoke Dampers", dimensions: "Motorized 24V with status contacts", quantity: 42, unit: "units", unit_rate_usd: 850, total_cost_usd: 35700, confidence_score: 0.98, location_grid: "Shaft Wall Penetrations" },
      { item_code: "CSI-15300", category: "Fire Protection", component_name: "Pendent Brass Sprinkler Heads", dimensions: "K-5.6, 68°C Quick Response", quantity: 180, unit: "units", unit_rate_usd: 85, total_cost_usd: 15300, confidence_score: 0.97, location_grid: "Floor 04 Grid Ceiling" },
      { item_code: "CSI-15900", category: "BMS Controls", component_name: "BACnet Direct Digital Controllers", dimensions: "Multi-point telemetry module", quantity: 16, unit: "panels", unit_rate_usd: 3400, total_cost_usd: 54400, confidence_score: 0.92, location_grid: "Mechanical Equipment Room" }
    ],
    bigquery_target_table: "construction_intelligence.quantity_takeoffs_partitioned",
    document_ai_entities_matched: 114,
    ai_architectural_notes: "Hydraulic and duct schematics parsed successfully. All 42 fire dampers flagged for mandatory life-safety compliance auditing in Module 3."
  }
};

export interface ContractPreset {
  id: string;
  name: string;
  type: string;
  jurisdiction: string;
  description: string;
  text: string;
}

export const CONTRACT_PRESETS: ContractPreset[] = [
  {
    id: "ctr-fidic-silver",
    name: "EPC Turnkey Master Agreement (FIDIC Silver Model)",
    type: "EPC Turnkey Contract",
    jurisdiction: "State of California / Federal Standards",
    description: "Lump-sum turnkey contract with strict liquidated damages, weather claim windows, and uncapped indemnities.",
    text: `CONTRACT AGREEMENT: OMNIMETRO PHASE 2 EPC MASTER CONTRACT
EMPLOYER: Global Metropolitan Infrastructure Authority
CONTRACTOR: Pacific Tier-1 Construction Consortium
CONTRACT PRICE: USD $48,500,000.00

CLAUSE 8.2 - TIME FOR COMPLETION: The Works shall be substantially completed within 730 calendar days from Commencement Date (Target Date: November 15, 2026).
CLAUSE 8.4 - EXTENSION OF TIME FOR ADVERSE WEATHER: If the Contractor considers himself entitled to an Extension of Time for exceptional adverse climatic conditions (defined as weather conditions exceeding the 10-year NOAA station historical 95th percentile), the Contractor shall give notice to the Engineer within 72 HOURS of the first occurrence. Failure to give notice within 72 hours shall strictly bar and waive the Contractor from any extension of time or delay cost.
CLAUSE 14.2 - LIQUIDATED DAMAGES FOR DELAY: If the Contractor fails to achieve Substantial Completion by the Time for Completion, the Contractor shall pay to the Employer liquidated damages at the rate of USD $15,000 per calendar day of delay. The total amount of liquidated damages shall not exceed 10% of the Contract Price (USD $4,850,000).
CLAUSE 17.1 - INDEMNIFICATION & POLLUTION: Contractor shall defend, indemnify, and hold harmless Owner against all environmental penalties, stormwater runoff violations, and EPA fines without financial limitation.
CLAUSE 22.4 - OSHA & CRITICAL SITE SAFETY: Mandatory 100% fall protection compliance for all operations above 1.8 meters. Daily digital safety inspection sign-offs must be submitted to the Owner repository by 08:00 AM PST each workday. Two unaddressed non-conformances within 30 days shall grant Employer immediate right to issue a Stop-Work Order without compensable delay.`
  },
  {
    id: "ctr-subcontractor-mep",
    name: "Specialist MEP Trade Subcontract Agreement",
    type: "Trade Subcontract",
    jurisdiction: "Uniform Commercial Code / California Civil Code",
    description: "Specialized mechanical & electrical trade subcontract with strict milestones and material price escalation limits.",
    text: `SUBCONTRACT AGREEMENT: HVAC & ELECTRICAL PACKAGE #04
PRIME CONTRACTOR: Pacific Tier-1 Consortium
SUBCONTRACTOR: Apex MEP Engineering Solutions
SUBCONTRACT VALUE: USD $7,800,000.00

CLAUSE 4.1 - MILESTONE SCHEDULE: Subcontractor shall complete Level 01-10 duct risers and central chillers by July 1, 2026. Delay to milestone causes $4,500/day backcharge.
CLAUSE 6.3 - MATERIAL ESCALATION HEDGE: Subcontractor shall bear all copper, refrigerant, and steel price escalation up to 5%. Escalation beyond 5% requires verified Mill Invoices and mutual written change order within 14 calendar days of manufacturer notice.
CLAUSE 11.2 - INSURANCE REQUIREMENTS: Subcontractor shall maintain minimum $10,000,000 Commercial General Liability with Prime Contractor named as primary additional insured. Current certificate of insurance must be renewed 30 days prior to policy expiration.
CLAUSE 19.5 - WORKFORCE GUARANTEE: Subcontractor guarantees minimum daily on-site crew size of 35 certified journeyman tradespersons. Failure to meet staffing threshold for 3 consecutive days authorizes Prime Contractor to supplement labor at Subcontractor's expense.`
  }
];

export interface TelemetryPreset {
  id: string;
  name: string;
  description: string;
  budgetSpentPct: number;
  scheduleElapsedPct: number;
  weatherDelayDays: number;
  laborShortagePct: number;
  materialCostIndexDelta: number;
  projectComplexityScore: number;
}

export const TELEMETRY_PRESETS: TelemetryPreset[] = [
  {
    id: "telemetry-critical-risk",
    name: "Material Inflation & Labor Crisis (High Risk)",
    description: "Critical scenario with +18% labor shortage, 14 days weather loss, and high material cost escalation.",
    budgetSpentPct: 58.0,
    scheduleElapsedPct: 48.0,
    weatherDelayDays: 16,
    laborShortagePct: 22.5,
    materialCostIndexDelta: 14.8,
    projectComplexityScore: 8.5
  },
  {
    id: "telemetry-moderate-risk",
    name: "Standard Active Construction (Moderate Risk)",
    description: "Typical baseline scenario with slight supply chain frictions and minor rain stoppages.",
    budgetSpentPct: 44.0,
    scheduleElapsedPct: 46.0,
    weatherDelayDays: 6,
    laborShortagePct: 8.0,
    materialCostIndexDelta: 5.2,
    projectComplexityScore: 6.8
  },
  {
    id: "telemetry-accelerated",
    name: "On-Track Accelerated Execution (Low Risk)",
    description: "Optimized schedule with pre-ordered long-lead materials and fully staffed union trade crews.",
    budgetSpentPct: 38.0,
    scheduleElapsedPct: 42.0,
    weatherDelayDays: 2,
    laborShortagePct: 2.0,
    materialCostIndexDelta: 1.5,
    projectComplexityScore: 5.5
  }
];
