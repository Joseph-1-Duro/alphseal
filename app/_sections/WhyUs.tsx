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
  "We start with what already works, not a blank template.",
  "You work with the person doing the build, not an account team.",
  "Every engagement ends with documentation and a handover.",
  "We design for the team and budget you have now.",
  "Sales, operations and automation are built as one system.",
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
            We stay for the build.
          </h2>
          <p className={styles.lead}>
            Strategy is the easy part. We stay long enough to set the work up,
            document it and hand it over in a state your team can run.
          </p>
        </header>

        <dl className={styles.stats}>
          {STATS.map(({ value, suffix, label }, index) => (
            <Reveal key={label} className={styles.stat} delay={index * 80}>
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
              <h3 className={styles.noteTitle}>What you&apos;re left with</h3>
              <p className={styles.noteText}>
                A working system, not a slide deck. Documented processes, tools
                your team actually uses, and a handover you can repeat without
                us.
              </p>
            </div>

            <ul className={styles.list}>
              {REASONS.map((reason) => (
                <li key={reason} className={styles.listItem}>
                  {reason}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
