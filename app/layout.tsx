import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

export const metadata: Metadata = {
  metadataBase: new URL("https://shweraproperties.com"),
  title: {
    default: "Shwera Properties | Premium Real Estate Advisory",
    template: "%s | Shwera Properties"
  },
  description:
    "A premium real estate consultancy helping buyers compare verified builder projects, plan site visits, and purchase residential and investment properties with expert guidance.",
  keywords: ["real estate consultancy", "premium homes", "builder projects", "investment property", "NRI property advisory"],
  openGraph: {
    title: "Shwera Properties | Premium Real Estate Advisory",
    description: "Discover exceptional homes and investment opportunities guided by trusted property advisors.",
    images: ["/og-image.jpg"],
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
