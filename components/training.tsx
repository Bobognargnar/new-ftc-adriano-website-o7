import Image from "next/image"
import { Section } from "./section"
import { site } from "@/lib/site"

const pillars = [
  { title: "Forza", text: "Carichi e schemi motori fondamentali, costruiti per gradi." },
  { title: "Condizionamento", text: "Capacità cardiovascolare e resistenza allo sforzo, dosate sulla persona." },
  { title: "Mobilità e controllo", text: "Qualità del movimento, stabilità articolare e controllo del corpo." },
  { title: "Functional Training", text: "Movimenti utili nella vita reale, non circuiti fini a sé stessi." },
]

export function Training() {
  return (
    <Section
      id="come-ci-si-allena"
      index="04"
      eyebrow="Come ci si allena"
      title="Non scegli un corso. Costruisco il tipo di allenamento che serve a te."
      lead="La programmazione FTC può integrare forza, condizionamento, mobilità e Functional Training, ma sempre in funzione della persona e dell'obiettivo. Functional Training non significa automaticamente circuiti, burpees o kettlebell."
    >
      <div className="grid border-t border-white/10 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-white/10">
        {pillars.map((pillar) => (
          <div key={pillar.title} className="border-b border-white/10 py-8 lg:border-b-0 lg:px-7 lg:first:pl-0 lg:last:pr-0">
            <span className="block h-px w-10 bg-primary" />
            <h3 className="mt-5 font-heading text-xl uppercase">{pillar.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-white/60">{pillar.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 grid gap-10 lg:grid-cols-2 lg:gap-14">
        <figure className="relative aspect-[3/2] w-full">
          <Image
            src="/new_13.jpg"
            alt="Coach che supervisiona l'esecuzione di un esercizio durante una fascia assistita"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          <span className="pointer-events-none absolute inset-0 border border-white/10" />
        </figure>

        <div className="flex flex-col justify-center gap-8">
          <div className="border-l-2 border-primary pl-6">
            <h3 className="font-heading text-2xl uppercase">La supervisione</h3>
            <p className="mt-3 text-base leading-relaxed text-white/70">
              Durante le fasce assistite supervisiono la sala, controllo l&rsquo;esecuzione degli esercizi e intervengo
              quando necessario. L&rsquo;obiettivo è renderti progressivamente autonomo nella gestione del tuo
              allenamento, mantenendo comunque una supervisione professionale. Non è Personal Training 1:1 permanente,
              ma non è nemmeno una palestra dove vieni lasciato solo.
            </p>
          </div>
          <div className="border-l-2 border-white/15 pl-6">
            <h3 className="font-heading text-2xl uppercase">L&rsquo;ambiente</h3>
            <p className="mt-3 text-base leading-relaxed text-white/70">
              Si lavora in fasce assistite a capienza controllata, con un massimo di {site.maxCapacity} persone e
              prenotazione obbligatoria.
            </p>
          </div>
        </div>
      </div>
    </Section>
  )
}
