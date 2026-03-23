export interface Achievement {
  id: string;
  title: string;
  description: string;
  image: string;
  date?: string;
}

export const achievements: Achievement[] = [
  {
    id: "1",
    title: "Post-Doctoral Fellowship",
    description: "Completed Post-Doctoral research in Computer Science & Engineering from Singapore Institute of Technology, Singapore.",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&h=300&fit=crop",
    date: "2025"
  },
  {
    id: "2",
    title: "IUCEE International Engineering Educator Certification",
    description: "Successfully completed the IUCEE International Engineering Educator Certification Program Fall 2023 (June–December 2023).",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=300&fit=crop",
    date: "2023"
  },
  {
    id: "3",
    title: "TS-SET Qualified",
    description: "Qualified Telangana State Eligibility Test (TS-SET) in July 2019.",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop",
    date: "2019"
  },
  {
    id: "4",
    title: "Smart Street Lighting System – Design Patent Granted",
    description: "Design patent granted on March 2, 2026 to Dr. Aparna Gullapelly and co-inventors for the Smart Street Lighting System.",
    image: "https://images.unsplash.com/photo-1542621334-a254cf47733d?w=400&h=300&fit=crop",
    date: "2026"
  },
  {
    id: "5",
    title: "Editor – VINSA Publishing Editorial Board",
    description: "Appointed as Editor on the Editorial Board of VINSA Publishing, recognizing academic contributions in Computer Science and Engineering.",
    image: "https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=400&h=300&fit=crop",
    date: "2025"
  },
  {
    id: "6",
    title: "CRC Press Peer Review Appreciation",
    description: "Received a formal appreciation letter for contribution as a Peer Reviewer for the CRC Press edited book Intelligent Mobile and IoT Ecosystems.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
    date: "2025"
  }
];
