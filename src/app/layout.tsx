import type { Metadata } from "next";
import { Bagel_Fat_One, Chiron_GoRound_TC } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { seo } from "@/content/site";
import "./globals.css";

const bagel = Bagel_Fat_One({ weight: "400", subsets: ["latin"], display: "swap", variable: "--font-bagel" });
const chiron = Chiron_GoRound_TC({ weight: ["400", "700"], subsets: ["latin"], display: "swap", variable: "--font-chiron" });

export const metadata: Metadata = {
  metadataBase: new URL("https://soulett.com"),
  title: seo.title,
  description: seo.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${bagel.variable} ${chiron.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
