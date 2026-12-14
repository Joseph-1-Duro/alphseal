import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import Sparkles from "@/ui/components/Sparkles";
import styles from "./Hero.module.css";

const WORDS = ["ideation", "clarity", "execution"] as const;

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.inner}>
        <p className={styles.eyebrow}>
          <span className={styles.eyebrowLine} aria-hidden="true" />
          <span>AlphaSeal Operations</span>
        </p>

        <h1 id="hero-heading" className={styles.title}>
          <span className="sr-only">
            From ideation, to clarity, to execution. Business operations consulting for
            teams ready to grow.
          </span>
          <span aria-hidden="true" className={styles.titleVisual}>
            <span className={styles.titleLine}>From</span>
            <span className={styles.rotator}>
              {WORDS.map((word, index) => (
                <span
                  key={word}
                  className={styles.rotatorWord}
                  style={{ animationDelay: `${index * 2.4}s` }}
                >
                  {word}
                  <span className={styles.rotatorDot}>.</span>
                </span>
              ))}
            </span>
          </span>
        </h1>

        <p className={styles.lead}>
          We help businesses turn bold ideas into clear strategy and disciplined
          execution&mdash;so growth feels intentional, not accidental.
        </p>

        <div className={styles.actions}>
          <Sparkles>
            <Link className={styles.primaryCta} href="/signup">
              <Phone className={styles.ctaIcon} aria-hidden="true" />
              <span>Book a strategy meeting</span>
            </Link>
          </Sparkles>
          <Link className={styles.secondaryCta} href="#about">
            <span>Learn more</span>
            <ArrowRight className={styles.ctaIcon} aria-hidden="true" />
          </Link>
        </div>

        <dl className={styles.proof} aria-label="What we focus on">
          <div className={styles.proofItem}>
            <dt className={styles.proofLabel}>Focus</dt>
            <dd className={styles.proofValue}>Operations clarity</dd>
          </div>
          <div className={styles.proofItem}>
            <dt className={styles.proofLabel}>Approach</dt>
            <dd className={styles.proofValue}>Strategy to execution</dd>
          </div>
          <div className={styles.proofItem}>
            <dt className={styles.proofLabel}>Outcome</dt>
            <dd className={styles.proofValue}>Sustainable growth</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
