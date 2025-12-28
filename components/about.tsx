export function About() {
  return (
    <section className="bg-black text-white py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-8 text-primary">CHI SIAMO</h2>
        <div className="space-y-4 text-sm md:text-base leading-relaxed text-justify max-w-4xl mx-auto mb-8">
          <p className="font-bold" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
          FTC Adriano è un functional training club, non la solita sala pesi. Lavoriamo in slot assistiti con coach sempre presenti, gruppi piccoli e capienza controllata (max 12). Ogni persona entra con un percorso chiaro, sicuro e misurabile.
          </p>
          {/* <p className="font-bold" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
          Il nostro obiettivo è portarti a una forza utile, una postura più stabile e un corpo che si muove meglio nella vita reale. Lo facciamo con esercizi essenziali, progressioni semplici e un metodo che privilegia qualità, controllo e continuità.
          </p>
          <p className="font-bold" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
          L'esperienza FTC è pensata per principianti, intermedi e rientri dopo stop ed infortuni, dai 15 ai 80 anni.
          </p> */}
        </div>
      </div>
    </section>
  )
}
