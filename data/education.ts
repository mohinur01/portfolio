export type EducationItem = {
  degree: string;
  school: string;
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
    timeline: "Expected May 2027",
    gpa: "3.9",
    summary:
      "Graduate study focused on data science, machine learning, statistics, and software workflows for real-world analysis.",
    highlights: [
      "Graduate Teaching Assistant for data science, computer science, and statistics",
      "Research Assistant studying historical economic geology education"
    ],
    coursework: [
      "Advanced Data Science",
      "Machine Learning",
      "Advanced Machine Learning",
      "Advanced Statistics I & II",
      "Deep Learning",
      "Advanced Marketing Analytics",
      "Object-Oriented Programming"
    ]
  },
  {
    degree: "Bachelor of Science in Business Administration",
    school: "Colorado State University",
    timeline: "August 2024",
    gpa: "3.6",
    summary:
      "Business and marketing background that supports technical communication, decision-making, and applied analytics."
  }
];
