import { MapPin } from "lucide-react"
import { site } from "@/lib/site"

export function Map() {
  return (
    <section id="dove-siamo" className="scroll-mt-8 bg-black px-4 py-16 text-white">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-8 text-center font-heading text-4xl text-primary md:text-5xl">DOVE SIAMO</h2>

        <address className="mb-8 flex items-center justify-center gap-3 text-center not-italic">
          <MapPin className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
          <span className="text-base font-bold md:text-xl" style={{ fontFamily: "Helvetica, Arial, sans-serif" }}>
            {site.addressLine}
          </span>
        </address>

        <div className="relative h-[400px] w-full overflow-hidden rounded-lg">
          <iframe
            src="https://www.google.com/maps?q=Via%20Emilio%20Lussu%203,%2020128%20Milano&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Mappa: FTC Adriano, Via Emilio Lussu 3, 20128 Milano"
          />
        </div>
      </div>
    </section>
  )
}
