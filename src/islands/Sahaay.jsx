import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { LINKS } from '../data.js'
import { prefersCalm, useRunner } from '../hooks.js'
import { Btn, Head, Icon, LinkBtn, Tap } from '../Island.jsx'

// 70 clinics in a sunflower spiral. Deliberately nowhere in particular.
const CLINICS = Array.from({ length: 70 }, (_, i) => {
  const a = i * 2.39996
  const r = Math.sqrt(i + 0.6) * 22.4
  return [310 + Math.cos(a) * r * 1.48, 205 + Math.sin(a) * r]
})
const EACH = 3600000 / 70
const money = (n) => (n >= 1e6 ? `€${(n / 1e6).toFixed(1)}M` : `€${Math.round(n / 1000)}K`)

const BADGES = [
  ['HEC Paris MBA', 'Tech and AI track', '#FFB81F', <path key="a" d="M4 18L24 8L44 18L24 28Z M12 23V34Q24 42 36 34V23M44 18V31" />],
  ['President, HEC Product Management Club', '187 members, 18 speaker sessions', '#FF9EB5', <path key="b" d="M8 34L5 14L16 22L24 8L32 22L43 14L40 34Z M9 40H39" />],
  ['10+ years in banking, payments and software', 'Engineer first, product next', '#A6DD5C', <path key="c" d="M17 14L5 24L17 34M31 14L43 24L31 34M27 10L21 38" fill="none" />],
]

export default function Sahaay({ compact, onWin }) {
  const [lit, setLit] = useState([0])
  const run = useRunner()
  const on = new Set(lit)
  const all = lit.length === 70
  useEffect(() => { if (all) onWin() }, [all]) // eslint-disable-line
  const light = (i) => setLit((l) => (l.includes(i) ? l : [...l, i]))
  const hover = (e) => {
    if (e.pointerType === 'touch' && e.type === 'pointermove' && !e.buttons) return
    const r = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - r.left) / r.width) * 620
    const y = ((e.clientY - r.top) / r.height) * 410
    CLINICS.forEach(([cx, cy], i) => { if (Math.hypot(cx - x, cy - y) < 27) light(i) })
  }
  const everyone = () => run(async (wait) => {
    if (all) { setLit([0]); return }
    if (prefersCalm()) { CLINICS.forEach((_, i) => light(i)); return }
    for (let i = 0; i < 70; i++) { light(i); await wait(26) }
  })

  return (
    <div>
      <Head id="sahaay" title="Sahaay Health" compact={compact}>A shared trust ledger for eldercare homes and clinics. Move across the map, or press the button, to bring 70 of them online.</Head>
      <div className={compact ? 'space-y-5' : 'grid grid-cols-[1fr_330px] gap-7'}>
        <div className="ink relative overflow-hidden rounded-[36px] bg-[#1F2A5C] shadow-[0_10px_0_#26143f]">
          <svg data-nopan viewBox="0 0 620 410" className="block w-full touch-none cursor-pointer" onPointerMove={hover} onPointerDown={hover} role="img" aria-label={`${lit.length} of 70 clinics connected`}>
            {lit.slice(1).map((c, k) => {
              const [x1, y1] = CLINICS[lit[k]]
              const [x2, y2] = CLINICS[c]
              return Math.hypot(x1 - x2, y1 - y2) < 175 && <motion.path key={c} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.3 }} d={`M${x1} ${y1}L${x2} ${y2}`} stroke="#FFD45C" strokeWidth="3" opacity=".55" />
            })}
            {CLINICS.map(([x, y], i) => (
              <g key={i} transform={`translate(${x} ${y})`}>
                {on.has(i) && <circle r="21" fill="#FFD45C" opacity=".28" />}
                <motion.g initial={false} animate={{ scale: on.has(i) ? 1 : 0.72 }} transition={{ type: 'spring', stiffness: 420, damping: 9 }}>
                  <path d="M-12 11V-3L0-13L12-3V11Z" fill={on.has(i) ? '#FFD45C' : '#4A5A9E'} stroke={on.has(i) ? '#FFFDF6' : '#6E7EC4'} strokeWidth="3" strokeLinejoin="round" />
                  <path d="M0-5V7M-6 1H6" stroke={on.has(i) ? '#FF5D5D' : '#8A99DA'} strokeWidth="4" strokeLinecap="round" />
                </motion.g>
              </g>
            ))}
          </svg>
        </div>
        <div>
          <p className="text-[19px] font-semibold leading-snug">It started with 40 doctor and patient interviews that I did first-hand. Then the sums: what does it earn if 70 facilities come on board?</p>
          <p className={`font-fat mt-4 leading-none tabular-nums ${compact ? 'text-[58px]' : 'text-[70px]'}`}>{money(lit.length * EACH)}</p>
          <p className="text-[18px] font-bold">modelled recurring revenue, from {lit.length} of 70 clinics</p>
          <Tap show={!all} className="mt-4 w-full"><Btn className="w-full" onClick={everyone}>{all ? 'Start again' : 'Light up all 70'}</Btn></Tap>
        </div>
      </div>

      <div className={`mt-6 flex gap-4 ${compact ? 'flex-col' : ''}`}>
        {BADGES.map(([t, s, c, icon], i) => (
          <motion.div key={t} whileHover={{ rotate: i % 2 ? 3 : -3, scale: 1.03 }} transition={{ type: 'spring', stiffness: 300, damping: 9 }} className="flex flex-1 items-center gap-3">
            <span className="ink grid size-[66px] shrink-0 place-items-center rounded-full" style={{ background: c }}><svg viewBox="0 0 48 48" width="40" height="40" fill="#FFFDF6" stroke="#26143F" strokeWidth="4.500" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">{icon}</svg></span>
            <span><span className="block text-[19px] font-extrabold leading-tight">{t}</span><span className="text-[17px] font-semibold">{s}</span></span>
          </motion.div>
        ))}
      </div>

      {/* the pier */}
      <div className={`relative mt-7 ${compact ? '' : 'px-4'}`}>
        <div aria-hidden="true" className="absolute inset-x-0 top-1/2 -bottom-3 rounded-[16px] border-4 border-ink" style={{ background: 'repeating-linear-gradient(90deg, #C98448 0 56px, #26143F 56px 60px)' }} />
        <div className={`relative gap-3 ${compact ? 'grid grid-cols-2 px-3 pb-3' : 'flex justify-center pb-5'}`}>
          {__CV_READY__
            ? <a href={LINKS.cv} download="Tarbiya_Jamil_CV.pdf" draggable="false" className={`chunky glow bg-mango text-[19px] ${compact ? 'col-span-2' : 'px-6'}`}>Download CV<Icon name="down" /></a>
            : <LinkBtn href={LINKS.cvRequest} className={`glow text-[19px] ${compact ? 'col-span-2' : 'px-6'}`}>Request CV</LinkBtn>}
          <LinkBtn href={LINKS.linkedin} tone="sky" className="px-6 text-[19px]">LinkedIn</LinkBtn>
          <LinkBtn href={LINKS.github} tone="paper" className="px-6 text-[19px]">GitHub</LinkBtn>
          <LinkBtn href={LINKS.email} tone="coral" className={compact ? 'col-span-2 text-[19px]' : 'px-6 text-[19px]'}>tarbiya.jamil@hec.edu</LinkBtn>
        </div>
      </div>
    </div>
  )
}
