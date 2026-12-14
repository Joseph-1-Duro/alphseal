import {
  Compass,
  Network,
  TrendingUp,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import Reveal from "@/ui/components/Reveal";
import styles from "./Feature.module.css";

type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const SERVICES: Service[] = [
  {
    title: "Ideation & Launch Planning",
    description:
      "We turn a raw idea into a real, sequenced plan\u2014what to build, in what order, and what to prove first\u2014so nothing gets built on guesswork.",
    icon: Compass,
  },
  {
    title: "Systems & Operations",
    description:
      "We build the processes, SOPs and backend systems that hold the business together, so it stops running only in your head.",
    icon: Network,
  },
  {
    title: "Workflow Automation",
    description:
      "We automate the repetitive work\u2014follow-ups, reporting, admin\u2014so your time goes to the decisions only you can make.",
    icon: Workflow,
  },
  {
    title: "Sales Systems",
    description:
      "We build the pipeline and conversion process that turns interest into consistent revenue, so growth doesn't depend on luck.",
    icon: TrendingUp,
  },
];

export default function Feature() {
  return (
    <section
      id="services"
      className={styles.section}
      aria-labelledby="services-heading"
    >
      <div className={styles.inner}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowLine} aria-hidden="true" />
            <span>What we do</span>
          </p>
          <h2 id="services-heading" className={styles.title}>
            Our Services
          </h2>
          <p className={styles.lead}>
            Four ways we plug into your business&mdash;from the first idea to the
            systems and sales engine that keep it moving.
          </p>
        </header>

        <ul className={styles.grid}>
          {SERVICES.map(({ title, description, icon: Icon }, index) => (
            <li key={title} className={styles.item}>
              <Reveal className={styles.reveal} delay={index * 90}>
                <article className={styles.card}>
                  <div className={styles.cardTop}>
                    <span className={styles.iconTile}>
                      <Icon
                        className={styles.icon}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </span>
                    <span className={styles.index} aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className={styles.cardTitle}>{title}</h3>
                  <p className={styles.cardText}>{description}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
