export const projectCategories = [
  "Research Infrastructure",
  "Geospatial Analytics",
  "Computer Vision",
  "AI Systems",
  "Data Mining & OCR",
  "Machine Learning",
  "Data Science"
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export type ProjectStatus = "Completed" | "In Progress" | "Planned";

export type ProjectLink = {
  github?: string;
  demo?: string;
};

export type Project = {
  title: string;
  slug: string;
  category: ProjectCategory;
  categories: ProjectCategory[];
  tags: string[];
  status: ProjectStatus;
  featured: boolean;
  deEmphasized?: boolean;
  homepageRank: number;
  timeline: string;
  shortDescription: string;
  longDescription: string;
  problem: string;
  approach: string;
  architecture: string[];
  dataSources: string[];
  methods: string[];
  technologies: string[];
  results: string[];
  challenges: string[];
  lessonsLearned: string[];
  futureWork: string[];
  evidence: string[];
  screenshotsNeeded: string[];
  metricsNeeded: string[];
  demoIdeas: string[];
  featuredVisual: string;
  visualCallout: string;
  demonstrates: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  links: ProjectLink;
};

const projectData = [
  {
    title: "University Course Catalog Mining Pipeline",
    slug: "university-course-catalog-mining-pipeline",
    category: "Research Infrastructure",
    categories: ["Research Infrastructure", "Data Mining & OCR", "Data Science"],
    tags: ["OCR", "Web Scraping", "Information Extraction", "ETL", "Research Data"],
    status: "In Progress",
    featured: true,
    homepageRank: 1,
    timeline: "2026 - Present",
    shortDescription:
      "Research infrastructure that transforms historical university catalogs into structured datasets using scraping, OCR, extraction, and validation.",
    longDescription:
      "An end-to-end Python pipeline for discovering, collecting, processing, and validating historical university course catalogs. The project turns inconsistent archival PDFs into structured course records that researchers can use for downstream analysis.",
    problem:
      "Historical course catalogs contain valuable academic program data, but the records are scattered across archives, stored as inconsistent PDFs, and often require OCR before analysis is possible.",
    approach:
      "Build a reproducible data pipeline that discovers catalog sources, extracts text with OCR/PDF tooling, parses course information, validates extracted fields, and exports structured datasets for research.",
    architecture: [
      "Online archives and institutional sources",
      "Catalog discovery and URL collection",
      "PDF download and file organization",
      "OCR and text extraction",
      "Course parser and metadata extractor",
      "Validation layer for missing fields, duplicates, and parsing quality",
      "Structured CSV/SQL research dataset"
    ],
    dataSources: [
      "Historical university course catalogs",
      "Online institutional archives",
      "Scanned PDFs and text-based PDFs",
      "Extracted catalog metadata"
    ],
    methods: ["Web scraping", "OCR", "PDF processing", "Information extraction", "Data validation", "ETL"],
    technologies: ["Python", "SQL", "pandas", "OCR tooling", "PDF processing", "Git", "Technical documentation"],
    results: [
      "Created a reusable workflow for transforming archival catalogs into structured research data.",
      "Organized extracted course information for downstream historical analysis.",
      "Documented edge cases including OCR noise, inconsistent formatting, and missing catalog records."
    ],
    challenges: [
      "Catalog formatting varies significantly across institutions and years.",
      "OCR introduces errors in department names, course titles, and descriptions.",
      "Historical records can be missing, duplicated, or inconsistently labeled."
    ],
    lessonsLearned: [
      "Validation is as important as extraction when building research datasets.",
      "Real-world archival data requires flexible parsing strategies instead of one brittle rule set.",
      "A useful research pipeline needs provenance, repeatability, and clear documentation."
    ],
    futureWork: [
      "Add OCR confidence scoring and extraction quality dashboards.",
      "Build a searchable interface for catalog records.",
      "Add LLM-assisted validation for ambiguous course descriptions."
    ],
    evidence: ["OCR before/after", "Structured course table", "Validation dashboard"],
    screenshotsNeeded: [
      "OCR before/after catalog page",
      "Structured data table of extracted course records",
      "Validation dashboard showing missing fields and parsing issues"
    ],
    metricsNeeded: [
      "Catalogs processed",
      "Courses extracted",
      "Validation error breakdown",
      "OCR confidence distribution"
    ],
    demoIdeas: [
      "Pipeline stepper: PDF -> OCR Text -> Parsed Records -> Validation",
      "Dataset preview with institution/year filters",
      "Validation report explorer"
    ],
    featuredVisual: "Placeholder visual: scanned catalog page beside extracted structured table.",
    visualCallout: "PDF -> OCR -> Dataset",
    demonstrates: [
      "Research infrastructure",
      "Messy data engineering",
      "OCR and information extraction",
      "Reproducible workflows"
    ],
    githubUrl: "https://github.com/mohinur01",
    liveDemoUrl: "TODO: Add live demo URL",
    links: {}
  },
  {
    title: "Solar Energy Site Suitability Analysis",
    slug: "solar-energy-site-suitability-analysis",
    category: "Geospatial Analytics",
    categories: ["Geospatial Analytics", "Data Science"],
    tags: ["GeoPandas", "QGIS", "Renewable Energy", "Spatial Analysis", "Decision Support"],
    status: "Completed",
    featured: true,
    homepageRank: 2,
    timeline: "April 2026",
    shortDescription:
      "A geospatial decision-support workflow for identifying candidate utility-scale solar energy sites across Colorado.",
    longDescription:
      "A reproducible GIS analysis that integrates land use, elevation, protected lands, solar resource, and transmission infrastructure datasets to evaluate solar development suitability across Colorado.",
    problem:
      "Renewable energy planning requires combining geographic constraints, infrastructure proximity, and resource potential to narrow down realistic candidate locations.",
    approach:
      "Integrate multiple spatial datasets, harmonize coordinate systems, apply spatial joins and buffer analysis, and score candidate areas using suitability criteria.",
    architecture: [
      "Land use, elevation, protected lands, solar resource, and transmission layers",
      "Spatial cleaning and CRS harmonization",
      "Constraint filtering and buffer analysis",
      "Spatial joins and raster/vector processing",
      "Multi-criteria suitability scoring",
      "Candidate site maps and ranked outputs"
    ],
    dataSources: [
      "Land-use datasets",
      "Elevation data",
      "Protected lands data",
      "Solar resource data",
      "Transmission infrastructure data"
    ],
    methods: ["Spatial joins", "Buffer analysis", "Coordinate transformations", "Suitability scoring", "Cartography"],
    technologies: ["Python", "GeoPandas", "Shapely", "PyProj", "QGIS", "GDAL"],
    results: [
      "Generated a suitability map for utility-scale solar planning in Colorado.",
      "Integrated environmental, infrastructure, and resource constraints into one geospatial workflow.",
      "Produced decision-support visuals and candidate site rankings."
    ],
    challenges: [
      "Spatial layers used different coordinate systems and resolutions.",
      "Suitability criteria required balancing interpretability with domain constraints.",
      "Map outputs needed to be useful for planning, not just visually attractive."
    ],
    lessonsLearned: [
      "Geospatial analysis becomes powerful when it connects data layers to practical planning decisions.",
      "CRS alignment and preprocessing strongly affect downstream results.",
      "Transparent scoring rules make suitability models easier to evaluate."
    ],
    futureWork: [
      "Add an interactive map with layer toggles.",
      "Add weighting controls for suitability criteria.",
      "Add transmission-distance sensitivity analysis."
    ],
    evidence: ["Colorado suitability map", "Criteria layer stack", "Candidate site ranking table"],
    screenshotsNeeded: [
      "Final Colorado suitability map",
      "Criteria layers for land use, elevation, protected lands, solar resource, and transmission",
      "Candidate site ranking table"
    ],
    metricsNeeded: [
      "Suitability score distribution",
      "Excluded land by constraint type",
      "Candidate sites by county",
      "Distance-to-transmission histogram"
    ],
    demoIdeas: [
      "Interactive suitability map",
      "Layer toggle explorer",
      "Criteria weighting simulator"
    ],
    featuredVisual: "Placeholder visual: Colorado suitability map with candidate zones and legend.",
    visualCallout: "Spatial Layers -> Suitability Score",
    demonstrates: ["Geospatial analytics", "Energy decision support", "Spatial data engineering", "GIS visualization"],
    githubUrl: "https://github.com/mohinur01",
    liveDemoUrl: "TODO: Add live demo URL",
    links: {}
  },
  {
    title: "Image Enhancement for Monocular SLAM",
    slug: "image-enhancement-monocular-slam",
    category: "Computer Vision",
    categories: ["Computer Vision", "Research Infrastructure"],
    tags: ["Computer Vision", "Image Enhancement", "SLAM", "Research", "OpenCV"],
    status: "In Progress",
    featured: true,
    homepageRank: 3,
    timeline: "Research project",
    shortDescription:
      "Computer vision research workflow exploring how image enhancement can improve visual inputs for monocular SLAM systems.",
    longDescription:
      "A research-focused computer vision project studying image enhancement methods for improving monocular SLAM inputs under challenging visual conditions.",
    problem:
      "Monocular SLAM systems depend on visual input quality. Low contrast, noise, blur, and lighting issues can reduce feature quality and downstream tracking reliability.",
    approach:
      "Compare enhancement methods on image sequences, inspect before/after visual quality, and evaluate changes in feature visibility or other SLAM-relevant signals.",
    architecture: [
      "Raw image sequence",
      "Image preprocessing",
      "Enhancement methods",
      "Feature and quality evaluation",
      "SLAM input assessment",
      "Research findings and experiment log"
    ],
    dataSources: ["Research image sequences", "SLAM-related visual data", "Experiment outputs"],
    methods: ["Image preprocessing", "Enhancement comparison", "Feature detection", "Experiment tracking"],
    technologies: ["Python", "OpenCV", "Computer vision libraries", "Jupyter", "Research documentation"],
    results: [
      "Built a repeatable workflow for comparing image enhancement methods.",
      "Created visual evidence for before/after enhancement quality.",
      "Connected preprocessing choices to downstream computer vision considerations."
    ],
    challenges: [
      "Better-looking images are not always better for downstream SLAM.",
      "Enhancement can introduce artifacts that affect feature detection.",
      "Evaluation needs to match the research objective, not just visual appeal."
    ],
    lessonsLearned: [
      "Computer vision preprocessing should be evaluated against downstream task needs.",
      "Visual comparisons are useful but need quantitative support.",
      "Research workflows benefit from careful experiment logs."
    ],
    futureWork: [
      "Add before/after comparison slider.",
      "Add feature detection comparison overlays.",
      "Evaluate enhancement effects on SLAM performance metrics."
    ],
    evidence: ["Before/after enhancement", "Feature detection comparison", "Experiment table"],
    screenshotsNeeded: [
      "Before/after image enhancement comparison",
      "Feature points before and after enhancement",
      "Experiment results table"
    ],
    metricsNeeded: [
      "Feature/keypoint count comparison",
      "Brightness or contrast histogram",
      "Sharpness/quality metric by method",
      "Failure case examples"
    ],
    demoIdeas: [
      "Before/after image comparison slider",
      "Enhancement method selector",
      "Experiment log viewer"
    ],
    featuredVisual: "Placeholder visual: raw frame beside enhanced frame with feature overlays.",
    visualCallout: "Raw Frames -> Enhancement -> Feature Evaluation",
    demonstrates: ["Computer vision research", "Image processing", "Experimental workflows", "Technical evaluation"],
    githubUrl: "https://github.com/mohinur01",
    liveDemoUrl: "TODO: Add live demo URL",
    links: {}
  },
  {
    title: "GridGPT",
    slug: "gridgpt",
    category: "AI Systems",
    categories: ["AI Systems", "Data Science"],
    tags: ["LLM", "Retrieval", "Energy Data", "AI Interface", "FastAPI"],
    status: "Planned",
    featured: true,
    homepageRank: 4,
    timeline: "Portfolio roadmap",
    shortDescription:
      "An AI interface concept for querying and exploring grid, energy, or infrastructure data through source-grounded responses.",
    longDescription:
      "A domain-specific AI assistant designed to make technical grid or energy information easier to query, summarize, and explore using natural-language interactions and grounded context.",
    problem:
      "Energy and grid datasets can be difficult to explore because information is distributed across tables, reports, and technical documentation.",
    approach:
      "Create a natural-language interface that retrieves relevant context, assembles source-grounded evidence, and returns answers with visible supporting sources.",
    architecture: [
      "User question",
      "Query processing",
      "Retriever or dataset lookup",
      "Context builder",
      "LLM response generator",
      "Source-grounded answer",
      "User-facing interface"
    ],
    dataSources: [
      "TODO: Add actual grid or energy datasets",
      "TODO: Add technical reports or documentation sources",
      "Structured CSV/JSON files if applicable"
    ],
    methods: ["Retrieval-augmented generation", "Prompt design", "Source grounding", "Data preprocessing"],
    technologies: ["Python", "FastAPI", "React or Next.js", "LLM API", "Vector search placeholder"],
    results: [
      "Defined an AI system architecture for domain-specific data exploration.",
      "Planned a source-grounded answer workflow to avoid unsupported chatbot responses.",
      "Identified UI and evaluation artifacts needed to make the demo credible."
    ],
    challenges: [
      "Avoiding unsupported AI claims.",
      "Grounding responses in real data and cited context.",
      "Evaluating answer quality for domain-specific questions."
    ],
    lessonsLearned: [
      "AI systems are more credible when retrieval and sources are visible.",
      "Domain-specific assistants need evaluation examples, not just a chat box.",
      "The interface should expose evidence, not hide it."
    ],
    futureWork: [
      "Add a guided query demo.",
      "Add source citation panels.",
      "Build a small evaluation set of expected answers and sources."
    ],
    evidence: ["AI query interface", "Retrieval/context panel", "Evaluation examples table"],
    screenshotsNeeded: [
      "GridGPT query interface",
      "Retrieved context/source panel",
      "Example query gallery"
    ],
    metricsNeeded: [
      "Number of indexed sources",
      "Example query coverage",
      "Answer grounding checklist",
      "Latency if live demo is built"
    ],
    demoIdeas: [
      "Guided query demo with precomputed responses",
      "Citation/source viewer",
      "Example prompt gallery"
    ],
    featuredVisual: "Placeholder visual: question box, retrieved sources, and grounded answer panel.",
    visualCallout: "Question -> Retrieval -> Grounded Answer",
    demonstrates: ["AI system design", "Source-grounded interfaces", "Domain data products", "Full-stack AI planning"],
    githubUrl: "https://github.com/mohinur01",
    liveDemoUrl: "TODO: Add live demo URL",
    links: {}
  },
  {
    title: "Historical Economic Geology Education Atlas",
    slug: "historical-economic-geology-education-atlas",
    category: "Geospatial Analytics",
    categories: ["Geospatial Analytics", "Research Infrastructure", "Data Mining & OCR"],
    tags: ["Geospatial", "Historical Data", "Geocoding", "Research Atlas", "Visualization"],
    status: "Completed",
    featured: true,
    homepageRank: 5,
    timeline: "April 2026",
    shortDescription:
      "A spatiotemporal research atlas mapping how economic geology education expanded across U.S. universities over time.",
    longDescription:
      "A geospatial research project that converts historical academic records into an explorable map-based dataset showing the spread of economic geology education across institutions and time.",
    problem:
      "Historical education records are scattered across documents and institutions, making it difficult to see geographic and temporal patterns.",
    approach:
      "Extract institution/program records, geocode locations, normalize time periods, aggregate spatially, and create visual outputs for research interpretation.",
    architecture: [
      "Catalog records and archival sources",
      "Institution and program extraction",
      "Geocoding",
      "Temporal normalization",
      "Spatial aggregation",
      "Interactive atlas",
      "Research interpretation"
    ],
    dataSources: ["Historical course catalogs", "Institutional records", "University locations", "Extracted program data"],
    methods: ["Geocoding", "Spatial aggregation", "Data cleaning", "Timeline construction", "Geospatial visualization"],
    technologies: ["Python", "GeoPandas", "Geocoding tools", "QGIS", "Visualization libraries"],
    results: [
      "Created a geospatial dataset for historical education research.",
      "Mapped institution/program patterns over time.",
      "Produced visual artifacts that make archival records easier to explore."
    ],
    challenges: [
      "Historical institution names and locations can change over time.",
      "Source coverage varies by year and institution.",
      "Geocoding requires careful validation and provenance."
    ],
    lessonsLearned: [
      "Historical datasets need context and confidence indicators.",
      "Maps can reveal patterns that are difficult to see in tables.",
      "Research visualization should preserve source traceability."
    ],
    futureWork: [
      "Add a timeline slider.",
      "Add institution detail panels.",
      "Add source confidence indicators."
    ],
    evidence: ["Historical map", "Timeline visualization", "Institution/source detail panel"],
    screenshotsNeeded: [
      "Historical atlas map",
      "Timeline view of programs over time",
      "Institution detail popup or panel"
    ],
    metricsNeeded: [
      "Institutions mapped over time",
      "Programs by decade",
      "Geocoding confidence table",
      "Source coverage by institution/year"
    ],
    demoIdeas: [
      "Timeline map by decade",
      "Institution explorer",
      "Source evidence panel"
    ],
    featuredVisual: "Placeholder visual: U.S. map with historical institution markers and timeline strip.",
    visualCallout: "Archival Records -> Geocoding -> Atlas",
    demonstrates: ["Spatiotemporal analysis", "Research visualization", "Historical data modeling", "Geospatial storytelling"],
    githubUrl: "https://github.com/mohinur01",
    liveDemoUrl: "TODO: Add live demo URL",
    links: {}
  },
  {
    title: "HealthAI Chest X-Ray Classification",
    slug: "healthai-chest-xray-classification",
    category: "Machine Learning",
    categories: ["Machine Learning", "Computer Vision", "Data Science"],
    tags: ["Healthcare AI", "Deep Learning", "Computer Vision", "Classification", "Model Evaluation"],
    status: "Completed",
    featured: true,
    homepageRank: 6,
    timeline: "Completed project",
    shortDescription:
      "A medical image classification project focused on model evaluation, error analysis, and responsible AI limitations.",
    longDescription:
      "A chest X-ray classification workflow that demonstrates image preprocessing, model training, classification metrics, confusion matrix analysis, and careful discussion of model limitations.",
    problem:
      "Medical image models require careful evaluation because accuracy alone can hide clinically important false negatives and false positives.",
    approach:
      "Train and evaluate an image classification pipeline, then present model behavior through metrics, confusion matrix analysis, and error examples.",
    architecture: [
      "Chest X-ray dataset",
      "Image preprocessing",
      "Train/validation split",
      "Model training",
      "Prediction",
      "Evaluation metrics",
      "Error analysis and model card"
    ],
    dataSources: ["Public chest X-ray dataset", "Labeled medical image samples"],
    methods: ["Image preprocessing", "Classification", "Model evaluation", "Confusion matrix analysis", "Responsible AI framing"],
    technologies: ["Python", "PyTorch or TensorFlow", "scikit-learn", "OpenCV", "matplotlib", "seaborn"],
    results: [
      "Built a chest X-ray classification workflow.",
      "Evaluated model behavior with classification metrics and confusion matrix analysis.",
      "Documented limitations and risks of medical AI predictions."
    ],
    challenges: [
      "Medical datasets can have imbalance and bias.",
      "False negatives and false positives have different risk implications.",
      "A portfolio demo must avoid overstating clinical usefulness."
    ],
    lessonsLearned: [
      "Healthcare AI needs evaluation beyond accuracy.",
      "Error analysis and limitations are essential to responsible ML communication.",
      "Prediction confidence should be shown with careful disclaimers."
    ],
    futureWork: [
      "Add Grad-CAM visualizations.",
      "Add a full model card.",
      "Add external validation or stronger baseline comparisons."
    ],
    evidence: ["Confusion matrix", "Prediction interface", "Error analysis examples"],
    screenshotsNeeded: [
      "Confusion matrix",
      "Prediction interface with sample X-ray and confidence",
      "False positive/false negative gallery"
    ],
    metricsNeeded: ["Precision/recall/F1 table", "Confusion matrix", "ROC or PR curve", "Class distribution chart"],
    demoIdeas: [
      "Precomputed prediction explorer for sample X-rays",
      "Metric tabs for evaluation visuals",
      "Model card section"
    ],
    featuredVisual: "Placeholder visual: X-ray sample, prediction card, and confusion matrix.",
    visualCallout: "Image -> Model -> Evaluation",
    demonstrates: ["Computer vision", "Deep learning", "Model evaluation", "Responsible healthcare AI framing"],
    githubUrl: "https://github.com/mohinur01",
    liveDemoUrl: "TODO: Add live demo URL",
    links: {}
  },
  {
    title: "Fraud Detection System",
    slug: "fraud-detection-system",
    category: "Machine Learning",
    categories: ["Machine Learning", "Data Science"],
    tags: ["Classification", "Imbalanced Data", "Precision-Recall", "Threshold Tuning"],
    status: "Completed",
    featured: false,
    deEmphasized: true,
    homepageRank: 7,
    timeline: "Completed project",
    shortDescription:
      "An imbalanced classification project focused on fraud risk scoring, precision-recall tradeoffs, and threshold selection.",
    longDescription:
      "A machine learning workflow for identifying potentially fraudulent transactions, with emphasis on evaluation methods appropriate for imbalanced datasets.",
    problem:
      "Fraud detection datasets are highly imbalanced, so a useful model must be evaluated through precision, recall, threshold behavior, and decision tradeoffs.",
    approach:
      "Clean transaction data, engineer features, train classification models, evaluate probability scores, and analyze how threshold changes affect business tradeoffs.",
    architecture: [
      "Transaction dataset",
      "Cleaning and feature engineering",
      "Train/test split",
      "Classification models",
      "Probability scores",
      "Threshold tuning",
      "Fraud risk decisions"
    ],
    dataSources: ["Public fraud transaction dataset"],
    methods: ["Classification", "Feature engineering", "Imbalanced data evaluation", "Precision-recall analysis", "Threshold tuning"],
    technologies: ["Python", "pandas", "scikit-learn", "matplotlib", "seaborn"],
    results: [
      "Built an end-to-end fraud classification workflow.",
      "Evaluated model behavior using metrics suited to imbalanced data.",
      "Framed fraud detection as a decision problem rather than only a prediction problem."
    ],
    challenges: [
      "Class imbalance makes accuracy misleading.",
      "False positives and false negatives have different costs.",
      "Threshold choice changes model usefulness."
    ],
    lessonsLearned: [
      "Evaluation metrics should match the business decision.",
      "Precision-recall curves are more useful than accuracy for rare event detection.",
      "Interactive threshold exploration makes model tradeoffs easier to understand."
    ],
    futureWork: [
      "Add an interactive threshold simulator.",
      "Add SHAP or feature importance explanations.",
      "Add cost-sensitive evaluation."
    ],
    evidence: ["Precision-recall curve", "Threshold simulator", "Feature importance chart"],
    screenshotsNeeded: [
      "Precision-recall curve",
      "Threshold simulator dashboard",
      "Feature importance or SHAP chart"
    ],
    metricsNeeded: ["Precision-recall curve", "Confusion matrix by threshold", "Class imbalance chart", "Feature importance"],
    demoIdeas: ["Threshold tuning simulator", "Cost tradeoff calculator"],
    featuredVisual: "Placeholder visual: precision-recall curve with threshold metric cards.",
    visualCallout: "Transactions -> Risk Score -> Threshold Decision",
    demonstrates: ["Machine learning evaluation", "Imbalanced classification", "Business-aware model tradeoffs"],
    githubUrl: "https://github.com/mohinur01",
    liveDemoUrl: "TODO: Add live demo URL",
    links: {}
  },
  {
    title: "Uber Ride Analytics",
    slug: "uber-ride-analytics",
    category: "Data Science",
    categories: ["Data Science", "Geospatial Analytics"],
    tags: ["EDA", "Dashboard", "Transportation Analytics", "Visualization"],
    status: "Completed",
    featured: false,
    deEmphasized: true,
    homepageRank: 8,
    timeline: "Completed project",
    shortDescription:
      "Exploratory analytics project investigating ride demand patterns, time trends, and location-based transportation insights.",
    longDescription:
      "A data analysis project focused on cleaning ride-sharing data, aggregating demand patterns, and communicating insights through charts and dashboard-style visuals.",
    problem:
      "Transportation datasets contain time and location patterns that can support operational analysis when cleaned, aggregated, and visualized clearly.",
    approach:
      "Clean ride records, parse timestamps, engineer time/location features, aggregate trends, and build visual summaries of ride demand.",
    architecture: [
      "Ride dataset",
      "Cleaning and timestamp parsing",
      "Feature engineering",
      "Time and location aggregation",
      "Dashboard and insight summary"
    ],
    dataSources: ["Public Uber ride dataset"],
    methods: ["Exploratory data analysis", "Time aggregation", "Visualization", "Pattern detection"],
    technologies: ["Python", "pandas", "Plotly or seaborn", "Jupyter", "Dashboard tooling"],
    results: [
      "Created visual summaries of ride demand patterns.",
      "Identified temporal and location-based usage trends.",
      "Practiced translating descriptive analysis into clear findings."
    ],
    challenges: [
      "Cleaning timestamp and location fields.",
      "Avoiding overclaiming from descriptive analysis.",
      "Choosing charts that communicate useful operational insights."
    ],
    lessonsLearned: [
      "Good analytics starts with clear questions.",
      "Visualizations should support decisions instead of decorating results.",
      "Descriptive projects need strong framing to avoid feeling generic."
    ],
    futureWork: [
      "Add a dashboard with time and location filters.",
      "Add a pickup density map.",
      "Add forecasting or anomaly detection."
    ],
    evidence: ["Ride demand dashboard", "Geographic ride map", "Insight summary panel"],
    screenshotsNeeded: [
      "Uber analytics dashboard",
      "Geographic ride hotspot map",
      "Insight summary panel"
    ],
    metricsNeeded: ["Rides by hour/day", "Pickup heatmap", "Monthly trend", "Top time windows"],
    demoIdeas: ["Ride analytics dashboard", "Map hotspot explorer"],
    featuredVisual: "Placeholder visual: analytics dashboard with chart grid and map panel.",
    visualCallout: "Ride Data -> Trends -> Dashboard",
    demonstrates: ["Data cleaning", "Exploratory analysis", "Visualization", "Analytics communication"],
    githubUrl: "https://github.com/mohinur01",
    liveDemoUrl: "TODO: Add live demo URL",
    links: {}
  }
] satisfies Project[];

export const projects: Project[] = [...projectData].sort((a, b) => a.homepageRank - b.homepageRank);

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

const flagshipProjectSlugs = [
  "university-course-catalog-mining-pipeline",
  "solar-energy-site-suitability-analysis",
  "image-enhancement-monocular-slam"
] as const;

export const flagshipProjects = projects.filter((project) =>
  flagshipProjectSlugs.includes(project.slug as (typeof flagshipProjectSlugs)[number])
);

export const additionalProjects = projects.filter(
  (project) => !flagshipProjectSlugs.includes(project.slug as (typeof flagshipProjectSlugs)[number])
);

export const featuredProjects = projects.filter((project) => project.featured);
export const supportingProjects = projects.filter((project) => project.deEmphasized);
