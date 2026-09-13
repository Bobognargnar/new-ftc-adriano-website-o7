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
  email: "adrianoftc@gmail.com",
  url: "https://ftcadriano.it",
  // Logo: unico punto da aggiornare quando arriva la versione definitiva.
  // Sostituire il file in /public e, se cambia nome, questo valore.
  logo: "/cropped-favicon-ftc-270x270.png",
  maxCapacity: 12,
  entryTestPrice: 35,
} as const

export const whatsappTestLink =
  "https://wa.me/393517814326?text=" +
  encodeURIComponent("Ciao, vorrei prenotare il Test di Ingresso FTC da 35 €.")
