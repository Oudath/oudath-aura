"use client"

import { useState } from "react"
import Navbar from "../Navbar"
import Link from "next/link"

const questions = [
  {
    id: 1,
    question: "Ce parfum est pour... ?",
    options: ["Moi — une femme", "Cadeau pour une femme", "Cadeau pour un homme", "Moi — un homme"]
  },
  {
    id: 2,
    question: "Pour quelle occasion ?",
    options: ["Le quotidien", "Le travail / les études", "Une soirée ou fête", "Un moment romantique"]
  },
  {
    id: 3,
    question: "Quel type de senteur t'attire ?",
    options: ["Fleuri — comme des fleurs douces et féminines", "Nature — comme le bois, la terre après la pluie", "Chaud et sucré — comme la vanille, le miel", "Frais et léger — comme les agrumes, l'air pur"]
  },
  {
    id: 4,
    question: "Quel mot te décrit le mieux ?",
    options: ["Lumineuse et joyeuse", "Mystérieuse et sophistiquée", "Audacieuse et moderne", "Douce et apaisante"]
  },
  {
    id: 5,
    question: "Comment tu veux que les gens se souviennent de toi ?",
    options: ["Elle sentait tellement bon, c'était doux", "Son parfum était fort et marquant", "Elle avait un parfum unique qu'on reconnaît", "Son parfum changeait selon les jours"]
  },
  {
    id: 6,
    question: "Quand tu mets du parfum, tu préfères... ?",
    options: ["Que seules les personnes proches le sentent", "Qu'on le remarque sans que ce soit trop", "Qu'on le sente dès que tu entres dans une pièce", "Que ça tienne toute la journée sous la chaleur"]
  },
  {
    id: 7,
    question: "Ton budget pour ce parfum ?",
    options: ["1 500 – 5 000 FCFA (brumes, petits formats)", "5 000 – 15 000 FCFA (huiles essentielles, eaux de toilette)", "15 000 – 30 000 FCFA (eaux de parfum)", "Plus de 30 000 FCFA (parfums de luxe)"]
  }
]

export default function Quiz() {
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<string[]>([])
  const [done, setDone] = useState(false)

  function handleAnswer(option: string) {
    const newAnswers = [...answers, option]
    setAnswers(newAnswers)
    if (current + 1 < questions.length) {
      setCurrent(current + 1)
    } else {
      setDone(true)
    }
  }

  function buildWhatsAppMessage() {
    const lines = answers.map((a, i) => `• ${questions[i].question} ${a}`)
    const message = `Bonjour Oudath Aura 🌸\n\nVoici mes réponses au quiz :\n\n${lines.join("\n")}\n\nPouvez-vous me proposer un parfum adapté ? ✨`
    return `https://wa.me/2290147806461?text=${encodeURIComponent(message)}`
  }

  const progress = ((current) / questions.length) * 100

  return (
    <main className="relative min-h-screen" style={{backgroundColor: '#f5eef8'}}>
      <Navbar />

      <div className="flex flex-col items-center justify-center px-6 pt-16 pb-16">

        {!done ? (
          <div className="w-full max-w-lg">

            <div className="text-center mb-10">
              <p className="text-xs font-light tracking-widest uppercase mb-2" style={{color: '#c9a84c', letterSpacing: '0.38em'}}>
                Question {current + 1} sur {questions.length}
              </p>
              <div className="w-full mb-6" style={{background: 'rgba(210,170,220,0.3)', height: '1px'}}>
                <div className="h-full transition-all duration-500" style={{background: '#c9a84c', width: `${progress}%`}}></div>
              </div>
              <h2 className="font-light" style={{fontFamily: 'Georgia, serif', fontSize: '28px', color: '#5a2d6a', lineHeight: '1.4'}}>
                {questions[current].question}
              </h2>
            </div>

            <div className="flex flex-col gap-3">
              {questions[current].options.map((option) => (
                <button key={option} onClick={() => handleAnswer(option)}
                  className="w-full text-left font-light transition-all hover:opacity-80"
                  style={{
                    padding: '16px 24px',
                    borderRadius: '12px',
                    background: 'rgba(255,250,255,0.8)',
                    border: '0.5px solid rgba(210,170,220,0.4)',
                    fontSize: '13px',
                    color: '#5a2d6a',
                    letterSpacing: '0.04em',
                    cursor: 'pointer'
                  }}>
                  {option}
                </button>
              ))}
            </div>

          </div>
        ) : (
          <div className="text-center max-w-md">
            <div className="mb-6" style={{fontSize: '48px'}}>🌸</div>
            <p className="text-xs font-light tracking-widest uppercase mb-4" style={{color: '#c9a84c', letterSpacing: '0.38em'}}>
              Votre profil olfactif est prêt
            </p>
            <h2 className="font-light mb-4" style={{fontFamily: 'Georgia, serif', fontSize: '36px', color: '#5a2d6a'}}>
              Votre aura<br /><em>nous parle.</em>
            </h2>
            <p className="font-light mb-10" style={{fontSize: '13px', color: '#8a6878', lineHeight: '2.1'}}>
              Nous avons tout ce qu'il nous faut pour vous trouver le parfum parfait. Envoyez-nous vos réponses sur WhatsApp et nous revenons vers vous très vite. ✨
            </p>
            <a href={buildWhatsAppMessage()} target="_blank"
              className="font-light uppercase transition-all hover:opacity-80"
              style={{
                fontSize: '11px',
                letterSpacing: '0.3em',
                padding: '18px 40px',
                borderRadius: '30px',
                background: '#a06888',
                color: '#fff8f5',
                boxShadow: '0 8px 30px rgba(160,104,136,0.4)',
                textDecoration: 'none',
                display: 'inline-block'
              }}>
              ✦ Envoyer sur WhatsApp
            </a>
            <div className="mt-6">
              <Link href="/" className="text-xs font-light tracking-widest" style={{color: '#c9a84c'}}>
                ← Retour à l'accueil
              </Link>
            </div>
          </div>
        )}

      </div>
    </main>
  )
}
