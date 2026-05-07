import Navbar from "../Navbar"
import Link from "next/link"
import { Sparkles, Crown, Wind, Shield } from "lucide-react"

export default function Senteurs() {
  const produits = [
    {
      icone: <Wind size={22} color="#c9a84c" strokeWidth={1}/>,
      categorie: "Brumes corporelles",
      description: "Légères et rafraîchissantes, idéales sous la chaleur de Parakou. Parfaites pour le quotidien.",
      prix: "À partir de 1 500 FCFA",
      exemples: ["Brume florale douce", "Brume musquée légère", "Brume vanillée"]
    },
    {
      icone: <Sparkles size={22} color="#c9a84c" strokeWidth={1}/>,
      categorie: "Eaux de parfum",
      description: "Une tenue longue durée pour accompagner vos journées et soirées avec élégance.",
      prix: "À partir de 3 000 FCFA",
      exemples: ["Floraux féminins", "Orientaux chaleureux", "Boisés modernes"]
    },
    {
      icone: <Crown size={22} color="#c9a84c" strokeWidth={1}/>,
      categorie: "Parfums de luxe",
      description: "Des signatures exclusives pour celles et ceux qui veulent laisser une empreinte inoubliable.",
      prix: "À partir de 10 000 FCFA",
      exemples: ["Grands noms de la parfumerie", "Éditions limitées", "Collections prestige"]
    },
    {
      icone: <Shield size={22} color="#c9a84c" strokeWidth={1}/>,
      categorie: "Déodorants parfumés",
      description: "Fraîcheur et protection toute la journée, même sous la chaleur béninoise.",
      prix: "À partir de 2 000 FCFA",
      exemples: ["Déo floral", "Déo frais citrus", "Déo boisé masculin"]
    },
  ]

  return (
    <main className="relative min-h-screen" style={{backgroundColor: '#f5eef8'}}>
      <Navbar />

      <div className="flex flex-col items-center text-center px-6 pt-16 pb-20">

        <div className="flex items-center gap-3 mb-5">
          <div className="w-7 h-px" style={{background: '#c9a84c', opacity: '0.6'}}></div>
          <p className="text-xs font-light tracking-widest uppercase" style={{color: '#c9a84c', letterSpacing: '0.38em'}}>
            Nos produits
          </p>
          <div className="w-7 h-px" style={{background: '#c9a84c', opacity: '0.6'}}></div>
        </div>

        <h1 className="font-light mb-4 text-4xl md:text-5xl" style={{fontFamily: 'Georgia, serif', color: '#5a2d6a', lineHeight: '1.1'}}>
          Des senteurs pour<br /><em>chaque moment.</em>
        </h1>

        <p className="font-light mb-14" style={{fontSize: '13px', color: '#8a6878', lineHeight: '2', maxWidth: '480px'}}>
          De 1 500 FCFA à plus de 10 000 FCFA — il y a un parfum Oudath Aura pour chaque budget et chaque occasion.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl">
          {produits.map((p) => (
            <div key={p.categorie}
              className="flex flex-col gap-4 text-left transition-all hover:-translate-y-1"
              style={{background: 'rgba(255,250,255,0.8)', border: '0.5px solid rgba(210,170,220,0.4)', borderRadius: '20px', padding: '28px 24px'}}>

              <div className="flex items-center gap-3">
                <div style={{width: '40px', height: '40px', background: 'rgba(201,168,76,0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  {p.icone}
                </div>
                <div>
                  <p className="font-light" style={{fontFamily: 'Georgia, serif', fontSize: '18px', color: '#5a2d6a'}}>{p.categorie}</p>
                  <p className="font-light" style={{fontSize: '11px', color: '#c9a84c', letterSpacing: '0.1em'}}>{p.prix}</p>
                </div>
              </div>

              <p className="font-light" style={{fontSize: '12px', color: '#8a6878', lineHeight: '1.9'}}>
                {p.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {p.exemples.map((ex) => (
                  <span key={ex} className="font-light"
                    style={{fontSize: '10px', color: '#7a4a6a', background: 'rgba(210,170,220,0.2)', borderRadius: '20px', padding: '4px 12px', letterSpacing: '0.06em'}}>
                    {ex}
                  </span>
                ))}
              </div>

              <a href="https://wa.me/message/VC2J67GGMILAN1" target="_blank"
                className="font-light uppercase text-center transition-all hover:opacity-80"
                style={{
                  fontSize: '10px',
                  letterSpacing: '0.25em',
                  padding: '13px 20px',
                  borderRadius: '30px',
                  background: '#a06888',
                  color: '#fff8f5',
                  textDecoration: 'none',
                  marginTop: '4px',
                  boxShadow: '0 6px 20px rgba(160,104,136,0.3)'
                }}>
                ✦ Commander sur WhatsApp
              </a>

            </div>
          ))}
        </div>

        <div className="mt-14">
          <p className="font-light mb-4" style={{fontSize: '13px', color: '#8a6878'}}>
            Vous ne savez pas quoi choisir ?
          </p>
          <Link href="/quiz">
            <button className="font-light uppercase border-none cursor-pointer transition-all hover:opacity-80"
              style={{
                fontSize: '10px',
                letterSpacing: '0.28em',
                padding: '15px 36px',
                borderRadius: '30px',
                background: 'transparent',
                color: '#a06888',
                border: '0.5px solid #a06888',
              }}>
              ✦ Faire le quiz personnalisé
            </button>
          </Link>
        </div>

      </div>
    </main>
  )
}