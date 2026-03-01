import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mr. Little - Premium Daycare & Preschool in India",
  description: "Mr. Little offers exceptional early childhood education with a nurturing environment. Join India's most trusted daycare and preschool for ages 6 months to 6 years.",
  keywords: "daycare, preschool, early childhood education, India, nursery, kindergarten, playgroup, child care",
  authors: [{ name: "Mr. Little" }],
  openGraph: {
    title: "Mr. Little - Premium Daycare & Preschool in India",
    description: "Where Little Dreams Begin - Nurturing young minds with love, creativity, and excellence",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
