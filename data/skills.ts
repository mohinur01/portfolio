export type SkillGroup = {
  title: string;
  description: string;
  skills: string[];
  supportingSkills?: string[];
};

export const capabilityHighlights = [
  {
    title: "AI Systems",
    description: "Model workflows, evaluation, and grounded AI applications."
  },
  {
    title: "Research Infrastructure",
    description: "Pipelines that turn messy source material into usable datasets."
  },
  {
    title: "Geospatial Analytics",
    description: "Spatial workflows for maps, suitability scoring, and decision support."
  },
  {
    title: "Computer Vision",
    description: "Image enhancement, evaluation, and vision-oriented research workflows."
  },
  {
    title: "Data Pipelines",
    description: "Collection, extraction, validation, and reproducible processing."
  }
] as const;

export const skillGroups: SkillGroup[] = [
  {
    title: "AI & Machine Learning",
    description:
      "Build and evaluate applied ML workflows with an emphasis on evidence, model behavior, and real-world data quality.",
    skills: [
      "Machine Learning",
      "Deep Learning",
      "Computer Vision",
      "Neural Networks",
      "Model Evaluation",
      "Statistical Learning"
    ],
    supportingSkills: ["Scikit-learn", "TensorFlow", "PyTorch", "Classification", "Feature Engineering"]
  },
  {
    title: "Research Data Infrastructure",
    description:
      "Design repeatable workflows for collecting, extracting, validating, and structuring research datasets.",
    skills: [
      "OCR",
      "Information Extraction",
      "ETL Pipelines",
      "Web Scraping",
      "PDF Processing",
      "Dataset Development",
      "Data Validation"
    ],
    supportingSkills: ["Research Data", "Data Cleaning", "Data Quality Checks"]
  },
  {
    title: "Geospatial Analytics",
    description:
      "Analyze geographic constraints, spatial relationships, and suitability criteria for decision-support projects.",
    skills: ["GeoPandas", "QGIS", "GDAL", "Shapely", "Spatial Analysis", "Suitability Modeling"],
    supportingSkills: [
      "PyProj",
      "Rasterio",
      "Spatial Joins",
      "Raster Processing",
      "Geospatial Visualization",
      "Coordinate Systems"
    ]
  },
  {
    title: "Data Science & Analytics",
    description:
      "Use statistical reasoning, scientific computing, and visualization to turn data into clear analysis.",
    skills: [
      "Statistical Analysis",
      "Predictive Modeling",
      "Experimental Design",
      "Scientific Computing",
      "Visualization"
    ],
    supportingSkills: ["R", "NumPy", "SciPy", "Pandas", "Jupyter Notebook"]
  },
  {
    title: "Software & Tools",
    description:
      "Work comfortably across the command line, version control, databases, and production-oriented project structure.",
    skills: ["Python", "SQL", "Git", "GitHub", "Linux", "Bash", "JavaScript"],
    supportingSkills: ["VS Code", "Technical Documentation"]
  },
  {
    title: "Research & Communication",
    description:
      "Explain technical work clearly through documentation, teaching, literature review, and reproducible workflows.",
    skills: [
      "Technical Writing",
      "Literature Reviews",
      "Reproducible Workflows",
      "Documentation",
      "Teaching & Mentoring"
    ],
    supportingSkills: ["Reproducible Research"]
  }
];
