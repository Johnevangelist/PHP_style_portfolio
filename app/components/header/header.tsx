import { NavLink } from "react-router";
import styles from "./header.module.css";
import { Menu } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <NavLink to="/" className={styles.logo}>
          <div className={styles.logoText}>
            <span className={styles.logoTitle}>Dr. Mohammed</span>
            <span className={styles.logoSubtitle}>Ali Hussain</span>
          </div>
        </NavLink>

        <button 
          className={styles.mobileMenuButton}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <Menu size={24} />
        </button>

        <nav className={`${styles.nav} ${mobileMenuOpen ? styles.navOpen : ''}`}>
          <NavLink 
            to="/" 
            className={({ isActive }) => isActive ? styles.navLinkActive : styles.navLink}
            onClick={() => setMobileMenuOpen(false)}
          >
            HOME
          </NavLink>
          <NavLink 
            to="/about" 
            className={({ isActive }) => isActive ? styles.navLinkActive : styles.navLink}
            onClick={() => setMobileMenuOpen(false)}
          >
            ABOUT
          </NavLink>
          <NavLink 
            to="/publications" 
            className={({ isActive }) => isActive ? styles.navLinkActive : styles.navLink}
            onClick={() => setMobileMenuOpen(false)}
          >
            PUBLICATIONS
          </NavLink>
          <NavLink 
            to="/patents" 
            className={({ isActive }) => isActive ? styles.navLinkActive : styles.navLink}
            onClick={() => setMobileMenuOpen(false)}
          >
            PATENTS
          </NavLink>
          <NavLink 
            to="/awards" 
            className={({ isActive }) => isActive ? styles.navLinkActive : styles.navLink}
            onClick={() => setMobileMenuOpen(false)}
          >
            AWARDS
          </NavLink>
          <NavLink 
            to="/research" 
            className={({ isActive }) => isActive ? styles.navLinkActive : styles.navLink}
            onClick={() => setMobileMenuOpen(false)}
          >
            REVIEWS/MEMBERSHIP
          </NavLink>
          <NavLink 
            to="/contact" 
            className={({ isActive }) => isActive ? styles.navLinkActive : styles.navLink}
            onClick={() => setMobileMenuOpen(false)}
          >
            SCHOLARS
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
