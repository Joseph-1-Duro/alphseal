"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { INSTAGRAM_HREF, WHATSAPP_HREF } from "@/ui/contact";

import styles from "./Navbar.module.css";

type NavLink = {
  label: string;
  href: string;
};

type NavItem = {
  label: string;
  description: string;
  links: NavLink[];
};

type NavbarProps = {
  brand?: string;
  items?: NavItem[];
  cta?: { label: string; href: string };
};

const DEFAULT_ITEMS: NavItem[] = [
  {
    label: "Services",
    description: "Where we plug in, from first plan to working systems.",
    links: [
      { label: "Launch planning", href: "/#launch-planning" },
      { label: "Operations & systems", href: "/#operations-systems" },
      { label: "Workflow automation", href: "/#workflow-automation" },
      { label: "Sales systems", href: "/#sales-systems" },
    ],
  },
  {
    label: "Talk to us",
    description: "Tell us where the business is stuck.",
    links: [
      { label: "WhatsApp", href: WHATSAPP_HREF },
      { label: "Instagram", href: INSTAGRAM_HREF },
    ],
  },
];

const DEFAULT_CTA = { label: "Book a call", href: WHATSAPP_HREF };

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function NavAnchor({
  href,
  className,
  children,
  onClick,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  const isInternal = href.startsWith("/") && !href.startsWith("//");

  if (isInternal) {
    return (
      <Link className={className} href={href} onClick={onClick}>
        {children}
      </Link>
    );
  }

  const isExternal = href.startsWith("http");
  return (
    <a
      className={className}
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      onClick={onClick}
    >
      {children}
    </a>
  );
}

export default function Navbar({
  brand = "AlphaSeal",
  items = DEFAULT_ITEMS,
  cta = DEFAULT_CTA,
}: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [isMenuAnimating, setIsMenuAnimating] = useState(false);
  const [panelHeight, setPanelHeight] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const panelId = useId();

  const setMenuOpen = useCallback(
    (nextOpen: boolean) => {
      if (nextOpen === open) return;
      setOpen(nextOpen);
      setIsMenuAnimating(!prefersReducedMotion());
    },
    [open],
  );

  useIsomorphicLayoutEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    const update = () => {
      setPanelHeight(el.scrollHeight);
    };

    update();

    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [items]);

  useEffect(() => {
    if (!isMenuAnimating) return;

    let cancelled = false;
    let animationFrame = 0;

    const waitForAnimations = () => {
      const animations = panelRef.current?.getAnimations?.({ subtree: true }) ?? [];

      if (animations.length === 0) {
        setIsMenuAnimating(false);
        return;
      }

      void Promise.allSettled(animations.map((animation) => animation.finished)).then(() => {
        if (!cancelled) setIsMenuAnimating(false);
      });
    };

    animationFrame = window.requestAnimationFrame(() => {
      animationFrame = window.requestAnimationFrame(waitForAnimations);
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(animationFrame);
    };
  }, [isMenuAnimating, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, setMenuOpen]);

  useEffect(() => {
    if (!open) return;

    const { body, documentElement } = document;
    const scrollbarWidth = window.innerWidth - documentElement.clientWidth;
    const previousOverflow = body.style.overflow;
    const previousPaddingRight = body.style.paddingRight;

    body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPaddingRight;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };

    const onResize = () => {
      setMenuOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", onResize);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open, setMenuOpen]);

  return (
    <header className={styles.root}>
      <nav ref={navRef} className={styles.nav} aria-label="Primary navigation">
        <div className={styles.bar}>
          <Link
            className={styles.brand}
            href="/"
            aria-label={`${brand} home`}
            onClick={() => setMenuOpen(false)}
          >
            <img
              src="/gold-monogram-logo.svg"
              alt="Gold monogram emblem - AlphaSeal"
              style={{
                width: "80px",
                height: "auto",
              }}
              className="block"
            />
          </Link>

          <div className={styles.barActions}>
            <NavAnchor className={styles.ctaDesktop} href={cta.href}>
              <span>{cta.label}</span>
            </NavAnchor>

            <button
              type="button"
              className={styles.menuButton}
              aria-expanded={open}
              aria-controls={panelId}
              aria-label={open ? "Close menu" : "Open menu"}
              disabled={isMenuAnimating}
              onClick={() => setMenuOpen(!open)}
            >
              <span className={styles.menuLabel}>{open ? "Close" : "Menu"}</span>
              <span className={styles.burger} aria-hidden="true" data-open={open}>
                <span className={styles.burgerLine} />
                <span className={styles.burgerLine} />
              </span>
            </button>
          </div>
        </div>

        <div
          ref={panelRef}
          id={panelId}
          className={styles.panel}
          style={{ height: open ? panelHeight : 0 }}
          aria-hidden={!open}
          inert={!open}
        >
          <div ref={contentRef} className={styles.panelInner}>
            <div className={styles.cards}>
              {items.map((item, index) => (
                <section
                  className={styles.card}
                  key={item.label}
                  style={{ transitionDelay: open ? `${90 + index * 90}ms` : "0ms" }}
                  data-open={open}
                >
                  <div className={styles.cardHead}>
                    <p className={styles.cardLabel}>{item.label}</p>
                    <p className={styles.cardDescription}>{item.description}</p>
                  </div>
                  <ul className={styles.links}>
                    {item.links.map((link) => (
                      <li key={link.label}>
                        <NavAnchor className={styles.link} href={link.href} onClick={() => setMenuOpen(false)}>
                          <span>{link.label}</span>
                        </NavAnchor>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>

            <NavAnchor className={styles.ctaMobile} href={cta.href} onClick={() => setMenuOpen(false)}>
              <span>{cta.label}</span>
            </NavAnchor>
          </div>
        </div>
      </nav>
    </header>
  );
}
