import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Values } from "@/components/values"
import { Method } from "@/components/method"
import { CallToAction } from "@/components/call-to-action"
import { Map } from "@/components/map"
import { Contact } from "@/components/contact"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <About />
      <CallToAction />
      <Values />
      <Method />
      <Map />
      <Contact />
    </main>
  )
}
