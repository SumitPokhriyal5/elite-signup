import { useState } from 'react'
import { useReducedMotion } from 'framer-motion'

const COLORS = ['#a855f7', '#ff3b30', '#ff9500', '#ffd60a', '#34c759', '#00c7be', '#0a84ff']

type Piece = {
  id: number
  left: number
  delay: number
  duration: number
  color: string
  drift: string
  spin: string
  width: number
  height: number
}

function makePieces(count: number): Piece[] {
  return Array.from({ length: count }, (_, id) => ({
    id,
    left: Math.random() * 100,
    delay: Math.random() * 0.9,
    duration: 2.6 + Math.random() * 1.6,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    drift: `${(Math.random() - 0.5) * 30}vw`,
    spin: `${360 + Math.random() * 720}deg`,
    width: 5 + Math.random() * 5,
    height: 9 + Math.random() * 8,
  }))
}

export function Confetti({ count = 36 }: { count?: number }) {
  const reduced = useReducedMotion()
  // Generated once — regenerating on every render would restart the fall
  const [pieces] = useState(() => makePieces(count))

  if (reduced) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden="true">
      {pieces.map((piece) => (
        <span
          key={piece.id}
          className="absolute top-0 rounded-[1px]"
          style={{
            left: `${piece.left}%`,
            width: piece.width,
            height: piece.height,
            background: piece.color,
            ['--drift' as string]: piece.drift,
            ['--spin' as string]: piece.spin,
            animation: `confetti-fall ${piece.duration}s ${piece.delay}s cubic-bezier(.25,.6,.4,1) forwards`,
          }}
        />
      ))}
    </div>
  )
}
