export interface Publication {
  id: string;
  title: string;
  authors: string;
  journal: string;
  year: string;
  doi?: string;
  type: "international" | "ugccare" | "conference" | "book" | "bookchapter";
  indexed?: string;
}

export const publications: Publication[] = [
  // International Journals - Scopus/WoS indexed
  {
    id: "ij1",
    title: "Abnormal Behavior Detection and Classification Using Deep Learning Combined Intelligent System",
    authors: "Aparna Gullapelly",
    journal: "International Journal of System Assurance Engineering and Management",
    year: "2025",
    doi: "https://www.editorialmanager.com/ijsa/default2.aspx",
    type: "international",
    indexed: "Scopus/WoS"
  },
  {
    id: "ij2",
    title: "Automatic and Efficient Sound-Based Early Fault Detection for Vehicles based on GCN-A and LSTM Model",
    authors: "Aparna Gullapelly, V. Sudheer Kumar, B. Mohanraj, V. M. Saravanaperumal, C. S. Nivedha, Rajanish Kumar Kaushal",
    journal: "2025 3rd IEEE International Conference on Data Science and Information System (ICDSIS)",
    year: "2025",
    type: "international",
    indexed: "IEEE"
  },
  {
    id: "ij3",
    title: "Visual Object Tracking Based On Modified Lenet-5 And RCCF",
    authors: "Gullapelly Aparna, Barnali Gupta Banik",
    journal: "Computer Systems Science and Engineering",
    year: "2022",
    type: "international",
    indexed: "SCIE (Scopus & WoS), Impact Factor 1.486"
  },
  {
    id: "ij4",
    title: "Multiple object tracking with behavior detection in crowded scenes using deep learning",
    authors: "Gullapelly Aparna, Barnali Gupta Banik",
    journal: "Journal of Intelligent & Fuzzy Systems, vol. 44, no. 3, pp. 5107–5121",
    year: "2023",
    type: "international",
    indexed: "SCIE (Scopus & WoS)"
  },
  {
    id: "ij5",
    title: "Classification of rigid and non-rigid objects using CNN",
    authors: "Gullapelly Aparna, Barnali Gupta Banik",
    journal: "Revue d'Intelligence Artificielle, Vol. 35, No. 4, pp. 341–347",
    year: "2021",
    doi: "https://doi.org/10.18280/ria.350409",
    type: "international",
    indexed: "Scopus"
  },
  {
    id: "ij6",
    title: "Object Detection and Recognition Using Deep Learning",
    authors: "Aparna Gullapelly, Barnali Gupta Banik",
    journal: "Solid State Technology",
    year: "2021",
    type: "international",
    indexed: "Scopus"
  },
  {
    id: "ij7",
    title: "Exploring the techniques for object detection, classification, and tracking in video surveillance for crowd analysis",
    authors: "Aparna Gullapelly, Barnali Gupta Banik",
    journal: "Indian Journal of Computer Science and Engineering (IJCSE), Vol. 11, No. 4",
    year: "2020",
    type: "international",
    indexed: "Scopus"
  },
  {
    id: "ij8",
    title: "AI-Based Pedagogical Framework for Improving Engagement of EFL Learners in Higher Education",
    authors: "Dr. G. Aparna, A. Eshiev, D. Antar, R. Naganathan, R. Sarkar",
    journal: "International Conference on Intelligent Communication Networks and Computational Techniques (ICICNCT 2025)",
    year: "2025",
    type: "conference",
    indexed: "Scopus"
  },
  {
    id: "ij9",
    title: "Blood Pressure Prediction using Machine Learning algorithms",
    authors: "Challa Sundeep Babu, G. Aparna",
    journal: "Journal of Information and Computational Science (JOICS), Volume 9, Issue 10, pp. 385–392",
    year: "2019",
    type: "international",
    indexed: "UGC Care List"
  },
  {
    id: "ij10",
    title: "A Survey on Supervised Classification Techniques in Machine Learning",
    authors: "Aparna Gullapelly, M. Shanmukhi",
    journal: "International Journal of Computer & Mathematical Sciences (IJCMS), Volume 6, Issue 11",
    year: "2017",
    type: "international",
    indexed: "UGC Care List"
  },
  // UGC Care Journals
  {
    id: "ugc1",
    title: "Deep Learning for Knee Osteoarthritis Severity Classification",
    authors: "Aparna Gullapelly et al.",
    journal: "International Journal of Innovative Research in Technology (IJIRT), pp. 2574–2579",
    year: "2025",
    doi: "https://ijirt.org/Article?manuscript=175011",
    type: "ugccare"
  },
  {
    id: "ugc2",
    title: "Automated Weed Recognition in Sesame Crop Fields Using Deep Learning",
    authors: "Aparna Gullapelly et al.",
    journal: "International Journal of Innovative Research in Technology (IJIRT), pp. 314–320",
    year: "2024",
    doi: "https://ijirt.org/Article?manuscript=170346",
    type: "ugccare"
  },
  {
    id: "ugc3",
    title: "JCRYPT TOOL: Encryption and Steganography Tool",
    authors: "Aparna Gullapelly et al.",
    journal: "International Journal of Innovative Research in Technology (IJIRT), pp. 3256–3260",
    year: "2024",
    doi: "https://ijirt.org/Article?manuscript=171443",
    type: "ugccare"
  },
  {
    id: "ugc4",
    title: "Convolutional Deblurring of Natural Imaging",
    authors: "Aparna Gullapelly et al.",
    journal: "International Journal of Innovative Research in Technology (IJIRT), pp. 1177–1182",
    year: "2024",
    doi: "https://ijirt.org/Article?manuscript=170509",
    type: "ugccare"
  },
  {
    id: "ugc5",
    title: "Phishing Simulations",
    authors: "Aparna Gullapelly et al.",
    journal: "International Journal of Novel Research and Development (IJNRD)",
    year: "2024",
    doi: "https://www.ijnrd.org/viewpaperforall.php?paper=IJNRD2411184",
    type: "ugccare"
  },
  {
    id: "ugc6",
    title: "Heart Disease Prediction Using Machine Learning",
    authors: "Aparna Gullapelly et al.",
    journal: "International Journal of Innovative Research in Technology (IJIRT), pp. 121–127",
    year: "2024",
    doi: "https://ijirt.org/Article?manuscript=170331",
    type: "ugccare"
  },
  {
    id: "ugc7",
    title: "Fake Website Identification Using Machine Learning",
    authors: "Aparna Gullapelly et al.",
    journal: "International Journal of Creative Research Thoughts (IJCRT), ISSN: 2320-2882",
    year: "2024",
    doi: "https://www.ijcrt.org/papers/IJCRT2411380.pdf",
    type: "ugccare"
  },
  {
    id: "ugc8",
    title: "Efficient Controlling of Climate Parameters Using ESP32",
    authors: "Aparna Gullapelly et al.",
    journal: "International Journal of Innovative Research in Technology (IJIRT), ISSN: 2349-6002",
    year: "2024",
    doi: "https://ijirt.org/publishedpaper/IJIRT169711_PAPER.pdf",
    type: "ugccare"
  },
  {
    id: "ugc9",
    title: "Drowsy Driver Detection Using Machine Learning and OpenCV Techniques",
    authors: "Aparna Gullapelly et al.",
    journal: "International Journal of All Research Education and Scientific Methods (IJARESM), ISSN: 2455-6211",
    year: "2025",
    doi: "https://www.ijaresm.com/drowsy-driver-detection-using-machine-learning-and-open-cv-techniques",
    type: "ugccare"
  },
  {
    id: "ugc10",
    title: "VIDYARTHIVERSE – Unified Learning and Collaboration Platform with AI-Driven Academic Support for Student Empowerment",
    authors: "Aparna Gullapelly et al.",
    journal: "International Journal of Innovative Research in Technology (IJIRT)",
    year: "2025",
    doi: "https://ijirt.org/publishedpaper/IJIRT176211_PAPER.pdf",
    type: "ugccare"
  },
  {
    id: "ugc11",
    title: "PQShield VPN",
    authors: "Dr. Aparna Gullapelly et al.",
    journal: "International Journal of Creative Research Thoughts (IJCRT), Volume 13, Issue 11 (Paper ID: IJCRT2511833)",
    year: "2025",
    type: "ugccare"
  },
  {
    id: "ugc12",
    title: "PentSecOps – A Vulnerability Management Dashboard",
    authors: "Dr. Aparna Gullapelly et al.",
    journal: "International Journal of Creative Research Thoughts (IJCRT), Volume 13, Issue 11 (Paper ID: IJCRT2511846)",
    year: "2025",
    type: "ugccare"
  },
  // Book Chapters
  {
    id: "bc1",
    title: "AI-Powered Gamification and Interactive Learning Tools for Enhancing Student Engagement",
    authors: "Aparna Gullapelly",
    journal: "Driving Quality Education Through AI and Data Science, IGI Global Scientific Publisher",
    year: "2025",
    doi: "https://www.igi-global.com/gateway/chapter/370084",
    type: "bookchapter",
    indexed: "Scopus"
  },
  {
    id: "bc2",
    title: "AI for Sustainable Development",
    authors: "Aparna Gullapelly",
    journal: "IGI Global Scientific Publisher (Edited Volume)",
    year: "2025",
    type: "bookchapter"
  },
  {
    id: "bc3",
    title: "AI for Healthcare Diagnostics",
    authors: "Aparna Gullapelly",
    journal: "IGI Global Scientific Publisher (Edited Volume)",
    year: "2025",
    type: "bookchapter"
  },
  {
    id: "bc4",
    title: "Advanced Object Detection and Segmentation",
    authors: "Aparna Gullapelly",
    journal: "IGI Global Scientific Publisher (Edited Volume)",
    year: "2025",
    type: "bookchapter"
  },
  {
    id: "bc5",
    title: "Casual-AI-2025: Understanding Causal Inference in Climate",
    authors: "Aparna Gullapelly",
    journal: "IGI Global Scientific Publisher (Edited Volume)",
    year: "2025",
    type: "bookchapter"
  }
];

