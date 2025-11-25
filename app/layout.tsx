import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LanguageProvider } from "@/components/i18n/LanguageContext";

export const metadata: Metadata = {
  title: "Dinim3ak - VTC Alg?rie",
  description:
    "Dinim3ak, une app VTC inspir?e de inDrive pour l?Alg?rie. N?gociez, ?conomisez, d?placez-vous.",
  icons: { icon: "/favicon.ico" }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" dir="ltr" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-white text-slate-900">
        <LanguageProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}

