'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Navigation } from '@/components/navigation'
import { ParticleBackground } from '@/components/particle-background'

export default function HomePage() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 overflow-hidden relative">
      <ParticleBackground />
      
      <Navigation />

      <div className="relative z-10 pt-20">
        {/* Hero Section */}
        <section className="min-h-[90vh] flex flex-col items-center justify-center px-4 sm:px-6">
          {/* Animated Logo/Title */}
          <div className="text-center space-y-6 max-w-3xl mx-auto">
            {mounted && (
              <>
                {/* Main Title */}
                <div className="space-y-3">
                  <h1 className="text-6xl sm:text-7xl font-black uppercase tracking-tighter">
                    <span className="neon-purple inline-block animate-pulse">Song</span>
                    <span className="block text-white mt-2">Akinator</span>
                  </h1>
                  <p className="text-gray-400 text-lg font-light tracking-wide">
                    Think of a song. We'll read your mind.
                  </p>
                </div>

                {/* Glowing Divider */}
                <div className="w-32 h-1 mx-auto bg-gradient-to-r from-purple-600 to-cyan-500 rounded-full opacity-60" />

                {/* Subtitle */}
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
                  An immersive AI-powered music guessing experience. Ask questions. Get answers. Discover magic.
                </p>
              </>
            )}
          </div>

          {/* CTA Buttons */}
          <div className="mt-12 flex flex-col sm:flex-row gap-4 sm:gap-6">
            <Link
              href="/play"
              className="px-8 py-4 rounded-lg font-bold uppercase tracking-wider text-black bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-400 hover:to-purple-500 transition-all duration-300 shadow-lg hover:shadow-purple-500/50 hover:scale-105"
            >
              Start Quiz
            </Link>
            <Link
              href="/how-it-works"
              className="px-8 py-4 rounded-lg font-bold uppercase tracking-wider text-white glow-border-cyan hover:shadow-cyan-500/30 transition-all duration-300 hover:scale-105"
            >
              How It Works
            </Link>
          </div>

          {/* Floating Cards */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl">
            {[
              { title: '1000+', subtitle: 'Songs' },
              { title: '15', subtitle: 'Questions' },
              { title: '99%', subtitle: 'Accuracy' },
            ].map((stat, i) => (
              <div
                key={i}
                className="glassmorphism rounded-lg p-6 text-center hover:scale-105 transition-transform duration-300"
                style={{
                  animation: `float 3s ease-in-out ${i * 0.2}s infinite`,
                }}
              >
                <div className="text-2xl sm:text-3xl font-black neon-cyan">{stat.title}</div>
                <div className="text-xs sm:text-sm text-gray-400 mt-2 uppercase tracking-wider">{stat.subtitle}</div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Scroll Indicator */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="animate-bounce">
          <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </main>
  )
}
