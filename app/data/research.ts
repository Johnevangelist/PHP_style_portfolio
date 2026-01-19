export interface ResearchArea {
  id: string;
  title: string;
  description: string;
  keywords: string[];
}

export const researchAreas: ResearchArea[] = [
  {
    id: "ml",
    title: "Machine Learning",
    description:
      "Application of machine learning algorithms for pattern recognition, classification, prediction, and optimization problems across various domains.",
    keywords: ["Supervised Learning", "Unsupervised Learning", "Classification", "Regression", "Clustering"],
  },
  {
    id: "data-mining",
    title: "Data Mining",
    description:
      "Extraction of useful patterns and knowledge from large datasets using various data mining techniques and algorithms.",
    keywords: ["Pattern Recognition", "Association Rules", "Classification", "Clustering", "Data Analysis"],
  },
  {
    id: "software-engineering",
    title: "Software Engineering",
    description:
      "Research in software development methodologies, software quality assurance, software testing, and software project management.",
    keywords: ["Software Development", "SDLC", "Software Testing", "Quality Assurance", "Agile"],
  },
  {
    id: "web-tech",
    title: "Web Technologies",
    description:
      "Development and optimization of web applications using modern web technologies, frameworks, and best practices.",
    keywords: ["Web Development", "PHP", "JavaScript", "HTML/CSS", "Database Systems"],
  },
];
