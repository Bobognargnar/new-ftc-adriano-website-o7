"use client"

import Image from "next/image"
import useEmblaCarousel from "embla-carousel-react"
import { useCallback, useEffect, useState } from "react"

/*
  Foto tutte verticali, con proporzioni diverse (da 0.46 a 0.83). La cornice è
  2:3 su ogni schermo e ogni foto ha il suo punto di messa a fuoco
  (object-position), scelto perché la persona resti sempre intera nel ritaglio.
  Se si aggiunge una foto, controllarne il ritaglio sia da computer sia da telefono.
*/
const slides = [
  {
    src: "/allenamento/goblet-squat.jpg",
    alt: "Goblet squat con kettlebell nella sala di FTC Adriano",
    focus: "50% 60%",
  },
  {
    src: "/allenamento/front-squat.jpg",
    alt: "Front squat con bilanciere al rack",
    focus: "60% 50%",
  },
  {
    src: "/allenamento/rematore-seduto.jpg",
    alt: "Rematore da seduta al cavo, seguito in sala",
    focus: "50% 65%",
  },
  {
    src: "/allenamento/verticale.jpg",
    alt: "Verticale al muro durante un allenamento",
    focus: "50% 62%",
  },
  {
    src: "/allenamento/rematore-seduto-laterale.jpg",
    alt: "Rematore da seduta al cavo, vista laterale",
    focus: "50% 60%",
  },
  {
    src: "/allenamento/trainer-in-sala.jpg",
    alt: "Trainer FTC al lavoro in sala",
    focus: "50% 65%",
  },
]

const AUTOPLAY_MS = 5000

export function TrainingCarousel({ className = "" }: { className?: string }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true })
  const [selected, setSelected] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (!emblaApi) return
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap())
    onSelect()
    emblaApi.on("select", onSelect)
    // Dopo uno swipe l'utente sta guardando: niente più avanzamento automatico.
    emblaApi.on("pointerDown", () => setPaused(true))
    return () => {
      emblaApi.off("select", onSelect)
    }
  }, [emblaApi])

  // Avanzamento automatico, ma non per chi ha chiesto meno animazioni.
  useEffect(() => {
    if (!emblaApi || paused) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = window.setInterval(() => emblaApi.scrollNext(), AUTOPLAY_MS)
    return () => window.clearInterval(id)
  }, [emblaApi, paused])

  const goTo = useCallback(
    (index: number) => {
      setPaused(true)
      emblaApi?.scrollTo(index)
    },
    [emblaApi],
  )
  const step = useCallback(
    (dir: 1 | -1) => {
      setPaused(true)
      if (dir === 1) emblaApi?.scrollNext()
      else emblaApi?.scrollPrev()
    },
    [emblaApi],
  )

  return (
    <figure
      className={className}
      aria-roledescription="carosello"
      aria-label="Foto di allenamento in sala"
      onMouseEnter={() => setPaused(true)}
      onFocus={() => setPaused(true)}
    >
      <div className="relative">
        <div ref={emblaRef} className="overflow-hidden">
          <div className="flex">
            {slides.map((slide, i) => (
              <div
                key={slide.src}
                className="relative aspect-[2/3] min-w-0 shrink-0 grow-0 basis-full"
                role="group"
                aria-roledescription="foto"
                aria-label={`${i + 1} di ${slides.length}`}
              >
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  sizes="(max-width: 1024px) 28rem, 45vw"
                  className="object-cover"
                  style={{ objectPosition: slide.focus }}
                />
              </div>
            ))}
          </div>
        </div>
        <span className="pointer-events-none absolute inset-0 border border-white/10" />
      </div>

      <div className="mt-4 flex items-center justify-between gap-4">
        <div className="flex gap-2">
          {slides.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Mostra foto ${i + 1}`}
              aria-current={i === selected}
              className={`h-[3px] w-6 transition-colors ${i === selected ? "bg-primary" : "bg-white/25 hover:bg-white/50"}`}
            />
          ))}
        </div>
        <div className="flex gap-2">
          {([-1, 1] as const).map((dir) => (
            <button
              key={dir}
              type="button"
              onClick={() => step(dir)}
              aria-label={dir === 1 ? "Foto successiva" : "Foto precedente"}
              className="grid h-10 w-10 place-items-center border border-white/25 text-white/70 transition-colors hover:border-primary hover:text-primary"
            >
              <span aria-hidden="true">{dir === 1 ? "→" : "←"}</span>
            </button>
          ))}
        </div>
      </div>
    </figure>
  )
}
