import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://powerpageedu.com"),
  title: {
    default: "Powerpage Education — Learning, built for possibility",
    template: "%s — Powerpage Education",
  },
  description:
    "Powerpage Education Private Limited builds technology-led learning products that turn curiosity into participation and opportunity.",
  keywords: [
    "Powerpage Education",
    "edtech India",
    "Quiznaire",
    "online quiz platform",
    "learning products",
    "educational technology",
    "mobile learning",
  ],
  applicationName: "Powerpage Education",
  authors: [{ name: "Powerpage Education Private Limited" }],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  creator: "Powerpage Education Private Limited",
  publisher: "Powerpage Education Private Limited",
  alternates: { canonical: "/" },
  icons: {
    icon: "/powerpage-logo.png",
    shortcut: "/powerpage-logo.png",
    apple: "/powerpage-logo.png",
  },
  openGraph: {
    title: "Powerpage Education — Learning, built for possibility",
    description:
      "Technology-led learning products designed for participation, contribution and opportunity.",
    url: "https://powerpageedu.com",
    siteName: "Powerpage Education",
    type: "website",
    locale: "en_IN",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Powerpage Education — Learning, built for possibility" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Powerpage Education — Learning, built for possibility",
    description:
      "Technology-led learning products designed for participation, contribution and opportunity.",
    images: ["/og-image.png"],
  },
};

export const viewport = {
  themeColor: "#04224f",
};

export default function RootLayout({ children }) {
  const organizationData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Powerpage Education Private Limited",
    legalName: "Powerpage Education Private Limited",
    url: "https://powerpageedu.com",
    logo: "https://powerpageedu.com/powerpage-logo.png",
    description:
      "Technology-led learning products that turn curiosity into participation and opportunity.",
    foundingDate: "2025-03-12",
    foundingLocation: {
      "@type": "AdministrativeArea",
      name: "Uttar Pradesh, India",
    },
    areaServed: { "@type": "Country", name: "India" },
    knowsAbout: ["Educational technology", "Online quizzes", "Mobile learning"],
    brand: {
      "@type": "Brand",
      name: "Quiznaire",
      url: "https://quiznaire.in",
    },
    owns: {
      "@type": "WebApplication",
      name: "Quiznaire",
      url: "https://quiznaire.in",
      applicationCategory: "EducationalApplication",
      description:
        "A quiz and knowledge-contribution platform for testing knowledge and submitting original questions.",
    },
  };

  const websiteData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Powerpage Education",
    url: "https://powerpageedu.com",
    inLanguage: "en-IN",
  };

  return (
    <html lang="en">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationData) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteData) }}
        />
      </body>
    </html>
  );
}
