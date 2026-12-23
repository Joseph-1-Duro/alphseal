"use client";

import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import Reveal from "@/ui/components/Reveal";
import { WHATSAPP_HREF } from "@/ui/contact";
import styles from "./Cta.module.css";

const STAGES = ["Ideation", "Clarity", "Execution"] as const;
const ROTATE_MS = 2400;

export default function Cta() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const id = window.setInterval(() => {
      setActive((current) => (current + 1) % STAGES.length);
    }, ROTATE_MS);

    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="contact"
      className={styles.section}
      aria-labelledby="cta-heading"
    >
      <div className={styles.inner}>
        <Reveal>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowLine} aria-hidden="true" />
            <span>Where we meet you</span>
          </p>
        </Reveal>

        <Reveal delay={70}>
          <h2 id="cta-heading" className={styles.title}>
            <span className={styles.rotator} aria-hidden="true">
              {STAGES.map((stage, index) => {
                const offset =
                  (index - active + STAGES.length) % STAGES.length;
                const state =
                  offset === 0 ? "active" : offset === 1 ? "next" : "past";
                return (
                  <span
                    key={stage}
                    className={styles.word}
                    data-state={state}
                  >
                    {stage}
                  </span>
                );
              })}
            </span>
            <span className="sr-only">Ideation, clarity, execution.</span>
          </h2>
        </Reveal>

        <Reveal delay={140}>
          <p className={styles.lead}>
            Whether the idea is still forming, the plan needs tightening, or
            the work is ready to run, we meet you at that stage and build the
            system that carries it forward.
          </p>
        </Reveal>

        <Reveal delay={210}>
          <a
            className={styles.cta}
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Sparkles className={styles.sparkle} aria-hidden="true" />
            <span>Book a strategy call</span>
            <span className={styles.shine} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
