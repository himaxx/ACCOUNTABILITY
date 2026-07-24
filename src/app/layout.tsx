import type { Metadata } from "next";
import { Inter, Playfair_Display, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Who Is Accountable? — India's Examination Crisis",
    template: "%s | Who Is Accountable?",
  },
  description:
    "An evidence-based accountability platform documenting failures in India's education and public examination system. Explore paper leaks, institutional failures, and the impact on millions of students.",
  keywords: [
    "India exam paper leak",
    "NEET paper leak",
    "NTA accountability",
    "education crisis India",
    "paper leak India",
    "exam fraud India",
    "student accountability",
  ],
  openGraph: {
    title: "Who Is Accountable? — India's Examination Crisis",
    description:
      "An evidence-based accountability platform documenting failures in India's education and public examination system.",
    type: "website",
    locale: "en_IN",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col" style={{ fontFamily: 'var(--font-inter), sans-serif' }}>
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
