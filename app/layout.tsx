import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Sternblick — Den rette personen, ikke den raskeste",
  description:
    "Boutique headhunting siden 2014. Vi finner ledere og spesialister gjennom relasjoner, presisjon og psykometrisk innsikt. Stavanger og Egersund.",
  openGraph: {
    title: "Sternblick — Den rette personen, ikke den raskeste",
    description:
      "Boutique headhunting siden 2014. Vi finner ledere og spesialister gjennom relasjoner, presisjon og psykometrisk innsikt.",
    locale: "nb_NO",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="nb">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Cursor />
        <Reveal />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
