import Navbar from "../Navbar"
import Link from "next/link"

export default function Univers() {
  const univers = [
    {
      numero: "I",
      titre: "La Femme Solaire",
      soustitre: "Florale · Légère · Lumineuse",
      histoire: "Elle entre dans une pièce et la lumière change. Pas besoin de se faire remarquer — sa présence suffit. Son parfum, c'est du soleil mis en flacon. Frais, doux, inoubliable.",
      pour: "Pour elle qui rayonne naturellement au quotidien.",
      couleur: "#d4a0b8",
    },
    {
      numero: "II",
      titre: "L'Âme Mystérieuse",
      soustitre: "Orientale · Profonde · Envoûtante",
      histoire: "On ne sait pas exactement pourquoi elle reste dans les esprits. Son parfum, lui, on le reconnaît entre mille. Chaud, profond, avec ce quelque chose d'indéfinissable qui fascine.",
      pour: "Pour elle qui préfère être devinée que comprise.",
      couleur: "#b090c8",
    },
    {
      numero: "III",
      titre: "La Nuit Dorée",
      soustitre: "Luxueuse · Intense · Mémorable",
      histoire: "Ces soirées où tout est parfait. Où tu te sens exactement à ta place. Puissante, élégante, libre. Son parfum est une promesse — celle d'une nuit qu'on n'oubliera pas.",
      pour: "Pour les soirées qui méritent d'être inoubliables.",
      couleur: "#c9a84c",
    },
    {
      numero: "IV",
      titre: "L'Homme de Caractère",
      soustitre: "Boisée · Fraîche · Moderne",
      histoire: "Il ne cherche pas à impressionner — il impressionne naturellement. Son parfum parle avant même qu'il ouvre la bouche. Boisé, propre, avec une touche de caractère qui dit tout.",
      pour: "Pour lui qui soigne chaque détail de son image.",
      couleur: "#9b8870",
    },
  ]

  return (
    <main className="relative min-h-screen" style={{backgroundColor: '#f5eef8'}}>
      <Navbar />

      <div className="flex flex-col items-center text-center px-6 pt-16 pb-20">

        <div className="flex items-center gap-3 mb-5">
          <div className="w-7 h-px" style={{background: '#c9a84c', opacity: '0.6'}}></div>
          <p className="text-xs font-light tracking-widest uppercase" style={{color: '#c9a84c', letterSpacing: '0.38em'}}>
            Nos univers
          </p>
          <div className="w-7 h-px" style={{background: '#c9a84c', opacity: '0.6'}}></div>
        </div>

        <h1 className="font-light mb-4 text-4xl md:text-5xl" style={{fontFamily: 'Georgia, serif', color: '#5a2d6a', lineHeight: '1.1'}}>
          Chaque senteur,<br /><em>une histoire.</em>
        </h1>

        <p className="font-light mb-14" style={{fontSize: '13px', color: '#8a6878', lineHeight: '2', maxWidth: '480px'}}>
          Nous ne vendons pas des parfums. Nous révélons des personnalités. Trouvez l'univers qui vous ressemble.
        </p>

        <div className="flex flex-col gap-6 w-full max-w-2xl">
          {univers.map((u) => (
            <div key={u.numero}
              className="flex flex-col md:flex-row gap-6 text-left transition-all hover:-translate-y-1"
              style={{background: 'rgba(255,250,255,0.8)', border: '0.5px solid rgba(210,170,220,0.4)', borderRadius: '20px', padding: '32px 28px'}}>

              <div className="shrink-0 flex items-start justify-center md:justify-start">
                <span style={{fontFamily: 'Georgia, serif', fontSize: '36px', color: u.couleur, opacity: 0.4, lineHeight: 1}}>
                  {u.numero}
                </span>
              </div>

              <div className="flex flex-col gap-3">
                <div>
                  <p className="font-light" style={{fontFamily: 'Georgia, serif', fontSize: '22px', color: '#5a2d6a'}}>
                    {u.titre}
                  </p>
                  <p className="font-light" style={{fontSize: '10px', color: '#c9a84c', letterSpacing: '0.2em', textTransform: 'uppercase', marginTop: '4px'}}>
                    {u.soustitre}
                  </p>
                </div>

                <p className="font-light" style={{fontSize: '13px', color: '#8a6878', lineHeight: '2'}}>
                  {u.histoire}
                </p>

                <p className="font-light" style={{fontSize: '11px', color: u.couleur, letterSpacing: '0.06em', fontStyle: 'italic'}}>
                  {u.pour}
                </p>

                <Link href="/quiz">
                  <button className="font-light uppercase border-none cursor-pointer transition-all hover:opacity-80 mt-2"
                    style={{
                      fontSize: '9px',
                      letterSpacing: '0.28em',
                      padding: '11px 24px',
                      borderRadius: '30px',
                      background: 'transparent',
                      color: '#a06888',
                      border: '0.5px solid #a06888',
                    }}>
                    ✦ Cet univers est le mien
                  </button>
                </Link>
              </div>

            </div>
          ))}
        </div>

        <div className="mt-14">
          <p className="font-light mb-4" style={{fontSize: '13px', color: '#8a6878'}}>
            Pas sûre de votre univers ?
          </p>
          <Link href="/quiz">
            <button className="font-light uppercase border-none cursor-pointer transition-all hover:opacity-80"
              style={{
                fontSize: '10px',
                letterSpacing: '0.28em',
                padding: '15px 36px',
                borderRadius: '30px',
                background: '#a06888',
                color: '#fff8f5',
                boxShadow: '0 8px 25px rgba(160,104,136,0.35)',
              }}>
              ✦ Faire le quiz personnalisé
            </button>
          </Link>
        </div>

      </div>
    </main>
  )
}