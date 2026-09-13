import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { WhyDifferent } from "@/components/why-different"
import { Values } from "@/components/values"
import { Method } from "@/components/method"
import { ForWho } from "@/components/for-who"
import { Training } from "@/components/training"
import { ImageCarousel } from "@/components/image-carousel"
import { EntryTest } from "@/components/entry-test"
import { Reviews } from "@/components/reviews"
import { Team } from "@/components/team"
import { Faq } from "@/components/faq"
import { Map } from "@/components/map"
import { CallToAction } from "@/components/call-to-action"
import { Contact } from "@/components/contact"

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen">
        <Hero />
        <WhyDifferent />
        <Values />
        <Method />
        <ForWho />
        <Training />
        <ImageCarousel />
        <EntryTest />
        <Reviews />
        <Team />
        <Faq />
        <Map />
        <CallToAction />
      </main>
      <Contact />
    </>
  )
}
