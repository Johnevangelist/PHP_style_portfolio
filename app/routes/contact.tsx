import React from "react";
import type { Route } from "./+types/contact";
import { PageLayout } from "~/components/page-layout/page-layout";
import { Button } from "~/components/ui/button/button";
import { Input } from "~/components/ui/input/input";
import { Label } from "~/components/ui/label/label";
import { Textarea } from "~/components/ui/textarea/textarea";
import { Mail, Phone, MapPin } from "lucide-react";
import { profileData } from "~/data/profile";
import { useToast } from "~/hooks/use-toast";
import styles from "./contact.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Contact - Dr. Ali Hussain" },
    {
      name: "description",
      content: "Get in touch with Dr. Ali Hussain for collaborations, research inquiries, or academic consultations",
    },
  ];
}

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast({
      title: "Message Sent",
      description: "Thank you for your message. I will get back to you soon.",
    });

    setIsSubmitting(false);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <PageLayout
      heroTitle="Contact Me"
      heroSubtitle="Get in touch for collaborations, research inquiries, or academic consultations"
    >
      <div className={styles.content}>
        <div className={styles.grid}>
          <div className={styles.card}>
            <Mail className={styles.cardIcon} />
            <h2 className={styles.cardTitle}>Email</h2>
            <p className={styles.cardContent}>
              <a href={`mailto:${profileData.email}`} className={styles.link}>
                {profileData.email}
              </a>
            </p>
          </div>

          {profileData.phone && (
            <div className={styles.card}>
              <Phone className={styles.cardIcon} />
              <h2 className={styles.cardTitle}>Phone</h2>
              <p className={styles.cardContent}>
                <a href={`tel:${profileData.phone}`} className={styles.link}>
                  {profileData.phone}
                </a>
              </p>
            </div>
          )}

          <div className={styles.card}>
            <MapPin className={styles.cardIcon} />
            <h2 className={styles.cardTitle}>Address</h2>
            <p className={styles.cardContent}>{profileData.address}</p>
          </div>
        </div>

        <div className={styles.formSection}>
          <h2 className={styles.formTitle}>Send a Message</h2>
          <p className={styles.formDescription}>
            Fill out the form below and I will get back to you as soon as possible.
          </p>
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" type="text" required placeholder="Your name" />
            </div>

            <div className={styles.formGroup}>
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" required placeholder="your.email@example.com" />
            </div>

            <div className={styles.formGroup}>
              <Label htmlFor="subject">Subject</Label>
              <Input id="subject" name="subject" type="text" required placeholder="Message subject" />
            </div>

            <div className={styles.formGroup}>
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" name="message" required placeholder="Your message..." rows={6} />
            </div>

            <Button type="submit" disabled={isSubmitting} className={styles.submitButton}>
              {isSubmitting ? "Sending..." : "Send Message"}
            </Button>
          </form>
        </div>
      </div>
    </PageLayout>
  );
}
