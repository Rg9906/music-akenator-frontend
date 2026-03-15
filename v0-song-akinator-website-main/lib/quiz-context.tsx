'use client'

import React, { createContext, useContext, useState } from 'react'

export interface QuizAnswer {
  questionId: number
  answer: 'yes' | 'no' | 'maybe'
}

export interface Song {
  id: number
  title: string
  artist: string
  genre: string
  description: string
  mood: string
}

interface QuizContextType {
  currentQuestion: number
  answers: QuizAnswer[]
  guessedSong: Song | null
  pastResults: Song[]
  addAnswer: (answer: QuizAnswer) => void
  setSong: (song: Song) => void
  addToGallery: (song: Song) => void
  resetQuiz: () => void
}

const QuizContext = createContext<QuizContextType | undefined>(undefined)

export const MOCK_SONGS: Song[] = [
  {
    id: 1,
    title: 'Midnight Dreams',
    artist: 'Luna Echo',
    genre: 'Synthwave',
    description: 'A haunting synthwave track with neon vibes',
    mood: 'Melancholic'
  },
  {
    id: 2,
    title: 'Electric Pulse',
    artist: 'Neon Syndicate',
    genre: 'Cyberpunk',
    description: 'High-energy electronic music',
    mood: 'Energetic'
  },
  {
    id: 3,
    title: 'Cosmic Journey',
    artist: 'Space Travelers',
    genre: 'Ambient',
    description: 'Ethereal ambient soundscape',
    mood: 'Peaceful'
  },
  {
    id: 4,
    title: 'Urban Vibes',
    artist: 'City Lights',
    genre: 'Hip-Hop',
    description: 'Contemporary hip-hop beats',
    mood: 'Cool'
  },
  {
    id: 5,
    title: 'Ocean Waves',
    artist: 'Aqua Soul',
    genre: 'Chillwave',
    description: 'Relaxing wave-inspired music',
    mood: 'Relaxed'
  }
]

export function QuizProvider({ children }: { children: React.ReactNode }) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<QuizAnswer[]>([])
  const [guessedSong, setGuessedSong] = useState<Song | null>(null)
  const [pastResults, setPastResults] = useState<Song[]>([])

  const addAnswer = (answer: QuizAnswer) => {
    setAnswers([...answers, answer])
    setCurrentQuestion(currentQuestion + 1)
  }

  const setSong = (song: Song) => {
    setGuessedSong(song)
  }

  const addToGallery = (song: Song) => {
    setPastResults([...pastResults, song])
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setAnswers([])
    setGuessedSong(null)
  }

  return (
    <QuizContext.Provider value={{
      currentQuestion,
      answers,
      guessedSong,
      pastResults,
      addAnswer,
      setSong,
      addToGallery,
      resetQuiz
    }}>
      {children}
    </QuizContext.Provider>
  )
}

export function useQuiz() {
  const context = useContext(QuizContext)
  if (!context) {
    throw new Error('useQuiz must be used within QuizProvider')
  }
  return context
}
