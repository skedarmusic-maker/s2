import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Differentials from "@/components/Differentials";
import Location from "@/components/Location";
import FAQ from "@/components/FAQ";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness", // or Podiatrist if schema.org supports it, but LocalBusiness is safe. 'Podiatrist' exists in HealthAndBeautyBusiness -> MedicalBusiness.
    "@id": "https://simonemilitzpodologa.com.br/#localbusiness",
    "name": "Simone Militz Podologia",
    "image": "https://simonemilitzpodologa.com.br/opengraph-image.png", // Placeholder
    "telephone": "+5511992299294",
    "url": "https://simonemilitzpodologa.com.br/",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Av. Nossa Sra. do Sabará, 2122",
      "addressLocality": "São Paulo",
      "addressRegion": "SP",
      "postalCode": "04686-002",
      "addressCountry": "BR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -23.673383038332386,
      "longitude": -46.68665022480398
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "08:00",
        "closes": "19:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Saturday",
        "opens": "08:00",
        "closes": "14:00"
      }
    ],
    "sameAs": [
      "https://www.instagram.com/simonemilitzpodologia", // Hypothetical
      "https://www.facebook.com/simonemilitzpodologia"
    ],
    "priceRange": "$$"
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="flex min-h-screen flex-col font-sans">
        <main className="flex-1">
          <Hero />
          <Services />
          <Differentials />
          <Location />
          <FAQ />
        </main>
      </div>
    </>
  );
}
