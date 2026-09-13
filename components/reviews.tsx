import { Section, Body } from "./section"

// ⚠️ DA COMPLETARE: sostituire con le recensioni REALI (Google / Facebook).
// Privilegiare quelle che parlano di attenzione individuale, programmazione,
// ambiente piccolo, competenza e differenza rispetto alle grandi palestre.
// Non pubblicare testi inventati: finché non arrivano gli originali, questa
// sezione resta vuota e non viene renderizzata.
type Review = { text: string; author: string; source?: string }

const reviews: Review[] = []

export function Reviews() {
  if (reviews.length === 0) return null

  return (
    <Section id="recensioni" title="PERCHÉ CHI SI ALLENA DA FTC RIMANE">
      <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
        {reviews.map((review) => (
          <figure key={review.author} className="rounded-lg border border-primary/40 p-6">
            <Body className="text-white/90">&ldquo;{review.text}&rdquo;</Body>
            <figcaption className="mt-4 font-heading text-lg text-primary">
              {review.author}
              {review.source && <span className="ml-2 text-sm text-white/60">{review.source}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  )
}
