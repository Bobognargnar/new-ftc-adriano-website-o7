import { Section, Body } from "./section"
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
    <Section id="metodo-ftc" title="IL METODO FTC">
      <Body className="mx-auto mb-10 max-w-3xl text-center">
        Cinque fasi, sempre nello stesso ordine. È quello che trasforma un abbonamento in un percorso.
      </Body>

      <ol className="mx-auto max-w-4xl space-y-6">
        {steps.map((item) => (
          <li key={item.step} className="flex gap-5">
            <span className="w-14 shrink-0 font-heading text-4xl leading-none text-primary tabular-nums md:w-20 md:text-5xl">{item.step}</span>
            <div className="border-l-2 border-primary/40 pl-5">
              <h3 className="mb-1 font-heading text-2xl text-white md:text-3xl">{item.title}</h3>
              <Body className="text-white/90">{item.text}</Body>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-12 flex justify-center">
        <BookTestButton />
      </div>
    </Section>
  )
}
