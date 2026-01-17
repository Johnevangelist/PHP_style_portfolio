import React from "react";
import type { Route } from "./+types/publications";
import { PageLayout } from "~/components/page-layout/page-layout";
import { publications } from "~/data/publications";
import styles from "./publications.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Publications - Dr. Ali Hussain" },
    {
      name: "description",
      content: "Academic publications by Dr. Ali Hussain in leading journals and international conferences",
    },
  ];
}

type FilterType = "all" | "journal" | "conference" | "book-chapter";

export default function Publications() {
  const [filter, setFilter] = React.useState<FilterType>("all");

  const filteredPublications = publications.filter((pub) => {
    if (filter === "all") return true;
    return pub.type === filter;
  });

  const getBadgeClass = (type: string) => {
    switch (type) {
      case "journal":
        return styles.badgeJournal;
      case "conference":
        return styles.badgeConference;
      case "book-chapter":
        return styles.badgeBook;
      default:
        return styles.badgeJournal;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "journal":
        return "Journal";
      case "conference":
        return "Conference";
      case "book-chapter":
        return "Book Chapter";
      default:
        return type;
    }
  };

  return (
    <PageLayout heroTitle="Publications" heroSubtitle="Academic contributions to journals, conferences, and books">
      <div className={styles.content}>
        <div className={styles.filters}>
          <button className={styles.filterButton} data-active={filter === "all"} onClick={() => setFilter("all")}>
            All Publications
          </button>
          <button
            className={styles.filterButton}
            data-active={filter === "journal"}
            onClick={() => setFilter("journal")}
          >
            Journals
          </button>
          <button
            className={styles.filterButton}
            data-active={filter === "conference"}
            onClick={() => setFilter("conference")}
          >
            Conferences
          </button>
          <button
            className={styles.filterButton}
            data-active={filter === "book-chapter"}
            onClick={() => setFilter("book-chapter")}
          >
            Book Chapters
          </button>
        </div>

        {filteredPublications.length > 0 ? (
          <ul className={styles.list}>
            {filteredPublications.map((pub) => (
              <li key={pub.id} className={styles.publication}>
                <div className={styles.publicationHeader}>
                  <h2 className={styles.publicationTitle}>{pub.title}</h2>
                  <span className={`${styles.badge} ${getBadgeClass(pub.type)}`}>{getTypeLabel(pub.type)}</span>
                </div>
                <p className={styles.authors}>{pub.authors.join(", ")}</p>
                <p className={styles.venue}>{pub.venue}</p>
                <div className={styles.meta}>
                  <span>{pub.year}</span>
                  {pub.doi && (
                    <>
                      <span>•</span>
                      <a
                        href={`https://doi.org/${pub.doi}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.doiLink}
                      >
                        DOI: {pub.doi}
                      </a>
                    </>
                  )}
                </div>
                {pub.abstract && <p className={styles.abstract}>{pub.abstract}</p>}
              </li>
            ))}
          </ul>
        ) : (
          <div className={styles.emptyState}>No publications found for the selected filter.</div>
        )}
      </div>
    </PageLayout>
  );
}
