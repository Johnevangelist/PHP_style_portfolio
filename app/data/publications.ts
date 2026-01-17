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
    id: "pub-2024-1",
    title: "Deep Learning Approaches for Medical Image Segmentation: A Comprehensive Review",
    authors: ["Ali Hussain", "Sarah Johnson", "Rajesh Kumar"],
    venue: "IEEE Transactions on Medical Imaging",
    year: 2024,
    type: "journal",
    doi: "10.1109/TMI.2024.1234567",
    abstract:
      "This paper presents a comprehensive review of deep learning techniques for medical image segmentation, analyzing recent advances and future directions.",
  },
  {
    id: "pub-2023-1",
    title: "Adaptive Learning Systems Using Reinforcement Learning: A Case Study",
    authors: ["Ali Hussain", "Maria Garcia"],
    venue: "International Conference on Artificial Intelligence in Education (AIED)",
    year: 2023,
    type: "conference",
    abstract:
      "We propose a novel adaptive learning system that uses reinforcement learning to personalize educational content delivery.",
  },
  {
    id: "pub-2023-2",
    title: "Scalable Data Processing Framework for IoT Applications",
    authors: ["Ali Hussain", "Chen Wei", "Priya Sharma"],
    venue: "Journal of Big Data Analytics",
    year: 2023,
    type: "journal",
    doi: "10.1007/s41060-023-12345",
    abstract: "A novel framework for processing large-scale IoT data streams with improved efficiency and scalability.",
  },
  {
    id: "pub-2022-1",
    title: "Predictive Analytics for Healthcare: Machine Learning Models and Applications",
    authors: ["Ali Hussain", "David Brown", "Anita Desai"],
    venue: "ACM Conference on Health, Inference, and Learning (CHIL)",
    year: 2022,
    type: "conference",
    abstract:
      "This work explores various machine learning models for predictive healthcare analytics and their clinical applications.",
  },
  {
    id: "pub-2022-2",
    title: "Edge Computing Architectures for Real-Time Data Processing",
    authors: ["Ali Hussain", "James Wilson"],
    venue: "IEEE Internet of Things Journal",
    year: 2022,
    type: "journal",
    doi: "10.1109/JIOT.2022.7654321",
    abstract:
      "We present novel edge computing architectures optimized for real-time data processing in IoT environments.",
  },
  {
    id: "pub-2021-1",
    title: "Natural Language Processing in Educational Assessment",
    authors: ["Ali Hussain", "Emily Chen", "Mohammed Ahmed"],
    venue: "Handbook of Artificial Intelligence in Education",
    year: 2021,
    type: "book-chapter",
    abstract:
      "A comprehensive overview of NLP techniques applied to automated educational assessment and feedback generation.",
  },
  {
    id: "pub-2021-2",
    title: "Transfer Learning for Medical Image Classification: A Systematic Study",
    authors: ["Ali Hussain", "Lisa Anderson"],
    venue: "Medical Image Analysis",
    year: 2021,
    type: "journal",
    doi: "10.1016/j.media.2021.123456",
    abstract: "Systematic evaluation of transfer learning approaches for medical image classification tasks.",
  },
  {
    id: "pub-2020-1",
    title: "Distributed Machine Learning: Algorithms and Systems",
    authors: ["Ali Hussain", "Robert Taylor", "Yuki Tanaka"],
    venue: "International Conference on Machine Learning (ICML)",
    year: 2020,
    type: "conference",
    abstract: "Novel algorithms for distributed machine learning with improved convergence properties and scalability.",
  },
];
