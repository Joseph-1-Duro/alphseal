import type { Metadata } from "next";
import "./globals.css";
import { body, display } from "../ui/fonts";
import Navbar from "@/ui/components/Navbar";
import Footer from "@/ui/components/Footer";
import FloatingWhatsApp from "@/ui/components/FloatingWhatsApp";
import Head from "next/head";

export const metadata: Metadata = {
  title: "AlphaSeal Operations | Fractional COO",
  description:
    "AlphaSeal Operations builds the backend systems, automations and sales process that let founder-led businesses grow without constant firefighting.",
  keywords: ["fractional COO", "business operations", "Lagos", "Nigeria"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`} suppressHydrationWarning>
      <Head>
        <link rel="icon" href="/gold-monogram-logo.svg" type="image/svg+xml" />
      </Head>
      <body className={body.className}>
        <Navbar />
        <main className="main-layout">{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <script src="https://cdn.jsdelivr.net/npm/favico@1.0/dist/favico.min.js" crossOrigin="anonymous"></script>
      </body>
    </html>
  );
}
