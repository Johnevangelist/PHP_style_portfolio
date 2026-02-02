import type { Route } from "./+types/home";
import styles from "./home.module.css";
import { Header } from "~/components/header/header";
import { Footer } from "~/components/footer/footer";
import { profile } from "~/data/profile";
import { achievements } from "~/data/achievements";
import { reviewJournals } from "~/data/reviews";
import { Award, GraduationCap, Users, BookOpen } from "lucide-react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Dr. Mohammed Ali Hussain - Academic Portfolio" },
    { name: "description", content: "Professor Dr. Mohammed Ali Hussain - Academic Portfolio and Research" },
  ];
}

export default function Home() {
  return (
    <div className={styles.page}>
      <Header />
      
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>
              Innovative Technological Research & Dedicated Teaching Professional Award
            </h1>
            <p className={styles.heroSubtitle}>
              from Society of Engineers & Technicians, Kuala Lumpur, Malaysia.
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
                <h2 className={styles.cardTitle}>Review Member</h2>
                <p className={styles.cardText}>
                  Acting as a peer reviewer is a great honour in most counts in Emerging disciplines with high credentials who take their time to provide critical review.
                </p>
              </div>
            </section>

            {/* Memberships Section */}
            <section className={styles.section}>
              <div className={styles.card}>
                <h2 className={styles.cardTitle}>Memberships</h2>
                <p className={styles.cardText}>
                  Become a part of the dynamic changes happening in engineering industry worldwide by becoming a part of Vibrant communities.
                </p>
              </div>
            </section>

            {/* Acting as Section */}
            <section className={styles.fullWidthSection}>
              <p className={styles.actingText}>
                <strong>Acting as Project Director and Advisor for Systematic Corporate Policy Development !!!</strong>
              </p>
            </section>
          </main>
        </div>
      </div>

      {/* About Section */}
      <section className={styles.aboutSection}>
        <div className={styles.container}>
          <div className={styles.aboutGrid}>
            <div className={styles.aboutImage}>
              <img src="https://images.unsplash.com/photo-1507537362848-9c7e70b7b5c1?w=600&h=400&fit=crop" alt="Dr. Mohammed Ali Hussain" />
            </div>
            <div className={styles.aboutContent}>
              <h2 className={styles.sectionTitle}>About Dr.Mohammed Ali Hussain</h2>
              <div className={styles.divider}></div>
              <p className={styles.aboutText}>{profile.bio}</p>
              <button className={styles.readMoreBtn}>READ MORE ›</button>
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
            <button className={styles.tabActive}>01</button>
            <button className={styles.tab}>02</button>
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
            <button className={styles.viewMoreBtn}>VIEW MORE</button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className={styles.statsSection}>
        <div className={styles.container}>
          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <Award className={styles.statIcon} size={48} />
              <div className={styles.statNumber}>{profile.stats.citations}</div>
              <div className={styles.statLabel}>Citations</div>
            </div>
            <div className={styles.statCard}>
              <BookOpen className={styles.statIcon} size={48} />
              <div className={styles.statNumber}>{profile.stats.publications}</div>
              <div className={styles.statLabel}>Publications</div>
            </div>
            <div className={styles.statCard}>
              <Users className={styles.statIcon} size={48} />
              <div className={styles.statNumber}>{profile.stats.members}</div>
              <div className={styles.statLabel}>As Review Member</div>
            </div>
            <div className={styles.statCard}>
              <GraduationCap className={styles.statIcon} size={48} />
              <div className={styles.statNumber}>{profile.stats.memberships}</div>
              <div className={styles.statLabel}>Memberships</div>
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

      <Footer />
    </div>
  );
}
