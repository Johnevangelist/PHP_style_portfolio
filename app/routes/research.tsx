import type { Route } from "./+types/research";
import styles from "./research.module.css";
import { Header } from "~/components/header/header";
import { Footer } from "~/components/footer/footer";
import { reviewJournals } from "~/data/reviews";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Reviews & Membership - Dr. Aparna Gullapelly" },
    { name: "description", content: "Review memberships and professional affiliations of Dr. Aparna Gullapelly" },
  ];
}

const conferences = [
  "AI Chatbot for Hospital Management System – ICMET 2025 (April 24, 2025)",
  "IoT Vehicle System Ensuring Helmet and Seat Belt Usage – ICMET 2025 (ET-CSM Track)",
  "Predictive Modelling for Early Diagnosis of Chronic Kidney Disease Using Machine Learning – ICASTM-II 2025",
  "Automated Brain Tumor Classification Using Deep Learning and CNNs – ICASTM-II 2025 (April 11–12, 2025)",
  "AI-Based Pedagogical Framework for Improving Engagement of EFL Learners in Higher Education – ICICNCT 2025 (Scopus Indexed)",
  "Log Monitoring and Alerting System using DevOps – Grenze International Journal, 2026",
  "Road Accident Severity Prediction – Grenze International Journal, Jan 2026",
  "Automatic and Efficient Sound-Based Early Fault Detection for Vehicles – IEEE ICDSIS 2025"
];

export default function Research() {
  return (
    <div className={styles.page}>
      <Header />
      
      <section className={styles.heroSection}>
        <div className={styles.heroOverlay}>
          <h1 className={styles.heroTitle}>Reviews & Conferences</h1>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.container}>
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>As Review Member</h2>
            <div className={styles.divider}></div>
            <p className={styles.intro}>
              Dr. Aparna Gullapelly actively serves as a peer reviewer for renowned international publishers
              including Springer, CRC Press, and IGI Global, and is a recognized reviewer for multiple reputed journals.
            </p>
            <div className={styles.reviewGrid}>
              {reviewJournals.map((journal) => (
                <div key={journal.id} className={styles.reviewCard}>
                  <p>{journal.name}</p>
                  {journal.year && <span className={styles.reviewYear}>{journal.year}</span>}
                </div>
              ))}
            </div>
          </div>

          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Conference Presentations</h2>
            <div className={styles.divider}></div>
            <p className={styles.intro}>
              Presented research at multiple national and international conferences on AI, ML, IoT, and Computer Vision.
            </p>
            <div className={styles.membershipList}>
              {conferences.map((conf, index) => (
                <div key={index} className={styles.membershipCard}>
                  <div className={styles.membershipIcon}>✓</div>
                  <span>{conf}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
