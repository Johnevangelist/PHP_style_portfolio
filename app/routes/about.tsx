import type { Route } from "./+types/about";
import styles from "./about.module.css";
import { Header } from "~/components/header/header";
import { Footer } from "~/components/footer/footer";
import { profile } from "~/data/profile";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "About - Dr. Mohammed Ali Hussain" },
    { name: "description", content: "Learn more about Dr. Mohammed Ali Hussain" },
  ];
}

export default function About() {
  return (
    <div className={styles.page}>
      <Header />
      
      <section className={styles.heroSection}>
        <div className={styles.heroOverlay}>
          <h1 className={styles.heroTitle}>About Dr. Mohammed Ali Hussain</h1>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.container}>
          <div className={styles.grid}>
            <div className={styles.imageColumn}>
              <img src={profile.image} alt={profile.name} className={styles.profileImage} />
            </div>
            <div className={styles.textColumn}>
              <h2 className={styles.title}>Biography</h2>
              <div className={styles.divider}></div>
              <p className={styles.text}>{profile.bio}</p>

              <h3 className={styles.subtitle}>Academic Excellence</h3>
              <p className={styles.text}>
                With over two decades of dedicated service in academia, Dr. Hussain has made significant contributions 
                to the field of Computer Science. His research focuses on emerging technologies, artificial intelligence, 
                machine learning, and cyber security.
              </p>

              <h3 className={styles.subtitle}>Global Recognition</h3>
              <p className={styles.text}>
                His work has been recognized internationally with prestigious awards including the Masters Grade Award 
                for Teaching and Research Excellence, and the Technological Research & Dedicated Teaching Professional 
                Award from the Society of Engineers & Technicians, Kuala Lumpur, Malaysia.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
