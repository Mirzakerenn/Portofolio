import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
// Versi non-variable dipakai khusus teks outline hero (font variable menampakkan garis tumpang tindih saat di-stroke).
import { GeistSansNonVariable } from "geist/font/sans-non-variable";
import "./globals.css";
import { profile } from "@/data/portfolio";
import { themeInitScript } from "@/lib/theme";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ContactProvider } from "@/components/contact/ContactProvider";
import { MotionProvider } from "@/components/layout/MotionProvider";

export const metadata: Metadata = {
  title: `${profile.name} — Portofolio`,
  description: `${profile.tagline} ${profile.role}.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable} ${GeistSansNonVariable.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:text-accent-fg"
        >
          Lewati ke konten
        </a>
        <MotionProvider>
          <ContactProvider>
          <Navbar />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </ContactProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
