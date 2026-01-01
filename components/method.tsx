export function Method() {
  return (
    <div>
    <div className="relative bg-black border-t-2 border-b-2 border-primary">
      <section className="bg-black text-white py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-8 text-primary">Il metodo FTC</h2>
          <div className="space-y-4 text-sm md:text-base leading-relaxed text-justify max-w-4xl mx-auto mb-12">
          
            {/* Bullet points */}
            <div className="space-y-4 max-w-4xl mx-auto mb-8 flex flex-col">
              {[
                "Intake serio: anamnesi + test funzionali.",
                "Programmazione su misura: full-body con progressioni settimanali, nessuna scheda 'copia/incolla'.",
                "Coach al fianco: correzioni tecniche in tempo reale, sicurezza prima di tutto.",
                "Accesso alla sala: slot assistiti con max 12/14 persone, prenotazione obbligatoria per mantenere massima qualità dell'allenamento.",
                "Misurazioni chiare: obiettivi, tappe e controlli periodici. Niente slogan, solo dati e risultati.",
              ].map((point, index) => (
                <div key={index} className="flex items-baseline gap-3 w-full max-w-3xl">
                  <span className="text-primary text-2xl flex-shrink-0">•</span>
                  <p className="font-bold text-lg md:text-xl text-justify flex-1" style={{ fontFamily: 'Calibri, sans-serif' }}>
                    {point}
                  </p>
                </div>
              ))}
            </div>
            {/* End of Bullet points */}

          </div>
        </div>
      </section>
    </div>
  </div>
);
}
