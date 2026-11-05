import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";

export const metadata: Metadata = {
  metadataBase: new URL("https://shilohoak.health"),
  title: "Shiloh Oak - Mental Health Care for Every Stage You Are",
  description:
    "We're Licensed Psychiatric Nurse Practitioner. We offer flexible, personalized mental health support for Texas & New Mexico individuals & families. Same-week appointments available online and in-person. Call (210) 338-9701 or Schedule Session Online.",
  icons: {
    icon: "/images/cropped-OAK-LOGO1-05-1.jpg",
    apple: "/images/cropped-OAK-LOGO1-05-1.jpg",
  },
  openGraph: {
    title: "Shiloh Oak - Mental Health Care for Every Stage You Are",
    description:
      "Flexible, personalized mental health support for Texas & New Mexico individuals & families. Board-certified psychiatric care.",
    url: "https://shilohoak.health",
    siteName: "Shiloh Oak",
    images: [
      {
        url: "/images/images-LOGO.png",
        width: 800,
        height: 600,
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-[#f4eee7] antialiased text-[#434856]">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
