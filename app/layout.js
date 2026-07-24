import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://powerpageedu.com"),
  title: {
    default: "Powerpage Education — Learning, built for possibility",
    template: "%s — Powerpage Education",
  },
  description:
    "Powerpage Education Private Limited builds technology-led learning products that turn curiosity into participation and opportunity.",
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
  },
};

export default function RootLayout({ children }) {
  const organizationData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Powerpage Education Private Limited",
    url: "https://powerpageedu.com",
    foundingDate: "2025-03-12",
    foundingLocation: {
      "@type": "AdministrativeArea",
      name: "Uttar Pradesh, India",
    },
    brand: {
      "@type": "Brand",
      name: "Quiznaire",
      url: "https://quiznaire.in",
    },
  };

  return (
    <html lang="en">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationData) }}
        />
      </body>
    </html>
  );
}
