export interface Patent {
  id: string;
  title: string;
  number: string;
  date?: string;
  status: string;
  type: string;
  coinventors?: string;
}

export const patents: Patent[] = [
  {
    id: "1",
    title: "Innovative Image Processing and Machine Learning Methods for Kidney Stone Detection in CT Scans",
    number: "202441062161",
    date: "August 16, 2024",
    status: "Published",
    type: "National Patent, India"
  },
  {
    id: "2",
    title: "Improving K-Means Clustering Efficiency Using Mixed Integer Linear Programming",
    number: "202441060620",
    date: "August 11, 2024",
    status: "Published",
    type: "National Patent, India"
  },
  {
    id: "3",
    title: "Accurate Fake Review Detection: A Graph-Based Deep Learning Approach with Explainable AI",
    number: "202421057266",
    date: "July 29, 2024",
    status: "Published",
    type: "National Patent, India"
  },
  {
    id: "4",
    title: "IoT-Enhanced Machine Learning for Traffic Management Systems in Smart Cities",
    number: "202411057182",
    date: "July 27, 2024",
    status: "Published",
    type: "National Patent, India"
  },
  {
    id: "5",
    title: "AI-Driven Automation Public Transport System for Efficient and Sustainable Smart Cities",
    number: "202541038319",
    date: "April 22, 2025",
    status: "Published",
    type: "National Patent, India",
    coinventors: "HITAM Faculty – Ch. Meghana, Z. J. Begum, T. Sunitha, S. M. S. Ali, K. K. Jyothi, V. Navakishor, Ch. Surekha, S. Nethani, B. M. Sarat, Ch. Shanthipriya, Dr. Aparna Gullapelly"
  },
  {
    id: "6",
    title: "Accurate Detection and Predictive Modelling of Cardiovascular Diseases Using Machine Learning Modelling Techniques",
    number: "202441057171",
    status: "Filed",
    type: "National Patent, India"
  },
  {
    id: "7",
    title: "Machine Learning Analysis of the Impact of Technostress on Student Learning and Academic Performance",
    number: "202441057139",
    status: "Filed",
    type: "National Patent, India"
  },
  {
    id: "8",
    title: "Machine Learning Approaches for Automating Student Performance Predictions for Enhancing University Education System",
    number: "202441050998",
    status: "Filed",
    type: "National Patent, India"
  },
  {
    id: "9",
    title: "Predictive Analysis of Social Media and Cybercrime Effects on Higher Education Academic Performance Using Machine Learning",
    number: "202441051106",
    status: "Filed",
    type: "National Patent, India"
  },
  {
    id: "10",
    title: "Machine Learning Based Approaches for Prediction of Personalised Feedback and Assessment in Higher Education",
    number: "202441050994",
    status: "Filed",
    type: "National Patent, India"
  },
  {
    id: "11",
    title: "An Intrusion Detection System Based on Machine Learning for Mobile Clouds with Diverse Client Networks",
    number: "202341057378",
    date: "August 27, 2023",
    status: "Filed",
    type: "National Patent, India"
  },
  {
    id: "12",
    title: "AI-Based Traffic Management System Utilizing Predictive Analytics to Reduce Congestion in Smart Cities",
    number: "202541075942",
    date: "August 22, 2025",
    status: "Published",
    type: "National Patent, India"
  },
  {
    id: "13",
    title: "Smart Street Lighting System",
    number: "Design Patent",
    date: "March 2, 2026",
    status: "Granted",
    type: "Design Patent, India",
    coinventors: "Ch. Meghana, Afreen Subhi, K. Krishnajyothi, S. M. S. Ali, E. Divya Sree, P. Sravya"
  }
];
