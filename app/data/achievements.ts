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
    title: "Delivered a Webinar on AI & ML",
    description: "Challenges, Opportunities and Emerging Applications on 26-8-2020.",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=300&fit=crop",
    date: "2020"
  },
  {
    id: "2",
    title: "Paper Presented in International Conference",
    description: "ICTIES 2019 on 12th October - 2019, Malaysia.",
    image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400&h=300&fit=crop",
    date: "2019"
  },
  {
    id: "3",
    title: "Keynote Speaker @ ICIES CONFERENCE",
    description: "International Conference on Innovative Engineering Solutions.",
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=400&h=300&fit=crop",
    date: "2019"
  }
];
