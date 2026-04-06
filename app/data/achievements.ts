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
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&h=300&fit=crop",
    date: "January 2026"
  },
];
