export interface ProfileData {
  name: string;
  title: string;
  affiliation: string;
  photo: string;
  email: string;
  phone?: string;
  address: string;
  biography: string;
  education: Array<{
    degree: string;
    institution: string;
    year: string;
  }>;
  experience: Array<{
    position: string;
    organization: string;
    period: string;
    description?: string;
  }>;
}

export const profileData: ProfileData = {
  name: "Dr. Ali Hussain",
  title: "Assistant Professor",
  affiliation: "Computer Science & Engineering Department, Integral University, Lucknow",
  photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop",
  email: "alihussain@iul.ac.in",
  phone: "+91-522-2890812",
  address: "Computer Science & Engineering Department\nIntegral University\nKursi Road, Lucknow - 226026\nUttar Pradesh, India",
  biography: `Dr. Ali Hussain is working as Assistant Professor in the Department of Computer Science & Engineering at Integral University, Lucknow. He has completed his Ph.D. in Computer Science & Engineering from Integral University, Lucknow in 2019. His research interests include Machine Learning, Data Mining, Software Engineering, and Web Technologies.

He has published several research papers in reputed international journals and conferences. He is actively involved in teaching and research activities and has guided many undergraduate and postgraduate students in their projects and dissertations.

Dr. Hussain is a member of various professional bodies and regularly participates in faculty development programs and workshops to enhance his knowledge and skills in emerging technologies.`,
  education: [
    {
      degree: "Ph.D. (Computer Science & Engineering)",
      institution: "Integral University, Lucknow",
      year: "2019",
    },
    {
      degree: "M.Tech (Computer Science & Engineering)",
      institution: "Integral University, Lucknow",
      year: "2013",
    },
    {
      degree: "B.Tech (Computer Science & Engineering)",
      institution: "Integral University, Lucknow",
      year: "2010",
    },
  ],
  experience: [
    {
      position: "Assistant Professor",
      organization: "Department of Computer Science & Engineering, Integral University, Lucknow",
      period: "2013 - Present",
      description:
        "Teaching undergraduate and postgraduate courses, supervising student projects, conducting research in Machine Learning and Data Mining.",
    },
  ],
};
