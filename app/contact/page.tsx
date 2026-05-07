import Navbar from "../Navbar"

export default function Contact() {
  return (
    <main className="relative min-h-screen" style={{backgroundColor: '#f5eef8'}}>
      <Navbar />
      <div className="flex flex-col items-center justify-center text-center px-8 pt-24">
        <p className="text-xs font-light tracking-widest uppercase mb-4" style={{color: '#c9a84c', letterSpacing: '0.38em'}}>
          Nous contacter
        </p>
        <h1 className="font-light mb-6" style={{fontFamily: 'Georgia, serif', fontSize: '48px', color: '#5a2d6a'}}>
          Parlons de<br /><em>votre parfum.</em>
        </h1>
        <p className="font-light mb-10" style={{fontSize: '13px', color: '#8a6878', lineHeight: '2.1', maxWidth: '480px'}}>
          Décrivez-nous votre personnalité, votre style, l'occasion. Nous vous proposons le parfum parfait.
        </p>
        <a href="https://wa.me/2290169016675"
          target="_blank"
          className="font-light uppercase transition-all hover:opacity-80"
          style={{
            fontSize: '11px',
            letterSpacing: '0.3em',
            padding: '18px 48px',
            borderRadius: '30px',
            background: '#a06888',
            color: '#fff8f5',
            boxShadow: '0 8px 30px rgba(160,104,136,0.4)',
            textDecoration: 'none'
          }}>
          ✦ Nous écrire sur WhatsApp
        </a>
      </div>
    </main>
  )
}