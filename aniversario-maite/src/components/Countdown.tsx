'use client'

import { useEffect, useState } from 'react'
import { party } from '@/data/party'

type Parts = { days: number; hours: number; minutes: number; seconds: number }

function calc(target: number): Parts {
  const diff = Math.max(0, target - Date.now())
  const days = Math.floor(diff / 86_400_000)
  const hours = Math.floor((diff % 86_400_000) / 3_600_000)
  const minutes = Math.floor((diff % 3_600_000) / 60_000)
  const seconds = Math.floor((diff % 60_000) / 1000)
  return { days, hours, minutes, seconds }
}

export default function Countdown() {
  const target = new Date(party.eventStartIso).getTime()
  const [parts, setParts] = useState<Parts>(() => calc(target))
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setReady(true)
    setParts(calc(target))
    const id = window.setInterval(() => setParts(calc(target)), 1000)
    return () => window.clearInterval(id)
  }, [target])

  const items = [
    { label: 'Dias', value: parts.days },
    { label: 'Horas', value: parts.hours },
    { label: 'Min', value: parts.minutes },
    { label: 'Seg', value: parts.seconds },
  ]

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-3" aria-live="polite">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-2xl bg-white/80 px-2 py-3 text-center shadow-card ring-1 ring-blush-200/70"
        >
          <p className="font-display text-2xl font-semibold text-blush-500 sm:text-3xl">
            {ready ? String(item.value).padStart(2, '0') : '--'}
          </p>
          <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-ink-600 sm:text-xs">
            {item.label}
          </p>
        </div>
      ))}
    </div>
  )
}
