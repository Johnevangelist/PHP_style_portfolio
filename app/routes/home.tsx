import { Link } from "react-router";
import type { Route } from "./+types/home";
import { PageLayout } from "~/components/page-layout/page-layout";
import { Button } from "~/components/ui/button/button";
import { BookOpen, FlaskConical, GraduationCap, Mail, ArrowRight } from "lucide-react";
import { profileData } from "~/data/profile";
import styles from "./home.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Dr. Ali Hussain - Academic Portfolio" },
    {
      name: "description",
      content:
        "Academic portfolio of Dr. Ali Hussain, Associate Professor specializing in AI, Machine Learning, and Data Analytics",
    },
  ];
}

export default function Home() {
  return (
    <PageLayout>
      <div className={styles.hero}>
        <img src={profileData.photo} alt={profileData.name} className={styles.profileImage} />
        <h1 className={styles.name}>{profileData.name}</h1>
        <p className={styles.title}>{profileData.title}</p>
        <p className={styles.affiliation}>{profileData.affiliation}</p>
        <div className={styles.ctaButtons}>
          <Button asChild>
            <Link to="/about">Learn More About Me</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/contact">Get in Touch</Link>
          </Button>
        </div>
      </div>

      <div className={styles.sections}>
        <div className={styles.section}>
          <GraduationCap className={styles.sectionIcon} />
          <h2 className={styles.sectionTitle}>About</h2>
          <p className={styles.sectionDescription}>
            Discover my academic journey, qualifications, and professional experience in computer science and
            engineering.
          </p>
          <Link to="/about" className={styles.sectionLink}>
            View Profile <ArrowRight className={styles.linkIcon} />
          </Link>
        </div>

        <div className={styles.section}>
          <FlaskConical className={styles.sectionIcon} />
          <h2 className={styles.sectionTitle}>Research</h2>
          <p className={styles.sectionDescription}>
            Explore my research interests in AI, machine learning, healthcare technology, and educational systems.
          </p>
          <Link to="/research" className={styles.sectionLink}>
            Explore Research <ArrowRight className={styles.linkIcon} />
          </Link>
        </div>

        <div className={styles.section}>
          <BookOpen className={styles.sectionIcon} />
          <h2 className={styles.sectionTitle}>Publications</h2>
          <p className={styles.sectionDescription}>
            Browse my academic publications in leading journals and international conferences.
          </p>
          <Link to="/publications" className={styles.sectionLink}>
            View Publications <ArrowRight className={styles.linkIcon} />
          </Link>
        </div>

        <div className={styles.section}>
          <Mail className={styles.sectionIcon} />
          <h2 className={styles.sectionTitle}>Contact</h2>
          <p className={styles.sectionDescription}>
            Get in touch for collaborations, research inquiries, or academic consultations.
          </p>
          <Link to="/contact" className={styles.sectionLink}>
            Contact Me <ArrowRight className={styles.linkIcon} />
          </Link>
        </div>
      </div>
    </PageLayout>
  );
}
