import type { Route } from "./+types/awards";
import styles from "./publications.module.css";
import { Header } from "~/components/header/header";
import { Footer } from "~/components/footer/footer";
import { achievements } from "~/data/achievements";
import { Award } from "lucide-react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Awards - Dr. Mohammed Ali Hussain" },
    { name: "description", content: "Awards and Achievements of Dr. Mohammed Ali Hussain" },
  ];
}

export default function Awards() {
  return (
    <div className={styles.page}>
      <Header />
      
      <section className={styles.heroSection}>
        <div className={styles.heroOverlay}>
          <h1 className={styles.heroTitle}>Awards & Achievements</h1>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.container}>
          <div className={styles.awardsGrid}>
            {achievements.map((achievement) => (
              <div key={achievement.id} className={styles.awardCard}>
                {achievement.image.endsWith(".pdf") ? (
                  <iframe
                    src={achievement.image}
                    title={achievement.title}
                    className={styles.awardIframe}
                  />
                ) : (
                  <img src={achievement.image} alt={achievement.title} />
                )}
                <div className={styles.awardContent}>
                  <Award className={styles.awardIcon} size={32} />
                  <h3>{achievement.title}</h3>
                  <p>{achievement.description}</p>
                  {achievement.date && <span className={styles.awardYear}>{achievement.date}</span>}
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
