"use client"

import { useState, useEffect } from "react"
import Image from "next/image"

const images = [
  { src: "/DSC_6330.jpg", alt: "Personal training session at FTC" },
  { src: "/DSC_6378.jpg", alt: "Strength training at FTC" },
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
    <div className="relative h-[300px] md:h-[400px] bg-black border-t-4 border-b-4 border-primary overflow-hidden">
      {images.map((image, index) => (
        <div
          key={image.src}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image src={image.src || "/placeholder.svg"} alt={image.alt} fill className="object-cover" />
        </div>
      ))}
    </div>
  )
}
