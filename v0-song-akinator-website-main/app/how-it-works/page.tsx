'use client'

import { Navigation } from '@/components/navigation'
import { ParticleBackground } from '@/components/particle-background'

const steps = [
  {
    number: '01',
    title: 'Think of a Song',
    description: 'Visualize any song in your mind - from classics to recent releases. Keep it in your thoughts.',
    icon: '♪'
  },
  {
    number: '02',
    title: 'Answer Questions',
    description: 'We ask intelligent questions about your song. Genre, tempo, era, lyrics, artist gender - anything.',
    icon: '❓'
  },
  {
    number: '03',
    title: 'AI Analysis',
    description: 'Our neural network processes your answers in real-time, narrowing down possibilities with each response.',
    icon: '⚙️'
  },
  {
    number: '04',
    title: 'Dramatic Reveal',
    description: 'We reveal our guess with confidence level and song details. Were we right? That\'s the magic.',
    icon: '✨'
  },
]

export default function HowItWorksPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 overflow-hidden relative">
      <ParticleBackground />
      <Navigation />

      <div className="relative z-10 pt-32 pb-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-20">
            <h1 className="text-5xl sm:text-6xl font-black uppercase tracking-tighter mb-4">
              <span className="neon-cyan">How It</span>
              <span className="block text-white">Works</span>
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              A seamless journey through advanced AI technology and music intelligence
            </p>
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {steps.map((step, i) => (
              <div
                key={i}
                className="group glassmorphism rounded-xl p-8 hover:scale-105 transition-all duration-300 relative"
                style={{
                  animation: `float 4s ease-in-out ${i * 0.3}s infinite`,
                }}
              >
                {/* Number */}
                <div className="text-6xl font-black text-gray-700 opacity-30 mb-4">{step.number}</div>
                
                {/* Icon */}
                <div className="text-5xl mb-6">{step.icon}</div>
                
                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-4">{step.title}</h3>
                
                {/* Description */}
                <p className="text-gray-400 leading-relaxed mb-6">{step.description}</p>
                
                {/* Glow on hover */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-600/20 to-cyan-600/20 opacity-0 group-hover:opacity-100 blur transition-opacity duration-300 -z-10" />
              </div>
            ))}
          </div>

          {/* Features Section */}
          <div className="mt-24">
            <h2 className="text-4xl font-black text-white mb-12 text-center">
              Why Akinator <span className="neon-purple">Wins</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: 'Neural Precision',
                  desc: 'Advanced ML algorithms trained on millions of songs'
                },
                {
                  title: 'Real-time Adaptation',
                  desc: 'Learns from every answer to refine predictions'
                },
                {
                  title: 'Global Database',
                  desc: 'Access to 1M+ songs across all genres and decades'
                },
              ].map((feature, i) => (
                <div
                  key={i}
                  className="glow-border-purple rounded-lg p-6 text-center hover:shadow-purple-500/50 transition-all"
                >
                  <h4 className="text-lg font-bold text-white mb-2">{feature.title}</h4>
                  <p className="text-sm text-gray-400">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
