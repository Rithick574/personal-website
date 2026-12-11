import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/ui";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: {
    default: "Rithick Parangen — Full stack developer",
    template: "%s — Rithick Parangen",
  },
  description:
    "Full stack developer in Kerala, India. 2+ years building production web apps with JavaScript, React, Node.js and PostgreSQL.",
};

export const viewport: Viewport = {
  themeColor: "#0B0F0E",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only rounded-lg bg-accent px-4 py-3 font-mono text-sm text-bg focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
        >
          Skip to content
        </a>
        <Container>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </Container>
      </body>
    </html>
  );
}
