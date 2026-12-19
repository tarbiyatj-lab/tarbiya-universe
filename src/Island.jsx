import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { GOALS, WHY } from './data.js'

const rand = (s) => { const n = Math.sin(s * 91.7) * 43758.5453; return n - Math.floor(n) }

// A wobbly rounded shape that always hugs the content, however tall it gets.
function blob(w, h, grow, seed, tall) {
  const P = tall ? 14 : 7
  const wobble = tall ? 12 : 46
  if (tall) h += 70
  const N = 22
  const pts = Array.from({ length: N }, (_, i) => {
    const a = (i / N) * Math.PI * 2
    const c = Math.cos(a), s = Math.sin(a)
    const k = Math.pow(Math.abs(c) ** P + Math.abs(s) ** P, -1 / P)
    const wob = grow + (rand(seed + i) - 0.5) * wobble
    return [c * k * (w / 2 + wob), s * k * (h / 2 + wob)]
  })
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`
  for (let i = 0; i < N; i++) {
    const p0 = pts[(i - 1 + N) % N], p1 = pts[i], p2 = pts[(i + 1) % N], p3 = pts[(i + 2) % N]
    d += `C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`
  }
  return d + 'Z'
}

export default function Island({ data, compact, awake, spotlight, boxes, decor, sign, onVisit, children }) {
  const ref = useRef(null)
  const [size, setSize] = useState(null)
  const [anchor, setAnchor] = useState(null) // half the first measured height, so growing content never jumps
  const [x, y] = compact ? data.tall : data.wide
  const width = data.id === 'hub' ? (compact ? 380 : 940) : compact ? 380 : 1060

  useLayoutEffect(() => {
    const el = ref.current
    const read = () => {
      const s = { w: el.offsetWidth, h: el.offsetHeight }
      boxes.current[data.id] = { x, y: y - (anchor ?? s.h / 2) + s.h / 2, ...s }
      setSize((p) => (p && p.w === s.w && p.h === s.h ? p : s))
    }
    read()
    const ro = new ResizeObserver(read)
    ro.observe(el)
    return () => ro.disconnect()
  }, [x, y, boxes, data.id, anchor])
  useLayoutEffect(() => {
    let live = true
    const set = () => live && ref.current && setAnchor(ref.current.offsetHeight / 2)
    set()
    document.fonts.ready.then(set)
    return () => { live = false }
  }, [compact])

  const pad = compact ? 12 : 46
  const d = useMemo(() => size && {
    halo: blob(size.w, size.h, pad + 78, data.seed, compact), foam: blob(size.w, size.h, pad + 42, data.seed + 1, compact), land: blob(size.w, size.h, pad + 12, data.seed, compact),
  }, [size, pad, data.seed, compact])

  return (
    <section
      ref={ref}
      data-island={data.id}
      aria-label={data.name}
      className={awake ? 'absolute' : 'asleep absolute'}
      style={{ left: x, top: anchor === null ? y : y - anchor, width, transform: anchor === null ? 'translate(-50%, -50%)' : 'translateX(-50%)' }}
    >
      {d && (
        <svg aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 overflow-visible" width="1" height="1">
          <path d={d.halo} fill="#62D3CA" />
          <path d={d.foam} fill="#B5F0E8" />
          <path d={d.land} fill={data.edge} stroke="#26143F" strokeWidth="7" transform="translate(0 26)" />
          <path d={d.land} fill={data.color} stroke="#26143F" strokeWidth="7" />
          {spotlight && <path className="spot" d={d.foam} fill="none" stroke="#fff" strokeWidth="16" />}
          {decor && !compact && <g>{decor(size.w / 2 + pad, size.h / 2 + pad)}</g>}
        </svg>
      )}
      <div className="relative" inert={sign || undefined}>{children}</div>
      {sign && (
        <button type="button" onClick={onVisit} aria-label={`Go to ${data.name}`} className="group absolute -inset-12 grid place-items-center rounded-[160px]">
          <span className={`font-fat rounded-[70px] border-[14px] border-ink bg-paper text-center leading-none shadow-[0_22px_0_#26143f] transition-transform group-hover:-translate-y-4 group-hover:rotate-2 ${compact ? 'w-[590px] px-5 py-6 text-[92px]' : 'px-14 py-9 text-[124px]'}`}>{data.name}{GOALS[data.id] && <span className={`mt-3 block font-sans font-extrabold leading-none ${compact ? 'text-[68px]' : 'text-[64px]'}`}>{GOALS[data.id].goal}</span>}</span>
        </button>
      )}
    </section>
  )
}

