import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Values } from "@/components/values"
import { Method } from "@/components/method"
import { Services } from "@/components/services"
import { CallToAction } from "@/components/call-to-action"
import { Map } from "@/components/map"
import { Contact } from "@/components/contact"
import { Objective } from "@/components/objective"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <About />
      <CallToAction />
      <Objective />
      <Values />
      <Method />
      <Services />
      <Map />
      <Contact />
    </main>
  )
}
