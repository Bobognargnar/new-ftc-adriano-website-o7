import { Section } from "./section"

// ⚠️ DA COMPLETARE: nomi, ruoli e descrizioni reali del team.
// Obiettivo concordato: meno elenco di qualifiche, più spiegazione di ruolo,
// competenze e modo di lavorare. Lasciare l'array vuoto finché non arrivano
// i testi definitivi: la sezione non viene renderizzata.
type Member = { name: string; role: string; text: string; photo?: string }

const team: Member[] = []

export function Team() {
  if (team.length === 0) return null

  return (
    <Section id="team" index="07" eyebrow="Team" title="Chi ti segue" tone="shade">
      <div className="grid border-t border-white/10 md:grid-cols-2">
        {team.map((member) => (
          <article
            key={member.name}
            className="border-b border-white/10 py-8 md:px-8 md:py-10 md:even:border-l md:even:border-l-white/10"
          >
            <h3 className="font-heading text-2xl uppercase">{member.name}</h3>
            <p className="mt-2 text-[11px] font-semibold tracking-[0.24em] text-primary uppercase">{member.role}</p>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-white/65">{member.text}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}
