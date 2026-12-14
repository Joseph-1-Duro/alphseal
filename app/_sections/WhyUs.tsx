import { Check } from "lucide-react";
import CountUp from "@/ui/components/CountUp";
import Reveal from "@/ui/components/Reveal";
import styles from "./WhyUs.module.css";

type Stat = {
  value: number;
  suffix?: string;
  label: string;
};

// TODO: replace these placeholder numbers with real client results.
const STATS: Stat[] = [
  { value: 30, suffix: "+", label: "Launches planned" },
  { value: 40, suffix: "+", label: "Systems & SOPs built" },
  { value: 15, suffix: "+", label: "Workflows automated" },
  { value: 1200, suffix: "+", label: "Founder hours saved" },
];

const REASONS = [
  "We don't hand you a deck\u2014we build the systems, then stay through execution.",
  "Every engagement starts with clarity: what to build, why, and in what order.",
  "We design for your reality, not a template\u2014lean teams, real budgets, tight timelines.",
  "Everything is documented and handed over, so the business never depends on us.",
  "Sales, operations and automation are treated as one system, not three separate projects.",
];

export default function WhyUs() {
  return (
    <section
      id="why-us"
      className={styles.section}
      aria-labelledby="why-us-heading"
    >
      <div className={styles.inner}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowLine} aria-hidden="true" />
            <span>Why AlphaSeal</span>
          </p>
          <h2 id="why-us-heading" className={styles.title}>
            Built for the part after the idea
          </h2>
          <p className={styles.lead}>
            Most founders don&apos;t need more advice. They need someone to build
            the machine that carries the vision.
          </p>
        </header>

        <dl className={styles.stats}>
          {STATS.map(({ value, suffix, label }, index) => (
            <Reveal
              key={label}
              className={styles.stat}
              delay={index * 80}
            >
              <dt className={styles.statLabel}>{label}</dt>
              <dd className={styles.statValue}>
                <CountUp value={value} suffix={suffix} />
              </dd>
            </Reveal>
          ))}
        </dl>

        <Reveal delay={80}>
          <div className={styles.body}>
            <div className={styles.note}>
              <h3 className={styles.noteTitle}>A partner, not a presentation.</h3>
              <p className={styles.noteText}>
                Most founders have already heard the advice. What they&apos;re
                missing is someone who will sit in the work, make the calls, and
                build the system that makes growth repeatable.
              </p>
            </div>

            <ul className={styles.list}>
              {REASONS.map((reason) => (
                <li key={reason} className={styles.listItem}>
                  <span className={styles.bullet} aria-hidden="true">
                    <Check className={styles.bulletIcon} strokeWidth={2.25} />
                  </span>
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
