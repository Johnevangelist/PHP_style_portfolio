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
    title: "Certificate of Appreciation – Track Chair",
    description: "Awarded a Certificate of Appreciation for serving as a Track Chair at the National Conference on 'Solutions Driving Engineering for a Sustainable Society', held on 28th and 29th January 2026 at HITAM. Recognized for expert guidance, evaluation, and contribution to the success of the conference.",
    image: "/awards/certificate-track-chair-hitam-2026.pdf",
    date: "January 2026"
  },
  {
    id: "2",
    title: "Certificate of Appreciation – GCSP Mentor Faculty",
    description: "This certificate is awarded in recognition of outstanding contribution and dedicated mentorship. Your guidance has played a vital role in shaping students' skills and encouraging innovation. Your commitment and support have greatly contributed to the success of the program. We sincerely appreciate your efforts in inspiring and guiding young minds towards excellence. Your valuable contribution is highly acknowledged and deeply appreciated.",
    image: "/awards/gcsp-certificate-appreciation-2025.pdf",
    date: "2024–2025"
  },
  {
    id: "3",
    title: "Thank You Letter – Journal Manuscript Reviewer",
    description: "This letter is a token of appreciation from the journal for reviewing a research manuscript. It acknowledges the valuable contribution made in evaluating the paper. Such recognition reflects academic involvement and expertise in the research field.",
    image: "/awards/thank-you-letter-springer-2025.pdf",
    date: "April 2025"
  },
  {
    id: "4",
    title: "Certificate of Appreciation – CRC Press Book Reviewer",
    description: "Awarded a Certificate of Appreciation by Routledge / CRC Press (Taylor & Francis Group) for participating as a Reviewer in the edited book 'Intelligent Mobile and IoT Ecosystems – Bridging Cloud, Fog, Edge, and AI'. This recognition reflects academic expertise and contribution to the advancement of research in intelligent systems and IoT.",
    image: "/awards/crc-press-reviewer-certificate-2025.pdf",
    date: "May 2025"
  },
  {
    id: "5",
    title: "Editorial Board Member – VINSA Publishing",
    description: "Welcomed as an Editor in the Editorial Board Team of VINSA Publishing. This recognition highlights expertise in the academic domain and invites active participation in shaping quality publications. VINSA Publishing is dedicated to 'Making Authors Happy' through a collaborative and supportive editorial process.",
    image: "/awards/vinsa-publishing-editorial-board-2026.png",
    date: "2026"
  },
  {
    id: "6",
    title: "IUCEE International Engineering Educator Certification",
    description: "Awarded a Certificate of Completion by the IUCEE (Indo Universal Collaboration for Engineering Education) Foundation and IGIP (International Society for Engineering Education, Austria) upon successful completion of the IUCEE International Engineering Educator Certification Program, Fall 2023, at HITAM. Signed by Dr. Veena Kumar and Dr. Krishna Vedula.",
    image: "/awards/iucee-engineering-educator-certificate-2023.png",
    date: "Fall 2023"
  },
];
