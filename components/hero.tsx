import Image from "next/image"
import { ImageCarousel } from "./image-carousel"
import { CtaPair } from "./cta-buttons"
import { site } from "@/lib/site"

export function Hero() {
  return (
    <section className="relative">
      {/* Yellow top bar */}
      <div className="h-2 bg-primary" />

      {/* Hero image */}
      <div className="relative h-[200px] bg-black md:h-[400px]">
        <Image
          src="/new_1.jpg"
          alt="Sala di allenamento di FTC Adriano, palestra boutique nel Quartiere Adriano a Milano"
          fill
          className="object-cover opacity-80"
          priority
        />
      </div>

      {/* Hero text */}
      <div className="bg-black px-4 py-12 text-white md:py-16">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 flex justify-center">
            <Image
              src="/cropped-favicon-ftc-270x270.png"
              alt="Logo FTC Adriano"
              width={192}
              height={192}
              className="h-40 w-40 object-contain md:h-56 md:w-56"
              priority
            />
          </div>

          <h1 className="font-heading text-3xl leading-tight md:text-5xl">
            <span className="block text-primary">FTC ADRIANO</span>
            <span className="block">LA PALESTRA BOUTIQUE DOVE L&rsquo;ALLENAMENTO È COSTRUITO SU DI TE</span>
          </h1>

          <p
            className="mx-auto mt-6 max-w-3xl text-base leading-relaxed md:text-lg"
            style={{ fontFamily: "Helvetica, Arial, sans-serif" }}
          >
            Valutazione iniziale, programmazione individuale e allenamento assistito in un ambiente a capienza
            controllata. <strong className="text-primary">Massimo {site.maxCapacity} persone.</strong>
          </p>
          <p
            className="mx-auto mt-4 max-w-3xl text-base leading-relaxed md:text-lg"
            style={{ fontFamily: "Helvetica, Arial, sans-serif" }}
          >
            Functional Training, forza, condizionamento e mobilità integrati in un percorso costruito sulla persona.
          </p>
          <p className="mt-4 font-heading text-xl text-primary md:text-2xl">{site.district} – {site.city}</p>

          <CtaPair className="mt-10" />
        </div>
      </div>

      <ImageCarousel />
    </section>
  )
}