export interface Book {
  id: string;
  title: string;
  publisher: string;
  year: string;
  isbn?: string;
  link?: string;
}

export const books: Book[] = [
  {
    id: "b1",
    title: "Smart Clouds: Integrating Artificial Intelligence with Cloud Technologies",
    publisher: "Vinsa Publications",
    year: "May 2025",
    isbn: "978-81-988406-8-4"
  },
  {
    id: "b2",
    title: "Artificial Intelligence and Machine Learning Using Python",
    publisher: "Vinsa Publications",
    year: "June 2025",
    isbn: "978-93-48460-79-0"
  },
  {
    id: "b3",
    title: "Fundamentals of Deep Learning",
    publisher: "Vinsa Publications",
    year: "June 2025",
    isbn: "978-81-988406-9-1",
    link: "https://amzn.in/d/9X71X5M"
  },
  {
    id: "b4",
    title: "Data Structures and Algorithms",
    publisher: "RK Publisher",
    year: "August 2025"
  },
  {
    id: "b5",
    title: "The Role of AI, ML and Data Science in Modern Engineering: Usage and Limitations",
    publisher: "Vinsaa Publishers",
    year: "2025",
    link: "https://www.amazon.in/Role-Data-Science-Modern-Engineering/dp/9374154420/"
  }
];
