import type { Route } from "./+types/gallery";
import styles from "./gallery.module.css";
import { Header } from "~/components/header/header";
import { Footer } from "~/components/footer/footer";
import { GallerySection } from "~/components/gallery/gallery-section";
import { galleryPhotos } from "~/data/gallery";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Gallery - Dr. Aparna Gullapelly" },
    { name: "description", content: "Photo gallery of Dr. Aparna Gullapelly" },
  ];
}

export default function Gallery() {
  return (
    <div className={styles.page}>
      <Header />

      <section className={styles.heroSection}>
        <div className={styles.heroOverlay}>
          <h1 className={styles.heroTitle}>Gallery</h1>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.container}>
          <GallerySection photos={galleryPhotos} />
        </div>
      </section>

      <Footer />
    </div>
  );
}
