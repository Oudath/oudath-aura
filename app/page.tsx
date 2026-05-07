"use client"

import { useState, useEffect } from "react"
import Navbar from "./Navbar"
import Link from "next/link"

export default function Home() {
  const [showPopup, setShowPopup] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPopup(true)
    }, 3000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <main className="relative overflow-hidden min-h-screen"
      style={{
        backgroundColor: '#f5eef8',
        backgroundImage: `
          repeating-linear-gradient(120deg, rgba(255,255,255,0.18) 0px, rgba(255,255,255,0.18) 1px, transparent 1px, transparent 60px),
          repeating-linear-gradient(60deg, rgba(220,180,230,0.12) 0px, rgba(220,180,230,0.12) 1px, transparent 1px, transparent 60px)
        `
      }}>

      <div className="orb1"></div>
      <div className="orb2"></div>
      <div className="orb3"></div>

      <div className="relative" style={{zIndex: 1}}>
        <Navbar />

        <div className="fade-up-2 flex flex-col items-center justify-center text-center px-6 md:px-8 pt-12 md:pt-20 pb-12">

          <div className="flex justify-center pt-6 pb-2" style={{opacity: 0.18}}>
            <svg width="80" height="120" viewBox="0 0 120 180" fill="none" xmlns="http://www.w3.org/2000/svg">
              <ellipse cx="60" cy="30" rx="18" ry="20" fill="#9b6b8a"/>
              <path d="M30 80 Q35 55 60 52 Q85 55 90 80 Q95 130 85 160 Q72 175 60 175 Q48 175 35 160 Q25 130 30 80Z" fill="#9b6b8a"/>
              <path d="M30 80 Q15 90 12 120 Q10 140 25 145 Q35 148 40 130 Q38 110 42 95Z" fill="#9b6b8a"/>
              <path d="M90 80 Q105 90 108 120 Q110 140 95 145 Q85 148 80 130 Q82 110 78 95Z" fill="#9b6b8a"/>
            </svg>
          </div>

          <div className="flex items-center gap-3 mb-5">
            <div className="w-5 md:w-7 h-px" style={{background: '#c9a84c', opacity: '0.6'}}></div>
            <p className="text-xs font-light tracking-widest uppercase" style={{color: '#c9a84c', letterSpacing: '0.2em'}}>
              Intermédiaire olfactif · Parakou
            </p>
            <div className="w-5 md:w-7 h-px" style={{background: '#c9a84c', opacity: '0.6'}}></div>
          </div>

          <h1 className="font-light mb-5 text-4xl md:text-6xl" style={{fontFamily: 'Georgia, serif', lineHeight: '1.08', color: '#5a2d6a'}}>
            Votre <em className="shimmer-text">parfum</em><br />vous précède.
          </h1>

          <p className="font-light mb-8 text-xs md:text-sm" style={{color: '#8a6878', letterSpacing: '0.06em', lineHeight: '2.1', maxWidth: '480px'}}>
            Il y a un parfum qui vous ressemble exactement.<br />
            Vous ne l'avez pas encore trouvé.<br />
            <span style={{color: '#c9a84c'}}>Nous sommes là pour ça.</span>
          </p>

          <Link href="/quiz">
            <button className="font-light uppercase border-none cursor-pointer transition-all hover:opacity-80"
              style={{
                fontSize: '11px',
                letterSpacing: '0.3em',
                padding: '16px 36px',
                borderRadius: '30px',
                background: '#a06888',
                color: '#fff8f5',
                boxShadow: '0 8px 30px rgba(160,104,136,0.4)',
              }}>
              ✦ Découvrir mon aura
            </button>
          </Link>

        </div>

        <div className="flex items-center gap-4 mx-auto mb-9" style={{width: 'fit-content'}}>
          <div className="h-px w-10" style={{background: 'rgba(180,140,170,0.4)'}}></div>
          <div className="w-1 h-1 rounded-full" style={{background: '#c9a84c', opacity: '0.7'}}></div>
          <div className="h-px w-10" style={{background: 'rgba(180,140,170,0.4)'}}></div>
        </div>

        <div className="fade-up-3 grid grid-cols-1 md:grid-cols-3 gap-3 mx-4 md:mx-8 mb-10">
          {[
            { dot: '#d4a0b8', titre: 'La Femme Solaire', desc: 'Elle entre dans une pièce. Tout le monde se retourne. Sans même chercher à séduire.', lien: '/univers' },
            { dot: '#b090c8', titre: "L'Âme Mystérieuse", desc: "On ne sait pas pourquoi elle reste dans les esprits. On sait juste qu'on ne l'oublie pas.", lien: '/senteurs' },
            { dot: '#c9a84c', titre: 'La Nuit Dorée', desc: 'Ces soirées où tout est parfait. Où tu te sens exactement à ta place. Puissante.', lien: '/quiz' },
          ].map((card) => (
            <div key={card.titre}
              className="flex flex-col gap-2 cursor-pointer transition-all hover:-translate-y-1"
              style={{background: 'rgba(255,250,255,0.7)', border: '0.5px solid rgba(210,170,220,0.4)', borderRadius: '16px', padding: '24px 20px'}}>
              <div className="w-2 h-2 rounded-full mb-1" style={{background: card.dot}}></div>
              <p className="font-light" style={{fontFamily: 'Georgia, serif', fontSize: '17px', color: '#5a2d6a'}}>{card.titre}</p>
              <p className="font-light" style={{fontSize: '11px', color: '#9a7888', lineHeight: '1.9'}}>{card.desc}</p>
              <Link href={card.lien}>
                <p className="uppercase" style={{fontSize: '9px', color: '#c9a84c', letterSpacing: '0.22em', marginTop: '6px', cursor: 'pointer'}}>
                  Explorer →
                </p>
              </Link>
            </div>
          ))}
        </div>

        <div className="fade-up-4 flex flex-col md:flex-row justify-between items-center gap-3 px-6 md:px-10 py-4"
          style={{borderTop: '0.5px solid rgba(210,170,220,0.25)'}}>
          <p className="uppercase text-center" style={{fontSize: '9px', letterSpacing: '0.16em', color: '#c9a84c', opacity: '0.7'}}>
            © 2025 Oudath Aura — Parakou, Bénin
          </p>
          <div className="flex gap-5">
            <a href="https://www.instagram.com/ouda_th_sounontamou?igsh=MWttZWJ1NXZ2Y2p4ZA==" target="_blank"
              className="uppercase cursor-pointer transition-all hover:opacity-70"
              style={{fontSize: '9px', letterSpacing: '0.2em', color: '#a07898', textDecoration: 'none'}}>
              Instagram
            </a>
            <a href="https://wa.me/message/VC2J67GGMILAN1" target="_blank"
              className="uppercase cursor-pointer transition-all hover:opacity-70"
              style={{fontSize: '9px', letterSpacing: '0.2em', color: '#a07898', textDecoration: 'none'}}>
              WhatsApp
            </a>
            <a href="https://www.tiktok.com/@oudath12?_r=1&_t=ZS-95nqu3PemI8" target="_blank"
              className="uppercase cursor-pointer transition-all hover:opacity-70"
              style={{fontSize: '9px', letterSpacing: '0.2em', color: '#a07898', textDecoration: 'none'}}>
              TikTok
            </a>
          </div>
        </div>

      </div>

      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-end justify-center pb-10 px-4"
          style={{background: 'rgba(90,45,106,0.15)', backdropFilter: 'blur(4px)'}}>
          <div className="w-full max-w-sm text-center p-8"
            style={{background: 'rgba(255,250,255,0.97)', borderRadius: '24px', boxShadow: '0 20px 60px rgba(160,104,136,0.25)', border: '0.5px solid rgba(210,170,220,0.4)'}}>

            <div style={{fontSize: '32px', marginBottom: '12px'}}>🌸</div>

            <p className="font-light mb-2" style={{fontFamily: 'Georgia, serif', fontSize: '22px', color: '#5a2d6a'}}>
              Votre parfum idéal<br /><em>vous attend.</em>
            </p>

            <p className="font-light mb-6" style={{fontSize: '12px', color: '#8a6878', lineHeight: '1.9'}}>
              En 2 minutes, découvrez le parfum fait pour vous.
            </p>

            <div className="flex flex-col gap-3">
              <Link href="/quiz">
                <button className="w-full font-light uppercase border-none cursor-pointer"
                  onClick={() => setShowPopup(false)}
                  style={{
                    fontSize: '10px',
                    letterSpacing: '0.28em',
                    padding: '14px 24px',
                    borderRadius: '30px',
                    background: '#a06888',
                    color: '#fff8f5',
                    boxShadow: '0 8px 25px rgba(160,104,136,0.35)',
                  }}>
                  ✦ Faire le quiz
                </button>
              </Link>

              <button onClick={() => setShowPopup(false)}
                className="font-light uppercase cursor-pointer border-none bg-transparent"
                style={{fontSize: '9px', letterSpacing: '0.22em', color: '#c4a0b8'}}>
                Plus tard
              </button>
            </div>

          </div>
        </div>
      )}

    </main>
  )
}