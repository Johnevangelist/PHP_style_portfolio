import { Link } from "react-router";
import type { Route } from "./+types/home";
import { PageLayout } from "~/components/page-layout/page-layout";
import { Button } from "~/components/ui/button/button";
import { BookOpen, FlaskConical, GraduationCap, Mail, ArrowRight } from "lucide-react";
import { profileData } from "~/data/profile";
import styles from "./home.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Dr. Ali Hussain - Assistant Professor, Integral University" },
    {
      name: "description",
      content:
        "Dr. Ali Hussain, Assistant Professor in Computer Science & Engineering at Integral University, Lucknow",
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
        <p className={styles.email}>Email: {profileData.email}</p>
      </div>

      <div className={styles.sections}>
        <div className={styles.section}>
          <GraduationCap className={styles.sectionIcon} />
          <h2 className={styles.sectionTitle}>About</h2>
          <p className={styles.sectionDescription}>
            Learn about my academic background, qualifications, and professional experience.
          </p>
          <Link to="/about" className={styles.sectionLink}>
            View Profile <ArrowRight className={styles.linkIcon} />
          </Link>
        </div>

        <div className={styles.section}>
          <FlaskConical className={styles.sectionIcon} />
          <h2 className={styles.sectionTitle}>Research</h2>
          <p className={styles.sectionDescription}>
            Explore my research interests in Machine Learning, Data Mining, Software Engineering, and Web Technologies.
          </p>
          <Link to="/research" className={styles.sectionLink}>
            Explore Research <ArrowRight className={styles.linkIcon} />
          </Link>
        </div>

        <div className={styles.section}>
          <BookOpen className={styles.sectionIcon} />
          <h2 className={styles.sectionTitle}>Publications</h2>
          <p className={styles.sectionDescription}>
            Browse my research publications in journals and conferences.
          </p>
          <Link to="/publications" className={styles.sectionLink}>
            View Publications <ArrowRight className={styles.linkIcon} />
          </Link>
        </div>

        <div className={styles.section}>
          <Mail className={styles.sectionIcon} />
          <h2 className={styles.sectionTitle}>Contact</h2>
          <p className={styles.sectionDescription}>
            Get in touch for research collaborations or academic inquiries.
          </p>
          <Link to="/contact" className={styles.sectionLink}>
            Contact Me <ArrowRight className={styles.linkIcon} />
          </Link>
        </div>
      </div>
    </PageLayout>
  );
}
