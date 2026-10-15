import { Section } from "./section"
import { BookTestButton } from "./cta-buttons"

const steps = [
  {
    step: "01",
    title: "Valutazione iniziale",
    text: "Situazione di partenza, esperienza, obiettivi, capacità di movimento ed eventuali limitazioni.",
  },
  {
    step: "02",
    title: "Programmazione individuale",
    text: "Il workout viene costruito sul livello iniziale, sugli obiettivi e sulla reale capacità della persona.",
  },
  {
    step: "03",
    title: "Insegnamento degli esercizi",
    text: "Gli esercizi vengono spiegati e corretti fino a raggiungere un'esecuzione sufficientemente autonoma.",
  },
  {
    step: "04",
    title: "Supervisione in sala",
    text: "Durante le fasce assistite viene mantenuto un controllo professionale e si interviene quando necessario.",
  },
  {
    step: "05",
    title: "Progressione nel tempo",
    text: "Carichi, volume, esercizi e progressioni vengono adattati in base all'evoluzione del percorso.",
  },
]

export function Method() {
  return (
    <Section
      id="metodo-ftc"
      index="02"
      eyebrow="Il metodo FTC"
      title="Cinque fasi, sempre in quest'ordine"
    >
      <ol className="border-t border-white/10">
        {steps.map((item) => (
          <li
            key={item.step}
            className="group grid grid-cols-[2.75rem_1fr] items-baseline gap-x-3 gap-y-2 border-b border-white/10 py-5 md:grid-cols-[5rem_minmax(0,18rem)_1fr] md:gap-x-8 md:py-9"
          >
            <span className="font-heading text-2xl leading-none text-primary tabular-nums md:text-4xl">
              {item.step}
            </span>
            <h3 className="font-heading text-2xl leading-tight uppercase md:text-[1.75rem]">{item.title}</h3>
            <p className="col-start-2 max-w-2xl text-base leading-relaxed text-white/65 md:col-start-auto">{item.text}</p>
          </li>
        ))}
      </ol>

      <BookTestButton className="mt-10 md:mt-12" />
    </Section>
  )
}
