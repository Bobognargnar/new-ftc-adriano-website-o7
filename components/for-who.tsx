import { Section } from "./section"

const profiles = [
  { n: "A", title: "Stai ricominciando", text: "Non ti alleni da tempo e vuoi ripartire con un percorso strutturato." },
  { n: "B", title: "Vuoi allenarti meglio", text: "Ti alleni già ma vuoi una programmazione più precisa e una progressione sensata." },
  {
    n: "C",
    title: "Vuoi migliorare la tua condizione fisica",
    text: "Forza, composizione corporea, capacità cardiovascolare, mobilità e condizionamento vengono integrati nel percorso.",
  },
  {
    n: "D",
    title: "Hai necessità individuali da considerare",
    text: "Età, esperienza, capacità e limitazioni compatibili con l'allenamento vengono considerate nella costruzione del workout.",
  },
]

export function ForWho() {
  return (
    <Section
      id="per-chi-e-ftc"
      index="03"
      eyebrow="Per chi è FTC"
      title="FTC può essere adatto a te se…"
      tone="shade"
    >
      <div className="grid border-t border-white/10 md:grid-cols-2">
        {profiles.map((profile) => (
          <article
            key={profile.title}
            className="border-b border-white/10 py-8 transition-colors hover:bg-white/[0.03] md:px-8 md:py-10 md:first:border-l-0 md:even:border-l md:even:border-l-white/10"
          >
            <span className="font-heading text-sm tracking-[0.3em] text-primary">{profile.n}</span>
            <h3 className="mt-3 font-heading text-2xl leading-tight uppercase lg:text-[1.7rem]">{profile.title}</h3>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-white/65">{profile.text}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}
