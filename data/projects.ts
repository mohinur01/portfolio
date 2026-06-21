export type ProjectCategory =
  | "Geospatial"
  | "Data Mining"
  | "Research Tools"
  | "Machine Learning"
  | "AI";

export type Project = {
  title: string;
  subtitle: string;
  description: string;
  category: ProjectCategory;
  status: "Completed" | "In Progress" | "Planned";
  featured: boolean;
  timeline: string;
  impact: string;
  stack: string[];
  highlights: string[];
  evidence: string[];
  links: {
    github?: string;
    demo?: string;
  };
};

export const projects: Project[] = [
  {
    title: "Solar Energy Site Suitability Analysis",
    subtitle: "Geospatial decision support for renewable energy planning",
    description:
      "A reproducible geospatial suitability model for identifying candidate utility-scale solar locations across Colorado using environmental, infrastructure, and land-use datasets.",
    category: "Geospatial",
    status: "Completed",
    featured: true,
    timeline: "April 2026",
    impact:
      "Shows applied geospatial modeling, multi-source data integration, and decision-support communication for energy planning.",
    stack: ["Python", "GeoPandas", "Shapely", "PyProj", "QGIS", "Spatial Analysis"],
    highlights: [
      "Integrated land use, elevation, protected lands, solar resource, and transmission data.",
      "Applied spatial joins, buffering, coordinate transformations, and multi-criteria scoring.",
      "Generated maps and visual outputs for energy planning workflows."
    ],
    evidence: ["Suitability scoring workflow", "Map outputs", "Documented GIS data sources"],
    links: {}
  },
  {
    title: "Historical Economic Geology Education Atlas",
    subtitle: "Spatiotemporal mapping of academic programs",
    description:
      "A geospatial research dataset and visualization workflow showing how economic geology education expanded across U.S. universities over time.",
    category: "Research Tools",
    status: "Completed",
    featured: true,
    timeline: "April 2026",
    impact:
      "Connects archival data processing with spatial analysis, showing research judgment and technical implementation.",
    stack: ["Python", "GeoPandas", "OCR", "Geocoding", "Data Visualization"],
    highlights: [
      "Geocoded institutional records and organized historical academic program data.",
      "Combined OCR, information extraction, and spatial analytics workflows.",
      "Built interactive visualizations for historical and educational research."
    ],
    evidence: ["Geocoded institution dataset", "Spatiotemporal visualizations", "Reproducible notebooks"],
    links: {}
  },
  {
    title: "University Course Catalog Mining Pipeline",
    subtitle: "OCR and data extraction for archival research",
    description:
      "An end-to-end Python pipeline for discovering, processing, validating, and analyzing historical university course catalogs at research scale.",
    category: "Data Mining",
    status: "In Progress",
    featured: true,
    timeline: "June 2026",
    impact:
      "Demonstrates research software engineering: automation, validation, documentation, and structured dataset creation from messy records.",
    stack: ["Python", "SQL", "Web Scraping", "OCR", "PDF Processing", "ETL"],
    highlights: [
      "Automated catalog discovery, OCR, information extraction, and validation.",
      "Built structured datasets from large collections of archival records.",
      "Documented reproducible workflows for downstream research analysis."
    ],
    evidence: ["Before/after OCR examples", "Validation reports", "Structured CSV or SQL outputs"],
    links: {}
  },
  {
    title: "AI Research Paper Explorer",
    subtitle: "Planned full-stack AI research assistant",
    description:
      "A planned tool for searching, summarizing, and comparing research papers using PDF parsing, embeddings, and source-grounded question answering.",
    category: "AI",
    status: "Planned",
    featured: false,
    timeline: "Portfolio roadmap",
    impact:
      "A future project intended to show full-stack AI application development, NLP, retrieval, and evaluation.",
    stack: ["Python", "FastAPI", "Embeddings", "Vector Search", "React"],
    highlights: [
      "Planned features include PDF upload, semantic search, and citation-backed summaries.",
      "The finished version should include screenshots, a demo link, an architecture diagram, and evaluation examples.",
      "Designed to show applied AI, research tooling, and full-stack product thinking."
    ],
    evidence: ["Architecture diagram", "Sample paper corpus", "Grounded answer evaluation"],
    links: {}
  }
];
