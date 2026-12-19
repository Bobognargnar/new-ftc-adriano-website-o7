// Dati NAP (Name, Address, Phone) — fonte unica di verità per tutto il sito.
// Coerenza NAP = requisito SEO locale: questi valori devono essere identici
// ovunque (sito, Google Business Profile, directory).
export const site = {
  name: "FTC Adriano",
  legalName: "FTC Adriano – Functional Training Center",
  street: "Via Emilio Lussu 3",
  postalCode: "20128",
  city: "Milano",
  district: "Quartiere Adriano",
  addressLine: "FTC Adriano – Via Emilio Lussu 3, 20128 Milano – Quartiere Adriano",
  phoneDisplay: "+39 351 781 4326",
  phoneHref: "tel:+393517814326",
  whatsapp: "https://wa.me/393517814326",
  email: "infoftcadriano@gmail.com",
  url: "https://www.ftcadriano.it",
  // Logo ufficiale (varianti approvate da FTC, solo rifilato il margine nero).
  // Non ricostruire né modificare graficamente il marchio.
  logo: { src: "/logo-ftc-orizzontale.jpg", width: 1410, height: 596 },
  logoFull: { src: "/logo-ftc-training-club.jpg", width: 1342, height: 779 },
  // Società che gestisce la palestra: titolare del trattamento in /privacy.
  // Sede legale coincidente con l'indirizzo della palestra.
  legal: {
    owner: "Brami Società Sportiva Dilettantistica a Responsabilità Limitata",
    vatNumber: "11357610960",
  },
  maxCapacity: 12,
  entryTestPrice: 35,
} as const

export const whatsappTestLink =
  "https://wa.me/393517814326?text=" +
  encodeURIComponent("Ciao, vorrei prenotare il Test di Ingresso FTC da 35 €.")
