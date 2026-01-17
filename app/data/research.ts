export interface ResearchArea {
  id: string;
  title: string;
  description: string;
  keywords: string[];
}

export const researchAreas: ResearchArea[] = [
  {
    id: "ai-ml",
    title: "Artificial Intelligence & Machine Learning",
    description:
      "Developing novel algorithms and frameworks for intelligent systems, with focus on deep learning, neural networks, and reinforcement learning. Applications include computer vision, natural language processing, and predictive analytics.",
    keywords: ["Deep Learning", "Neural Networks", "Computer Vision", "NLP", "Reinforcement Learning"],
  },
  {
    id: "data-analytics",
    title: "Data Analytics & Big Data",
    description:
      "Research in scalable data processing frameworks, distributed computing, and advanced analytics techniques. Emphasis on extracting meaningful insights from large-scale datasets across various domains.",
    keywords: ["Big Data", "Data Mining", "Distributed Systems", "Analytics", "Visualization"],
  },
  {
    id: "healthcare-ai",
    title: "AI in Healthcare",
    description:
      "Applying machine learning and AI techniques to healthcare challenges, including disease prediction, medical image analysis, personalized medicine, and clinical decision support systems.",
    keywords: ["Medical Imaging", "Disease Prediction", "Clinical AI", "Healthcare Analytics"],
  },
  {
    id: "educational-tech",
    title: "Educational Technology",
    description:
      "Developing intelligent tutoring systems, adaptive learning platforms, and educational data mining techniques to enhance learning outcomes and personalize educational experiences.",
    keywords: ["E-Learning", "Adaptive Systems", "Educational Data Mining", "Learning Analytics"],
  },
  {
    id: "iot-edge",
    title: "IoT & Edge Computing",
    description:
      "Research in Internet of Things architectures, edge computing frameworks, and intelligent sensor networks. Focus on real-time processing and decision-making at the network edge.",
    keywords: ["IoT", "Edge Computing", "Sensor Networks", "Real-time Systems"],
  },
];
