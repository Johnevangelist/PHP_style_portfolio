import { Link } from "react-router";
import styles from "./footer.module.css";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.content}>
          <p className={styles.name}>Dr. Ali Hussain</p>
          <ul className={styles.links}>
            <li>
              <Link to="/" className={styles.link}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className={styles.link}>
                About
              </Link>
            </li>
            <li>
              <Link to="/research" className={styles.link}>
                Research
              </Link>
            </li>
            <li>
              <Link to="/publications" className={styles.link}>
                Publications
              </Link>
            </li>
            <li>
              <Link to="/contact" className={styles.link}>
                Contact
              </Link>
            </li>
          </ul>
          <p className={styles.copyright}>© {currentYear} Dr. Ali Hussain. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
