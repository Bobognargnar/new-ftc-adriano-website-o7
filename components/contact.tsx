import { Phone, Mail, MapPin } from "lucide-react"
import { site } from "@/lib/site"

export function Contact() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-primary px-4 py-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center justify-center gap-4 md:flex-row md:gap-12">
          <a href={site.phoneHref} className="flex items-center gap-3 text-black transition-opacity hover:opacity-80">
            <Phone className="h-5 w-5" aria-hidden="true" />
            <span className="font-semibold">{site.phoneDisplay}</span>
          </a>
          <a href={`mailto:${site.email}`} className="flex items-center gap-3 text-black transition-opacity hover:opacity-80">
            <Mail className="h-5 w-5" aria-hidden="true" />
            <span className="font-semibold">{site.email}</span>
          </a>
        </div>

        <address className="mt-4 flex items-center justify-center gap-2 text-center text-sm not-italic text-black">
          <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{site.addressLine}</span>
        </address>

        <div className="mt-6 text-center text-sm text-black">
          <p>FTC {year} - Adriano</p>
        </div>
      </div>
    </footer>
  )
}
