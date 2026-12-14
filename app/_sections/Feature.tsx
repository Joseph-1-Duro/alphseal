import Reveal from "@/ui/components/Reveal";
import styles from "./Feature.module.css";

type Service = {
  id: string;
  title: string;
  description: string;
  deliverable: string;
};

const SERVICES: Service[] = [
  {
    id: "launch-planning",
    title: "Launch planning",
    description:
      "We test the idea before you spend on it, then sequence what to build, what to leave out and how you\u2019ll know it\u2019s working.",
    deliverable: "Launch roadmap",
  },
  {
    id: "operations-systems",
    title: "Operations & systems",
    description:
      "We write down how the work gets done and set up the tools and roles behind it, so quality doesn\u2019t depend on you being in the room.",
    deliverable: "SOPs and operating cadence",
  },
  {
    id: "workflow-automation",
    title: "Workflow automation",
    description:
      "We remove the manual follow-ups, reminders, reports and admin loops that eat your week, and connect the tools you already use.",
    deliverable: "Automated workflows",
  },
  {
    id: "sales-systems",
    title: "Sales systems",
    description:
      "We map how customers find you, decide and buy, then build the pipeline and follow-up your team can run without improvising.",
    deliverable: "Pipeline and follow-up",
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
        <div className={styles.layout}>
          <header className={styles.header}>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowLine} aria-hidden="true" />
              <span>Services</span>
            </p>
            <h2 id="services-heading" className={styles.title}>
              Where we come in
            </h2>
            <p className={styles.lead}>
              Four ways we work with founders. Start with the one that matches
              where the business is stuck.
            </p>
          </header>

          <ul className={styles.list}>
            {SERVICES.map(({ id, title, description, deliverable }, index) => (
              <li key={title} id={id} className={styles.item}>
                <Reveal className={styles.row} delay={index * 70}>
                  <div className={styles.rowMain}>
                    <h3 className={styles.rowTitle}>{title}</h3>
                    <p className={styles.rowText}>{description}</p>
                  </div>
                  <p className={styles.deliverable}>
                    <span className={styles.deliverableLabel}>What you get</span>
                    <span className={styles.deliverableValue}>
                      {deliverable}
                    </span>
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
