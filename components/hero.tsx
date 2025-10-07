import Image from "next/image"
import { ImageCarousel } from "./image-carousel"

export function Hero() {
  return (
    <section className="relative">
      {/* Yellow top bar */}
      <div className="h-2 bg-primary" />

      {/* Hero image */}
      <div className="relative h-[400px] md:h-[500px] bg-black">
        <Image
          src="/fitness-training-center-gym-interior-with-people-t.jpg"
          alt="FTC Training Center"
          fill
          className="object-cover opacity-80"
          priority
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="w-40 h-40 md:w-52 md:h-52 mx-auto mb-4 relative">
              <Image src="/cropped-favicon-ftc-270x270.png" alt="FTC Logo" fill className="object-contain" />
            </div>
          </div>
        </div>
      </div>

      {/* Hero text */}
      <div className="bg-black text-white py-12 md:py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
            <span className="block">NEL QUARTIERE ADRIANO NASCE </span>
            <span className="text-primary">FTC,</span>
          </h1>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-primary">LA PRIMA BOUTIQUE</span>
          </h2>
          <p className="text-2xl md:text-4xl font-bold">CHE MODELLA IL TUO CORPO IN MODO LIBERO.</p>
        </div>
      </div>

      <ImageCarousel />
    </section>
  )
}
