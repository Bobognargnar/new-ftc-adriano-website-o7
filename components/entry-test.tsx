import { WhatsAppIcon, bookTestLabel } from "./cta-buttons"
import { site, whatsappTestLink } from "@/lib/site"

const flow = ["Contatto", "Test di Ingresso", "Valutazione", "Proposta del percorso", "Eventuale iscrizione"]

/**
 * Unico blocco giallo della pagina: è la CTA principale del sito,
 * e l'inversione di colore la rende il punto di arrivo naturale.
 */
export function EntryTest() {
  return (
    <section id="test-di-ingresso" className="scroll-mt-20 bg-primary px-5 py-14 text-black sm:px-8 md:py-28 lg:px-12">
      <div className="mx-auto w-full max-w-site">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div className="border-t border-black/15 pt-6 md:pt-7">
            <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.28em] uppercase">
              <span>06</span>
              <span className="h-px w-8 bg-black/30" />
              <span className="text-black/60">Il primo passo</span>
            </div>

            <h2 className="mt-5 font-heading text-[2.15rem] leading-[0.95] uppercase sm:text-5xl lg:text-6xl">
              Il primo passo non è l&rsquo;abbonamento.
              <span className="block text-black/55">È capire come devi allenarti.</span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-black/75 sm:text-lg">
              Il Test di Ingresso è una sessione individuale in cui valutiamo situazione iniziale, esperienza,
              obiettivi, capacità di movimento ed eventuali limitazioni. Solo dopo viene definito il percorso più
              adatto.
            </p>

            <ol className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px] font-semibold tracking-[0.18em] uppercase">
              {flow.map((phase, index) => (
                <li key={phase} className="flex items-center gap-3">
                  <span className={index === 1 ? "bg-black px-2.5 py-1.5 text-primary" : "text-black/60"}>{phase}</span>
                  {index < flow.length - 1 && <span className="text-black/35" aria-hidden="true">→</span>}
                </li>
              ))}
            </ol>
          </div>

          {/* Scheda prezzo: bordo netto, nessun raggio. */}
          <div className="flex flex-col justify-between border border-black/20 bg-primary p-6 sm:p-8 lg:p-10">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.28em] uppercase">Test di ingresso FTC</p>
              <p className="mt-4 font-heading text-[4.5rem] leading-[0.85] sm:mt-6 sm:text-[5.5rem] lg:text-[7rem]">{site.entryTestPrice} €</p>
              <p className="mt-6 border-t border-black/20 pt-5 text-[15px] leading-relaxed text-black/70">
                Sessione individuale di valutazione. Non è una prova gratuita e non impegna all&rsquo;iscrizione.
              </p>
            </div>

            <a
              href={whatsappTestLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center gap-2.5 bg-black px-7 py-4 text-[13px] font-semibold tracking-[0.16em] text-primary uppercase transition-colors hover:bg-black/85"
            >
              <WhatsAppIcon className="h-[18px] w-[18px]" />
              {bookTestLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
