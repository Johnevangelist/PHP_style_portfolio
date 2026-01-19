export interface Publication {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  year: number;
  type: "journal" | "conference" | "book-chapter";
  doi?: string;
  abstract?: string;
}

export const publications: Publication[] = [
  {
    id: "pub-2019-1",
    title: "A Novel Approach for Software Defect Prediction Using Machine Learning Techniques",
    authors: ["Ali Hussain", "Mohammad Nadeem"],
    venue: "International Journal of Computer Applications",
    year: 2019,
    type: "journal",
    abstract:
      "This paper proposes a novel approach for predicting software defects using various machine learning algorithms and evaluates their performance.",
  },
  {
    id: "pub-2018-1",
    title: "Performance Analysis of Classification Algorithms for Heart Disease Prediction",
    authors: ["Ali Hussain", "Rashid Ali"],
    venue: "International Conference on Computing, Communication and Automation (ICCCA)",
    year: 2018,
    type: "conference",
    abstract:
      "Comparative analysis of different classification algorithms for predicting heart disease using medical datasets.",
  },
  {
    id: "pub-2017-1",
    title: "Data Mining Techniques for Student Performance Prediction",
    authors: ["Ali Hussain"],
    venue: "International Journal of Advanced Research in Computer Science",
    year: 2017,
    type: "journal",
    abstract:
      "Application of data mining techniques to predict student academic performance based on various factors.",
  },
  {
    id: "pub-2016-1",
    title: "Web-Based Student Management System Using PHP and MySQL",
    authors: ["Ali Hussain", "Sana Khan"],
    venue: "International Conference on ICT in Business, Industry & Government (ICTBIG)",
    year: 2016,
    type: "conference",
    abstract:
      "Design and implementation of a comprehensive web-based student management system for educational institutions.",
  },
  {
    id: "pub-2015-1",
    title: "Software Quality Metrics: A Systematic Review",
    authors: ["Ali Hussain"],
    venue: "Journal of Software Engineering and Applications",
    year: 2015,
    type: "journal",
    abstract:
      "A comprehensive review of various software quality metrics and their application in software development lifecycle.",
  },
];
