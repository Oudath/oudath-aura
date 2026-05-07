import Link from "next/link"

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 md:px-10 py-5 border-b"
      style={{background: 'rgba(255,250,255,0.6)', borderColor: 'rgba(210,170,220,0.3)'}}>

      <Link href="/">
        <p className="shimmer-logo font-light cursor-pointer"
          style={{fontFamily: 'Georgia, serif', fontSize: '18px', fontStyle: 'italic'}}>
          Oudath Aura
        </p>
      </Link>

      <div className="flex gap-4 md:gap-7">
        <Link href="/univers">
          <span className="text-xs tracking-widest uppercase font-light cursor-pointer transition-all"
            style={{color: '#a07898', letterSpacing: '0.15em'}}>
            Univers
          </span>
        </Link>
        <Link href="/senteurs">
          <span className="text-xs tracking-widest uppercase font-light cursor-pointer transition-all"
            style={{color: '#a07898', letterSpacing: '0.15em'}}>
            Senteurs
          </span>
        </Link>
        <Link href="/contact">
          <span className="text-xs tracking-widest uppercase font-light cursor-pointer transition-all"
            style={{color: '#a07898', letterSpacing: '0.15em'}}>
            Contact
          </span>
        </Link>
      </div>

    </nav>
  )
}