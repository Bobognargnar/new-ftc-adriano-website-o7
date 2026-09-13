import { MapPin } from "lucide-react"

export function Map() {
  return (
    <section className="bg-black text-white py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-8 text-primary font-heading">DOVE SIAMO</h2>

        <address className="not-italic flex items-center justify-center gap-3 text-center mb-8">
          <MapPin className="w-6 h-6 shrink-0 text-primary" aria-hidden="true" />
          <span className="font-bold text-base md:text-xl" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
            FTC Adriano – Via Emilio Lussu 3, 20128 Milano – Quartiere Adriano
          </span>
        </address>

        <div className="relative h-[400px] w-full rounded-lg overflow-hidden">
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
