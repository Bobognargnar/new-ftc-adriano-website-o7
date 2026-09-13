import { Phone, Mail } from "lucide-react"

export function Contact() {
  return (
    <section className="bg-primary py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
          <a
            href="tel:+393517814326"
            className="flex items-center gap-3 text-black hover:opacity-80 transition-opacity"
          >
            <Phone className="w-5 h-5" />
            <span className="font-semibold">+39 351 781 4326</span>
          </a>
          <a
            href="mailto:adrianoftc@gmail.com"
            className="flex items-center gap-3 text-black hover:opacity-80 transition-opacity"
          >
            <Mail className="w-5 h-5" />
            <span className="font-semibold">adrianoftc@gmail.com</span>
          </a>
        </div>
        <div className="text-center mt-6 text-black text-sm">
          <p>FTC {new Date().getFullYear()} - Adriano</p>
        </div>
      </div>
    </section>
  )
}
