import Image from "next/image"
import React from "react"

export function Values() {
  const values = [
    {
      svg: "/forza.svg",
      alt: "Forza",
      title: "FORZA",
    },
    {
      svg: "/tenacia.svg",
      alt: "Tenacia",
      title: "TENACIA",
    },
    {
      svg: "/costanza.svg",
      alt: "Costanza",
      title: "COSTANZA",
    },
  ]

  return (
    <section className="bg-primary py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-0">
          {values.map((value, index) => (
            <React.Fragment key={index}>
              <div className="flex flex-col items-center md:px-8 lg:px-12">
                <Image
                  src={value.svg || "/placeholder.svg"}
                  alt={value.alt}
                  width={300}
                  height={300}
                  className="w-full max-w-xs"
                />
                <h3 className="text-black font-heading text-4xl mt-6">{value.title}</h3>
              </div>
              {index < values.length - 1 && <div className="w-32 h-1 md:w-1 md:h-64 bg-black" />}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  )
}
