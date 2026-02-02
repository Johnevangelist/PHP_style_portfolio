import type { Route } from "./+types/patents";
import styles from "./publications.module.css";
import { Header } from "~/components/header/header";
import { Footer } from "~/components/footer/footer";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Patents - Dr. Mohammed Ali Hussain" },
    { name: "description", content: "Patents by Dr. Mohammed Ali Hussain" },
  ];
}

const patents = [
  {
    id: "1",
    title: "AI-Based Security Framework for Cloud Computing",
    number: "PAT2021-001",
    date: "2021",
    status: "Granted"
  },
  {
    id: "2",
    title: "Machine Learning Algorithm for Intrusion Detection",
    number: "PAT2020-045",
    date: "2020",
    status: "Granted"
  },
  {
    id: "3",
    title: "Blockchain-Based Authentication System",
    number: "PAT2022-089",
    date: "2022",
    status: "Pending"
  }
];

export default function Patents() {
  return (
    <div className={styles.page}>
      <Header />
      
      <section className={styles.heroSection}>
        <div className={styles.heroOverlay}>
          <h1 className={styles.heroTitle}>Patents</h1>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.container}>
          <div className={styles.publicationsList}>
            {patents.map((patent) => (
              <div key={patent.id} className={styles.publicationCard}>
                <div className={styles.publicationHeader}>
                  <h3 className={styles.publicationTitle}>{patent.title}</h3>
                  <span className={styles.badge}>{patent.status}</span>
                </div>
                <div className={styles.publicationMeta}>
                  <span>Patent Number: {patent.number}</span>
                  <span>•</span>
                  <span>{patent.date}</span>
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
