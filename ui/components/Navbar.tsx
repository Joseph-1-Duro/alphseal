"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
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
    label: "About",
    description: "The people and the story behind the studio.",
    links: [
      { label: "Company", href: "/company" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    label: "Projects",
    description: "Selected work from the last few years.",
    links: [
      { label: "Featured", href: "/featured" },
      { label: "Case studies", href: "/case-studies" },
    ],
  },
  {
    label: "Contact",
    description: "Say hello, we read everything.",
    links: [
      { label: "Email", href: "mailto:hello@example.com" },
      { label: "LinkedIn", href: "https://linkedin.com" },
      { label: "Instagram", href: "https://instagram.com" },
    ],
  },
];

const DEFAULT_CTA = { label: "Book a meeting", href: "/signup" };

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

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
  const [panelHeight, setPanelHeight] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const panelId = useId();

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
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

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
        setOpen(false);
      }
    };

    const onResize = () => {
      setOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", onResize);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className={styles.root}>
      <nav ref={navRef} className={styles.nav} aria-label="Primary navigation">
        <div className={styles.bar}>
          <Link
            className={styles.brand}
            href="/"
            aria-label={`${brand} home`}
            onClick={() => setOpen(false)}
          >
            {brand}
          </Link>

          <div className={styles.barActions}>
            <NavAnchor className={styles.ctaDesktop} href={cta.href}>
              <Phone className={styles.ctaIcon} aria-hidden="true" />
              <span>{cta.label}</span>
            </NavAnchor>

            <button
              type="button"
              className={styles.menuButton}
              aria-expanded={open}
              aria-controls={panelId}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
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
          id={panelId}
          className={styles.panel}
          style={{ height: open ? panelHeight : 0 }}
          aria-hidden={!open}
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
                        <NavAnchor className={styles.link} href={link.href} onClick={() => setOpen(false)}>
                          <span>{link.label}</span>
                          <ArrowUpRight className={styles.linkIcon} aria-hidden="true" />
                        </NavAnchor>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>

            <NavAnchor className={styles.ctaMobile} href={cta.href} onClick={() => setOpen(false)}>
              <Phone className={styles.ctaIcon} aria-hidden="true" />
              <span>{cta.label}</span>
            </NavAnchor>
          </div>
        </div>
      </nav>
    </header>
  );
}
