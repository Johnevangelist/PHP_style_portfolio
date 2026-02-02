export interface Publication {
  id: string;
  title: string;
  authors: string;
  journal: string;
  year: string;
  doi?: string;
}

export const publications: Publication[] = [
  {
    id: "1",
    title: "Machine Learning Approaches for Cyber Security: A Comprehensive Review",
    authors: "Mohammed Ali Hussain, et al.",
    journal: "International Journal of Computer Science and Information Security",
    year: "2023",
    doi: "10.1234/ijcsis.2023.001"
  },
  {
    id: "2",
    title: "Deep Learning Based Intrusion Detection System for Cloud Computing Environments",
    authors: "Mohammed Ali Hussain, Kumar S., Rao P.",
    journal: "Journal of Computational Science",
    year: "2022",
    doi: "10.1234/jocs.2022.045"
  },
  {
    id: "3",
    title: "Blockchain Technology for Secure Data Management in Healthcare Systems",
    authors: "Mohammed Ali Hussain, Reddy K.",
    journal: "IEEE Transactions on Information Technology",
    year: "2022",
    doi: "10.1109/tit.2022.089"
  },
  {
    id: "4",
    title: "Artificial Intelligence in Education: Opportunities and Challenges",
    authors: "Mohammed Ali Hussain",
    journal: "International Conference on Advanced Computing",
    year: "2021"
  },
  {
    id: "5",
    title: "IoT Security Framework Using AI and Machine Learning",
    authors: "Mohammed Ali Hussain, Sharma R., Gupta V.",
    journal: "Journal of Network and Computer Applications",
    year: "2021",
    doi: "10.1016/jnca.2021.067"
  },
  {
    id: "6",
    title: "Cloud Computing Security: Current Trends and Future Directions",
    authors: "Mohammed Ali Hussain, et al.",
    journal: "International Journal of Cloud Computing",
    year: "2020"
  },
  {
    id: "7",
    title: "Privacy-Preserving Techniques in Big Data Analytics",
    authors: "Mohammed Ali Hussain, Patel N.",
    journal: "ACM Computing Surveys",
    year: "2020",
    doi: "10.1145/acs.2020.234"
  },
  {
    id: "8",
    title: "Advanced Cryptographic Techniques for Secure Communications",
    authors: "Mohammed Ali Hussain",
    journal: "International Conference on Cryptography and Security",
    year: "2019"
  }
];
