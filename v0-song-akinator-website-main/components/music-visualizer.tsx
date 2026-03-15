'use client'

import { useEffect, useRef } from 'react'

export function MusicVisualizer() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    const bars = 32
    const barWidth = canvas.width / bars
    const barHeights: number[] = Array(bars).fill(0).map(() => Math.random() * canvas.height * 0.6)

    let animationId: number

    const animate = () => {
      // Clear canvas with slight fade
      ctx.fillStyle = 'rgba(7, 7, 7, 0.1)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Update and draw bars
      for (let i = 0; i < bars; i++) {
        const targetHeight = Math.random() * canvas.height * 0.7
        barHeights[i] += (targetHeight - barHeights[i]) * 0.1

        const x = i * barWidth + barWidth * 0.2
        const y = canvas.height - barHeights[i]

        // Gradient color based on position
        const hue = (i / bars) * 360
        ctx.fillStyle = `hsl(${hue}, 100%, 50%)`
        ctx.shadowColor = `hsl(${hue}, 100%, 50%)`
        ctx.shadowBlur = 10

        ctx.fillRect(x, y, barWidth * 0.6, barHeights[i])
      }

      ctx.shadowBlur = 0
      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => cancelAnimationFrame(animationId)
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-32 rounded-lg bg-gradient-to-b from-purple-900/20 to-cyan-900/20"
    />
  )
}
