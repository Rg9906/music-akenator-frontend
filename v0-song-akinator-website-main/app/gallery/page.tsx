'use client'

import { Navigation } from '@/components/navigation'
import { ParticleBackground } from '@/components/particle-background'
import Link from 'next/link'

const PAST_SONGS = [
  { title: 'Blinding Lights', artist: 'The Weeknd', year: 2019, confidence: 94 },
  { title: 'Shape of You', artist: 'Ed Sheeran', year: 2017, confidence: 88 },
  { title: 'Dance Monkey', artist: 'Tones and I', year: 2018, confidence: 91 },
  { title: 'Levitating', artist: 'Dua Lipa', year: 2020, confidence: 89 },
  { title: 'As It Was', artist: 'Harry Styles', year: 2022, confidence: 92 },
  { title: 'Good as Hell', artist: 'Lizzo', year: 2016, confidence: 87 },
  { title: 'Uptown Funk', artist: 'Bruno Mars', year: 2014, confidence: 93 },
  { title: 'Old Town Road', artist: 'Lil Nas X', year: 2019, confidence: 90 },
  { title: 'Shake It Off', artist: 'Taylor Swift', year: 2014, confidence: 95 },
  { title: 'Radioactive', artist: 'Imagine Dragons', year: 2012, confidence: 86 },
  { title: 'Believer', artist: 'Imagine Dragons', year: 2017, confidence: 88 },
  { title: 'Shut Up and Dance', artist: 'Walk the Moon', year: 2014, confidence: 84 },
]

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 overflow-hidden relative">
      <ParticleBackground />
      <Navigation />

      <div className="relative z-10 pt-32 pb-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl sm:text-6xl font-black uppercase tracking-tighter mb-4">
              <span className="neon-purple">Guessed</span>
              <span className="block text-white">Songs</span>
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              A collection of all the songs we've successfully identified
            </p>
          </div>

          {/* Songs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {PAST_SONGS.map((song, i) => (
              <div
                key={i}
                className="group glassmorphism rounded-xl p-6 hover:scale-105 transition-all duration-300 relative overflow-hidden"
                style={{
                  animation: `float 4s ease-in-out ${(i % 3) * 0.3}s infinite`,
                }}
              >
                {/* Album Cover Placeholder */}
                <div className="w-full aspect-square rounded-lg bg-gradient-to-br from-purple-600 to-cyan-600 flex items-center justify-center text-6xl font-black text-white mb-4 group-hover:shadow-purple-500/50 group-hover:shadow-2xl transition-all">
                  ♪
                </div>

                {/* Song Info */}
                <h3 className="text-lg font-bold text-white mb-2 line-clamp-2">{song.title}</h3>
                <p className="text-cyan-400 text-sm mb-4">{song.artist}</p>

                {/* Year and Confidence */}
                <div className="flex items-center justify-between text-xs text-gray-400 mb-4">
                  <span>{song.year}</span>
                  <span className="neon-purple font-bold">{song.confidence}% match</span>
                </div>

                {/* Confidence Bar */}
                <div className="relative h-2 bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-purple-500 to-cyan-500"
                    style={{ width: `${song.confidence}%` }}
                  />
                </div>

                {/* Glow Effect */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-600/20 to-cyan-600/20 opacity-0 group-hover:opacity-100 blur transition-opacity duration-300 -z-10" />
              </div>
            ))}
          </div>

          {/* Stats Section */}
          <div className="glow-border-cyan rounded-xl p-8 text-center space-y-4">
            <h2 className="text-2xl font-black text-white">YOUR ACHIEVEMENTS</h2>
            <div className="grid grid-cols-3 gap-6 mt-6">
              <div>
                <div className="text-4xl font-black neon-cyan">{PAST_SONGS.length}</div>
                <p className="text-sm text-gray-400 mt-2">Songs Found</p>
              </div>
              <div>
                <div className="text-4xl font-black neon-purple">
                  {Math.round(PAST_SONGS.reduce((a, b) => a + b.confidence, 0) / PAST_SONGS.length)}%
                </div>
                <p className="text-sm text-gray-400 mt-2">Avg Accuracy</p>
              </div>
              <div>
                <div className="text-4xl font-black neon-pink">{PAST_SONGS.length}</div>
                <p className="text-sm text-gray-400 mt-2">Streak Active</p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <Link
              href="/play"
              className="px-8 py-4 rounded-lg font-bold uppercase tracking-wider text-black bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-400 hover:to-purple-500 transition-all duration-300 shadow-lg hover:shadow-purple-500/50 hover:scale-105 inline-block"
            >
              Play Again
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
