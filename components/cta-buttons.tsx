import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { site, whatsappTestLink } from "@/lib/site"

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  )
}

/** Dicitura unica della CTA principale, come da brief: non introdurre varianti. */
export const bookTestLabel = `Prenota il test di ingresso – ${site.entryTestPrice} €`

/** Rettangoli netti, nessun raggio: è la regola del nuovo look. */
const base =
  "group inline-flex items-center justify-center gap-2.5 px-7 py-4 text-[13px] font-semibold uppercase tracking-[0.16em] transition-colors duration-200"

export function BookTestButton({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  return (
    <Link
      href="#test-di-ingresso"
      className={`${base} bg-primary text-black hover:bg-white ${compact ? "px-4 py-2.5 text-[11px] tracking-[0.12em]" : ""} ${className}`}
    >
      {compact ? (
        // Su smartphone lo spazio accanto al logo non basta per la dicitura intera.
        <>
          <span className="sm:hidden">Prenota il test – {site.entryTestPrice} €</span>
          <span className="hidden sm:inline">{bookTestLabel}</span>
        </>
      ) : (
        <>
          {bookTestLabel}
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
        </>
      )}
    </Link>
  )
}

export function WhatsAppButton({ className = "", onDark = true }: { className?: string; onDark?: boolean }) {
  const skin = onDark
    ? "border border-white/25 text-white hover:border-primary hover:text-primary"
    : "border border-black/30 text-black hover:border-black hover:bg-black hover:text-primary"

  return (
    <a href={whatsappTestLink} target="_blank" rel="noopener noreferrer" className={`${base} ${skin} ${className}`}>
      <WhatsAppIcon className="h-[18px] w-[18px]" />
      Contattaci su WhatsApp
    </a>
  )
}

export function CtaPair({ className = "", onDark = true }: { className?: string; onDark?: boolean }) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row ${className}`}>
      <BookTestButton />
      <WhatsAppButton onDark={onDark} />
    </div>
  )
}

export { WhatsAppIcon }
