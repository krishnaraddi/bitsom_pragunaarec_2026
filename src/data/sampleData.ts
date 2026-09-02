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
