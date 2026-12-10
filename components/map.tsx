import { Section } from "./section"
import { site } from "@/lib/site"

const details = [
  { label: "Indirizzo", value: `${site.street}, ${site.postalCode} ${site.city}` },
  { label: "Telefono", value: site.phoneDisplay, href: site.phoneHref },
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
]

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.street}, ${site.postalCode} ${site.city}`,
)}`

export function Map() {
  return (
    <Section id="dove-siamo" index="08" eyebrow="Dove siamo" title="Quartiere Adriano, Milano">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <div>
          <address className="border-t border-white/10 not-italic">
            {details.map((detail) => (
              <div key={detail.label} className="flex flex-col gap-1 border-b border-white/10 py-4 md:py-5">
                <span className="text-[11px] font-semibold tracking-[0.24em] text-white/40 uppercase">
                  {detail.label}
                </span>
                {detail.href ? (
                  <a href={detail.href} className="text-lg transition-colors hover:text-primary">
                    {detail.value}
                  </a>
                ) : (
                  <span className="text-lg">{detail.value}</span>
                )}
              </div>
            ))}
          </address>

          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2.5 border border-white/25 px-6 py-3.5 text-[12px] font-semibold tracking-[0.16em] uppercase transition-colors hover:border-primary hover:text-primary"
          >
            Apri in Google Maps
          </a>
        </div>

        {/*
          Mappa statica da OpenStreetMap, servita dal sito: nessuna richiesta a
          Google finché l'utente non sceglie di aprire Google Maps, quindi niente
          cookie di terze parti né banner. Il pin è già nell'immagine, al centro,
          così il ritaglio object-cover lo tiene sempre in vista.
          Licenza ODbL: l'attribuzione OpenStreetMap va lasciata visibile.
        */}
        <figure className="relative aspect-[60/38] w-full sm:aspect-[10/7] lg:aspect-auto lg:min-h-[420px]">
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Apri ${site.name}, ${site.street}, in Google Maps`}
            className="group absolute inset-0 block overflow-hidden"
          >
            <picture>
              <source media="(max-width: 639px)" srcSet="/mappa-ftc-adriano-mobile.jpg" />
              <img
                src="/mappa-ftc-adriano.jpg"
                alt={`Mappa: ${site.name}, ${site.street}, ${site.postalCode} ${site.city}`}
                width={1000}
                height={700}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-opacity duration-200 group-hover:opacity-80"
              />
            </picture>
          </a>
          <figcaption className="absolute right-0 bottom-0 bg-black/70 px-2 py-1 text-[10px] text-white/60">
            ©{" "}
            <a
              href="https://www.openstreetmap.org/copyright"
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-2 hover:text-primary hover:underline"
            >
              OpenStreetMap
            </a>{" "}
            contributors
          </figcaption>
          <span className="pointer-events-none absolute inset-0 border border-white/10" />
        </figure>
      </div>
    </Section>
  )
}