/* ---------- shared bits ---------- */

// Title, the result up front, and the product thinking one click away.
export function Head({ id, title, children, compact }) {
  const [open, setOpen] = useState(false)
  const { proof, sub, rows } = WHY[id]
  const { goal, how, worth } = GOALS[id]
  return (
    <>
    <header className={compact ? 'mb-4' : 'mb-4 flex items-end justify-between gap-8'}>
      <div>
        <h2 className={`font-fat leading-none ${compact ? 'text-[68px]' : 'text-[64px]'}`}>{title}</h2>
        <p className={`mt-2 font-semibold ${compact ? 'text-[18px]' : 'max-w-[620px] text-[21px] leading-snug'}`}>{children}</p>
      </div>
      <div className={compact ? 'mt-3 flex items-center justify-between gap-3' : 'w-[330px] shrink-0 pb-1'}>
        <p className={compact ? 'min-w-0' : 'mb-2'}><span className={`font-fat block leading-none ${compact ? 'text-[23px]' : 'text-[31px]'}`}>{proof}</span><span className="block text-[16px] font-semibold leading-tight">{sub}</span></p>
        <Btn onClick={() => setOpen(true)} className={`beat shrink-0 ${compact ? '!px-3 text-[17px]' : 'text-[19px]'}`}>{compact ? 'How I decided' : 'See how I decided'}</Btn>
      </div>
      <Cover open={open} onClose={() => setOpen(false)} title={`${title}: how I decided`} compact={compact}>
        <dl className={compact ? 'space-y-4' : 'flex flex-1 flex-col justify-evenly gap-5 pb-4'}>
          {rows.map(([k, v], i) => (
            <motion.div key={k} initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.06 * i, type: 'spring', stiffness: 260, damping: 20 }} className={compact ? '' : 'grid grid-cols-[200px_1fr] items-baseline gap-6'}>
              <dt className={`font-fat leading-tight ${compact ? 'text-[23px]' : 'text-[36px]'}`}>{k}</dt>
              <dd className={`font-semibold leading-snug ${compact ? 'text-[18px]' : 'text-[29px]'}`}>{v}</dd>
            </motion.div>
          ))}
        </dl>
      </Cover>
    </header>
    <div className={`bg-ink font-semibold leading-snug text-paper ${compact ? 'mb-5 rounded-[22px] p-3 text-[17px]' : 'mb-5 flex items-center gap-4 rounded-full py-1.5 pl-1.5 pr-5 text-[18px]'}`}>
      <p className={`shrink-0 rounded-full bg-mango px-4 py-1 font-extrabold text-ink ${compact ? 'mb-2 w-fit' : ''}`}>Goal: {goal}</p>
      <p>{how} <span className="text-mango">{worth}</span></p>
    </div>
    </>
  )
}

