import type { Route } from "./+types/publications";
import styles from "./publications.module.css";
import { Header } from "~/components/header/header";
import { Footer } from "~/components/footer/footer";
import { publications } from "~/data/publications";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Publications - Dr. Mohammed Ali Hussain" },
    { name: "description", content: "Research publications by Dr. Mohammed Ali Hussain" },
  ];
}

export default function Publications() {
  return (
    <div className={styles.page}>
      <Header />
      
      <section className={styles.heroSection}>
        <div className={styles.heroOverlay}>
          <h1 className={styles.heroTitle}>Publications</h1>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.container}>
          <p className={styles.intro}>
            Research publications in leading international journals and conferences.
          </p>
          
          <div className={styles.publicationsList}>
            {publications.map((pub, index) => (
              <div key={pub.id} className={styles.publicationCard}>
                <div className={styles.publicationNumber}>{index + 1}</div>
                <div className={styles.publicationContent}>
                  <h3 className={styles.publicationTitle}>{pub.title}</h3>
                  <p className={styles.publicationAuthors}>{pub.authors}</p>
                  <div className={styles.publicationMeta}>
                    <span className={styles.journal}>{pub.journal}</span>
                    <span>•</span>
                    <span>{pub.year}</span>
                    {pub.doi && (
                      <>
                        <span>•</span>
                        <a href={`https://doi.org/${pub.doi}`} target="_blank" rel="noopener noreferrer" className={styles.doi}>
                          DOI: {pub.doi}
                        </a>
                      </>
                    )}
                  </div>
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
