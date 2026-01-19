import type { Route } from "./+types/contact";
import { PageLayout } from "~/components/page-layout/page-layout";
import { Mail, Phone, MapPin } from "lucide-react";
import { profileData } from "~/data/profile";
import styles from "./contact.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Contact - Dr. Ali Hussain" },
    {
      name: "description",
      content: "Contact information for Dr. Ali Hussain",
    },
  ];
}

export default function Contact() {
  return (
    <PageLayout heroTitle="Contact Information" heroSubtitle="Get in Touch">
      <div className={styles.content}>
        <div className={styles.contactInfo}>
          <div className={styles.contactItem}>
            <Mail className={styles.icon} />
            <div className={styles.itemContent}>
              <h3 className={styles.itemTitle}>Email</h3>
              <a href={`mailto:${profileData.email}`} className={styles.link}>
                {profileData.email}
              </a>
            </div>
          </div>

          <div className={styles.contactItem}>
            <Phone className={styles.icon} />
            <div className={styles.itemContent}>
              <h3 className={styles.itemTitle}>Phone</h3>
              <a href={`tel:${profileData.phone}`} className={styles.link}>
                {profileData.phone}
              </a>
            </div>
          </div>

          <div className={styles.contactItem}>
            <MapPin className={styles.icon} />
            <div className={styles.itemContent}>
              <h3 className={styles.itemTitle}>Office Address</h3>
              <p className={styles.address}>{profileData.address}</p>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
