import type React from "react";
import { Header } from "../header/header";
import { Footer } from "../footer/footer";
import styles from "./page-layout.module.css";

interface PageLayoutProps {
  /**
   * The main content of the page
   * @important
   */
  children: React.ReactNode;
  /**
   * Optional hero section title
   */
  heroTitle?: string;
  /**
   * Optional hero section subtitle
   */
  heroSubtitle?: string;
  /**
   * Additional CSS class name
   */
  className?: string;
}

export function PageLayout({ children, heroTitle, heroSubtitle, className }: PageLayoutProps) {
  return (
    <div className={styles.layout}>
      <Header />
      <main className={styles.main}>
        {(heroTitle || heroSubtitle) && (
          <div className={styles.hero}>
            <div className={styles.container}>
              {heroTitle && <h1 className={styles.heroTitle}>{heroTitle}</h1>}
              {heroSubtitle && <p className={styles.heroSubtitle}>{heroSubtitle}</p>}
            </div>
          </div>
        )}
        <div className={styles.container}>{children}</div>
      </main>
      <Footer />
    </div>
  );
}
