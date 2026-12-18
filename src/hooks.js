import { useCallback, useEffect, useRef, useState } from 'react'

export const prefersCalm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function useCompact() {
  const q = '(max-width: 820px)'
  const [c, set] = useState(() => window.matchMedia(q).matches)
  useEffect(() => {
    const m = window.matchMedia(q)
    const on = () => set(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  return c
}

// Runs a little async script of timed steps. Starting a new one (or unmounting) cancels the old one.
const STOP = Symbol('stop')
export function useRunner() {
  const token = useRef(0)
  useEffect(() => () => { token.current++ }, [])
  return useCallback(async (script) => {
    const mine = ++token.current
    const wait = (ms) => new Promise((ok, no) => setTimeout(() => (mine === token.current ? ok() : no(STOP)), ms))
    try { await script(wait) } catch (e) { if (e !== STOP) throw e }
  }, [])
}

// Types text out. `turn` changes whenever the same text should be typed again.
export function useTyper(text, turn, onDone) {
  const [n, setN] = useState(0)
  const done = useRef(onDone)
  done.current = onDone
  useEffect(() => {
    let i = 0
    let timer
    setN(0)
    if (prefersCalm()) { setN(text.length); done.current?.(); return }
    const tick = () => {
      i = Math.min(text.length, i + 2)
      setN(i)
      if (i >= text.length) { done.current?.(); return }
      const ch = text[i - 1]
      timer = setTimeout(tick, /[.?!:]/.test(ch) && text[i] === ' ' ? 90 : 15)
    }
    timer = setTimeout(tick, 120)
    return () => clearTimeout(timer)
  }, [text, turn])
  return { shown: text.slice(0, n), typing: n < text.length }
}
