import { Section } from "./section"
import { BookTestButton } from "./cta-buttons"
import { site } from "@/lib/site"

// Solo domande utili e realmente frequenti: ciò che le sezioni sopra già
// spiegano (target, assistenza) non viene ripetuto qui.
export const faqs: { q: string; a: string }[] = [
  {
    q: "Quanto costa il Test di Ingresso?",
    a: `${site.entryTestPrice} €. È una valutazione individuale che precede qualsiasi percorso: non è una prova gratuita e non impegna all'iscrizione.`,
  },
  {
    q: "Posso iniziare se non mi alleno da anni?",
    a: "Sì. È uno dei casi più frequenti. Il Test di Ingresso serve proprio a definire un punto di partenza realistico e a costruire da lì una progressione sostenibile.",
  },
  {
    q: "Devo prenotare?",
    a: `Sì, la prenotazione è obbligatoria: la capienza è di massimo ${site.maxCapacity} persone per fascia, per evitare il sovraffollamento e mantenere qualità, spazio e supervisione.`,
  },
  {
    q: "Serve il certificato medico?",
    a: "Sì. L'accesso è consentito solo con certificato medico non agonistico in corso di validità.",
  },
  {
    q: "Quanto dura mediamente un allenamento?",
    a: "In genere circa 60-80 minuti, in funzione del programma, del livello e della fase del percorso.",
  },
  {
    q: "Come vengono aggiornati i workout?",
    a: "Il percorso viene periodicamente rivalutato. Esercizi, carichi, volume e progressioni vengono aggiornati sulla base dei risultati e dell'evoluzione tecnica. Ciò che funziona viene fatto progredire; ciò che non serve più viene modificato. Una nuova scheda completa viene introdotta quando esiste una reale necessità programmatica.",
  },
]

export function Faq() {
  return (
    <Section id="faq" index="07" eyebrow="FAQ" title="Domande frequenti" tone="shade">
      <div className="border-t border-white/10">
        {faqs.map((faq) => (
          <details key={faq.q} className="group border-b border-white/10">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 transition-colors hover:text-primary">
              <h3 className="font-heading text-xl leading-tight uppercase md:text-2xl">{faq.q}</h3>
              <span
                className="mt-1 shrink-0 text-2xl leading-none font-light text-primary transition-transform duration-200 group-open:rotate-45"
                aria-hidden="true"
              >
                +
              </span>
            </summary>
            <p className="max-w-3xl pb-7 text-base leading-relaxed text-white/65">{faq.a}</p>
          </details>
        ))}
      </div>

      <BookTestButton className="mt-10 md:mt-12" />
    </Section>
  )
}
