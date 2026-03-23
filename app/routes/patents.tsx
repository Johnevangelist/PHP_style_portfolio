import type { Route } from "./+types/patents";
import styles from "./publications.module.css";
import { Header } from "~/components/header/header";
import { Footer } from "~/components/footer/footer";
import { patents } from "~/data/patents";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Patents - Dr. Aparna Gullapelly" },
    { name: "description", content: "Patents by Dr. Aparna Gullapelly" },
  ];
}

const statusColor: Record<string, string> = {
  Granted: "var(--color-success-9)",
  Published: "var(--color-accent-9)",
  Filed: "var(--color-neutral-8)"
};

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
                  <span
                    className={styles.badge}
                    style={{ backgroundColor: statusColor[patent.status] ?? "var(--color-neutral-8)", color: "#fff" }}
                  >
                    {patent.status}
                  </span>
                </div>
                <div className={styles.publicationMeta}>
                  <span>Patent No: {patent.number}</span>
                  {patent.date && <><span>•</span><span>{patent.date}</span></>}
                  <span>•</span>
                  <span>{patent.type}</span>
                </div>
                {patent.coinventors && (
                  <p className={styles.publicationAuthors}>
                    <strong>Co-inventors:</strong> {patent.coinventors}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
