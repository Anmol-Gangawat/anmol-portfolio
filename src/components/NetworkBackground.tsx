import { useEffect, useRef } from 'react'

interface Point { x: number; y: number; vx: number; vy: number }

export default function NetworkBackground({ count = 70 }: { count?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = ref.current
    const ctx = cv?.getContext('2d')
    if (!cv || !ctx) return
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, raf = 0

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      w = cv.offsetWidth; h = cv.offsetHeight
      cv.width = w * dpr; cv.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    addEventListener('resize', resize)

    const pts: Point[] = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
    }))

    const frame = () => {
      ctx.clearRect(0, 0, w, h)
      pts.forEach((a, i) => {
        if (!still) {
          a.x += a.vx; a.y += a.vy
          if (a.x < 0 || a.x > w) a.vx *= -1
          if (a.y < 0 || a.y > h) a.vy *= -1
        }
        ctx.fillStyle = 'rgba(110,170,240,.9)'
        ctx.beginPath(); ctx.arc(a.x, a.y, 1.6, 0, Math.PI * 2); ctx.fill()
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j]
          const d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d < 200) {
            ctx.strokeStyle = `rgba(90,150,230,${0.95 * (1 - d / 200)})`
            ctx.lineWidth = 1.2
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
          }
        }
      })
      if (!still) raf = requestAnimationFrame(frame)
    }
    frame()

    return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize) }
  }, [count])

  return <canvas id="net" ref={ref} aria-hidden="true" />
}