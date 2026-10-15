import { site } from "@/lib/site"
import { faqs } from "./faq"

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  additionalType: "https://schema.org/ExerciseGym",
  "@id": `${site.url}/#business`,
  name: site.name,
  alternateName: site.legalName,
  description:
    "Palestra boutique nel Quartiere Adriano a Milano: valutazione iniziale, programmazione individuale e allenamento assistito a capienza controllata, massimo 12 persone.",
  url: site.url,
  telephone: site.phoneDisplay,
  email: site.email,
  logo: `${site.url}${site.logo.src}`,
  image: `${site.url}${site.logoFull.src}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.street,
    addressLocality: site.city,
    postalCode: site.postalCode,
    addressCountry: "IT",
  },
  areaServed: [site.district, site.city],
  priceRange: "€€",
  makesOffer: {
    "@type": "Offer",
    name: "Test di Ingresso FTC",
    description:
      "Valutazione individuale di situazione iniziale, esperienza, obiettivi, capacità di movimento ed eventuali limitazioni.",
    price: String(site.entryTestPrice),
    priceCurrency: "EUR",
  },
}

const faqPage = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
}

export function StructuredData() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPage) }} />
    </>
  )
}
