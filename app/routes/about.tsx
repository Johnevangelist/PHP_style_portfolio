import type { Route } from "./+types/about";
import { PageLayout } from "~/components/page-layout/page-layout";
import { profileData } from "~/data/profile";
import styles from "./about.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "About - Dr. Ali Hussain" },
    {
      name: "description",
      content: "Learn about Dr. Ali Hussain's academic background, qualifications, and professional experience",
    },
  ];
}

export default function About() {
  return (
    <PageLayout heroTitle="About Me" heroSubtitle="Academic Background & Professional Experience">
      <div className={styles.content}>
        <div className={styles.profileHeader}>
          <img src={profileData.photo} alt={profileData.name} className={styles.profileImage} />
          <div className={styles.profileInfo}>
            <h2 className={styles.profileName}>{profileData.name}</h2>
            <p className={styles.profileTitle}>{profileData.title}</p>
            <p className={styles.profileAffiliation}>{profileData.affiliation}</p>
          </div>
        </div>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Biography</h2>
          <p className={styles.biography}>{profileData.biography}</p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Education</h2>
          <ul className={styles.list}>
            {profileData.education.map((edu, index) => (
              <li key={index} className={styles.listItem}>
                <h3 className={styles.itemTitle}>{edu.degree}</h3>
                <p className={styles.itemSubtitle}>{edu.institution}</p>
                <p className={styles.itemMeta}>{edu.year}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Professional Experience</h2>
          <ul className={styles.list}>
            {profileData.experience.map((exp, index) => (
              <li key={index} className={styles.listItem}>
                <h3 className={styles.itemTitle}>{exp.position}</h3>
                <p className={styles.itemSubtitle}>{exp.organization}</p>
                <p className={styles.itemMeta}>{exp.period}</p>
                {exp.description && <p className={styles.itemDescription}>{exp.description}</p>}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </PageLayout>
  );
}
