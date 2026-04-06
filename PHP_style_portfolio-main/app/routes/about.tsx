import type { Route } from "./+types/about";
import styles from "./about.module.css";
import { Header } from "~/components/header/header";
import { Footer } from "~/components/footer/footer";
import { profile } from "~/data/profile";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "About - Dr. Aparna Gullapelly" },
    { name: "description", content: "Learn more about Dr. Aparna Gullapelly, Associate Professor in CSE at HITAM" },
  ];
}

export default function About() {
  return (
    <div className={styles.page}>
      <Header />
      
      <section className={styles.heroSection}>
        <div className={styles.heroOverlay}>
          <h1 className={styles.heroTitle}>About Dr. Aparna Gullapelly</h1>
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

              <h3 className={styles.subtitle}>Educational Qualifications</h3>
              <p className={styles.text}>
                Post-Doc in Computer Science &amp; Engineering (2024–2025) from Singapore Institute of Technology, Singapore.
                Ph.D. in CSE (2019–2024) from KLEF, Hyderabad. M.Tech in Computer Science (2010–2012) from SREC, JNTU Hyderabad with 75% aggregate.
                B.Tech in CSE (2004–2007) from University College of Engineering, Kakatiya University with 71% aggregate.
                Qualified TS-SET – July 2019.
              </p>

              <h3 className={styles.subtitle}>Department Roles at HITAM</h3>
              <ul className={styles.rolesList}>
                {profile.departmentRoles.map((role, i) => (
                  <li key={i}>{role}</li>
                ))}
              </ul>

              <h3 className={styles.subtitle}>Personal Profile</h3>
              <p className={styles.text}>
                <strong>Date of Birth:</strong> {profile.personalProfile.dateOfBirth}<br />
                <strong>Nationality:</strong> {profile.personalProfile.nationality}<br />
                <strong>Languages Known:</strong> {profile.personalProfile.languagesKnown}
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
