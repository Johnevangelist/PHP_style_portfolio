import type { Route } from "./+types/contact";
import styles from "./contact.module.css";
import { Header } from "~/components/header/header";
import { Footer } from "~/components/footer/footer";
import { GraduationCap } from "lucide-react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Scholars - Dr. Mohammed Ali Hussain" },
    { name: "description", content: "Research scholars and students" },
  ];
}

const scholars = [
  {
    id: "1",
    name: "Rajesh Kumar",
    program: "Ph.D. Computer Science",
    research: "Machine Learning in Healthcare",
    year: "2021 - Present",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop"
  },
  {
    id: "2",
    name: "Priya Sharma",
    program: "Ph.D. Computer Science",
    research: "Blockchain Security",
    year: "2020 - Present",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop"
  },
  {
    id: "3",
    name: "Amit Patel",
    program: "M.Tech Research",
    research: "Cloud Computing Security",
    year: "2022 - Present",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop"
  },
  {
    id: "4",
    name: "Sneha Reddy",
    program: "Ph.D. Computer Science",
    research: "IoT Security Frameworks",
    year: "2021 - Present",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop"
  }
];

export default function Contact() {
  return (
    <div className={styles.page}>
      <Header />
      
      <section className={styles.heroSection}>
        <div className={styles.heroOverlay}>
          <h1 className={styles.heroTitle}>Research Scholars</h1>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.container}>
          <p className={styles.intro}>
            Current research scholars and students working under the guidance of Dr. Mohammed Ali Hussain.
          </p>
          
          <div className={styles.scholarsGrid}>
            {scholars.map((scholar) => (
              <div key={scholar.id} className={styles.scholarCard}>
                <div className={styles.scholarImage}>
                  <img src={scholar.image} alt={scholar.name} />
                </div>
                <div className={styles.scholarContent}>
                  <GraduationCap className={styles.scholarIcon} size={24} />
                  <h3>{scholar.name}</h3>
                  <p className={styles.program}>{scholar.program}</p>
                  <p className={styles.research}>{scholar.research}</p>
                  <span className={styles.year}>{scholar.year}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
