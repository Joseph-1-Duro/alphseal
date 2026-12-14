import { Fraunces, Public_Sans } from "next/font/google";

export const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const body = Public_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});
