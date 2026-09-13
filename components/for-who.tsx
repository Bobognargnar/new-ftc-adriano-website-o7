import { Section, Body } from "./section"

const profiles = [
  {
    title: "Stai ricominciando",
    text: "Non ti alleni da tempo e vuoi ripartire con un percorso strutturato.",
  },
  {
    title: "Vuoi allenarti meglio",
    text: "Ti alleni già ma vuoi una programmazione più precisa e una progressione sensata.",
  },
  {
    title: "Vuoi migliorare la tua condizione fisica",
    text: "Forza, composizione corporea, capacità cardiovascolare, mobilità e condizionamento vengono integrati nel percorso.",
  },
  {
    title: "Hai necessità individuali da considerare",
    text: "Età, esperienza, capacità e limitazioni compatibili con l'allenamento vengono considerate nella costruzione del workout.",
  },
]

export function ForWho() {
  return (
    <Section id="per-chi-e-ftc" title="FTC PUÒ ESSERE ADATTO A TE SE…">
      <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
        {profiles.map((profile) => (
          <div key={profile.title} className="border-l-4 border-primary bg-white/5 p-6">
            <h3 className="mb-2 font-heading text-2xl text-primary">{profile.title}</h3>
            <Body className="text-white/90">{profile.text}</Body>
          </div>
        ))}
      </div>
    </Section>
  )
}
