import { ArrowRight } from "lucide-react";
import Reveal from "@/ui/components/Reveal";
import { WHATSAPP_HREF } from "@/ui/contact";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.inner}>
        <Reveal>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowLine} aria-hidden="true" />
            <span>AlphaSeal Operations &middot; Lagos, Nigeria</span>
          </p>
        </Reveal>

        <Reveal delay={70}>
          <h1 id="hero-heading" className={styles.title}>
            The systems behind a business that{" "}
            <em className={styles.titleAccent}>runs.</em>
          </h1>
        </Reveal>

        <Reveal delay={140}>
          <p className={styles.lead}>
            We help founder-led businesses put operations, automation and sales
            systems in place&mdash;so growth doesn&apos;t run through you for
            every decision.
          </p>
        </Reveal>

        <Reveal delay={210}>
          <div className={styles.actions}>
            <a
              className={styles.primaryCta}
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Book a strategy call</span>
            </a>
            <a className={styles.secondaryCta} href="#services">
              <span>See the services</span>
              <ArrowRight className={styles.ctaIcon} aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={280}>
          <dl className={styles.proof} aria-label="How we work">
            <div className={styles.proofItem}>
              <dt className={styles.proofLabel}>Model</dt>
              <dd className={styles.proofValue}>Fractional COO</dd>
            </div>
            <div className={styles.proofItem}>
              <dt className={styles.proofLabel}>Method</dt>
              <dd className={styles.proofValue}>Plan, build, hand over</dd>
            </div>
            <div className={styles.proofItem}>
              <dt className={styles.proofLabel}>Focus</dt>
              <dd className={styles.proofValue}>
                Operations, automation, sales
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
