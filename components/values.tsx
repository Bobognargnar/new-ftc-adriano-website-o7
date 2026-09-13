import Image from "next/image"
import React from "react"

export function Values() {
  const values = [
    {
      svg: "/forza.svg",
      alt: "Icona Forza",
      title: "FORZA",
    },
    {
      svg: "/tenacia.svg",
      alt: "Icona Tenacia",
      title: "TENACIA",
    },
    {
      svg: "/costanza.svg",
      alt: "Icona Costanza",
      title: "COSTANZA",
    },
  ]

  return (
    <section className="bg-primary py-8 md:py-16 px-2 md:px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-row items-center justify-center gap-0">
          {values.map((value, index) => (
            <React.Fragment key={index}>
              <div className="flex flex-col items-center px-2 md:px-8 lg:px-12">
                <Image
                  src={value.svg || "/placeholder.svg"}
                  alt={value.alt}
                  width={300}
                  height={300}
                  className="w-16 md:w-full md:max-w-xs"
                />
                <h3 className="text-black font-heading text-lg md:text-4xl mt-2 md:mt-6">{value.title}</h3>
              </div>
              {index < values.length - 1 && <div className="w-[2px] h-20 md:w-1 md:h-64 bg-black" />}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  )
}
