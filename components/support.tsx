import Image from "next/image"
import { Section } from "./section"
import { site } from "@/lib/site"

// Modello reale: non Personal Training 1:1 permanente, ma nemmeno accesso libero.
const stages = [
  {
    title: "Avviamento",
    text: "Il programma viene impostato e insegnato esercizio per esercizio, finché l'esecuzione non è sicura.",
  },
  {
    title: "Supervisione",
    text: "Durante le fasce assistite la sala è seguita: si controlla l'esecuzione e si interviene quando serve.",
  },
  {
    title: "Autonomia progressiva",
    text: "Una volta acquisita la corretta tecnica, potrai svolgere il tuo programma con crescente autonomia, negli orari prenotati, mantenendo la supervisione tecnica e un percorso costantemente aggiornato.",
  },
]

export function Support() {
  return (
    <Section
      id="assistenza-e-autonomia"
      index="05"
      eyebrow="Assistenza e autonomia"
      title="Dall'avviamento all'autonomia"
      lead={`Non è Personal Training 1:1 permanente. Capienza controllata: massimo ${site.maxCapacity} persone per fascia, prenotazione obbligatoria.`}
      tone="shade"
    >
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
        <ol className="border-t border-white/10">
          {stages.map((stage, index) => (
            <li key={stage.title} className="border-b border-white/10 py-5 md:py-6">
              <div className="flex items-baseline gap-4">
                <span className="font-heading text-xl text-primary tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="font-heading text-2xl uppercase">{stage.title}</h3>
              </div>
              <p className="mt-2 text-base leading-relaxed text-white/65">{stage.text}</p>
            </li>
          ))}
        </ol>

        <figure className="relative hidden aspect-[3/2] w-full lg:block">
          <Image
            src="/new_13.jpg"
            alt="Coach che supervisiona l'esecuzione di un esercizio durante una fascia assistita"
            fill
            sizes="50vw"
            className="object-cover"
          />
          <span className="pointer-events-none absolute inset-0 border border-white/10" />
        </figure>
      </div>
    </Section>
  )
}
