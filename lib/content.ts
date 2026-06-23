// ─────────────────────────────────────────────────────────────────────────────
// Content data for The Sathish Institute
// All biographical/career data is real — do not alter.
// ─────────────────────────────────────────────────────────────────────────────

export type VesselScale =
  | "flask-250mL"
  | "bench-10L"
  | "pilot-1000L"
  | "industrial-2000L"
  | "gmp-cluster";

export interface CareerEntry {
  years: string;
  role: string;
  org: string;
  desc: string;
  scale: VesselScale;
}

/**
 * Maps each vessel-scale token to a numeric 3-D scale multiplier.
 * Used by VesselScene and ScaleChamberSection to drive the 3-D vessel size.
 */
export const VESSEL_SCALE_MAP: Record<VesselScale, number> = {
  "flask-250mL": 0.3,
  "bench-10L": 0.5,
  "pilot-1000L": 0.75,
  "industrial-2000L": 1.0,
  "gmp-cluster": 1.3,
};

/**
 * Camera Z-distance for each scale level so the vessel stays framed
 * as it grows. Larger vessel → camera dollies back.
 */
export const VESSEL_CAMERA_Z: Record<VesselScale, number> = {
  "flask-250mL": 2.8,
  "bench-10L": 3.4,
  "pilot-1000L": 4.2,
  "industrial-2000L": 5.0,
  "gmp-cluster": 6.2,
};

export const careerTimeline: CareerEntry[] = [
  {
    years: "2025–Present",
    role: "Senior Research Scientist-II",
    org: "Hetero Biopharma, Hyderabad",
    desc: "Leading upstream process characterization and scale-up/scale-down development for mAb biosimilars including Denosumab, Trastuzumab and Nivolumab. Project in-charge for Nivolumab.",
    scale: "gmp-cluster",
  },
  {
    years: "2022–2025",
    role: "Manager",
    org: "Auro Vaccines (Aurobindo Pharma), Hyderabad",
    desc: "Led cell-culture viral vaccine upstream development on novel viral vectors (rVSV, rISh, BV); coordinated international tech transfer with partners in the USA and Singapore.",
    scale: "industrial-2000L",
  },
  {
    years: "2021–2022",
    role: "Senior Scientist",
    org: "Wockhardt, Aurangabad",
    desc: "Process development for Rituximab, Sputnik V, EPO, Insulin & Glargine. Led Insulin ASPART tech transfer from R&D to production and validation batch execution.",
    scale: "industrial-2000L",
  },
  {
    years: "2019–2021",
    role: "Deputy Manager, Process Dev. Lab In-charge",
    org: "Cadila Pharmaceuticals (CPLB), Ahmedabad",
    desc: "Upstream development for HPV, VZV & Rabies-G vaccines; QbD implementation; scale-up to 2000L bioreactors; metabolic networking of insect cell lines.",
    scale: "industrial-2000L",
  },
  {
    years: "2018–2019",
    role: "Manager",
    org: "Victory Innovative Biologicals, Hyderabad",
    desc: "Fermentation process development for L-asparaginase and biosimilars; scale-up to 1000L fermenter; DoE-driven yield optimization.",
    scale: "pilot-1000L",
  },
  {
    years: "2012–2018",
    role: "Project Scientist-I",
    org: "NIOT, Port Blair",
    desc: "PI for 'Development of Potential Drugs from Oceans'; isolation of marine microorganisms producing therapeutic enzymes; AI-assisted (ANN-GA) enzyme production optimization.",
    scale: "pilot-1000L",
  },
  {
    years: "2011–2012",
    role: "Research Scientist",
    org: "Virchow Biotech, Hyderabad",
    desc: "Scale-up from 10L to 1000L bioreactors; bioprocess development for rGCSF & rInsulin.",
    scale: "bench-10L",
  },
  {
    years: "2010–2011",
    role: "Post-Doctoral Fellow",
    org: "University of Windsor, Canada",
    desc: "Process development for Rituximab & EPO biosimilars under the Canadian Commonwealth Fellowship.",
    scale: "bench-10L",
  },
  {
    years: "2002–2006",
    role: "Early Career — Analyst & Assistant Professor",
    org: "Chenni Khem Pharmaceuticals / Malla Reddy Engineering College",
    desc: "Pharmaceutical dosage form analysis and bioprocess engineering instruction, laying the analytical foundation for upstream process work.",
    scale: "flask-250mL",
  },
];

