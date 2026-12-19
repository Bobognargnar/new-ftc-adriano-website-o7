import type React from "react"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Section } from "@/components/section"
import { Contact } from "@/components/contact"
import { site } from "@/lib/site"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Informativa sul trattamento dei dati personali del sito ${site.name}.`,
  alternates: { canonical: "/privacy" },
}

// Aggiornare a ogni modifica sostanziale del testo.
const lastUpdated = "10 dicembre 2026"

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-white/10 py-8 md:py-10">
      <h2 className="font-heading text-2xl uppercase sm:text-3xl">{title}</h2>
      <div className="mt-4 space-y-4 text-base leading-relaxed text-white/65 [&_a]:text-white [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:text-primary [&_strong]:text-white [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
        {children}
      </div>
    </section>
  )
}

export default function PrivacyPage() {
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black">
        <div className="mx-auto flex h-16 w-full max-w-[calc(var(--container-site)+6rem)] items-center justify-between gap-4 px-5 sm:px-8 md:h-20 lg:px-12">
          <Link href="/" className="flex shrink-0 items-center" aria-label={`${site.name} – home`}>
            <Image
              src={site.logo.src}
              alt={`Logo ${site.name} Milano – Functional Training`}
              width={site.logo.width}
              height={site.logo.height}
              sizes="160px"
              className="h-10 w-auto md:h-14"
              priority
            />
          </Link>
          <Link
            href="/"
            className="text-[12px] font-semibold tracking-[0.16em] text-white/60 uppercase transition-colors hover:text-primary"
          >
            ← Torna al sito
          </Link>
        </div>
      </header>

      <main className="min-h-screen">
        <Section
          eyebrow="Informativa ai sensi del Reg. UE 2016/679 (GDPR)"
          title="Privacy Policy"
          lead={`Come ${site.name} tratta i dati personali di chi visita questo sito. In breve: niente cookie, niente moduli, niente profilazione.`}
        >
          <div className="max-w-3xl">
            <Block title="Titolare del trattamento">
              <p>
                <strong>{site.legal.owner}</strong>, con sede legale in {site.street}, {site.postalCode} {site.city},
                P.IVA {site.legal.vatNumber}, che gestisce la palestra {site.name}.
              </p>
              <p>
                Per qualsiasi domanda sui tuoi dati scrivi a <a href={`mailto:${site.email}`}>{site.email}</a>.
              </p>
            </Block>

            <Block title="Quali dati trattiamo">
              <p>
                <strong>Dati di navigazione.</strong> Come ogni sito web, il server che ospita il sito registra
                automaticamente alcune informazioni tecniche a ogni visita (indirizzo IP, tipo di browser, pagina
                richiesta, data e ora). Servono solo a far funzionare il sito e a proteggerlo da abusi.
              </p>
              <p>
                <strong>Statistiche di visita.</strong> Usiamo Vercel Web Analytics per sapere quante persone visitano
                il sito e quali pagine guardano. Lo strumento non usa cookie, non ti segue su altri siti e ci mostra
                solo dati aggregati e anonimi: non possiamo risalire a chi sei.
              </p>
              <p>
                <strong>Dati che ci invii tu.</strong> Il sito non ha moduli di contatto. Se ci chiami, ci scrivi
                un'email o un messaggio WhatsApp, usiamo il tuo nome, numero o indirizzo email solo per risponderti e,
                se lo chiedi, per prenotare il Test di Ingresso. WhatsApp è un servizio di Meta, che tratta i dati
                secondo la propria informativa.
              </p>
            </Block>

            <Block title="Cookie e servizi esterni">
              <p>
                Questo sito <strong>non usa cookie</strong>, né tecnici né di profilazione, e non carica contenuti di
                terze parti: per questo non trovi un banner dei cookie.
              </p>
              <ul>
                <li>
                  La mappa nella sezione "Dove siamo" è un'immagine statica di OpenStreetMap ospitata sul nostro sito.
                  Solo se ci clicchi sopra si apre Google Maps, che da quel momento tratta i dati secondo la propria
                  informativa.
                </li>
                <li>I caratteri tipografici sono serviti direttamente dal nostro sito, senza contattare Google.</li>
              </ul>
            </Block>

            <Block title="Perché li trattiamo">
              <ul>
                <li>
                  Dati di navigazione e statistiche: nostro <strong>legittimo interesse</strong> a far funzionare il
                  sito, a tenerlo sicuro e a capire come migliorarlo (art. 6.1.f GDPR).
                </li>
                <li>
                  Dati che ci invii tu: rispondere alla tua richiesta e organizzare il Test di Ingresso, cioè{" "}
                  <strong>misure precontrattuali</strong> richieste da te (art. 6.1.b GDPR).
                </li>
              </ul>
            </Block>

            <Block title="Chi riceve i dati">
              <p>
                Il sito è ospitato da <strong>Vercel Inc.</strong> (Stati Uniti), che fornisce anche le statistiche di
                visita e tratta i dati per nostro conto come responsabile del trattamento. Il trasferimento verso gli
                Stati Uniti avviene con le garanzie previste dal GDPR (EU-US Data Privacy Framework o clausole
                contrattuali standard).
              </p>
              <p>Non vendiamo né cediamo i tuoi dati a nessuno.</p>
            </Block>

            <Block title="Per quanto tempo">
              <ul>
                <li>Dati di navigazione: per il breve periodo previsto dal fornitore di hosting, poi cancellati.</li>
                <li>Statistiche: conservate solo in forma aggregata e anonima.</li>
                <li>
                  Dati che ci invii tu: per il tempo necessario a gestire la tua richiesta. Se diventi cliente, valgono
                  i tempi legati al rapporto con la palestra.
                </li>
              </ul>
            </Block>

            <Block title="I tuoi diritti">
              <p>
                Puoi chiederci in qualsiasi momento di accedere ai tuoi dati, correggerli, cancellarli, limitarne
                l'uso, riceverli in un formato portabile o opporti al trattamento (artt. 15–22 GDPR). Basta scrivere a{" "}
                <a href={`mailto:${site.email}`}>{site.email}</a>.
              </p>
              <p>
                Se ritieni che i tuoi dati siano trattati in modo non corretto, puoi presentare un reclamo al{" "}
                <a href="https://www.garanteprivacy.it" target="_blank" rel="noopener noreferrer">
                  Garante per la protezione dei dati personali
                </a>
                .
              </p>
            </Block>

            <p className="border-t border-white/10 pt-6 text-[12px] tracking-[0.1em] text-white/40 uppercase">
              Ultimo aggiornamento: {lastUpdated}
            </p>
          </div>
        </Section>
      </main>
      <Contact />
    </>
  )
}
