'use client'

import { useState, useEffect } from 'react'
import { Navigation } from '@/components/navigation'
import { ParticleBackground } from '@/components/particle-background'
import { MusicVisualizer } from '@/components/music-visualizer'
import Link from 'next/link'

const QUESTIONS = [
  'Is this song released after 2010?',
  'Is this song in English?',
  'Is this a rock genre song?',
  'Does this song have female vocals?',
  'Is this song above 120 BPM?',
  'Is this song from a soundtrack or movie?',
  'Is this song from a major label artist?',
  'Does this song have explicit lyrics?',
  'Is this song popular on streaming platforms?',
  'Is this song from the pop genre?',
  'Does this song feature a rapper or hip-hop artist?',
  'Is this a sad or melancholic song?',
  'Is this song from the 2000s?',
  'Does this song have electronic elements?',
  'Is this song shorter than 3 minutes?',
]

const MOCK_RESULTS = [
  { title: 'Blinding Lights', artist: 'The Weeknd', year: 2019, confidence: 94 },
  { title: 'Shape of You', artist: 'Ed Sheeran', year: 2017, confidence: 88 },
  { title: 'Dance Monkey', artist: 'Tones and I', year: 2018, confidence: 91 },
  { title: 'Levitating', artist: 'Dua Lipa', year: 2020, confidence: 89 },
  { title: 'As It Was', artist: 'Harry Styles', year: 2022, confidence: 92 },
]

export default function PlayPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<(string | null)[]>(Array(QUESTIONS.length).fill(null))
  const [showResult, setShowResult] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleAnswer = (answer: string) => {
    const newAnswers = [...answers]
    newAnswers[currentQuestion] = answer
    setAnswers(newAnswers)

    if (currentQuestion < QUESTIONS.length - 1) {
      setTimeout(() => {
        setCurrentQuestion(currentQuestion + 1)
      }, 300)
    } else {
      setTimeout(() => {
        setShowResult(true)
      }, 300)
    }
  }

  const progress = ((currentQuestion + 1) / QUESTIONS.length) * 100
  const mockResult = MOCK_RESULTS[Math.floor(Math.random() * MOCK_RESULTS.length)]

  if (!mounted) return null

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 overflow-hidden relative">
      <ParticleBackground />
      <Navigation />

      <div className="relative z-10 pt-32 pb-20 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto">
          {!showResult ? (
            <>
              {/* Music Visualizer */}
              <div className="mb-8">
                <MusicVisualizer />
              </div>

              {/* AI Console Header */}
              <div className="glassmorphism rounded-xl p-8 mb-8">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-black neon-cyan">AI ANALYZING</h2>
                    <p className="text-gray-400 text-sm mt-1">Neural Network in Progress</p>
                  </div>
                  <div className="text-right">
                    <div className="text-4xl font-black neon-purple">{currentQuestion + 1}</div>
                    <p className="text-gray-400 text-xs mt-1">of {QUESTIONS.length}</p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="relative h-2 bg-gray-800 rounded-full overflow-hidden mb-2">
                  <div
                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-purple-500 to-cyan-500 transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-xs text-gray-400 text-right">{Math.round(progress)}% Complete</p>
              </div>

              {/* Question Card */}
              <div className="glassmorphism rounded-2xl p-12 mb-8 min-h-[300px] flex flex-col justify-center">
                <div className="text-center space-y-6">
                  <div className="text-6xl animate-bounce">🎵</div>
                  <h1 className="text-3xl sm:text-4xl font-black text-white">
                    {QUESTIONS[currentQuestion]}
                  </h1>
                  <p className="text-gray-400 text-sm">Select your answer to continue</p>
                </div>
              </div>

              {/* Answer Buttons */}
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 mb-8">
                {['Yes', 'No', 'Maybe', 'Not Sure'].map((btn) => (
                  <button
                    key={btn}
                    onClick={() => handleAnswer(btn)}
                    className="glow-border-cyan rounded-lg py-4 font-bold uppercase tracking-wider text-white hover:shadow-cyan-500/50 hover:scale-105 transition-all duration-300 relative group overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="relative">{btn}</span>
                  </button>
                ))}
              </div>

              {/* Skip Button */}
              <div className="text-center">
                <button
                  onClick={() => handleAnswer('Skip')}
                  className="text-gray-500 hover:text-gray-300 text-sm font-semibold transition-colors"
                >
                  Skip Question →
                </button>
              </div>
            </>
          ) : (
            <>
              {/* Results Section */}
              <div className="space-y-8">
                {/* Dramatic Reveal */}
                <div className="glassmorphism rounded-2xl p-12 text-center space-y-6 pulse-glow">
                  <div className="text-7xl animate-bounce">✨</div>
                  <h1 className="text-5xl font-black neon-purple">WE FOUND IT!</h1>
                  <p className="text-gray-400">Your song has been revealed</p>
                </div>

                {/* Song Card */}
                <div className="glow-border-purple rounded-2xl p-12">
                  <div className="flex flex-col items-center text-center space-y-6">
                    {/* Album Cover Placeholder */}
                    <div className="w-40 h-40 rounded-lg bg-gradient-to-br from-purple-600 to-cyan-600 flex items-center justify-center text-6xl font-black text-white shadow-2xl">
                      ♪
                    </div>

                    {/* Song Details */}
                    <div>
                      <h2 className="text-4xl font-black text-white mb-2">{mockResult.title}</h2>
                      <p className="text-xl text-cyan-400">{mockResult.artist}</p>
                      <p className="text-sm text-gray-400 mt-4">{mockResult.year}</p>
                    </div>

                    {/* Confidence Meter */}
                    <div className="w-full space-y-2">
                      <div className="text-sm font-bold text-white">
                        CONFIDENCE: <span className="neon-cyan">{mockResult.confidence}%</span>
                      </div>
                      <div className="relative h-3 bg-gray-800 rounded-full overflow-hidden">
                        <div
                          className="absolute inset-y-0 left-0 bg-gradient-to-r from-purple-500 to-cyan-500"
                          style={{ width: `${mockResult.confidence}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-4">
                  <button className="glow-border-purple rounded-lg py-4 font-bold uppercase tracking-wider text-white hover:scale-105 transition-all">
                    Correct! ✓
                  </button>
                  <button className="glow-border-pink rounded-lg py-4 font-bold uppercase tracking-wider text-white hover:scale-105 transition-all">
                    Try Again ↻
                  </button>
                </div>

                {/* Navigation */}
                <Link
                  href="/gallery"
                  className="block text-center text-gray-400 hover:text-cyan-400 text-sm font-semibold transition-colors"
                >
                  View Gallery →
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </main>
  )
}
