import type { Route } from "./+types/publications";
import styles from "./publications.module.css";
import { Header } from "~/components/header/header";
import { Footer } from "~/components/footer/footer";
import { publications, books } from "~/data/publications";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Publications - Dr. Aparna Gullapelly" },
    { name: "description", content: "Research publications by Dr. Aparna Gullapelly" },
  ];
}

const typeLabel: Record<string, string> = {
  international: "Scopus/WoS Indexed",
  ugccare: "UGC Care Journal",
  conference: "Conference",
  bookchapter: "Book Chapter",
  book: "Book"
};

export default function Publications() {
  const international = publications.filter(p => p.type === "international" || p.type === "conference");
  const ugcCare = publications.filter(p => p.type === "ugccare");
  const bookChapters = publications.filter(p => p.type === "bookchapter");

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

          <h2 className={styles.sectionHeading}>International Journals (Scopus / WoS / IEEE Indexed)</h2>
          <div className={styles.publicationsList}>
            {international.map((pub, index) => (
              <div key={pub.id} className={styles.publicationCard}>
                <div className={styles.publicationNumber}>{index + 1}</div>
                <div className={styles.publicationContent}>
                  <h3 className={styles.publicationTitle}>{pub.title}</h3>
                  <p className={styles.publicationAuthors}>{pub.authors}</p>
                  <div className={styles.publicationMeta}>
                    <span className={styles.journal}>{pub.journal}</span>
                    <span>•</span>
                    <span>{pub.year}</span>
                    {pub.indexed && <><span>•</span><span className={styles.badge}>{pub.indexed}</span></>}
                    {pub.doi && (
                      <>
                        <span>•</span>
                        <a href={pub.doi} target="_blank" rel="noopener noreferrer" className={styles.doi}>
                          View Paper
                        </a>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <h2 className={styles.sectionHeading}>UGC Care Journals</h2>
          <div className={styles.publicationsList}>
            {ugcCare.map((pub, index) => (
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
                        <a href={pub.doi} target="_blank" rel="noopener noreferrer" className={styles.doi}>
                          View Paper
                        </a>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <h2 className={styles.sectionHeading}>Book Chapters</h2>
          <div className={styles.publicationsList}>
            {bookChapters.map((pub, index) => (
              <div key={pub.id} className={styles.publicationCard}>
                <div className={styles.publicationNumber}>{index + 1}</div>
                <div className={styles.publicationContent}>
                  <h3 className={styles.publicationTitle}>{pub.title}</h3>
                  <div className={styles.publicationMeta}>
                    <span className={styles.journal}>{pub.journal}</span>
                    <span>•</span>
                    <span>{pub.year}</span>
                    {pub.indexed && <><span>•</span><span className={styles.badge}>{pub.indexed}</span></>}
                    {pub.doi && (
                      <>
                        <span>•</span>
                        <a href={pub.doi} target="_blank" rel="noopener noreferrer" className={styles.doi}>
                          View Chapter
                        </a>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <h2 className={styles.sectionHeading}>Books Published</h2>
          <div className={styles.publicationsList}>
            {books.map((book, index) => (
              <div key={book.id} className={styles.publicationCard}>
                <div className={styles.publicationNumber}>{index + 1}</div>
                <div className={styles.publicationContent}>
                  <h3 className={styles.publicationTitle}>{book.title}</h3>
                  <div className={styles.publicationMeta}>
                    <span className={styles.journal}>{book.publisher}</span>
                    <span>•</span>
                    <span>{book.year}</span>
                    {book.isbn && <><span>•</span><span>ISBN: {book.isbn}</span></>}
                    {book.link && (
                      <>
                        <span>•</span>
                        <a href={book.link} target="_blank" rel="noopener noreferrer" className={styles.doi}>
                          View on Amazon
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
