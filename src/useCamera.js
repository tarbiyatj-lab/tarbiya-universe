import { useEffect, useMemo, useRef } from 'react'
import { animate } from 'framer-motion'
import { prefersCalm } from './hooks.js'

const MIN = 0.1
const MAX = 2
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

/* The camera looks at world point (x, y) with zoom z.
   It lives outside React state, so panning never re-renders the islands. */
export function useCamera(stageRef, worldRef) {
  const onTouch = useRef(null)
  const cam = useMemo(() => {
    const listeners = new Set()
    let anim = null
    const c = {
      x: 0, y: 0, z: 0.16,
      get vw() { return window.innerWidth },
      get vh() { return window.innerHeight },
      subscribe(fn) { listeners.add(fn); fn(c); return () => listeners.delete(fn) },
      apply() {
        c.x = clamp(c.x, -2700, 2700)
        c.y = clamp(c.y, -2300, 2300)
        c.z = clamp(c.z, MIN, MAX)
        if (worldRef.current) {
          worldRef.current.style.transform = `translate(${c.vw / 2 - c.x * c.z}px, ${c.vh / 2 - c.y * c.z}px) scale(${c.z})`
        }
        listeners.forEach((fn) => fn(c))
      },
      stop() { anim?.stop(); anim = null },
      fly(x, y, z, duration) {
        c.stop()
        const from = { x: c.x, y: c.y, lz: Math.log(c.z) }
        const lz = Math.log(clamp(z, MIN, MAX))
        if (prefersCalm()) { c.x = x; c.y = y; c.z = Math.exp(lz); c.apply(); return Promise.resolve() }
        const dist = Math.hypot(x - c.x, y - c.y)
        const dip = clamp(dist / 2600, 0, 0.6) // pull back on long trips, like a hop between islands
        anim = animate(0, 1, {
          duration: duration ?? clamp(0.55 + dist / 2400, 0.55, 1.35),
          ease: [0.45, 0, 0.15, 1],
          onUpdate: (t) => {
            c.x = from.x + (x - from.x) * t
            c.y = from.y + (y - from.y) * t
            c.z = Math.exp(from.lz + (lz - from.lz) * t - dip * Math.sin(Math.PI * t))
            c.apply()
          },
        })
        return anim
      },
      zoomAt(factor, sx = c.vw / 2, sy = c.vh / 2) {
        const wx = c.x + (sx - c.vw / 2) / c.z
        const wy = c.y + (sy - c.vh / 2) / c.z
        c.z = clamp(c.z * factor, MIN, MAX)
        c.x = wx - (sx - c.vw / 2) / c.z
        c.y = wy - (sy - c.vh / 2) / c.z
        c.apply()
      },
      zoomStep(factor) { c.fly(c.x, c.y, c.z * factor, 0.3) },
      panBy(dx, dy) { c.x -= dx / c.z; c.y -= dy / c.z; c.apply() },
      glide(vx, vy) {
        if (prefersCalm() || Math.hypot(vx, vy) < 60) return
        let last = 0
        anim = animate(0, 1, {
          duration: 0.9, ease: [0.1, 0.7, 0.3, 1],
          onUpdate: (t) => { c.panBy(vx * 0.28 * (t - last), vy * 0.28 * (t - last)); last = t },
        })
      },
    }
    return c
  }, [stageRef, worldRef])

  useEffect(() => {
    const el = stageRef.current
    const ptrs = new Map()
    let panning = false
    let start = null
    let pinch = null
    let trail = []
    let swallow = false

    const touched = () => { cam.stop(); onTouch.current?.() }
    const down = (e) => {
      if (e.button > 0 || e.target.closest('[data-nopan]')) return
      cam.stop()
      ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY })
      start = { x: e.clientX, y: e.clientY }
      trail = []
      swallow = false
      if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 } }
    }
    const move = (e) => {
      const p = ptrs.get(e.pointerId)
      if (!p) return
      const dx = e.clientX - p.x
      const dy = e.clientY - p.y
      if (!panning && ptrs.size === 1) {
        if (Math.hypot(e.clientX - start.x, e.clientY - start.y) < 6) return
        panning = true
        swallow = true
        touched()
        el.classList.add('grabbing')
        try { el.setPointerCapture(e.pointerId) } catch { /* pointer already gone */ }
      }
      p.x = e.clientX
      p.y = e.clientY
      if (ptrs.size === 2 && pinch) {
        swallow = true
        touched()
        const [a, b] = [...ptrs.values()]
        const d = Math.hypot(a.x - b.x, a.y - b.y)
        const mx = (a.x + b.x) / 2
        const my = (a.y + b.y) / 2
        cam.panBy(mx - pinch.mx, my - pinch.my)
        cam.zoomAt(d / pinch.d, mx, my)
        pinch = { d, mx, my }
      } else if (panning) {
        cam.panBy(dx, dy)
        trail.push({ t: performance.now(), x: e.clientX, y: e.clientY })
        if (trail.length > 6) trail.shift()
      }
    }
    const up = (e) => {
      if (!ptrs.delete(e.pointerId)) return
      pinch = null
      if (ptrs.size === 0) {
        el.classList.remove('grabbing')
        if (panning && trail.length > 1) {
          const a = trail[0]
          const b = trail[trail.length - 1]
          const dt = (b.t - a.t) / 1000
          if (dt > 0.005 && performance.now() - b.t < 60) cam.glide((b.x - a.x) / dt, (b.y - a.y) / dt)
        }
        panning = false
        setTimeout(() => { swallow = false }, 0)
      }
    }
    const click = (e) => { if (swallow) { e.preventDefault(); e.stopPropagation() } }
    const wheel = (e) => {
      e.preventDefault()
      touched()
      const unit = e.deltaMode === 1 ? 18 : 1
      const dy = clamp(e.deltaY * unit, -140, 140)
      if (!e.ctrlKey && Math.abs(e.deltaX) > Math.abs(e.deltaY)) cam.panBy(-e.deltaX, 0)
      else cam.zoomAt(Math.exp(-dy * (e.ctrlKey ? 0.011 : 0.0022)), e.clientX, e.clientY)
    }
    const resize = () => cam.apply()
    el.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    el.addEventListener('click', click, true)
    el.addEventListener('wheel', wheel, { passive: false })
    window.addEventListener('resize', resize)
    cam.apply()
    return () => {
      el.removeEventListener('pointerdown', down)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
      el.removeEventListener('click', click, true)
      el.removeEventListener('wheel', wheel)
      window.removeEventListener('resize', resize)
    }
  }, [cam, stageRef])

  return [cam, onTouch]
}
