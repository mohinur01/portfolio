export type Project = {
  title: string;
  slug: string;
  category: string;
  shortDescription: string;
  technologies: string[];
  sources: string[];
  workflow: string[];
  results: string[];
  links?: { github?: string; demo?: string };
};

export const projects: Project[] = [
  {
    title: "University Course Catalog Mining Pipeline",
    slug: "university-course-catalog-mining-pipeline",
    category: "Research Data",
    shortDescription:
      "Turned historical university catalogs into structured data for a study of economic geology education.",
    technologies: ["Python", "SQL", "OCR"],
    sources: ["Scanned and digital course catalogs from university archives"],
    workflow: [
      "Discover and collect catalogs from institutional archives.",
      "Extract text from PDFs and apply OCR to scanned pages.",
      "Use NLP and AI-assisted extraction to standardize course records across inconsistent catalog formats.",
      "Validate records for duplicate entries and gaps in year coverage before analyzing trends."
    ],
    results: [
      "Built a reproducible pipeline designed to handle thousands of archival pages.",
      "Produced structured course records for a research project with the U.S. Geological Survey."
    ]
  },
  {
    title: "E-Commerce Order Payment Reconciliation",
    slug: "e-commerce-order-payment-reconciliation",
    category: "Business Intelligence",
    shortDescription:
      "Built a Power BI report to compare order charges against payments and flag discrepancies.",
    technologies: ["Power Query (M)", "Power BI", "DAX"],
    sources: ["Three Olist data exports, including order items and payments"],
    workflow: [
      "Group item charges and payments separately by order ID before joining to prevent double-counting.",
      "Use DAX to calculate match rates and payment variances.",
      "Design a Power BI page for reviewing order-level exceptions."
    ],
    results: ["Verified baseline totals against 7,269 orders."]
  },
  {
    title: "Restaurant Inspection Follow-Up Dashboard",
    slug: "restaurant-inspection-follow-up-dashboard",
    category: "Public Data Analytics",
    shortDescription:
      "Built a Qlik dashboard to track restaurant reinspections and trace cases back to city records.",
    technologies: ["Python", "SQLite", "Qlik Sense"],
    sources: ["Chicago restaurant inspection records"],
    workflow: [
      "Process inspection records in Python to identify follow-up cases.",
      "Cross-check case matches and days to reinspection in SQLite.",
      "Write a Qlik Sense load script and design report sheets to track 30-day follow-up rates."
    ],
    results: [
      "Turned 6,784 inspection records into 384 follow-up cases.",
      "Made individual cases traceable to the underlying city records."
    ]
  },
  {
    title: "Workshop Waitlist and Cancellation Tool",
    slug: "workshop-waitlist-and-cancellation-tool",
    category: "Workflow Prototype",
    shortDescription:
      "Prototyped an Excel waitlist that tracks seat availability, active holds, and who is next.",
    technologies: ["Excel", "COUNTIFS", "Data Validation"],
    sources: ["Sample workshop registration and waitlist records"],
    workflow: [
      "Use COUNTIFS and data validation to show available seats, active holds, and the next person on the waitlist.",
      "Test cancellations, expired offers, and capacity limits with sample data."
    ],
    results: [
      "Built and tested the Excel prototype.",
      "Designed a seat-offer workflow for Power Apps and Power Automate; the tested implementation was in Excel."
    ]
  }
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
