import Image from "next/image"
import { Phone, Mail } from 'lucide-react'

export function Method() {
  return (
    <section className="bg-black text-white py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="font-heading text-4xl md:text-5xl">
            <span className="text-primary">COME SI</span>{" "}
            <span className="text-white">PARTE</span>
          </h2>
        </div>

        {/* White text */}
        <p className="text-sm md:text-base leading-relaxed text-center mb-8 max-w-4xl mx-auto">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>

        {/* WhatsApp contact box */}
        <div className="bg-primary rounded-2xl p-6 mb-8 max-w-md mx-auto text-center">
          <a
            href="https://wa.me/393519794326"
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <p className="text-black font-heading text-2xl mb-2">CONTATTACI SU WHATSAPP</p>
            <p className="text-black font-semibold text-lg">+39 351 979 4326</p>
          </a>
        </div>

        {/* Phone and Email */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          <a
            href="tel:+393519794326"
            className="flex items-center gap-3 hover:text-primary transition-colors"
          >
            <Phone className="w-5 h-5" />
            <span className="font-semibold">+39 351 979 4326</span>
          </a>
          <a
            href="mailto:adrianoftc@gmail.com"
            className="flex items-center gap-3 hover:text-primary transition-colors"
          >
            <Mail className="w-5 h-5" />
            <span className="font-semibold">adrianoftc@gmail.com</span>
          </a>
        </div>
      </div>
      <div className="h-2 bg-primary mt-16" />
    </section>
  )
}
