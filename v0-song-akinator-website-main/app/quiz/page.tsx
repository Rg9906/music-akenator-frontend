'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function QuizPage() {
  const router = useRouter()

  useEffect(() => {
    router.push('/play')
  }, [router])

  return null
}
