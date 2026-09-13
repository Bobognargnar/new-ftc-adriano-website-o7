import Image from "next/image"
import { CtaPair } from "./cta-buttons"
import { site } from "@/lib/site"

const facts = [
  { value: `MAX ${site.maxCapacity}`, label: "persone per fascia" },
  { value: "1:1", label: "valutazione iniziale" },
  { value: `${site.entryTestPrice} €`, label: "test di ingresso" },
  { value: "ADRIANO", label: "Milano" },
]

export function Hero() {
  return (
    <section id="top" className="relative isolate">
      {/* Foto protagonista: occupa quasi tutto lo schermo, il testo ci vive sopra. */}
      <div className="relative flex min-h-[calc(100svh-4rem)] items-end md:min-h-[calc(100svh-5rem)]">
        <Image
          src="/new_1.jpg"
          alt="Sala di allenamento di FTC Adriano, palestra boutique nel Quartiere Adriano a Milano"
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover"
        />
        {/* Gradiente: tiene il testo leggibile senza spegnere la foto. */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/70 to-black/25" />
        <div className="absolute inset-0 -z-10 bg-black/25" />

        <div className="mx-auto w-full max-w-6xl px-5 pt-24 pb-14 sm:px-8 md:pb-20 lg:px-12">
          <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.28em] text-white/70 uppercase">
            <span className="h-px w-10 bg-primary" />
            {site.district} — {site.city}
          </div>

          <h1 className="mt-6 max-w-5xl font-heading text-[2.6rem] leading-[0.92] uppercase sm:text-6xl lg:text-[5.25rem]">
            <span className="block text-primary">FTC Adriano</span>
            <span className="block">La palestra boutique dove l&rsquo;allenamento è costruito su di te</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
            Valutazione iniziale, programmazione individuale e allenamento assistito in un ambiente a capienza
            controllata. Functional Training, forza, condizionamento e mobilità integrati in un percorso costruito
            sulla persona.
          </p>

          <CtaPair className="mt-9" />
        </div>
      </div>

      {/* Barra dati: linee nette, nessun riquadro. */}
      <div className="border-y border-white/10 bg-black">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 sm:grid-cols-4">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="border-white/10 px-5 py-7 [&:nth-child(-n+2)]:border-b even:border-l sm:border-b-0 sm:border-l sm:px-8 sm:first:border-l-0 sm:[&:nth-child(-n+2)]:border-b-0 lg:px-10"
            >
              <dt className="font-heading text-3xl leading-none text-primary lg:text-4xl">{fact.value}</dt>
              <dd className="mt-2 text-[11px] font-semibold tracking-[0.2em] text-white/45 uppercase">{fact.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
