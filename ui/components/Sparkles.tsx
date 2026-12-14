"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import styles from "./Sparkles.module.css";

type Sparkle = {
  id: string;
  createdAt: number;
  color: string;
  size: number;
  style: CSSProperties;
};

const DEFAULT_COLOR = "hsl(46 92% 72%)";
const COLORS = [
  "hsl(46 92% 72%)",
  "hsl(43 96% 82%)",
  "hsl(36 70% 68%)",
  "hsl(0 0% 100%)",
];

const random = (min: number, max: number) => Math.floor(Math.random() * (max - min)) + min;

const pick = <T,>(items: T[]): T => items[random(0, items.length)];

const generateSparkle = (color: string = DEFAULT_COLOR): Sparkle => ({
  id: `${Date.now()}-${random(10000, 99999)}`,
  createdAt: Date.now(),
  color,
  size: random(10, 20),
  style: {
    top: `${random(-10, 90)}%`,
    left: `${random(0, 100)}%`,
    zIndex: 2,
  },
});

function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(true);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(mediaQuery.matches);

    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  return prefersReducedMotion;
}

function useRandomInterval(
  callback: () => void,
  minDelay: number | null,
  maxDelay: number | null,
) {
  const timeoutId = useRef<number | null>(null);
  const savedCallback = useRef(callback);

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (typeof minDelay !== "number" || typeof maxDelay !== "number") {
      return;
    }

    const tick = () => {
      const nextTickAt = random(minDelay, maxDelay);
      timeoutId.current = window.setTimeout(() => {
        savedCallback.current();
        tick();
      }, nextTickAt);
    };

    tick();

    return () => {
      if (timeoutId.current !== null) {
        window.clearTimeout(timeoutId.current);
      }
    };
  }, [minDelay, maxDelay]);
}

function SparkleInstance({ color, size, style }: Sparkle) {
  return (
    <span
      className={styles.sparkle}
      style={style}
      aria-hidden="true"
    >
      <svg
        className={styles.sparkleSvg}
        width={size}
        height={size}
        viewBox="0 0 160 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M80 0C80 0 84.2846 41.2925 101.496 58.504C118.707 75.7154 160 80 160 80C160 80 118.707 84.2846 101.496 101.496C84.2846 118.707 80 160 80 160C80 160 75.7154 118.707 58.504 101.496C41.2925 84.2846 0 80 0 80C0 80 41.2925 75.7154 58.504 58.504C75.7154 41.2925 80 0 80 0Z"
          fill={color}
        />
      </svg>
    </span>
  );
}

export default function Sparkles({ children }: { children: ReactNode }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);

  useRandomInterval(
    () => {
      const now = Date.now();
      const sparkle = generateSparkle(pick(COLORS));
      setSparkles((current) => [...current.filter((s) => now - s.createdAt < 850), sparkle]);
    },
    prefersReducedMotion ? null : 280,
    prefersReducedMotion ? null : 520,
  );

  const visibleSparkles = prefersReducedMotion ? [] : sparkles;

  return (
    <span className={styles.wrapper}>
      {visibleSparkles.map((sparkle) => (
        <SparkleInstance key={sparkle.id} {...sparkle} />
      ))}
      <span className={styles.child}>{children}</span>
    </span>
  );
}
