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
            <div className="w-60 h-60 md:w-70 md:h-70 mx-auto mb-4 relative">
              <Image src="/cropped-favicon-ftc-270x270.png" alt="FTC Logo" fill className="object-contain" />
            </div>
          </div>
        </div>
      </div>

      {/* Hero text */}
      <div className="bg-black text-white py-12 md:py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
          <span className="block">NEL QUARTIERE ADRIANO NASCE </span>
          </h2>
          <h2 className="text-4xl md:text-7xl font-bold mb-4">
            <span className="text-primary">FTC</span>
          </h2>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-primary">LA PRIMA BOUTIQUE</span>
          </h2>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
          <span className="block">CHE MODELLA IL TUO CORPO IN MODO LIBERO.</span>
          </h2>
        </div>
      </div>

      <ImageCarousel />
    </section>
  )
}
