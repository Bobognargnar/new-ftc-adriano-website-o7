import Image from "next/image"
import { ImageCarousel } from "./image-carousel"

export function Hero() {
  return (
    <section className="relative">
      {/* Yellow top bar */}
      <div className="h-2 bg-primary" />

      {/* Hero image */}
      <div className="relative h-[200px] md:h-[400px] bg-black">
        <Image src="/new_1.jpg" alt="FTC Training Center" fill className="object-cover opacity-80" priority />
      </div>

      {/* Hero text */}
      <div className="bg-black text-white py-12 md:py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-4xl font-bold mb-4">
            <span className="block">NEL QUARTIERE ADRIANO</span>
          </h2>
          <div className="flex justify-center mb-4">
            <Image
              src="/cropped-favicon-ftc-270x270.png"
              alt="FTC Logo"
              width={192}
              height={192}
              className="w-48 h-48 md:w-64 md:h-64 object-contain"
            />
          </div>
          <h2 className="text-2xl md:text-4xl font-bold mb-4">
            <span className="text-primary">LA PRIMA PALESTRA BOUTIQUE</span>
          </h2>
          <h2 className="text-2xl md:text-4xl font-bold mb-4">
            <span className="block">CHE MODELLA IL TUO CORPO IN MODO LIBERO.</span>
          </h2>
        </div>
      </div>

      <ImageCarousel />
    </section>
  )
}
