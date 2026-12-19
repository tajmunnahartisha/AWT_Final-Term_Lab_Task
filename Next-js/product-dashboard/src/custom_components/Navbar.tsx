'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/about', label: 'About' },
  { href: '/help', label: 'Help' },
]

export default function Navbar() {
  const pathname = usePathname()
  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  return (
    <header className="nav">
      <nav className="nav__inner">
        <Link href="/" className="nav__brand">Inventory</Link>
        {links.map((l) => (
          <Link key={l.href} href={l.href} className={`nav__link ${isActive(l.href) ? 'nav__link--active' : ''}`}>
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  )
}