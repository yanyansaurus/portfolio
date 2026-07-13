import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/shared/Providers";
import Navbar from "@/components/shared/Navbar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ADRIANE.BUILD",
    template: "%s | ADRIANE.BUILD",
  },
  description: "AI Automation Systems — building intelligent automation pipelines and AI-powered solutions.",
  keywords: ["portfolio", "AI automation", "LangChain", "Next.js", "full-stack developer", "LLM agents"],
  authors: [{ name: "Adriane" }],
  creator: "Adriane",
  metadataBase: new URL("https://adriane.build"),
  openGraph: {
    title: "ADRIANE.BUILD",
    description: "AI Automation Systems",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "ADRIANE.BUILD",
    description: "AI Automation Systems",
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
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased`}>
        <Providers>
          <Navbar />
          {children}
        </Providers>
      </body>
    </html>
  );
}
