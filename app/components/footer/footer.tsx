import { Mail, Phone, MapPin } from "lucide-react";
import styles from "./footer.module.css";
import { profile } from "~/data/profile";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.about}>
            <h3 className={styles.title}>About</h3>
            <p className={styles.text}>
              Dr. Aparna Gullapelly is an Associate Professor in CSE at HITAM, Hyderabad with 18+ years of teaching experience,
              a Post-Doc from Singapore Institute of Technology, and expertise in AI, ML, Deep Learning, and Computer Vision.
            </p>
          </div>

          <div className={styles.achievements}>
            <h3 className={styles.title}>Key Highlights</h3>
            <ul className={styles.list}>
              <li>Post-Doc – Singapore Institute of Technology (2025)</li>
              <li>Ph.D. – KLEF, Hyderabad (2024)</li>
              <li>14+ National Patents Filed/Published/Granted</li>
              <li>6+ Books Published</li>
              <li>IUCEE Certified Engineering Educator (2023)</li>
            </ul>
          </div>

          <div className={styles.contact}>
            <h3 className={styles.title}>Contact Info</h3>
            <div className={styles.contactItem}>
              <MapPin size={18} />
              <span>{profile.address}</span>
            </div>
            <div className={styles.contactItem}>
              <Mail size={18} />
              <span>{profile.email}</span>
            </div>
            <div className={styles.contactItem}>
              <Phone size={18} />
              <span>{profile.phone}</span>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            Dr. Aparna Gullapelly &copy; Copyright 2026. All Rights Reserved.{" "}
            <span className={styles.builtBy}>
              | Built by{" "}
              <a
                href="https://github.com/johnevangelist"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.builtByLink}
              >
                John Evangelist Mark
              </a>
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
