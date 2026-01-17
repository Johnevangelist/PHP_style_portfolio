import type { Route } from "./+types/research";
import { PageLayout } from "~/components/page-layout/page-layout";
import { researchAreas } from "~/data/research";
import styles from "./research.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Research - Dr. Ali Hussain" },
    {
      name: "description",
      content:
        "Explore Dr. Ali Hussain's research interests in AI, Machine Learning, Healthcare Technology, and Educational Systems",
    },
  ];
}

export default function Research() {
  return (
    <PageLayout
      heroTitle="Research Interests"
      heroSubtitle="Exploring the frontiers of artificial intelligence, machine learning, and their applications"
    >
      <div className={styles.content}>
        <div className={styles.grid}>
          {researchAreas.map((area) => (
            <div key={area.id} className={styles.card}>
              <h2 className={styles.cardTitle}>{area.title}</h2>
              <p className={styles.cardDescription}>{area.description}</p>
              <div className={styles.keywords}>
                {area.keywords.map((keyword) => (
                  <span key={keyword} className={styles.keyword}>
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageLayout>
  );
}
