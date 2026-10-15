import { Section } from "./section"

// Sito istituzionale ampio, marketing segmentato: qui compaiono tutti i target.
// Teen: niente messaggi estetici aggressivi. Over 60: niente linguaggio medicalizzante.
const profiles = [
  {
    segment: "Teen 14–17",
    title: "Costruisci le basi",
    text: "Tecnica, forza di base, coordinazione e preparazione fisica generale. Prima si impara a muoversi e ad allenarsi bene, poi si pensa a carichi e risultati.",
  },
  {
    segment: "Giovani 18–30",
    title: "Costruisci forza e performance",
    text: "Forza, ipertrofia, tecnica e conditioning. Non solo functional: un percorso serio anche per chi cerca forza, massa muscolare e qualità tecnica.",
  },
  {
    segment: "Adulti 30–59",
    title: "Migliora corpo e capacità fisiche",
    text: "Ricomposizione corporea, forza, fitness e performance, con una programmazione costruita su livello, obiettivi, tempo disponibile e risposta reale all'allenamento.",
  },
  {
    segment: "Over 60",
    title: "Più forza per vivere meglio",
    text: "Forza, equilibrio, mobilità e autonomia. Il programma viene adattato alle tue capacità, con lo stesso metodo e la stessa cura.",
  },
  {
    segment: "Ritorno ed esigenze individuali",
    title: "Riparti con un percorso adattato",
    text: "Dopo uno stop, una perdita di condizione, limitazioni stabilizzate o un intervento. FTC non fa diagnosi: costruisce un allenamento coerente con le indicazioni disponibili e con la tua risposta.",
  },
]

export function ForWho() {
  return (
    <Section
      id="per-chi-e-ftc"
      index="03"
      eyebrow="Per chi è FTC"
      title="Dai 14 anni agli over 60"
      lead="Età e obiettivi cambiano, il metodo resta lo stesso: valutare, insegnare, programmare e far progredire."
      tone="shade"
    >
      <ul className="border-t border-white/10">
        {profiles.map((profile) => (
          <li
            key={profile.segment}
            className="grid gap-x-8 gap-y-2 border-b border-white/10 py-5 md:grid-cols-[11rem_minmax(0,18rem)_1fr] md:items-baseline md:py-8"
          >
            <span className="text-[11px] font-semibold tracking-[0.24em] text-primary uppercase">{profile.segment}</span>
            <h3 className="font-heading text-2xl leading-tight uppercase md:text-[1.6rem]">{profile.title}</h3>
            <p className="max-w-2xl text-base leading-relaxed text-white/65">{profile.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
