export function Objective() {
  return (
    <section className="bg-black text-white py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-8 text-primary">OBIETTIVO</h2>
        <div className="space-y-4 text-sm md:text-base leading-relaxed text-center max-w-4xl mx-auto mb-12">
          <p>
            Il nostro obiettivo è molto semplice: realizzare con FTC un luogo di benessere dove tutti i residenti del
            quartiere, nell&apos;area ma in tutta Milano, possano trovare riferimenti qualificati e di comprovata
            esperienza in grado di insegnare loro, in qualsiasi momento della giornata, l&apos;allenamento a corpo
            libero più adatto alle loro esigenze.
          </p>
          <p>
            Ma la cosa che rende FTC una realtà unica nel suo genere è che, oltre a fornire un&apos;istruzione mirata,
            si garantisce la presenza di un personal trainer che segue il cliente passo dopo passo, in modo da garantire
            che l&apos;allenamento sia sempre personalizzato e adatto a ogni singolo individuo, sia integrandolo anche
            con l&apos;utilizzo di attrezzi specifici che favoriscono lo sviluppo di forza, il miglioramento della
            postura e il benessere generale.
          </p>
        </div>

        <div className="relative h-[400px] w-full rounded-lg overflow-hidden">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2796.8!2d9.2368!3d45.5089!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4786c6f4c4c4c4c5%3A0x1234567890abcdef!2sVia%20Emilio%20Lussu%2C%203%2C%2020128%20Milano%20MI%2C%20Italy!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="FTC Adriano Location"
          />
        </div>
        <div className="h-2 bg-primary mt-16" />
      </div>
    </section>
  )
}
