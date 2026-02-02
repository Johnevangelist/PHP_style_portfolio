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
              Dr. Mohammed Ali Hussain is a dedicated academician with over two decades of experience in Computer Science. 
              He is committed to advancing research and education in emerging technologies.
            </p>
          </div>

          <div className={styles.achievements}>
            <h3 className={styles.title}>Achievements</h3>
            <ul className={styles.list}>
              <li>Masters Grade Award-18</li>
              <li>Engineering & Technology Award</li>
              <li>Masters Grade Award for Teaching and Research Excellence Award-17</li>
              <li>Best Teacher Award, Sri University-17</li>
              <li>Best Computer Science Faculty Award-14</li>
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
          <p>Dr. Mohammed Ali Hussain - © Copyright 2026. All Rights Reserved. Designed by Ultra Web Infinity</p>
        </div>
      </div>
    </footer>
  );
}
