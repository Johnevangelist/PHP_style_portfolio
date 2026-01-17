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
  title: "Associate Professor",
  affiliation: "Department of Computer Science & Engineering",
  photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
  email: "ali.hussain@university.edu",
  phone: "+91 98765 43210",
  address: "Department of Computer Science & Engineering\nUniversity Campus\nCity, State - 123456\nIndia",
  biography: `Dr. Ali Hussain is an accomplished academic and researcher with over 15 years of experience in Computer Science and Engineering. His research focuses on artificial intelligence, machine learning, and data analytics, with particular emphasis on practical applications in healthcare and education.

Throughout his career, Dr. Hussain has published extensively in leading international journals and conferences, contributing significantly to the advancement of knowledge in his field. He has supervised numerous doctoral and master's students, many of whom have gone on to successful careers in academia and industry.

Dr. Hussain is committed to excellence in teaching and has received several awards for his innovative pedagogical approaches. He actively collaborates with researchers worldwide and serves on the editorial boards of several prestigious journals.`,
  education: [
    {
      degree: "Ph.D. in Computer Science",
      institution: "Indian Institute of Technology, Delhi",
      year: "2008",
    },
    {
      degree: "M.Tech in Computer Science & Engineering",
      institution: "National Institute of Technology, Trichy",
      year: "2003",
    },
    {
      degree: "B.Tech in Computer Science & Engineering",
      institution: "Aligarh Muslim University",
      year: "2001",
    },
  ],
  experience: [
    {
      position: "Associate Professor",
      organization: "Department of Computer Science & Engineering",
      period: "2015 - Present",
      description:
        "Leading research initiatives in AI and Machine Learning, teaching graduate and undergraduate courses.",
    },
    {
      position: "Assistant Professor",
      organization: "Department of Computer Science & Engineering",
      period: "2010 - 2015",
      description: "Developed new curriculum for data science courses, supervised research students.",
    },
    {
      position: "Post-Doctoral Researcher",
      organization: "IIT Delhi",
      period: "2008 - 2010",
      description: "Conducted advanced research in machine learning algorithms and their applications.",
    },
  ],
};
