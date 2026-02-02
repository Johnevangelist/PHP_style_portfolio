import type { Route } from "./+types/research";
import styles from "./research.module.css";
import { Header } from "~/components/header/header";
import { Footer } from "~/components/footer/footer";
import { reviewJournals } from "~/data/reviews";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Reviews & Membership - Dr. Mohammed Ali Hussain" },
    { name: "description", content: "Review memberships and professional affiliations" },
  ];
}

const memberships = [
  "IEEE Member",
  "ACM Member",
  "Computer Society of India",
  "International Association of Engineers (IAENG)",
  "Association for Computing Machinery",
  "Indian Society for Technical Education"
];

export default function Research() {
  return (
    <div className={styles.page}>
      <Header />
      
      <section className={styles.heroSection}>
        <div className={styles.heroOverlay}>
          <h1 className={styles.heroTitle}>Reviews & Membership</h1>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.container}>
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>As Review Member</h2>
            <div className={styles.divider}></div>
            <p className={styles.intro}>
              Acting as a peer reviewer is a great honour in most counts in Emerging disciplines with 
              high credentials who take their time to provide critical review.
            </p>
            <div className={styles.reviewGrid}>
              {reviewJournals.map((journal) => (
                <div key={journal.id} className={styles.reviewCard}>
                  <p>{journal.name}</p>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Professional Memberships</h2>
            <div className={styles.divider}></div>
            <p className={styles.intro}>
              Become a part of the dynamic changes happening in engineering industry worldwide by 
              becoming a part of Vibrant communities.
            </p>
            <div className={styles.membershipList}>
              {memberships.map((membership, index) => (
                <div key={index} className={styles.membershipCard}>
                  <div className={styles.membershipIcon}>✓</div>
                  <span>{membership}</span>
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
