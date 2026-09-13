import { Section, Body } from "./section"

// ⚠️ DA COMPLETARE: nomi, ruoli e descrizioni reali del team.
// Obiettivo concordato: meno elenco di qualifiche, più spiegazione di ruolo,
// competenze e modo di lavorare. Lasciare l'array vuoto finché non arrivano
// i testi definitivi: la sezione non viene renderizzata.
type Member = { name: string; role: string; text: string; photo?: string }

const team: Member[] = []

export function Team() {
  if (team.length === 0) return null

  return (
    <Section id="team" title="CHI TI SEGUE">
      <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
        {team.map((member) => (
          <div key={member.name} className="rounded-lg border border-primary/40 p-6">
            <h3 className="font-heading text-2xl text-primary">{member.name}</h3>
            <p className="mb-3 text-sm tracking-widest text-white/60" style={{ fontFamily: "Helvetica, Arial, sans-serif" }}>
              {member.role}
            </p>
            <Body className="text-white/90">{member.text}</Body>
          </div>
        ))}
      </div>
    </Section>
  )
}
