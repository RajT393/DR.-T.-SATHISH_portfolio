import type { Metadata } from "next";
import { Sora, IBM_Plex_Mono, Inter } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import CustomCursor from "@/components/layout/CustomCursor";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";

// Sora font for cinematic headers
const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

// IBM Plex Mono for technical numbers, code, and status widgets
const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

// Inter font for standard body layout copy
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "The Sathish Institute — Dr. Thadikamala Sathish",
  description:
    "A Cinematic 3D Portfolio for Dr. Thadikamala Sathish, bioprocess engineer with 14+ years of upstream biosimilar and vaccine manufacturing expertise.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${ibmPlexMono.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-void text-ink font-sans">
        <SmoothScrollProvider>
          <CustomCursor />
          <Nav />
          <main className="flex-grow">{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
