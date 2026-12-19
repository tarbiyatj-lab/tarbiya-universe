import { useEffect, useMemo, useRef, useState } from 'react'
import { animate, motion } from 'framer-motion'
import { prefersCalm } from '../hooks.js'
import { Btn, Head, Tap } from '../Island.jsx'

const SEGMENTS = [
  { id: 'cafe', name: 'Corner café', volume: 400000, rate: 0.016, top: [3, 11, 7, 16] },
  { id: 'shop', name: 'Online boutique', volume: 2000000, rate: 0.019, top: [0, 7, 14, 9] },
  { id: 'box', name: 'Subscription box', volume: 5000000, rate: 0.021, top: [5, 0, 12, 17] },
  { id: 'cross', name: 'Cross-border shop', volume: 12000000, rate: 0.024, top: [14, 5, 2, 11] },
]
const TOTAL = 19
const KEEP = 4
const SPAN = TOTAL - KEEP
const rnd = (a, b) => { const n = Math.sin(a * 12.9 + b * 78.2) * 43758.5; return n - Math.floor(n) }
const euro = (n) => '€' + Math.round(n).toLocaleString('en-GB')
const COLORS = ['#FF5D5D', '#FFB81F', '#5AB8FF', '#B48BFF']

export default function PayRail({ compact, onWin }) {
  const [seg, setSeg] = useState(SEGMENTS[1])
  const [cut, setCut] = useState(0) // how many vendors the scorer has ruled out
  const anim = useRef(null)
  useEffect(() => () => anim.current?.stop(), [])

  const order = useMemo(() => {
    const s = SEGMENTS.indexOf(seg)
    const rest = Array.from({ length: TOTAL }, (_, i) => i).filter((i) => !seg.top.includes(i)).sort((a, b) => rnd(b, s + 1) - rnd(a, s + 1))
    return [...seg.top, ...rest]
  }, [seg])

  const sweep = (to) => {
    anim.current?.stop()
    if (prefersCalm()) return setCut(to)
    anim.current = animate(cut, to, { duration: 1.9, ease: 'easeInOut', onUpdate: (v) => setCut(Math.round(v)) })
  }

  const scoring = cut > 0 && cut < SPAN
  const left = TOTAL - cut
  const p = cut / SPAN
  const done = left === KEEP
  useEffect(() => { if (done) onWin() }, [done]) // eslint-disable-line
  const fees = seg.volume * seg.rate
  const saved = fees * 0.7 * 0.2 * p

  return (
    <div>
      <Head id="payrail" title="PayRail Scorer" compact={compact}>A shop needs a partner to handle its card payments. Nineteen are on the list, and engineers only have time for a few. Which four are worth it?</Head>
      <div className={compact ? 'space-y-4' : 'grid grid-cols-[1fr_350px] gap-7'}>
        <div className={`ink relative overflow-hidden rounded-[36px] bg-[#EFFBD9] shadow-[0_10px_0_#26143f]`}>
          <svg viewBox="0 0 640 420" className="block w-full" role="img" aria-label={`${left} of 19 payment partners left for the ${seg.name}`}>
            {/* rails appear as the field narrows */}
            {[0, 1, 2, 3].map((i) => {
              const y = 66 + i * 96
              return (
                <motion.g key={i} animate={{ opacity: p ** 2 }}>
                  <path d={`M118 210C200 210 190 ${y} 270 ${y}H470C540 ${y} 530 210 566 210`} fill="none" stroke="#26143F" strokeWidth="17" />
                  <path d={`M118 210C200 210 190 ${y} 270 ${y}H470C540 ${y} 530 210 566 210`} fill="none" stroke={COLORS[i]} strokeWidth="8" />
                  {done && <path className="flow" d={`M118 210C200 210 190 ${y} 270 ${y}H470C540 ${y} 530 210 566 210`} fill="none" stroke="#fff" strokeWidth="5" strokeDasharray="8 22" strokeLinecap="round" />}
                </motion.g>
              )
            })}
            {Array.from({ length: TOTAL }, (_, i) => {
              const rank = order.indexOf(i)
              const inPlay = rank < left
              const a = i * 2.39996
              const r = 38 * Math.sqrt(i + 0.5)
              const sx = 326 + Math.cos(a) * r * 1.08
              const sy = 214 + Math.sin(a) * r * 0.98
              const winner = rank < KEEP
              const q = p ** 1.5
              const x = winner ? sx + (370 - sx) * q : sx
              const y = winner ? sy + (66 + rank * 96 - sy) * q : sy
              return (
                <motion.g key={i} animate={{ x, y: inPlay ? y : 455, scale: inPlay ? (winner ? 1 + p * 0.5 : 1) : 0.5, opacity: inPlay ? 1 : 0 }} transition={{ type: 'spring', stiffness: 130, damping: inPlay ? 13 : 24 }} initial={false}>
                  <circle r="25" fill={winner && p > 0.4 ? COLORS[rank] : '#FFFDF6'} stroke="#26143F" strokeWidth="5" />
                  <text textAnchor="middle" y="8" fontSize="22" fontFamily="Bagel Fat One" fill="#26143F">{i + 1}</text>
                </motion.g>
              )
            })}
            {done && order.slice(0, KEEP).map((v, i) => (
              <motion.g key={v} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 + i * 0.15 }}>
                <rect x="206" y={50 + i * 96} width="124" height="32" rx="16" fill="#FFFDF6" stroke="#26143F" strokeWidth="4" /><text x="268" y={72 + i * 96} textAnchor="middle" fontSize="18" fontWeight="800" fill="#26143F">Score {94 - i * 4}</text>
              </motion.g>
            ))}
            <g fontSize="20" fontWeight="800" fill="#26143F" textAnchor="middle"><text x="66" y="288">The shop</text><text x="580" y="288">Its bank</text></g>
            {/* merchant and bank */}
            <g transform="translate(66 210)" stroke="#26143F" strokeWidth="6" strokeLinejoin="round">
              <rect x="-42" y="-14" width="84" height="62" fill="#FFFDF6" /><rect x="-10" y="12" width="24" height="36" fill="#93D2FF" />
              <path d="M-52-14L-42-48H42L52-14Z" fill="#FF5D5D" /><path d="M-18-14L-14-48H14L18-14Z" fill="#FFFDF6" />
            </g>
            <g transform="translate(586 210)" stroke="#26143F" strokeWidth="6" strokeLinejoin="round">
              <path d="M-36 -14H36V40H-36Z" fill="#FFFDF6" /><path d="M-44-14L0-48L44-14Z" fill="#FFB81F" /><path d="M-18-12V38M0-12V38M18-12V38" /><path d="M-44 42H44" strokeWidth="10" strokeLinecap="round" />
            </g>
          </svg>
          <p className="ink absolute bottom-3 left-3 rounded-full bg-paper px-4 text-[18px] font-bold">{done ? 'These 4 are worth a call' : scoring ? `Comparing volume, effort and fees. ${left} left` : '19 partners. Every circle is one.'}</p>
        </div>

        <div>
          <p className="mb-2 text-[18px] font-bold">1. Pick a shop</p>
          <div className="grid grid-cols-2 gap-2.5">
            {SEGMENTS.map((s) => <Btn key={s.id} tone="paper" className="!px-2 text-[17px]" aria-pressed={seg.id === s.id} onClick={() => { setSeg(s); sweep(0) }}>{s.name}</Btn>)}
          </div>
          <p className="mb-2 mt-5 text-[18px] font-bold leading-tight">2. Let my tool score all 19</p>
          <Tap show={cut === 0} className="w-full"><Btn className="w-full text-[21px]" disabled={scoring} onClick={() => sweep(done ? 0 : SPAN)}>{done ? 'Start again' : scoring ? 'Scoring' : 'Score all 19'}</Btn></Tap>
          <p className="mt-2.5 text-[16px] font-semibold leading-snug">It compares merchant volume, technical effort and fees, the same way for everyone.</p>
          <div className="mt-5" aria-live="off">
            <p className="text-[18px] font-bold leading-none">3. What the shop saves a year</p>
            <p className={`font-fat leading-tight tabular-nums ${compact ? 'text-[50px]' : 'text-[60px]'}`}>{euro(saved)}</p>
            <p className="text-[16px] font-semibold leading-snug">{euro(seg.volume)} in sales × {(seg.rate * 100).toFixed(1)}% fees × 70% through the top 4 × {Math.round(20 * p)}% off. Made-up shops and scores, real method.</p>
          </div>
        </div>
      </div>
      <div className={`mt-6 flex gap-5 ${compact ? 'flex-col' : 'items-center'}`}>
        <svg viewBox="0 0 90 96" className="h-[92px] shrink-0 self-center" stroke="#26143F" strokeWidth="6" strokeLinejoin="round" aria-hidden="true"><path d="M20 10H70V36C70 56 58 64 45 64S20 56 20 36Z" fill="#FFB81F" /><path d="M20 18H6C6 36 12 42 22 44M70 18H84C84 36 78 42 68 44" fill="none" /><path d="M45 64V78M26 88H64" strokeLinecap="round" strokeWidth="9" /><text x="45" y="48" textAnchor="middle" stroke="none" fill="#26143F" fontFamily="Bagel Fat One" fontSize="32">1</text></svg>
        <p className={`font-semibold leading-snug ${compact ? 'text-[18px]' : 'text-[20px]'}`}>
          What really happened: at Worldline I built an LLM tool that scored 19 payment partners across 5 European regions. 4 of them held 70% of the value, and that supported a renegotiation 20% below the first ask. Also 1st place at the Worldline x HEC MBA Hackathon, for a recurring payments growth strategy.
        </p>
      </div>
    </div>
  )
}