export type IconVariant = "mab" | "helix" | "hexagon";

export interface Specimen {
  name: string;
  type: string;
  icon: IconVariant;
  tags: string[];
}

export const specimens: Specimen[] = [
  { name: "Nivolumab", type: "mAb", icon: "mab", tags: ["CHO", "Scale-Down", "Checkpoint Inhibitor"] },
  { name: "Trastuzumab & Denosumab", type: "mAb", icon: "mab", tags: ["Biosimilar", "DoE", "CPP"] },
  { name: "Rituximab", type: "mAb", icon: "mab", tags: ["Biosimilar", "Postdoc Work"] },
  { name: "Sputnik V", type: "Viral Vector Vaccine", icon: "helix", tags: ["Viral Vector", "Scale-Up"] },
  { name: "HPV / VZV / Rabies-G", type: "Vaccine", icon: "hexagon", tags: ["Vero Cell", "QbD"] },
  { name: "rVSV / rISh / BV Vectors", type: "Viral Vector", icon: "helix", tags: ["Vector Biology", "Tech Transfer"] },
  { name: "Insulin Aspart & Glargine", type: "Biosimilar", icon: "mab", tags: ["Insulin", "Validation"] },
  { name: "EPO & rGCSF", type: "Biosimilar", icon: "mab", tags: ["Recombinant Protein"] },
  { name: "L-Asparaginase & L-Glutaminase", type: "Enzyme", icon: "hexagon", tags: ["Fermentation", "DoE"] }
];

// ── Phase 5: Publications, Awards, Education ─────────────────────────────────

export interface Publication {
  journal: string;
  title: string;
}

export const publications: Publication[] = [
  { journal: "Nature Scientific Reports — 2015", title: "L-Asparaginase from Streptomyces griseus NIOT-VKMA29: optimization, production via factorial design & molecular characterization." },
  { journal: "Marine Pollution Bulletin — 2020", title: "Predicting chlorophyll-a in coastal-marine ecosystems using multiple linear regression & PCA." },
  { journal: "BioMed Research International — 2014", title: "Feed-forward neural networks coupled with genetic algorithm for α-galactosidase production by Acinetobacter sp." },
  { journal: "Bioresource Technology — 2014", title: "Integration of ANN modeling & genetic algorithm for laccase production enrichment in solid-state fermentation." },
  { journal: "Journal of Applied Microbiology — 2008", title: "Modelling & optimizing fermentation factors for alkaline protease production using ANN & genetic algorithm." },
  { journal: "Elsevier (Karbala Intl. J. Modern Science) — 2018", title: "Multi-objective superimposed optimization for enhancement of L-glutaminase production by Bacillus subtilis." }
];

export interface Award {
  year: string;
  title: string;
  desc: string;
}

export const awards: Award[] = [
  { year: "2010", title: "Canadian Commonwealth Fellowship", desc: "Government of Canada — funded postdoctoral research at the University of Windsor." },
  { year: "2016", title: "Young Scientist Award", desc: "Andaman Science Association (ASA) / ICAR-CARI." },
  { year: "2008", title: "Young Scientist Award", desc: "Indian Society for Comparative Animal Physiology — for a novel solid-state fermentation optimization technique." },
  { year: "2008", title: "Senior Research Fellowship (CSIR-SRF)", desc: "Council of Scientific & Industrial Research, Government of India." },
  { year: "2006", title: "Junior Research Fellowship (JRF)", desc: "AP–Netherlands Biotech Program, Government of the Netherlands." },
  { year: "2003", title: "GATE — 94.5 Percentile", desc: "National-level postgraduate entrance examination, India." }
];

export interface EducationEntry {
  degree: string;
  institution: string;
  year: string;
}

export const education: EducationEntry[] = [
  { degree: "Ph.D — Biotechnology", institution: "CSIR-Indian Institute of Chemical Technology (IICT), Hyderabad", year: "2011" },
  { degree: "M.Pharm — Pharmacology", institution: "Acharya Nagarjuna University, Guntur, A.P.", year: "2015 (Div I)" },
  { degree: "M.Tech — Biotechnology", institution: "Andhra University, Visakhapatnam, A.P.", year: "2005 (Div I)" },
  { degree: "M.Sc — Environmental Sciences", institution: "Sikkim Manipal University", year: "2003 (Div I)" },
  { degree: "B.Pharmacy", institution: "Bapatla College of Pharmacy (JNTU), Guntur, A.P.", year: "2001 (Div I)" }
];
