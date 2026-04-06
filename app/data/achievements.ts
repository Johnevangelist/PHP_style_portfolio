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
];
