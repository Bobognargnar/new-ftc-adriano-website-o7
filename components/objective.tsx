import Image from "next/image"
export function Objective() {
  return (
    <div>
    <div className="relative bg-black border-t-4 border-b-4 border-primary">
    <section className="bg-black text-white py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-8 text-primary">OBIETTIVO</h2>
        <div className="space-y-4 text-sm md:text-base leading-relaxed text-justify max-w-4xl mx-auto mb-12">
        <p className="font-bold" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
        Portarti a una forza utile, una postura più stabile e un corpo che si muove meglio nella vita reale. Lo facciamo con esercizi essenziali, progressioni semplici e un metodo che privilegia qualità, controllo e continuità.
        </p>
        </div>
      </div>
    </section>
    </div>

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
          </div>
        </div>
      </section>
    </div>

    <div className="relative bg-black border-t-4 border-b-4 border-primary">
      <section className="bg-black text-white py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-8 text-primary">Per chi è</h2>
          <div className="space-y-4 text-sm md:text-base leading-relaxed text-justify max-w-4xl mx-auto mb-12">
            <p className="font-bold" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
            Principianti, intermedi e rientri dopo stop; 15–80 anni. Lavoriamo su:
            </p>
          </div>
          {/* bullet points */}
          <div className="space-y-4 max-w-4xl mx-auto mb-8 flex flex-col">
            {[
              "Postura e controllo del core",
              "Forza funzionale e resilienza articolare",
              "Cross training e condizionamento guidatoz",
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
              "Ambiente serio ma inclusivo, zero improvvisazione,",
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
