import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Values } from "@/components/values"
import { Objective } from "@/components/objective"
import { Method } from "@/components/method"
import { Map } from "@/components/map"
import { Contact } from "@/components/contact"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <About />
      <Values />
      <Objective />
      <Method />
      <Map />
      <Contact />
    </main>
  )
}
