import Image from "next/image"
import { Section } from "./section"
import { site } from "@/lib/site"

const points = [
  {
    title: "Non ricevi una scheda e via",
    text: "Prima di allenarti c'è una valutazione. Il percorso nasce da lì, non da un modello uguale per tutti.",
  },
  {
    title: "Non ti alleni da solo",
    text: "Durante le fasce assistite supervisiono la sala, controllo l'esecuzione e intervengo quando serve.",
  },
  {
    title: "Non sei un numero in sala",
    text: `Capienza controllata: massimo ${site.maxCapacity} persone per fascia, prenotazione obbligatoria.`,
  },
  {
    title: "Non impari a dipendere dal coach",
    text: "L'obiettivo è renderti progressivamente autonomo nella gestione del tuo allenamento.",
  },
]

export function WhyDifferent() {
  return (
    <Section
      id="perche-ftc-e-diversa"
      index="01"
      eyebrow="Perché FTC è diversa"
      title={
        <>
          Non la palestra dove paghi,
          <br className="hidden sm:block" /> entri e ti arrangi
        </>
      }
      lead="FTC Adriano è un percorso costruito sulla persona e seguito nel tempo. Quello che cambia non è la sala: è il modo in cui ci si allena dentro."
      tone="shade"
    >
      <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-14">
        <ul className="grid border-t border-white/10 sm:grid-cols-2">
          {points.map((point) => (
            <li
              key={point.title}
              className="border-b border-white/10 py-7 sm:py-8 sm:odd:pr-8 sm:even:border-l sm:even:pl-8"
            >
              <h3 className="font-heading text-2xl leading-tight text-primary uppercase lg:text-[1.7rem]">
                {point.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-white/65">{point.text}</p>
            </li>
          ))}
        </ul>

        <figure className="relative aspect-[4/5] w-full lg:sticky lg:top-28">
          <Image
            src="/new_9.jpg"
            alt="Allenamento assistito in sala da FTC Adriano"
            fill
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-cover"
          />
          <span className="pointer-events-none absolute inset-0 border border-white/10" />
        </figure>
      </div>
    </Section>
  )
}
