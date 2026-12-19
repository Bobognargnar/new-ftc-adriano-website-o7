import Image from "next/image"
import { CtaPair } from "./cta-buttons"
import { site } from "@/lib/site"

const facts = [
  { value: `MAX ${site.maxCapacity}`, label: "persone per fascia" },
  { value: "5 PILASTRI", label: "del metodo FTC" },
  { value: "14+", label: "anni, ogni livello" },
  { value: `${site.entryTestPrice} €`, label: "test di ingresso" },
]

export function Hero() {
  return (
    <section id="top" className="relative isolate">
      {/*
        Layout chiesto dal titolare: testo a sinistra su fondo nero, foto della
        sala a destra che sfuma nel nero. Da telefono la foto diventa una fascia
        sopra il testo. La foto è sempre la stessa: cambia solo il ritaglio.
      */}
      <div className="relative bg-black lg:flex lg:min-h-[min(calc(100svh-5rem),680px)] lg:items-center">
        {/*
          Da computer la foto sta in un riquadro largo quanto il contenuto e si
          ferma al suo margine destro (come il bottone nell'header). Ha una
          larghezza propria, così non può collassare a zero.
        */}
        <div className="lg:absolute lg:inset-0 lg:mx-auto lg:max-w-site-padded lg:px-12">
          <div className="relative h-full">
            <div className="relative aspect-[16/10] w-full sm:aspect-[2/1] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[64%]">
              <Image
                src="/new_1.jpg"
                alt="Sala di allenamento di FTC Adriano nel Quartiere Adriano a Milano"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover object-[55%_50%]"
              />
              {/* Sfumature verso il testo: in basso da telefono, a sinistra da computer. */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent lg:bg-gradient-to-r lg:via-black/20" />
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-site-padded px-5 pb-12 sm:px-8 md:pb-16 lg:px-12 lg:py-20">
          <div className="lg:max-w-[34rem]">
            <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.28em] text-white/70 uppercase">
              <span className="h-px w-10 bg-primary" />
              {site.district} — {site.city}
            </div>

            <h1 className="mt-5">
              <span className="block font-heading text-[3.25rem] leading-[0.9] uppercase sm:text-7xl lg:text-[5.5rem]">
                FTC Adriano
              </span>
              <span className="mt-4 inline-block bg-primary px-3 py-1.5 font-heading text-xl leading-tight text-black uppercase sm:text-2xl lg:text-[1.75rem]">
                Studio di Allenamento Personalizzato
              </span>
            </h1>

            <p className="mt-5 text-[13px] font-semibold tracking-[0.08em] text-white uppercase sm:text-sm">
              Functional Training <span className="text-primary">·</span> Strength Training{" "}
              <span className="text-primary">·</span> Cross Training
            </p>

            <div className="mt-6 space-y-3 text-base leading-relaxed text-white/75 sm:text-lg">
              <p>
                Ogni persona segue un programma individualizzato, costruito sulle proprie capacità, sul livello di
                partenza e sugli obiettivi.
              </p>
              <p>
                Un ambiente a capienza controllata, con valutazione iniziale, insegnamento tecnico, supervisione e
                progressione nel tempo.
              </p>
            </div>

            <CtaPair className="mt-9" />
          </div>
        </div>
      </div>

      {/* Barra dati: linee nette, nessun riquadro. */}
      <div className="border-y border-white/10 bg-black">
        <dl className="mx-auto grid max-w-site grid-cols-2 sm:grid-cols-4">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="border-white/10 px-5 py-4 md:py-7 [&:nth-child(-n+2)]:border-b even:border-l sm:border-b-0 sm:border-l sm:px-8 sm:first:border-l-0 sm:[&:nth-child(-n+2)]:border-b-0 lg:px-10"
            >
              <dt className="font-heading text-2xl leading-none text-primary sm:text-3xl lg:text-4xl">{fact.value}</dt>
              <dd className="mt-2 text-[11px] font-semibold tracking-[0.2em] text-white/45 uppercase">{fact.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
