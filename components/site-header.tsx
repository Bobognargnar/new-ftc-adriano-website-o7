import Image from "next/image"
import Link from "next/link"
import { BookTestButton } from "./cta-buttons"
import { site } from "@/lib/site"

const links = [
  { href: "#metodo-ftc", label: "Metodo" },
  { href: "#per-chi-e-ftc", label: "Per chi è" },
  { href: "#come-puoi-allenarti", label: "Allenamento" },
  { href: "#faq", label: "FAQ" },
  { href: "#dove-siamo", label: "Dove siamo" },
]

export function SiteHeader() {
  return (
    // Fondo nero pieno: il logo è su nero, un fondo traslucido ne mostrerebbe i bordi.
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black">
      <div className="mx-auto flex h-16 w-full max-w-[calc(var(--container-site)+6rem)] items-center justify-between gap-4 px-5 sm:px-8 md:h-20 lg:px-12">
        <Link href="#top" className="flex shrink-0 items-center" aria-label={`${site.name} – home`}>
          <Image
            src={site.logo.src}
            alt={`Logo ${site.name} Milano – Functional Training`}
            width={site.logo.width}
            height={site.logo.height}
            sizes="160px"
            className="h-10 w-auto md:h-14"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-6 xl:flex" aria-label="Navigazione principale">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[12px] font-semibold tracking-[0.16em] text-white/60 uppercase transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <BookTestButton compact className="shrink-0" />
      </div>
    </header>
  )
}