// A sheet of paper that slides over the island it belongs to.
export function Cover({ open, onClose, title, compact, children }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div role="region" aria-label={title} initial={{ scale: 0.85, rotate: -2, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} transition={{ type: 'spring', stiffness: 280, damping: 21 }}
          className={`ink absolute inset-x-0 top-0 z-20 rounded-[36px] bg-paper shadow-[0_12px_0_#26143f] ${compact ? 'min-h-[640px] p-5' : 'flex min-h-full flex-col p-10'}`}>
          <div className="mb-6 flex items-start justify-between gap-4">
            <h3 className={`font-fat leading-none ${compact ? 'text-[28px]' : 'text-[40px]'}`}>{title}</h3>
            <Btn tone="coral" icon="x" autoFocus onClick={onClose} className="shrink-0">Close</Btn>
          </div>
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

const FILL = { mango: 'bg-mango', coral: 'bg-coral', paper: 'bg-paper', leaf: 'bg-leaf', sky: 'bg-sky', blush: 'bg-blush' }
const ICONS = { go: 'M3 10h12M10 4l6 6-6 6', x: 'M5 5l10 10M15 5L5 15', down: 'M10 2v11M5 8l5 5 5-5M3 17h14' }
export const Icon = ({ name = 'go', className = 'size-[18px]' }) => <svg viewBox="0 0 20 20" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="3.400" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICONS[name]} /></svg>

// Buttons that do something carry an arrow. Buttons that pick an option carry a radio dot.
export const Btn = ({ tone = 'mango', className = '', icon = 'go', children, ...p }) => (
  <button type="button" className={`chunky text-[18px] ${FILL[tone]} ${className}`} {...p}>
    {'aria-pressed' in p && <span aria-hidden="true" className="grid size-[19px] shrink-0 place-items-center rounded-full border-[3px] border-current">{p['aria-pressed'] && <span className="size-[7px] rounded-full bg-mango" />}</span>}
    <span>{children}</span>
    {!('aria-pressed' in p) && icon && <Icon name={icon} />}
  </button>
)
// A tapping hand on the one thing to press first. It leaves once you have pressed it.
export const Tap = ({ show = true, className = '', children }) => (
  <span className={`relative inline-flex ${className}`}>
    {children}
    {show && (
      <svg aria-hidden="true" className="tap pointer-events-none absolute -bottom-7 right-1 z-10" width="46" height="52" viewBox="0 0 46 52" fill="#FFFDF6" stroke="#26143F" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M14 30V8a4.500 4.500 0 0 1 9 0v15l13 3c4 1 6 4 5 8l-3 10c-1 4-3 5-7 5H21c-3 0-5-1-7-4L5 34c-3-5 3-9 6-6Z" /><path d="M23 23v6M30 25v5" fill="none" />
      </svg>
    )}
  </span>
)
export const LinkBtn = ({ tone = 'mango', className = '', href, children, ...p }) => (
  <a href={href} draggable="false" {...(/^https?:/.test(href) ? { target: '_blank', rel: 'noreferrer' } : {})} className={`chunky text-[18px] ${FILL[tone]} ${className}`} {...p}>{children}{/^https?:/.test(href) ? <svg viewBox="0 0 20 20" width="20" height="20" className="shrink-0" fill="none" stroke="currentColor" strokeWidth="3.600" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 16L16 4M7 4h9v9" /></svg> : <Icon />}</a>
)

export const Palm = ({ x, y, s = 1, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <g className="sway">
      <path d="M0 0C-6-40 4-80 22-112" fill="none" stroke="#26143F" strokeWidth="24" strokeLinecap="round" />
      <path d="M0 0C-6-40 4-80 22-112" fill="none" stroke="#B8713D" strokeWidth="13" strokeLinecap="round" />
      {['M22-112C-10-150-50-140-66-104C-36-118-8-118 22-112', 'M22-112C50-152 92-144 108-108C78-122 50-120 22-112', 'M22-112C8-158 30-186 64-190C48-164 40-140 22-112', 'M22-112C-10-120-44-96-44-62C-22-84 0-98 22-112', 'M22-112C56-118 84-92 84-58C64-82 46-98 22-112'].map((p) => (
        <path key={p} d={p + 'Z'} fill="#46B03C" stroke="#26143F" strokeWidth="6" strokeLinejoin="round" />
      ))}
    </g>
  </g>
)
export const Rock = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#26143F" strokeWidth="6" strokeLinejoin="round">
    <path d="M-46 0C-50-34-24-52 2-48C34-46 52-24 48 0Z" fill="#B9A7CF" /><path d="M-22-26q10-10 22-8" fill="none" stroke="#fff" strokeLinecap="round" />
  </g>
)
