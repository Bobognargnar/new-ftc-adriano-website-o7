import { Section } from "./section"
import { site } from "@/lib/site"

const details = [
  { label: "Indirizzo", value: `${site.street}, ${site.postalCode} ${site.city}` },
  { label: "Quartiere", value: site.district },
  { label: "Telefono", value: site.phoneDisplay, href: site.phoneHref },
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
]

export function Map() {
  return (
    <Section id="dove-siamo" index="09" eyebrow="Dove siamo" title="Quartiere Adriano, Milano">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <div>
          <address className="border-t border-white/10 not-italic">
            {details.map((detail) => (
              <div key={detail.label} className="flex flex-col gap-1 border-b border-white/10 py-5">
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
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              `${site.street}, ${site.postalCode} ${site.city}`,
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2.5 border border-white/25 px-6 py-3.5 text-[12px] font-semibold tracking-[0.16em] uppercase transition-colors hover:border-primary hover:text-primary"
          >
            Apri in Google Maps
          </a>
        </div>

        <div className="relative aspect-[4/3] w-full lg:aspect-auto lg:min-h-[420px]">
          <iframe
            src="https://www.google.com/maps?q=Via%20Emilio%20Lussu%203,%2020128%20Milano&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0, filter: "grayscale(1) invert(0.92) contrast(0.9)" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Mappa: FTC Adriano, Via Emilio Lussu 3, 20128 Milano"
            className="absolute inset-0 h-full w-full"
          />
          <span className="pointer-events-none absolute inset-0 border border-white/10" />
        </div>
      </div>
    </Section>
  )
}
