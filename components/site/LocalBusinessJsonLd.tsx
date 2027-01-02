import { JsonLd } from "@/components/site/JsonLd";
import { getSiteUrl } from "@/lib/seo";

export function LocalBusinessJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "RealEstateAgent",
        name: "太陽不動産株式会社",
        url: getSiteUrl(),
        telephone: "025-524-7651",
        email: "info@taiyo-f.net",
        image: `${getSiteUrl()}/brand/logo.png`,
        address: {
          "@type": "PostalAddress",
          postalCode: "943-0827",
          addressRegion: "新潟県",
          addressLocality: "上越市",
          streetAddress: "栄町7-6",
          addressCountry: "JP",
        },
        areaServed: "上越市",
      }}
    />
  );
}
