import type React from "react"

type Tone = "black" | "shade" | "accent"

const toneClass: Record<Tone, string> = {
  black: "bg-black text-white",
  shade: "bg-[#0b0b0b] text-white",
  accent: "bg-primary text-black",
}

/**
 * Guscio di sezione del nuovo layout: linee sottili, angoli vivi, molta aria.
 * L'intestazione è allineata a sinistra (impaginazione editoriale) con
 * numero di sezione + occhiello, poi il titolo display.
 */
export function Section({
  id,
  index,
  eyebrow,
  title,
  lead,
  tone = "black",
  align = "left",
  children,
  className = "",
}: {
  id?: string
  index?: string
  eyebrow?: string
  title?: React.ReactNode
  lead?: React.ReactNode
  tone?: Tone
  align?: "left" | "center"
  children?: React.ReactNode
  className?: string
}) {
  const muted = tone === "accent" ? "text-black/60" : "text-white/45"
  const leadColor = tone === "accent" ? "text-black/75" : "text-white/65"
  const rule = tone === "accent" ? "border-black/15" : "border-white/10"
  const centered = align === "center"

  return (
    <section
      id={id}
      className={`scroll-mt-20 px-5 py-14 sm:px-8 md:py-28 lg:px-12 ${toneClass[tone]} ${className}`}
    >
      <div className="mx-auto w-full max-w-site">
        {(eyebrow || title || lead) && (
          <header className={`border-t ${rule} pt-6 md:pt-7 ${centered ? "text-center" : ""}`}>
            {(index || eyebrow) && (
              <div
                className={`flex items-center gap-3 text-[11px] font-semibold tracking-[0.28em] uppercase ${
                  centered ? "justify-center" : ""
                }`}
              >
                {index && <span className={tone === "accent" ? "text-black" : "text-primary"}>{index}</span>}
                {index && eyebrow && <span className={`h-px w-8 ${tone === "accent" ? "bg-black/30" : "bg-primary/50"}`} />}
                {eyebrow && <span className={muted}>{eyebrow}</span>}
              </div>
            )}

            {title && (
              <h2 className="mt-5 max-w-4xl font-heading text-[2.15rem] leading-[0.95] uppercase sm:text-5xl lg:text-6xl">
                {title}
              </h2>
            )}

            {lead && (
              <p className={`mt-5 max-w-2xl text-base leading-relaxed sm:text-lg ${leadColor} ${centered ? "mx-auto" : ""}`}>
                {lead}
              </p>
            )}
          </header>
        )}

        {children && <div className={eyebrow || title || lead ? "mt-8 md:mt-16" : ""}>{children}</div>}
      </div>
    </section>
  )
}

/** Testo corrente: stack tipografico ora definito una volta sola in globals.css. */
export function Body({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`text-base leading-relaxed text-white/65 sm:text-lg ${className}`}>{children}</p>
}

/** Occhiello autonomo, per i blocchi che non usano l'intestazione di Section. */
export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`text-[11px] font-semibold tracking-[0.28em] text-primary uppercase ${className}`}>{children}</p>
  )
}
