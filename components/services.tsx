import Image from "next/image"
import React from "react"

export function Services() {
  const services = [
    {
      image: "/plank.svg",
      alt: "Esercizio di plank per postura e controllo del core",
      title: "Postura e controllo del core",
    },
    {
      image: "/squat.svg",
      alt: "Squat: forza funzionale e resilienza articolare",
      title: "Forza funzionale e resilienza articolare",
    },
    {
      image: "/run.svg",
      alt: "Corsa: condizionamento guidato in sala",
      title: "Cross training e condizionamento guidato",
    },
  ]

  return (
    <section className="bg-primary py-8 md:py-16 px-2 md:px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-row items-start justify-center gap-0">
          {services.map((service, index) => (
            <React.Fragment key={index}>
              <div className="flex flex-col items-center px-3 md:px-8 lg:px-12 flex-1">
                <Image
                  src={service.image || "/placeholder.svg"}
                  alt={service.alt}
                  width={200}
                  height={200}
                  className="w-20 h-20 md:w-40 md:h-40"
                />
                <p 
                  className="text-black font-bold text-sm md:text-xl text-center mt-2 md:mt-4" 
                  style={{ fontFamily: 'Calibri, sans-serif' }}
                >
                  {service.title}
                </p>
              </div>
              {index < services.length - 1 && <div className="w-[2px] h-28 md:w-1 md:h-56 bg-black self-center" />}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  )
}

