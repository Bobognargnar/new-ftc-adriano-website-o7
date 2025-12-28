import Image from "next/image"
export function Method() {
  return (
    <div>
    <div className="relative bg-black border-t-4 border-b-4 border-primary">
      <section className="bg-black text-white py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-8 text-primary">Il metodo FTC</h2>
          <div className="space-y-4 text-sm md:text-base leading-relaxed text-justify max-w-4xl mx-auto mb-12">
          
            {/* Bullet points */}
            <div className="space-y-4 max-w-4xl mx-auto mb-8 flex flex-col">
              {[
                "Intake serio: anamnesi + test funzionali.",
                "Programmazione su misura: full-body, progressioni settimanali, zero “schede copia/incolla”.",
                "Coach al fianco: correzioni tecniche in tempo reale, sicurezza prima di tutto.",
                "Cap e prenotazione: slot assistiti con max 12/14 persone, prenotazione obbligatoria per mantenere qualità.",
                "Misurazioni chiare: obiettivi, tappe e controlli periodici. Niente slogan, solo dati e risultati.",
              ].map((point, index) => (
                <div key={index} className="flex items-center gap-4 w-full max-w-3xl">
                  <Image
                    src="/forza.svg"
                    alt=""
                    width={48}
                    height={48}
                    className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12"
                    style={{
                      filter: 'brightness(0) saturate(100%) invert(85%) sepia(100%) saturate(10000%) hue-rotate(0deg)',
                    }}
                  />
                  <p className="font-bold text-lg md:text-xl text-justify flex-1" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
                    {point}
                  </p>
                </div>
              ))}
            </div>
            {/* End of Bullet points */}

            {/* Three cards layout */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 max-w-4xl mx-auto">
              {[
                { title: "Postura e controllo del core", image: "/plank.svg" },
                { title: "Forza funzionale e resilienza articolare", image: "/squat.svg" },
                { title: "Cross training e condizionamento guidato", image: "/run.svg" },
              ].map((item, index) => (
                <div key={index} className="flex flex-col items-center max-w-[200px] mx-auto">
                  {/* Image placeholder - replace src with actual image */}
                  <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-primary border-2 border-primary">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  {/* Title below image */}
                  <p 
                    className="font-bold text-base md:text-lg text-center mt-4" 
                    style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}
                  >
                    {item.title}
                  </p>
                </div>
              ))}
            </div>
            {/* End of Three cards layout */}

          </div>
        </div>
      </section>
    </div>

    <div className="relative bg-black border-t-4 border-b-4 border-primary">
      <section className="bg-black text-white py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-8 text-primary">Formule di accesso</h2>
          {/* Bullet points */}
          <div className="space-y-4 max-w-4xl mx-auto mb-8 flex flex-col">
            {[
              "Abbonamenti: trimestrale, semestrale, annuale (2× o 3×/settimana).",
              "Percorsi su misura: Personal Training 1:1 e pacchetti dedicati.",
              "Start Smart 30: mese di avvio assistito con intake e impostazione tecnica, ideale per iniziare bene.",
              "Requisito legale: accesso consentito solo con certificato medico non agonistico in corso di validità.",
            ].map((point, index) => (
              <div key={index} className="flex items-center gap-4 w-full max-w-3xl">
                <Image
                  src="/forza.svg"
                  alt=""
                  width={48}
                  height={48}
                  className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12"
                  style={{
                    filter: 'brightness(0) saturate(100%) invert(85%) sepia(100%) saturate(10000%) hue-rotate(0deg)',
                  }}
                />
                <p className="font-bold text-lg md:text-xl text-justify flex-1" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
                  {point}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>

    <div className="relative bg-black border-t-4 border-b-4 border-primary">
      <section className="bg-black text-white py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-8 text-primary">Perché scegliere FTC Adriano?</h2>
          {/* Bullet points */}
          <div className="space-y-4 max-w-4xl mx-auto mb-8 flex flex-col">
            {[
              "Coach qualificati sempre presenti",
              "Slot a numero chiuso per qualità e sicurezza",
              "Programmazione personalizzata e tracciabile",
              "Ambiente serio ma inclusivo, zero improvvisazione",
            ].map((point, index) => (
              <div key={index} className="flex items-center gap-4 w-full max-w-3xl">
                <Image
                  src="/forza.svg"
                  alt=""
                  width={48}
                  height={48}
                  className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12"
                  style={{
                    filter: 'brightness(0) saturate(100%) invert(85%) sepia(100%) saturate(10000%) hue-rotate(0deg)',
                  }}
                />
                <p className="font-bold text-lg md:text-xl text-justify flex-1" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
                  {point}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>

  </div>
);
}
