import type { Metadata } from "next";
import "./globals.css";
import { openSans, roboto } from "../ui/fonts";
import Navbar from "@/ui/components/Navbar";
import Footer from "@/ui/components/Footer";
import FloatingWhatsApp from "@/ui/components/FloatingWhatsApp";

export const metadata: Metadata = {
  title: "AlphaSeal | Home",
  description: "Homepage for Alpha Seal Operations Consultancy",
  keywords: ["consultant, business, nigeria, growth"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${openSans.variable} ${roboto.variable}`}>
      <body className={openSans.className}>
        <Navbar />
        <main className="main-layout">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
