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
        <div className="space-y-4 text-sm md:text-base leading-relaxed text-justify max-w-4xl mx-auto mb-12"></div>
        <p className="font-bold" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
        L'esperienza FTC è pensata per principianti, intermedi e avanzati, e rientri dopo stop ed infortuni, dai 15 ai 80 anni.
        </p>
        </div>
      </div>
    </section>
    </div>
  </div>
);
}
