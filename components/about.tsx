export function About() {
  return (
    <section className="bg-black text-white py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-8 text-primary">CHI SIAMO</h2>
        <div className="space-y-4 text-sm md:text-base leading-relaxed text-justify max-w-4xl mx-auto mb-8">
          <p className="font-bold" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
          FTC Adriano è un functional training club, non la solita sala pesi. Lavoriamo in slot assistiti con coach sempre presenti, gruppi piccoli e capienza controllata (max 12). Ogni persona entra con un percorso chiaro, sicuro e misurabile.
          </p>
          <p className="font-bold" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
          FTC Adriano è pensato per chi cerca un ambiente professionale, ordinato e focalizzato sui risultati, senza rinunciare a un clima umano e motivante. Qui l’allenamento non è un’esperienza solitaria, ma un lavoro condiviso, fatto con competenza, metodo e rispetto per le persone.
          </p>
        </div>
      </div>
    </section>
  )
}
