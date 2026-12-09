import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MotionSystem from "@/components/MotionSystem";

export const metadata = {
  title: "VisionX | Software Development, Cybersecurity & Tech Solutions",
  description:
    "VisionX is a leading technology company providing software development, cybersecurity solutions, internships, workshops, and innovative digital products. Recognized by Kerala Startup Mission and Startup India.",
  keywords:
    "VisionX, software development company, cybersecurity company, tech internships, engineering workshops, startup kerala, software solutions, web development company india",
  authors: [{ name: "VisionX" }],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://visionx.com/",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/logo192.png",
  },
  manifest: "/manifest.json",
  openGraph: {
    title: "VisionX | Software Development & Cybersecurity Solutions",
    description:
      "VisionX provides innovative software solutions, cybersecurity services, internships, and workshops for future engineers.",
    type: "website",
    url: "https://visionx.com/",
    images: ["https://visionx.com/preview.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "VisionX | Software Development & Cybersecurity",
    description:
      "Innovative software development, cybersecurity solutions, and technical internships by VisionX.",
    images: ["https://visionx.com/preview.png"],
  },
};

export const viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "VisionX",
  url: "https://visionx.com",
  logo: "https://visionx.com/logo.png",
  description:
    "VisionX provides software development, cybersecurity solutions, workshops, and internships.",
  sameAs: [
    "https://www.linkedin.com/company/visionx",
    "https://www.instagram.com/visionx",
    "https://www.facebook.com/visionx",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Anton&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <MotionSystem />
      </body>
    </html>
  );
}
