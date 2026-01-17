import { Link, useLocation } from "react-router";
import styles from "./header.module.css";

const navigation = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Research", path: "/research" },
  { name: "Publications", path: "/publications" },
  { name: "Contact", path: "/contact" },
];

export function Header() {
  const location = useLocation();

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <nav className={styles.nav}>
          <Link to="/" className={styles.logo}>
            <h1 className={styles.logoName}>Dr. Ali Hussain</h1>
            <p className={styles.logoTitle}>Academic Portfolio</p>
          </Link>
          <ul className={styles.menu}>
            {navigation.map((item) => (
              <li key={item.path} className={styles.menuItem}>
                <Link to={item.path} className={styles.menuLink} data-active={location.pathname === item.path}>
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
