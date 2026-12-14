import Link from "next/link";
import { AlertCircle, ArrowLeft } from "lucide-react";

export const metadata = {
  title: "404 – Page Not Found",
  description: "The page you are looking for does not exist.",
};

export default function NotFound() {
  return (
    <section
      className="section"
      aria-labelledby="not-found-heading"
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
        minHeight: "100dvh",
        textAlign: "center",
      }}
    >
      <div className="container" style={{ width: "100%" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "1rem",
          }}
        >
          <AlertCircle
            className="icon"
            aria-hidden="true"
            size={28}
            style={{ color: "var(--color-text-muted)" }}
          />
          <h1
            id="not-found-heading"
            className="title"
            style={{
              fontSize: "clamp(3rem, 8vw, 6rem)",
              fontWeight: 400,
              letterSpacing: "-0.02em",
              margin: 0,
              color: "var(--color-text)",
            }}
          >
            404
          </h1>
          <p
            className="description"
            style={{
              margin: 0,
              fontSize: "1.125rem",
              color: "var(--color-text-muted)",
            }}
          >
            Page not found
          </p>
          <p
            style={{
              margin: 0,
              color: "var(--color-text-subtle)",
              maxWidth: "30rem",
            }}
          >
            We couldn&rsquo;t find the page you&rsquo;re looking for. It may have
            been moved or doesn&rsquo;t exist.
          </p>
          <Link
            href="/"
            className="cta"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              marginTop: "1.5rem",
              padding: "0.75rem 1.5rem",
              color: "var(--color-cta-contrast)",
              backgroundColor: "var(--color-cta)",
              borderRadius: "0.375rem",
              textDecoration: "none",
              fontWeight: 500,
              transition: "background-color 0.2s ease",
            }}
          >
            <ArrowLeft
              className="icon"
              aria-hidden="true"
              size={20}
            />
            <span>Back home</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
