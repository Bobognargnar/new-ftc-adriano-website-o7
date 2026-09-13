import Image from "next/image"
import Link from "next/link"
import { BookTestButton } from "./cta-buttons"
import { site } from "@/lib/site"

const links = [
  { href: "#metodo-ftc", label: "Metodo" },
  { href: "#per-chi-e-ftc", label: "Per chi è" },
  { href: "#come-ci-si-allena", label: "Allenamento" },
  { href: "#faq", label: "FAQ" },
  { href: "#dove-siamo", label: "Dove siamo" },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8 md:h-20 lg:px-12">
        <Link href="#top" className="flex shrink-0 items-center gap-3" aria-label={`${site.name} – home`}>
          <Image
            src={site.logo}
            alt={`Logo ${site.name}`}
            width={80}
            height={80}
            className="h-9 w-9 object-contain md:h-11 md:w-11"
            priority
          />
          <span className="font-heading text-lg leading-none tracking-wide md:text-xl">FTC ADRIANO</span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navigazione principale">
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
