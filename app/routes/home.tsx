import type { Route } from "./+types/home";
import styles from "./home.module.css";
import { Link } from "react-router";
import { Header } from "~/components/header/header";
import { Footer } from "~/components/footer/footer";
import { profile } from "~/data/profile";
import { achievements } from "~/data/achievements";
import { reviewJournals } from "~/data/reviews";
import { galleryPhotos } from "~/data/gallery";
import { GallerySection } from "~/components/gallery/gallery-section";
import { Award, GraduationCap, BookOpen, FileText } from "lucide-react";
import { usePublicationsTabs } from "~/hooks/use-publications-tabs";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Dr. Aparna Gullapelly - Academic Portfolio" },
    { name: "description", content: "Associate Professor Dr. Aparna Gullapelly - Academic Portfolio and Research" },
  ];
}

export default function Home() {
  const { activeTab, setActiveTab, tabs, currentPublications, totalTabs } = usePublicationsTabs();

  return (
    <div className={styles.page}>
      <Header />
      
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>
              Dr. Aparna Gullapelly
            </h1>
            <p className={styles.heroSubtitle}>
              Associate Professor, CSE Department &bull; Hyderabad Institute of Technology and Management
            </p>
            <p className={styles.heroSubtitle}>
              Post-Doc &bull; Singapore Institute of Technology &bull; 18+ Years of Teaching Experience
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className={styles.container}>
        <div className={styles.contentGrid}>
          {/* Sidebar */}
          <aside className={styles.sidebar}>
            <div className={styles.sidebarCard}>
              <div className={styles.profileImage}>
                <img src={profile.image} alt={profile.name} />
              </div>
              <h2 className={styles.sidebarTitle}>Personal Highlights</h2>
              <ul className={styles.highlightsList}>
                {profile.highlights.map((highlight, index) => (
                  <li key={index}>{highlight}</li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Main Content Area */}
          <main className={styles.main}>
            {/* Review Member Section */}
            <section className={styles.section}>
              <div className={styles.card}>
                <h2 className={styles.cardTitle}>Peer Reviewer</h2>
                <p className={styles.cardText}>
                  Active peer reviewer for Springer, CRC Press, and IGI Global publications. Recognized reviewer for IJIRT, IJRAR, and JETIR journals. Received formal appreciation from CRC Press for review contributions.
                </p>
              </div>
            </section>

            {/* Role Section */}
            <section className={styles.section}>
              <div className={styles.card}>
                <h2 className={styles.cardTitle}>Department Roles</h2>
                <p className={styles.cardText}>
                  Currently serving as In-charge for the Center of Excellence (Cyber Security), NBA Coordinator, TLC Coordinator, Moodle Coordinator, and BOS Member at HITAM.
                </p>
              </div>
            </section>


          </main>
        </div>
      </div>

      {/* About Section */}
      <section className={styles.aboutSection}>
        <div className={styles.container}>
          <div className={styles.aboutGrid}>
            <div className={styles.aboutImage}>
              <img src="/aparna-profile.png" alt="Dr. Aparna Gullapelly" />
            </div>
            <div className={styles.aboutContent}>
              <h2 className={styles.sectionTitle}>About Dr. Aparna Gullapelly</h2>
              <div className={styles.divider}></div>
              <p className={styles.aboutText}>{profile.bio}</p>
              <Link to="/about" className={styles.readMoreBtn}>READ MORE ›</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Publications Section */}
      <section className={styles.publicationsSection}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitleCenter}>Publications</h2>
          <div className={styles.dividerCenter}></div>
          <div className={styles.publicationsTabs}>
            {Array.from({ length: totalTabs }, (_, i) => (
              <button
                key={i}
                className={activeTab === i ? styles.tabActive : styles.tab}
                onClick={() => setActiveTab(i)}
              >
                {String(i + 1).padStart(2, "0")}
              </button>
            ))}
          </div>
          <div className={styles.publicationsList}>
            {currentPublications.map((pub, index) => (
              <div key={pub.id} className={styles.publicationItem}>
                <span className={styles.pubNumber}>{activeTab * 5 + index + 1}.</span>
                <div className={styles.pubContent}>
                  <p className={styles.pubTitle}>
                    {pub.doi ? (
                      <a href={pub.doi} target="_blank" rel="noopener noreferrer" className={styles.pubLink}>
                        {pub.title}
                      </a>
                    ) : pub.title}
                  </p>
                  <p className={styles.pubMeta}>{pub.authors} &mdash; <em>{pub.journal}</em>, {pub.year}</p>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.viewMoreContainer}>
            <Link to="/publications" className={styles.viewMoreBtn}>VIEW MORE</Link>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className={styles.achievementsSection}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitleCenter}>Achievements</h2>
          <div className={styles.dividerCenter}></div>
          <div className={styles.achievementsGrid}>
            {achievements.map((achievement) => (
              <div key={achievement.id} className={styles.achievementCard}>
                <img src={achievement.image} alt={achievement.title} />
                <h3>{achievement.title}</h3>
                <p>{achievement.description}</p>
              </div>
            ))}
          </div>
          <div className={styles.viewMoreContainer}>
            <Link to="/awards" className={styles.viewMoreBtn}>VIEW MORE</Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className={styles.statsSection}>
        <div className={styles.container}>
          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <GraduationCap className={styles.statIcon} size={48} />
              <div className={styles.statNumber}>{profile.stats.experience}+</div>
              <div className={styles.statLabel}>Years of Experience</div>
            </div>
            <div className={styles.statCard}>
              <FileText className={styles.statIcon} size={48} />
              <div className={styles.statNumber}>{profile.stats.patents}+</div>
              <div className={styles.statLabel}>Patents Filed/Published</div>
            </div>
            <div className={styles.statCard}>
              <BookOpen className={styles.statIcon} size={48} />
              <div className={styles.statNumber}>{profile.stats.publications}+</div>
              <div className={styles.statLabel}>Scopus/WoS Publications</div>
            </div>
            <div className={styles.statCard}>
              <Award className={styles.statIcon} size={48} />
              <div className={styles.statNumber}>{profile.stats.books}+</div>
              <div className={styles.statLabel}>Books Published</div>
            </div>
          </div>
        </div>
      </section>

      {/* Review Member Section */}
      <section className={styles.reviewSection}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitleCenter}>As Review Member</h2>
          <div className={styles.dividerCenter}></div>
          <div className={styles.reviewGrid}>
            {reviewJournals.map((journal) => (
              <div key={journal.id} className={styles.reviewCard}>
                <p>{journal.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className={styles.gallerySection}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitleDark}>Gallery</h2>
          <div className={styles.dividerDark}></div>
          <GallerySection photos={galleryPhotos} />
        </div>
      </section>

      <Footer />
    </div>
  );
}
