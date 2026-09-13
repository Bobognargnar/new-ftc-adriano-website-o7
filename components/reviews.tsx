import { Section } from "./section"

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
    <Section
      id="recensioni"
      index="06"
      eyebrow="Recensioni"
      title="Perché chi si allena da FTC rimane"
    >
      <div className="grid border-t border-white/10 md:grid-cols-2">
        {reviews.map((review) => (
          <figure
            key={review.author}
            className="border-b border-white/10 py-8 md:px-8 md:py-10 md:even:border-l md:even:border-l-white/10"
          >
            <blockquote className="text-lg leading-relaxed text-white/80">&ldquo;{review.text}&rdquo;</blockquote>
            <figcaption className="mt-5 flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] uppercase">
              <span className="h-px w-6 bg-primary" />
              <span className="text-primary">{review.author}</span>
              {review.source && <span className="text-white/35">{review.source}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  )
}
