import Link from "next/link";
import { INSTAGRAM_HREF, WHATSAPP_HREF } from "@/ui/contact";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brandBlock}>
          <Link className={styles.brand} href="/">
            <img
              src="/gold-monogram-logo.svg"
              alt="Gold monogram emblem - AlphaSeal"
              width={64}
              height={64}
              style={{ width: "64px", height: "auto" }}
            />
          </Link>
          <p className={styles.tagline}>
            Operations, automation and sales systems for founder-led businesses
            in Lagos.
          </p>
        </div>

        <nav className={styles.links} aria-label="Footer">
          <Link href="/#services">Services</Link>
          <Link href="/#why-us">Why AlphaSeal</Link>
          <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          <a href={INSTAGRAM_HREF} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
        </nav>

        <p className={styles.legal}>
          &copy; AlphaSeal Operations. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
