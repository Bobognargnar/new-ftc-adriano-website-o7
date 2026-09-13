"use client"

import { useState, useEffect } from "react"
import Image from "next/image"

const images = [
  { src: "/new_4.jpg", alt: "Area pesi di FTC Adriano" },
  { src: "/new_9.jpg", alt: "Sessione di allenamento assistito da FTC Adriano" },
  { src: "/new_13.jpg", alt: "Attrezzatura per il functional training di FTC Adriano" },
  { src: "/training.jpg", alt: "Allenamento in corso nella sala di FTC Adriano" },
]

export function ImageCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section aria-label="Immagini del centro" className="relative">
      <div className="relative h-[340px] overflow-hidden bg-black md:h-[70svh]">
        {images.map((image, index) => (
          <div
            key={image.src}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
        ))}

        {/* Indicatore a linee: coerente con il resto del layout. */}
        <div className="absolute bottom-6 left-5 flex gap-2 sm:left-8 lg:left-12">
          {images.map((image, index) => (
            <span
              key={image.src}
              className={`h-px w-10 transition-colors duration-500 ${index === currentIndex ? "bg-primary" : "bg-white/30"}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
