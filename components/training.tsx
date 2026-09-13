import { Section, Body } from "./section"
import { site } from "@/lib/site"

const pillars = [
  { title: "Forza", text: "Lavoro strutturato su carichi e schemi motori fondamentali." },
  { title: "Condizionamento", text: "Capacità cardiovascolare e resistenza allo sforzo, dosate sulla persona." },
  { title: "Mobilità e controllo", text: "Qualità del movimento, stabilità articolare e controllo del corpo." },
  { title: "Functional Training", text: "Movimenti utili nella vita reale, non circuiti fini a sé stessi." },
]

export function Training() {
  return (
    <Section id="come-ci-si-allena" title="COME CI SI ALLENA DA FTC">
      <div className="mx-auto max-w-3xl space-y-5">
        <Body>
          La programmazione FTC può integrare forza, condizionamento, mobilità e Functional Training, ma sempre in
          funzione della persona e dell&rsquo;obiettivo. Functional Training non significa automaticamente circuiti,
          burpees o kettlebell.
        </Body>
        <Body>
          <strong className="text-primary">La supervisione.</strong> Durante le fasce assistite supervisiono la sala,
          controllo l&rsquo;esecuzione degli esercizi e intervengo quando necessario. L&rsquo;obiettivo è rendere il
          cliente progressivamente autonomo nella gestione del proprio allenamento, mantenendo comunque una
          supervisione professionale. Non è Personal Training 1:1 permanente, ma non è nemmeno una palestra dove vieni
          lasciato solo.
        </Body>
        <Body>
          <strong className="text-primary">L&rsquo;ambiente.</strong> Si lavora in fasce assistite a capienza
          controllata, con un massimo di {site.maxCapacity} persone e prenotazione obbligatoria.
        </Body>
      </div>

      <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {pillars.map((pillar) => (
          <div key={pillar.title} className="rounded-lg border border-primary/40 p-5 text-center">
            <h3 className="mb-2 font-heading text-xl text-primary">{pillar.title}</h3>
            <Body className="text-sm text-white/80 md:text-base">{pillar.text}</Body>
          </div>
        ))}
      </div>

      <p className="mx-auto mt-12 max-w-3xl text-center font-heading text-2xl leading-tight text-primary md:text-4xl">
        NON SCEGLI UN CORSO. COSTRUISCO IL TIPO DI ALLENAMENTO CHE SERVE A TE.
      </p>
    </Section>
  )
}
