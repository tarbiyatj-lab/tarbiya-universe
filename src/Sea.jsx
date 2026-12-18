import { useEffect, useRef } from 'react'
import { prefersCalm } from './hooks.js'

const hash = (a, b, s = 0) => { const n = Math.sin(a * 127.1 + b * 311.7 + s * 74.7) * 43758.5453; return n - Math.floor(n) }

/* Two HTML5 canvases: the sea doodles under the islands, and the clouds over them.
   Clouds only show when you are zoomed out, so they never cover anything readable. */
export default function Sea({ cam, front }) {
  const ref = useRef(null)
  useEffect(() => {
    const cv = ref.current
    const g = cv.getContext('2d')
    const calm = prefersCalm()
    let raf
    let W, H, dpr
    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      W = window.innerWidth; H = window.innerHeight
      cv.width = W * dpr; cv.height = H * dpr
    }
    size()
    window.addEventListener('resize', size)

    const sea = (t) => {
      let cell = 230
      while (cell * cam.z < 85) cell *= 2
      const x0 = cam.x - W / 2 / cam.z, y0 = cam.y - H / 2 / cam.z
      const s = cell * cam.z
      const u = Math.min(s / 230, 1.25)
      g.lineCap = 'round'
      for (let i = Math.floor(x0 / cell) - 1; i * cell < x0 + W / cam.z + cell; i++) {
        for (let j = Math.floor(y0 / cell) - 1; j * cell < y0 + H / cam.z + cell; j++) {
          const r = hash(i, j), q = hash(i, j, 1)
          const px = (i * cell + q * cell * 0.8 - x0) * cam.z
          const py = (j * cell + hash(i, j, 2) * cell * 0.8 - y0) * cam.z + Math.sin(t * 1.2 + r * 20) * 5 * u
          if (r < 0.62) {
            g.strokeStyle = r < 0.3 ? '#7FDDD5' : '#34ADA6'
            g.lineWidth = 6 * u
            g.beginPath()
            const w = (24 + q * 20) * u
            g.moveTo(px - w, py)
            g.quadraticCurveTo(px - w / 2, py - 15 * u, px, py)
            g.quadraticCurveTo(px + w / 2, py + 15 * u, px + w, py)
            g.stroke()
          } else if (r < 0.8) {
            const k = (0.4 + 0.6 * Math.abs(Math.sin(t * 1.6 + q * 9))) * 15 * u
            g.fillStyle = '#E9FFFB'
            g.beginPath()
            g.moveTo(px, py - k); g.quadraticCurveTo(px, py, px + k, py); g.quadraticCurveTo(px, py, px, py + k)
            g.quadraticCurveTo(px, py, px - k, py); g.quadraticCurveTo(px, py, px, py - k)
            g.fill()
          } else if (r < 0.88) {
            // a small fish going about its day
            const fx = px + Math.sin(t * 0.5 + q * 9) * 45 * u
            const d = Math.cos(t * 0.5 + q * 9) > 0 ? 1 : -1
            g.fillStyle = '#34ADA6'
            g.beginPath(); g.ellipse(fx, py, 20 * u, 11 * u, 0, 0, 7); g.fill()
            g.beginPath(); g.moveTo(fx - 15 * d * u, py); g.lineTo(fx - 32 * d * u, py - 11 * u); g.lineTo(fx - 32 * d * u, py + 11 * u); g.fill()
          }
        }
      }
    }
    const born = performance.now() / 1000
    const PUFFS = [[-70, 10, 42], [-28, -18, 54], [28, -10, 60], [76, 12, 40], [10, 22, 48]]
    const clouds = (t) => {
      const a = Math.min(1, Math.max(0, (0.5 - cam.z) / 0.2))
      cv.style.opacity = a
      if (!a) return
      const par = cam.z * 1.35
      const age = calm ? 9 : t - born
      for (let n = 0; n < (age < 4 ? 22 : 11); n++) {
        const opening = n >= 11 // these ones only exist to part at the start
        const span = 6800
        let wx = ((hash(n, 5) * span + t * (14 + hash(n, 7) * 16)) % span) - span / 2
        let wy = (n % 2 ? 1 : -1) * (1480 + hash(n, 9) * 500)
        if (opening) {
          wx = (((n - 11) % 4) - 1.5) * 1150
          wy = (Math.floor((n - 11) / 4) - 1) * 950
          wx += Math.sign(wx) * age * age * 900
        }
        const x = W / 2 + (wx - cam.x) * par, y = H / 2 + (wy - cam.y) * par
        const s = (1.5 + hash(n, 3) * 1.4) * par
        for (const [grow, dy, col] of [[6, 0, '#26143F'], [0, 0, '#D9F3F4'], [-7, -7, '#FFFFFF']]) {
          g.fillStyle = col
          for (const [ox, oy, r] of PUFFS) { g.beginPath(); g.arc(x + ox * s, y + (oy + dy) * s, Math.max(0, (r + grow) * s), 0, 7); g.fill() }
        }
      }
    }
    const frame = (ms) => {
      g.setTransform(dpr, 0, 0, dpr, 0, 0)
      g.clearRect(0, 0, W, H)
      ;(front ? clouds : sea)(calm ? 10 : ms / 1000)
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', size) }
  }, [cam, front])
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 h-full w-full" style={{ zIndex: front ? 5 : 0 }} />
}
