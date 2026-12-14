import Link from "next/link";
import styles from "./not-found.module.css";

export const metadata = {
  title: "404 – Page Not Found",
  description: "The page you are looking for does not exist.",
};

export default function NotFound() {
  return (
    <section className={styles.page} aria-labelledby="not-found-heading">
      <p className={styles.code} aria-hidden="true">
        404
      </p>
      <h1 id="not-found-heading" className={styles.title}>
        This page doesn&apos;t exist
      </h1>
      <p className={styles.text}>
        The link may be old or mistyped. The homepage is a good place to pick the
        thread back up.
      </p>
      <Link className={styles.link} href="/">
        Back to the homepage
      </Link>
    </section>
  );
}
