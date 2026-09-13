import Image from "next/image"
import { Phone, Mail } from "lucide-react"
import { CtaPair } from "./cta-buttons"
import { site } from "@/lib/site"

export function CallToAction() {
  return (
    <section id="contatti" className="relative isolate scroll-mt-20 overflow-hidden px-5 py-24 sm:px-8 md:py-32 lg:px-12">
      <Image
        src="/new_4.jpg"
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="-z-10 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-black/75" />

      <div className="mx-auto w-full max-w-6xl">
        <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.28em] text-white/60 uppercase">
          <span className="h-px w-10 bg-primary" />
          Come si parte
        </div>

        <h2 className="mt-6 max-w-3xl font-heading text-[2.15rem] leading-[0.95] uppercase sm:text-5xl lg:text-6xl">
          Il primo passo è il <span className="text-primary">Test di Ingresso</span>
        </h2>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
          Da lì capiamo insieme come devi allenarti e quale percorso ha senso per te.
        </p>

        <CtaPair className="mt-9" />

        <div className="mt-12 flex flex-col gap-5 border-t border-white/15 pt-8 sm:flex-row sm:gap-12">
          <a href={site.phoneHref} className="flex items-center gap-3 transition-colors hover:text-primary">
            <Phone className="h-[18px] w-[18px] text-primary" aria-hidden="true" />
            <span className="text-lg">{site.phoneDisplay}</span>
          </a>
          <a href={`mailto:${site.email}`} className="flex items-center gap-3 transition-colors hover:text-primary">
            <Mail className="h-[18px] w-[18px] text-primary" aria-hidden="true" />
            <span className="text-lg">{site.email}</span>
          </a>
        </div>
      </div>
    </section>
  )
}
