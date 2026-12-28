import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import NextIntake from "@/components/NextIntake";
import "./globals.css";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://morgantechnicaltraining.co.ke"),
  title: "Software, Data & Cyber Security Courses in Kenya | Morgan",
  description: "Beginner software engineering, data science and cyber security courses online, plus computer packages, design, CAD and SPSS classes in Kikuyu.",
  openGraph: { type: "website", locale: "en_KE", siteName: "Morgan Technical Training", url: "/" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar intake={<NextIntake />} />
        {children}
        <Footer />
      </body>
    </html>
  );
}
