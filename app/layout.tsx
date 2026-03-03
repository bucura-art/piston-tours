import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.pistontoursandsafaris.com"),
  title: "Piston Tours & Safaris",
  description: "Explore East Africa with trusted safari and tour experts",
  openGraph: {
    title: "Piston Tours & Safaris",
    description: "Explore East Africa with trusted safari and tour experts",
    url: "https://www.pistontoursandsafaris.com",
    siteName: "Piston Tours & Safaris",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
