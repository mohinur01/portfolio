export type EducationItem = {
  degree: string;
  school: string;
  location: string;
  timeline: string;
  gpa: string;
  summary: string;
  highlights?: string[];
  coursework?: string[];
};

export const education: EducationItem[] = [
  {
    degree: "Master of Science in Data Science",
    school: "Colorado School of Mines",
    location: "Golden, CO",
    timeline: "Expected May 2027",
    gpa: "3.9",
    summary:
      "Graduate study focused on data science, machine learning, statistics, and software workflows for real-world analysis.",
    highlights: [
      "Graduate Teaching Assistant for advanced data science and computer science courses",
      "Research Assistant building AI and data mining workflows"
    ],
    coursework: [
      "Advanced Data Science",
      "Machine Learning",
      "Advanced Machine Learning",
      "Advanced Statistics I & II",
      "Object-Oriented Programming"
    ]
  },
  {
    degree: "Bachelor of Science in Business Administration",
    school: "Colorado State University",
    location: "Fort Collins, CO",
    timeline: "August 2019 - August 2024",
    gpa: "3.6",
    summary:
      "Business and marketing background that supports technical communication, decision-making, and applied analytics."
  }
];
