'use client'

const dots = [
  { top: '8%', left: '8%', delay: '0s', size: 8 },
  { top: '14%', left: '78%', delay: '0.4s', size: 10 },
  { top: '28%', left: '18%', delay: '1s', size: 6 },
  { top: '36%', left: '88%', delay: '0.2s', size: 7 },
  { top: '58%', left: '6%', delay: '0.8s', size: 9 },
  { top: '72%', left: '82%', delay: '1.2s', size: 6 },
  { top: '86%', left: '22%', delay: '0.6s', size: 8 },
  { top: '48%', left: '48%', delay: '1.5s', size: 5 },
]

export default function Sparkles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {dots.map((d, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-gold-300 animate-twinkle"
          style={{
            top: d.top,
            left: d.left,
            width: d.size,
            height: d.size,
            animationDelay: d.delay,
            boxShadow: '0 0 12px rgba(226,190,90,0.7)',
          }}
        />
      ))}
    </div>
  )
}
