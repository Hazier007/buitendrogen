'use client';

import Link from 'next/link';
export default function Header() {
  return (
    <header className="mast">
      <div><Link href="/" className="brand"><svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true"><circle cx="21" cy="11" r="9" fill="#ffd34f"/><path d="M2 9Q16 17 30 9M6 13v13h10V14M19 14v9h7V12" fill="#e0f6ff" stroke="#0369a1" strokeWidth="2" strokeLinejoin="round"/></svg>Buitendrogen.be</Link>
        <nav aria-label="Hoofdnavigatie"><Link href="/">Calculator</Link><Link href="/gids">Gidsen</Link><Link href="/over">Over ons</Link><Link href="/contact">Contact</Link></nav>
      </div>
    </header>
  );
}
