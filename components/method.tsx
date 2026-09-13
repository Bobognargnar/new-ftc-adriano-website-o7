import { Section } from "./section"
import { BookTestButton } from "./cta-buttons"

const steps = [
  {
    step: "01",
    title: "Valutazione iniziale",
    text: "Test di Ingresso individuale: situazione di partenza, esperienza, obiettivi, capacità di movimento ed eventuali limitazioni.",
  },
  {
    step: "02",
    title: "Programmazione individuale",
    text: "Il workout viene costruito sulla situazione iniziale, sugli obiettivi e sulle capacità della persona.",
  },
  {
    step: "03",
    title: "Insegnamento degli esercizi",
    text: "Ogni esercizio viene spiegato e insegnato. Sai cosa stai facendo, perché lo fai e come eseguirlo.",
  },
  {
    step: "04",
    title: "Supervisione in sala",
    text: "Durante le fasce assistite controllo l'esecuzione e intervengo quando necessario, senza lasciarti solo.",
  },
  {
    step: "05",
    title: "Progressione nel tempo",
    text: "Esercizi, carichi, volume e progressioni vengono adattati nel tempo sulla base dell'evoluzione del percorso.",
  },
]

export function Method() {
  return (
    <Section
      id="metodo-ftc"
      index="02"
      eyebrow="Il metodo FTC"
      title="Cinque fasi, sempre in quest'ordine"
      lead="È quello che trasforma un abbonamento in un percorso."
    >
      <ol className="border-t border-white/10">
        {steps.map((item) => (
          <li
            key={item.step}
            className="group grid gap-x-8 gap-y-3 border-b border-white/10 py-8 md:grid-cols-[5rem_minmax(0,18rem)_1fr] md:items-baseline md:py-10"
          >
            <span className="font-heading text-3xl leading-none text-primary tabular-nums md:text-4xl">
              {item.step}
            </span>
            <h3 className="font-heading text-2xl leading-tight uppercase md:text-[1.75rem]">{item.title}</h3>
            <p className="max-w-2xl text-base leading-relaxed text-white/65">{item.text}</p>
          </li>
        ))}
      </ol>

      <BookTestButton className="mt-12" />
    </Section>
  )
}
