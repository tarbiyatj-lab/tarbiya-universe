import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { prefersCalm } from './hooks.js'

/* Want her to look more like you? Change these. */
const LOOK = {
  skin: '#F0BE97', skinShade: '#D99D75', blush: '#F2766B', lips: '#C8434F',
  hair: '#2B1A18', hairShine: '#6B4034', blazer: '#C99474', blazerDark: '#A87355', tee: '#1E1A2B', gold: '#FFB81F',
}
const INK = '#26143F'
const MOUTHS = [
  { d: 'M180 221Q200 226 220 221Q214 240 200 240Q186 240 180 221Z', tongue: true },
  { d: 'M188 220Q200 214 212 220Q215 236 200 238Q185 236 188 220Z', tongue: false },
  { d: 'M176 221Q200 224 224 221Q216 232 200 232Q184 232 176 221Z', tongue: false },
  { d: 'M183 220Q200 222 217 220Q218 246 200 247Q182 246 183 220Z', tongue: true },
]

export default function Tarbiya({ talking, headOnly, className = '', style }) {
  const ref = useRef(null)
  const [blink, setBlink] = useState(false)
  const [mouth, setMouth] = useState(0)
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const ex = useSpring(px, { stiffness: 220, damping: 22 })
  const ey = useSpring(py, { stiffness: 220, damping: 22 })
  const tilt = useSpring(0, { stiffness: 60, damping: 12 })

  useEffect(() => {
    const look = (e) => {
      const r = ref.current?.getBoundingClientRect()
      if (!r) return
      const dx = e.clientX - (r.left + r.width / 2)
      const dy = e.clientY - (r.top + r.height * (headOnly ? 0.55 : 0.38))
      const d = Math.hypot(dx, dy) || 1
      const pull = Math.min(1, d / 160)
      px.set((dx / d) * 5 * pull)
      py.set((dy / d) * 5.5 * pull)
      tilt.set(Math.max(-5, Math.min(5, dx / 130)))
    }
    window.addEventListener('pointermove', look)
    return () => window.removeEventListener('pointermove', look)
  }, [px, py, tilt, headOnly])

  useEffect(() => {
    if (prefersCalm()) return
    let t
    const loop = () => {
      t = setTimeout(() => { setBlink(true); setTimeout(() => setBlink(false), 130); loop() }, 1800 + Math.random() * 3200)
    }
    loop()
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (!talking || prefersCalm()) return
    const t = setInterval(() => setMouth((m) => (m + 1 + Math.floor(Math.random() * 3)) % MOUTHS.length), 105)
    return () => clearInterval(t)
  }, [talking])

  const line = { stroke: INK, strokeWidth: 6, strokeLinejoin: 'round', strokeLinecap: 'round' }
  const m = MOUTHS[mouth]

  const head = (
    <motion.g style={{ rotate: tilt, originX: '200px', originY: '260px', transformBox: 'view-box' }}>
      <path d="M128 150C126 92 158 74 200 74S274 92 272 150C273 204 246 258 200 260C154 258 127 204 128 150Z" fill={LOOK.skin} {...line} />
      <ellipse cx="150" cy="210" rx="15" ry="9" fill={LOOK.blush} opacity=".5" />
      <ellipse cx="250" cy="210" rx="15" ry="9" fill={LOOK.blush} opacity=".5" />
      {/* eyes */}
      <motion.g animate={{ scaleY: blink ? 0.08 : 1 }} transition={{ duration: 0.07 }} style={{ originX: '200px', originY: '178px', transformBox: 'view-box' }}>
        {[168, 232].map((cx) => (
          <g key={cx}>
            <ellipse cx={cx} cy="178" rx="19" ry="20.5" fill="#fff" stroke={INK} strokeWidth="5" />
            <motion.g style={{ x: ex, y: ey }}>
              <circle cx={cx} cy="179" r="13.5" fill="#4A2413" />
              <circle cx={cx} cy="179" r="7.5" fill={INK} />
              <circle cx={cx + 5} cy="173" r="4.6" fill="#fff" />
            </motion.g>
          </g>
        ))}
        <path d="M147 170q-8-2-11-9M253 170q8-2 11-9M151 161q-5-4-6-10M249 161q5-4 6-10" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      </motion.g>
      <motion.path d="M150 144Q166 133 184 141" fill="none" stroke={LOOK.hair} strokeWidth="9" strokeLinecap="round" animate={{ y: talking ? [0, -5, 0] : 0 }} transition={talking ? { repeat: Infinity, duration: 1.1 } : {}} />
      <motion.path d="M216 141Q234 133 250 144" fill="none" stroke={LOOK.hair} strokeWidth="9" strokeLinecap="round" animate={{ y: talking ? [0, -8, 0] : -3 }} transition={talking ? { repeat: Infinity, duration: 0.9 } : {}} />
      <path d="M198 188q-9 15 4 16" fill="none" stroke={LOOK.skinShade} strokeWidth="6" strokeLinecap="round" />
      {talking ? (
        <g>
          <path d={m.d} fill="#6B1630" stroke={LOOK.lips} strokeWidth="5" strokeLinejoin="round" />
          {m.tongue && <ellipse cx="200" cy="237" rx="9" ry="4.5" fill="#F2766B" />}
        </g>
      ) : (
        <path d="M177 219Q200 246 223 219Q200 227 177 219Z" fill="#fff" stroke={LOOK.lips} strokeWidth="6" strokeLinejoin="round" />
      )}
      {/* fringe */}
      <path d="M118 214C100 122 126 50 204 48C282 50 302 124 284 218C276 178 270 146 246 122C222 108 196 96 178 88C172 112 142 130 134 158C126 178 124 196 118 214Z" fill={LOOK.hair} {...line} />
      <path d="M206 66Q244 74 262 106" fill="none" stroke={LOOK.hairShine} strokeWidth="9" strokeLinecap="round" />
    </motion.g>
  )
  const hairBack = <path className={headOnly ? '' : 'hair'} d="M204 50C112 46 92 128 96 200C98 262 74 330 82 412C98 428 132 424 146 408L254 408C270 426 306 426 320 410C326 330 302 262 304 200C308 128 296 54 204 50Z" fill={LOOK.hair} {...line} />

  if (headOnly) {
    return <svg ref={ref} viewBox="80 34 240 240" className={className} style={style} aria-hidden="true">{hairBack}{head}</svg>
  }

  return (
    <motion.svg ref={ref} viewBox="40 30 360 440" className={className} style={{ overflow: 'visible', ...style }} role="img" aria-label="Cartoon Tarbiya, waving with one hand and holding a laptop with the other"
      animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 3.4, ease: 'easeInOut' }}>
      <ellipse cx="205" cy="466" rx="150" ry="17" fill="#26143F" opacity=".18" />
      {hairBack}
      
      {/* waving arm */}
      <motion.g
        animate={talking ? { rotate: [0, 13, -4, 9, 0] } : { rotate: [0, 0, 16, -4, 16, -4, 0] }}
        transition={{ repeat: Infinity, duration: talking ? 1.7 : 3.6, ease: 'easeInOut' }}
        style={{ originX: '288px', originY: '362px', transformBox: 'view-box' }}
      >
        <path d="M286 362Q344 398 352 318" fill="none" stroke={INK} strokeWidth="58" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M286 362Q344 398 352 318" fill="none" stroke={LOOK.blazer} strokeWidth="46" strokeLinecap="round" strokeLinejoin="round" />
        <g stroke={INK} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" fill={LOOK.skin}>
          <path d="M333 296C320 286 316 270 324 266C331 263 338 274 340 278L335 240C334 228 347 227 349 238L353 262L357 232C359 220 372 223 371 234L369 264L378 244C383 234 394 240 391 250L382 288C379 304 368 311 353 311C344 311 338 304 333 296Z" />
        </g>
        <path d="M328 313Q352 324 377 313" fill="none" stroke={INK} strokeWidth="16" strokeLinecap="round" />
        <path d="M328 313Q352 324 377 313" fill="none" stroke={LOOK.gold} strokeWidth="7" strokeLinecap="round" />
      </motion.g>
      {/* body */}
      <path d="M176 244L174 300Q200 324 226 300L224 244Z" fill={LOOK.skinShade} {...line} />
      <path d="M92 466C90 388 96 324 160 304L240 304C304 324 310 388 308 466Z" fill={LOOK.blazer} {...line} />
      <path d="M164 302L176 466L226 466L238 302Q200 336 164 302Z" fill={LOOK.tee} {...line} />
      <path d="M160 304L140 344L160 356L152 372L178 430L166 304ZM240 304L262 344L242 356L250 372L224 430L236 304Z" fill={LOOK.blazerDark} {...line} />
      <path d="M112 196C106 262 92 330 98 398C112 416 136 412 144 392C150 340 136 300 132 250Z" fill={LOOK.hair} {...line} />
      <path d="M290 196C296 262 306 330 302 396C288 414 264 410 258 390C252 340 266 300 270 250Z" fill={LOOK.hair} {...line} />
      <path d="M118 290q-6 40-4 78M286 290q6 40 2 78" fill="none" stroke={LOOK.hairShine} strokeWidth="7" strokeLinecap="round" />
      {head}
      {/* laptop arm */}
      <path d="M112 356Q62 402 92 432L128 438" fill="none" stroke={INK} strokeWidth="56" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M112 356Q62 402 92 432L128 438" fill="none" stroke={LOOK.blazer} strokeWidth="44" strokeLinecap="round" strokeLinejoin="round" />
      <g transform="rotate(-5 190 420)">
        <rect x="112" y="376" width="152" height="92" rx="12" fill="#CFE8F5" {...line} />
        <circle cx="152" cy="420" r="17" fill={LOOK.gold} stroke={INK} strokeWidth="5" />
        <path d="M145 420l5 6 10-11" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M188 408l-11 12 11 12M222 408l11 12-11 12M211 402l-9 36" fill="none" stroke="#FF5D5D" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <path d="M118 424q22-8 26 4t-8 16l-20 4" fill={LOOK.skin} {...line} />
    </motion.svg>
  )
}
