'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navItems = [
  { name: 'Home', href: '/' },
  { name: 'How It Works', href: '/how-it-works' },
  { name: 'Play', href: '/play' },
  { name: 'Gallery', href: '/gallery' },
]

export function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="fixed top-0 w-full z-50">
      <div className="absolute inset-0 glassmorphism border-b border-purple-500/30" />
      <div className="relative max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <Link href="/" className="relative group">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg glow-border-purple flex items-center justify-center text-lg font-black neon-purple">
              ◆
            </div>
            <span className="text-xl font-black neon-purple uppercase tracking-wider">Akinator</span>
          </div>
        </Link>
        <div className="flex gap-12">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`relative text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                pathname === item.href
                  ? 'neon-cyan'
                  : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              {item.name}
              {pathname === item.href && (
                <div className="absolute -bottom-2 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-500 glow-cyan-pulse" />
              )}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}
