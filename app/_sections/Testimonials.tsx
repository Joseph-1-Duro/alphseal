"use client";

import { useState, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import Reveal from "@/ui/components/Reveal";
import styles from "./Testimonials.module.css";

type Testimonial = {
  quote: string;
  author: string;
  business: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "I put off moving our order process off WhatsApp for months because I thought my team would resist another tool. The rollout wasn\u2019t overnight, but six weeks later our weekly reconciliation takes two hours instead of a full day\u2014and I\u2019m no longer the last stop for every refund.",
    author: "Tola Adebayo",
    business: "Founder, Aduke Supply Co.",
  },
  {
    quote:
      "Every proposal used to sit in my inbox because only I knew how to price the scope. AlphaSeal helped us map our three most common briefs, and within a month the team was sending first drafts the same day. I still check the big ones\u2014which feels right.",
    author: "Chike Okafor",
    business: "Managing Partner, Northline Advisory",
  },
  {
    quote:
      "I\u2019d bought automation tools before and abandoned them within a fortnight. This time we started with one messy handoff\u2014client approval to delivery\u2014and had it working in about three weeks. What surprised me was the handover notes; my studio manager now runs the weekly report without calling me.",
    author: "Ngozi Umeh",
    business: "Creative Director, Palm & Pine Interiors",
  },
  {
    quote:
      "I kept telling myself we were too small for proper systems. The first audit showed three different people updating the same delivery sheet, so no one actually trusted it. We cut that to one shared tracker and a five-minute morning check; within two months, late client updates dropped enough that I stopped fielding calls every Friday.",
    author: "Ifeoma Eze",
    business: "Operations Lead, Halcyon Logistics",
  },
  {
    quote:
      "Our sales follow-up depended on whoever remembered. I was skeptical that automation would make it feel robotic, and honestly the first message template did. We rewrote it in our own tone, connected the CRM, and by the third week every new enquiry had a reply inside an hour\u2014without anyone camping in their inbox.",
    author: "Tobi Ajayi",
    business: "Founder, Fieldnote Studio",
  },
  {
    quote:
      "I didn\u2019t realise how much of the business lived in my head until I tried to take a two-week break. We spent four weeks documenting the event checklist and payment handoffs\u2014not glamorous work. But when I left in March, the team delivered two weddings without sending me a single \u201cwhere is this?\u201d message.",
    author: "Zainab Musa",
    business: "Director, Cedar & Stone Events",
  },
];

const ROTATION_MS = 8000;

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const testimonial = TESTIMONIALS[active];

  const showPrevious = () => {
    setActive(
      (current) =>
        (current - 1 + TESTIMONIALS.length) % TESTIMONIALS.length,
    );
  };

  const showNext = () => {
    setActive((current) => (current + 1) % TESTIMONIALS.length);
  };

  return (
    <section
      id="testimonials"
      className={styles.section}
      aria-labelledby="testimonials-heading"
    >
      <div className={styles.inner}>
        <div className={styles.intro}>
          <Reveal>
            <h2 id="testimonials-heading" className={styles.title}>
              What our clients are saying
            </h2>
          </Reveal>

          <Reveal delay={80}>
            <p className={styles.subtitle}>
              We take pride in delivering excellent solutions that deliver
              great results. But don&apos;t just take our words for it.
            </p>
          </Reveal>
        </div>

        <Reveal delay={140}>
          <div
            className={styles.testimonial}
            role="group"
            aria-roledescription="carousel"
            aria-label="Client testimonials"
            data-paused={paused ? "true" : "false"}
          >
            <div className={styles.timerTrack} aria-hidden="true">
              <span
                key={active}
                className={styles.timerFill}
                style={
                  {
                    "--timer-duration": `${ROTATION_MS}ms`,
                  } as CSSProperties
                }
                onAnimationEnd={showNext}
              />
            </div>

            <div
              key={active}
              className={styles.slide}
              role="group"
              aria-roledescription="slide"
              aria-label={`${active + 1} of ${TESTIMONIALS.length}`}
            >
              <blockquote className={styles.quote}>
                <span className={styles.quoteMark} aria-hidden="true">
                  &ldquo;
                </span>
                <p className={styles.quoteText}>
                  {testimonial.quote}
                  <span className={styles.closingMark} aria-hidden="true">
                    &rdquo;
                  </span>
                </p>
              </blockquote>
            </div>

            <div className={styles.footer}>
              <div key={active} className={styles.author}>
                <span className={styles.authorName}>
                  {testimonial.author}
                </span>
                <span className={styles.business}>{testimonial.business}</span>
              </div>

              <div className={styles.controls}>
                <span className={styles.counter} aria-hidden="true">
                  {String(active + 1).padStart(2, "0")}
                  <span>/</span>
                  {String(TESTIMONIALS.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  className={`${styles.iconButton} ${styles.pauseButton}`}
                  onClick={() => setPaused((current) => !current)}
                  aria-label="Pause testimonial rotation"
                  aria-pressed={paused}
                >
                  {paused ? (
                    <Play aria-hidden="true" />
                  ) : (
                    <Pause aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  className={styles.iconButton}
                  onClick={showPrevious}
                  aria-label="Previous testimonial"
                >
                  <ArrowLeft aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className={styles.iconButton}
                  onClick={showNext}
                  aria-label="Next testimonial"
                >
                  <ArrowRight aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
