import { Section, Body } from "./section"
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
    <Section id="perche-ftc-e-diversa" title="PERCHÉ FTC È DIVERSA">
      <Body className="mx-auto mb-10 max-w-3xl text-center">
        FTC Adriano non è la palestra dove ti iscrivi, ricevi una scheda e poi ti arrangi. È un percorso costruito
        sulla persona, seguito nel tempo.
      </Body>

      <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
        {points.map((point) => (
          <div key={point.title} className="rounded-lg border border-primary/40 p-6">
            <h3 className="mb-2 font-heading text-2xl text-primary">{point.title}</h3>
            <Body className="text-white/90">{point.text}</Body>
          </div>
        ))}
      </div>
    </Section>
  )
}
