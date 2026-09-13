import Image from "next/image"

const values = [
  { svg: "/forza.svg", title: "Forza" },
  { svg: "/tenacia.svg", title: "Tenacia" },
  { svg: "/costanza.svg", title: "Costanza" },
]

export function Values() {
  return (
    <section className="border-y border-white/10 bg-black px-5 py-14 sm:px-8 md:py-20 lg:px-12">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-3 divide-x divide-white/10">
        {values.map((value) => (
          <div key={value.title} className="flex flex-col items-center px-2 text-center sm:px-8">
            <Image
              src={value.svg}
              alt=""
              aria-hidden="true"
              width={300}
              height={180}
              className="icon-accent h-12 w-auto object-contain md:h-20"
            />
            <h3 className="mt-4 font-heading text-lg tracking-[0.18em] uppercase md:mt-7 md:text-3xl md:tracking-[0.24em]">
              {value.title}
            </h3>
          </div>
        ))}
      </div>
    </section>
  )
}
