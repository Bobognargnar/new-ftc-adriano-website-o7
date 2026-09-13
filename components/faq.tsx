import { Section } from "./section"
import { site } from "@/lib/site"

// Le voci contrassegnate "DA CONFERMARE" contengono una risposta volutamente
// generica: vanno riscritte con il dato esatto prima della pubblicazione.
export const faqs: { q: string; a: string }[] = [
  {
    q: "Cos'è il Test di Ingresso?",
    a: "È una valutazione individuale che precede qualsiasi percorso: analizziamo situazione iniziale, esperienza, obiettivi, capacità di movimento ed eventuali limitazioni. Solo dopo questa fase viene definito il percorso più adatto.",
  },
  {
    q: "Quanto costa?",
    a: `Il Test di Ingresso costa ${site.entryTestPrice} €. È una sessione a sé: non è una prova gratuita e non impegna all'iscrizione.`,
  },
  {
    q: "Posso iniziare se non mi alleno da anni?",
    a: "Sì. È uno dei casi più frequenti. Il Test di Ingresso serve proprio a definire un punto di partenza realistico e a costruire da lì una progressione sostenibile.",
  },
  {
    q: "FTC è adatto anche agli over 50/60?",
    a: "Sì. Età, esperienza, capacità e limitazioni compatibili con l'allenamento vengono considerate nella costruzione del workout: il programma si adatta alla persona, non il contrario.",
  },
  {
    q: "Devo prenotare?",
    a: "Sì, la prenotazione è obbligatoria. Serve a mantenere la capienza controllata e a garantire supervisione reale a chi è in sala.",
  },
  {
    q: "Quante persone possono allenarsi contemporaneamente?",
    a: `Massimo ${site.maxCapacity} persone per fascia. È una scelta precisa: è il numero che permette di seguire davvero chi si allena.`,
  },
  {
    q: "Come funziona l'assistenza?",
    a: "Durante le fasce assistite supervisiono la sala, controllo l'esecuzione degli esercizi e intervengo quando necessario. Non è Personal Training 1:1 permanente: l'obiettivo è renderti progressivamente autonomo, mantenendo una supervisione professionale.",
  },
  {
    q: "Serve il certificato medico?",
    a: "Sì. L'accesso è consentito solo con certificato medico non agonistico in corso di validità.",
  },
  {
    // DA CONFERMARE: inserire la durata reale media della sessione.
    q: "Quanto dura mediamente un allenamento?",
    a: "La durata della sessione viene comunicata in fase di Test di Ingresso e dipende dal tipo di programmazione assegnata.",
  },
  {
    q: "Come vengono aggiornati i workout?",
    a: "Esercizi, carichi, volume e progressioni vengono adattati nel tempo sulla base dell'evoluzione del percorso. Non esiste una scadenza fissa: la scheda cambia quando ha senso che cambi, non perché sono passate X settimane.",
  },
]

export function Faq() {
  return (
    <Section id="faq" title="DOMANDE FREQUENTI">
      <div className="mx-auto max-w-3xl divide-y divide-primary/30 border-t border-b border-primary/30">
        {faqs.map((faq) => (
          <details key={faq.q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-xl text-white transition-colors hover:text-primary md:text-2xl">
              <h3 className="font-heading">{faq.q}</h3>
              <span className="shrink-0 text-primary transition-transform group-open:rotate-45" aria-hidden="true">
                +
              </span>
            </summary>
            <p
              className="mt-3 text-base leading-relaxed text-white/90 md:text-lg"
              style={{ fontFamily: "Helvetica, Arial, sans-serif" }}
            >
              {faq.a}
            </p>
          </details>
        ))}
      </div>
    </Section>
  )
}
