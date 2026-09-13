import type React from "react"

/** Sezione scura standard, con i bordi gialli usati in tutto il sito. */
export function Section({
  id,
  title,
  eyebrow,
  children,
  className = "",
}: {
  id?: string
  title?: string
  eyebrow?: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <section id={id} className={`scroll-mt-8 border-t-2 border-b-2 border-primary bg-black px-4 py-16 text-white ${className}`}>
      <div className="mx-auto max-w-6xl">
        {eyebrow && (
          <p className="mb-2 text-center text-sm font-bold tracking-widest text-white/60" style={{ fontFamily: "Helvetica, Arial, sans-serif" }}>
            {eyebrow}
          </p>
        )}
        {title && <h2 className="mb-8 text-center font-heading text-4xl text-primary md:text-5xl">{title}</h2>}
        {children}
      </div>
    </section>
  )
}

/** Paragrafo di testo corrente, con il font già usato nel sito. */
export function Body({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`text-base leading-relaxed md:text-lg ${className}`} style={{ fontFamily: "Helvetica, Arial, sans-serif" }}>
      {children}
    </p>
  )
}
