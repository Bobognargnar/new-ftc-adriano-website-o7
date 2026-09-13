import { Phone, Mail } from "lucide-react"
import { CtaPair } from "./cta-buttons"
import { Body } from "./section"
import { site } from "@/lib/site"

export function CallToAction() {
  return (
    <section id="contatti" className="scroll-mt-8 border-t-4 border-b-4 border-primary bg-black px-4 py-16 text-white">
      <div className="mx-auto max-w-6xl text-center">
        <h2 className="font-heading text-4xl md:text-5xl">
          <span className="text-primary">COME SI</span> <span className="text-white">PARTE</span>
        </h2>

        <Body className="mx-auto mt-6 mb-10 max-w-2xl">
          Il primo passo è il Test di Ingresso: da lì capiamo insieme come devi allenarti e quale percorso ha senso
          per te.
        </Body>

        <CtaPair />

        <div className="mt-10 flex flex-col items-center justify-center gap-6 md:flex-row">
          <a href={site.phoneHref} className="flex items-center gap-3 transition-colors hover:text-primary">
            <Phone className="h-5 w-5" aria-hidden="true" />
            <span className="font-semibold">{site.phoneDisplay}</span>
          </a>
          <a href={`mailto:${site.email}`} className="flex items-center gap-3 transition-colors hover:text-primary">
            <Mail className="h-5 w-5" aria-hidden="true" />
            <span className="font-semibold">{site.email}</span>
          </a>
        </div>
      </div>
    </section>
  )
}
