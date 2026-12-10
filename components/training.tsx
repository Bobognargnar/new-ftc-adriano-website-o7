import { Section } from "./section"

// Il nome storico "Functional Training" resta nel brand, ma non deve dominare:
// chi cerca forza o massa muscolare deve capire subito che qui la trova.
const pillars = [
  { title: "Forza", text: "Carichi e schemi motori fondamentali, costruiti per gradi." },
  { title: "Ipertrofia", text: "Lavoro mirato alla massa muscolare, con tecnica e progressione." },
  { title: "Conditioning", text: "Capacità cardiovascolare e resistenza allo sforzo, dosate sulla persona." },
  { title: "Mobilità", text: "Qualità del movimento, stabilità articolare e controllo del corpo." },
  { title: "Functional Training", text: "Movimenti utili nella vita reale, non circuiti fini a sé stessi." },
]

export function Training() {
  return (
    <Section
      id="come-puoi-allenarti"
      index="04"
      eyebrow="Come puoi allenarti"
      title="Non un metodo unico: gli strumenti giusti per te"
      lead="Selezioniamo gli strumenti più adatti all'obiettivo e alla persona."
    >
      <div className="grid border-t border-white/10 sm:grid-cols-2 lg:grid-cols-5 lg:divide-x lg:divide-white/10">
        {pillars.map((pillar) => (
          <div key={pillar.title} className="border-b border-white/10 py-4 sm:py-6 lg:border-b-0 lg:px-6 lg:py-8 lg:first:pl-0 lg:last:pr-0">
            <span className="hidden h-px w-10 bg-primary sm:block" />
            <h3 className="font-heading text-xl uppercase sm:mt-4">{pillar.title}</h3>
            <p className="mt-1 text-[15px] leading-relaxed text-white/60 sm:mt-2">{pillar.text}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
