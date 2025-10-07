import Image from "next/image"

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
            <div className="w-32 h-32 md:w-40 md:h-40 mx-auto mb-4 relative">
              <Image src="/ftc-logo-circular-badge-with-yellow-and-black.jpg" alt="FTC Logo" fill className="object-contain" />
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

      {/* Feature image */}
      <div className="relative h-[300px] md:h-[400px] bg-black border-t-4 border-b-4 border-primary">
        <Image src="/person-doing-functional-training-exercise-in-moder.jpg" alt="Training in action" fill className="object-cover" />
      </div>
    </section>
  )
}
