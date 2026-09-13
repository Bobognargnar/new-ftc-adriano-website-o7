import { Body } from "./section"
import { WhatsAppButton, WhatsAppIcon } from "./cta-buttons"
import { site, whatsappTestLink } from "@/lib/site"

export function EntryTest() {
  return (
    <section id="test-di-ingresso" className="scroll-mt-8 border-t-4 border-b-4 border-primary bg-black px-4 py-16 text-white">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-center font-heading text-3xl leading-tight text-primary md:text-5xl">
          IL PRIMO PASSO NON È L&rsquo;ABBONAMENTO
        </h2>
        <p className="mt-2 text-center font-heading text-2xl md:text-3xl">È capire come devi allenarti.</p>

        <div className="mx-auto mt-8 max-w-3xl space-y-4">
          <Body>
            Prima di iniziare un percorso FTC effettuo un Test di Ingresso individuale per valutare situazione
            iniziale, esperienza, obiettivi, capacità di movimento ed eventuali limitazioni. Solo dopo questa fase
            viene definito il percorso più adatto.
          </Body>
          <Body className="text-white/80">
            Il percorso è sempre lo stesso: contatto → Test di Ingresso → valutazione → proposta del percorso →
            eventuale iscrizione.
          </Body>
        </div>

        <div className="mx-auto mt-10 max-w-md rounded-2xl border-2 border-primary p-8 text-center">
          <p className="font-heading text-2xl text-white md:text-3xl">TEST DI INGRESSO FTC</p>
          <p className="my-4 font-heading text-6xl text-primary md:text-7xl">{site.entryTestPrice} €</p>
          <a
            href={whatsappTestLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-primary px-8 py-4 font-heading text-xl text-black transition-transform hover:scale-105"
          >
            <WhatsAppIcon className="h-6 w-6" />
            PRENOTA IL TEST
          </a>
        </div>

        <div className="mt-8 flex justify-center">
          <WhatsAppButton />
        </div>
      </div>
    </section>
  )
}
