import Image from "next/image"
import Link from "next/link"
import { site } from "@/lib/site"

const nav = [
  { href: "/#metodo-ftc", label: "Metodo" },
  { href: "/#per-chi-e-ftc", label: "Per chi è FTC" },
  { href: "/#come-puoi-allenarti", label: "Allenamento" },
  { href: "/#assistenza-e-autonomia", label: "Assistenza" },
  { href: "/#test-di-ingresso", label: "Test di ingresso" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#dove-siamo", label: "Dove siamo" },
]

export function Contact() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/10 bg-black px-5 py-12 sm:px-8 md:py-14 lg:px-12">
      <div className="mx-auto w-full max-w-site">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr] md:gap-16">
          <div>
            <Image
              src={site.logoFull.src}
              alt={`Logo ${site.name} Milano – Training Club`}
              width={site.logoFull.width}
              height={site.logoFull.height}
              sizes="220px"
              className="h-auto w-48 md:w-56"
            />
            <address className="mt-5 text-[15px] leading-relaxed text-white/60 not-italic">
              {site.addressLine}
              <br />
              <a href={site.phoneHref} className="transition-colors hover:text-primary">
                {site.phoneDisplay}
              </a>
              {" · "}
              <a href={`mailto:${site.email}`} className="transition-colors hover:text-primary">
                {site.email}
              </a>
            </address>
          </div>

          <nav aria-label="Navigazione a piè di pagina" className="grid grid-cols-2 gap-x-6 gap-y-3 self-start">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[12px] font-semibold tracking-[0.16em] text-white/55 uppercase transition-colors hover:text-primary"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-[12px] tracking-[0.1em] text-white/40 uppercase sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p>FTC {year} — Adriano</p>
            <p>P.IVA {site.legal.vatNumber}</p>
            <Link href="/privacy" className="transition-colors hover:text-primary">
              Privacy Policy
            </Link>
          </div>
          <p>{site.district}, {site.city}</p>
        </div>
      </div>
    </footer>
  )
}
