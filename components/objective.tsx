import Image from "next/image"
export function Objective() {
  return (
    <section className="bg-black text-white py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-8 text-primary">OBIETTIVO</h2>
        <div className="space-y-4 text-sm md:text-base leading-relaxed text-justify max-w-4xl mx-auto mb-12">
        <p className="font-bold" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
          Il nostro obiettivo è creare con FTC uno spazio di benessere dove chi vive nel quartiere e in tutta Milano possa trovare professionisti qualificati pronti a insegnare l'allenamento a corpo libero più adatto alle proprie esigenze.
        </p>
        <p className="font-bold" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
          Ciò che rende FTC unico è la presenza costante di un personal trainer che segue ogni persona passo dopo passo, garantendo un allenamento sempre personalizzato, anche tramite l'uso di attrezzi mirati per forza, postura e benessere generale.
        </p>

        </div>

        {/* <div className="relative h-[400px] w-full rounded-lg overflow-hidden">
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
        </div> */}
        {/* <div className="h-2 bg-primary mt-16" /> */}
        
        {/* Bullet points */}
        <div className="space-y-4 max-w-4xl mx-auto mb-8 flex flex-col">
          {[
            "Postura, forza funzionale, Cross Training",
            "Programmi per tutti i livelli (principianti e avanzati)",
            "Abbonamenti trimestrali, semestrali, annuali + percorsi su misura",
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
  )
}
