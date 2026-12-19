import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { byId, GOALS, ISLANDS, TOUR } from './data.js'
import Tarbiya from './Tarbiya.jsx'

const S = { fill: 'none', stroke: '#26143F', strokeWidth: 3.4, strokeLinecap: 'round', strokeLinejoin: 'round' }
const ICON = {
  azaadi: <><rect x="15" y="5" width="10" height="18" rx="5" fill="#FFFDF6" /><path d="M9 18a11 11 0 0 0 22 0M20 29v6M14 35h12" /></>,
  proddaily: <><path d="M7 8h22v24H11a4 4 0 0 1-4-4Z" fill="#FFFDF6" /><path d="M29 15h5v13a4 4 0 0 1-8 0M13 15h10M13 21h10M13 27h6" /></>,
  gatekeeper: <><rect x="7" y="13" width="26" height="19" rx="6" fill="#FFFDF6" /><path d="M20 13V6M15 21v3M25 21v3M16 28h8" /><circle cx="20" cy="5" r="2" fill="#FF5D5D" /></>,
  payrail: <><rect x="5" y="10" width="30" height="21" rx="4" fill="#FFFDF6" /><path d="M5 17h30" strokeWidth="6" /><path d="M11 25h7" /></>,
  splitlane: <><rect x="7" y="6" width="26" height="11" rx="3" fill="#FFFDF6" /><rect x="7" y="23" width="26" height="11" rx="3" fill="#FFFDF6" /><path d="M13 11.500h.1M13 28.500h.1M20 11.500h7M20 28.500h7" /></>,
  sahaay: <path d="M20 33C6 24 5 15 10 10c4-4 8-2 10 2 2-4 6-6 10-2 5 5 4 14-10 23Z" fill="#FFFDF6" />,
}

export default function Dock({ here, visited, spotlight, onGo }) {
  return (
    <nav aria-label="Teleport dock" className="ink fixed bottom-2 left-1/2 z-10 flex -translate-x-1/2 gap-1 rounded-[26px] bg-paper p-1.5 shadow-[0_6px_0_#26143f] md:bottom-4 md:gap-2 md:p-2">
      {ISLANDS.map((i) => (
        <motion.button key={i.id} type="button" onClick={() => onGo(i.id)} aria-label={`Teleport to ${i.name}`} aria-current={here === i.id ? 'location' : undefined}
          whileHover={{ y: -8, scale: 1.08 }} whileTap={{ scale: 0.88 }} animate={spotlight === i.id ? { y: [0, -16, 0, -7, 0] } : { y: 0 }} transition={{ type: spotlight === i.id ? 'tween' : 'spring', duration: 0.7, stiffness: 400, damping: 14 }}
          className="relative flex flex-col items-center rounded-[18px] px-0.5 pt-0.5 md:px-1.5">
          <span className="ink relative grid size-[42px] place-items-center overflow-hidden rounded-[15px] md:size-[50px]" style={{ background: i.color, boxShadow: here === i.id ? '0 0 0 4px #FF5D5D' : 'none' }}>
            {i.id === 'hub' ? <Tarbiya headOnly className="h-full w-full" /> : <svg viewBox="0 0 40 40" className="size-[30px] md:size-[36px]" {...S} aria-hidden="true">{ICON[i.id]}</svg>}
          </span>
          <span className={`mt-1 hidden text-[13px] leading-none md:block ${here === i.id ? 'font-extrabold' : 'font-semibold'}`}>{i.name}</span>
          {visited.has(i.id) && <span title="Visited" className="absolute -right-0.5 -top-1 grid size-[17px] place-items-center rounded-full border-[2.5px] border-ink bg-leaf"><svg viewBox="0 0 10 10" className="size-2"><path d="M1.500 5.500 4 8l4.500-6" fill="none" stroke="#26143F" strokeWidth="2" /></svg></span>}
        </motion.button>
      ))}
    </nav>
  )
}

// Walk the projects in order. Big tabs on the screen edges; on phones a bar above the dock, so they never cover the text.
export function TourNav({ at, compact, onGo, onFinish }) {
  const i = TOUR.indexOf(at) // -1 at the hub
  const prev = i < 0 ? null : i === 0 ? 'hub' : TOUR[i - 1]
  const next = TOUR[i + 1]
  const nextLabel = next ? `Next: ${byId[next].name}, ${GOALS[next].what}` : 'Finish: about me'
  const goNext = () => (next ? onGo(next) : onFinish())
  const arrow = (d, size) => <svg viewBox="0 0 20 20" className={`shrink-0 ${size}`} fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
  const L = 'M12 4L6 10l6 6', R = 'M8 4l6 6-6 6'
  if (compact) {
    if (i < 0) return null
    const b = 'ink pointer-events-auto flex min-h-[50px] items-center gap-2 rounded-[18px] px-2.5 text-left shadow-[0_5px_0_#26143f] active:translate-y-1'
    return (
      <nav aria-label="Project tour" className="pointer-events-none fixed inset-x-0 bottom-[90px] z-10 flex justify-center gap-2 md:bottom-[122px]">
        <button type="button" onClick={() => onGo(prev)} aria-label={`Previous: ${byId[prev].name}`} className={`${b} bg-paper`}>{arrow(L, 'size-[20px]')}</button>
        <button type="button" onClick={goNext} aria-label={nextLabel} className={`${b} bg-mango`}>
          <span className="leading-tight"><span className="block text-[14px] font-semibold">{next ? 'Next project' : 'Finish'}</span><span className="block whitespace-nowrap text-[17px] font-extrabold">{next ? byId[next].name : 'About me'}</span></span>{arrow(R, 'size-[20px]')}
        </button>
      </nav>
    )
  }
  const tab = 'ink fixed top-[42%] z-10 flex min-h-[104px] -translate-y-1/2 flex-col items-center justify-center gap-1 py-3 text-center shadow-[0_6px_0_#26143f] transition-[width,filter] hover:brightness-105 active:brightness-95 w-[58px] min-[1140px]:w-[122px] px-1.5'
  const words = (top, name, what) => <span className="hidden leading-tight min-[1140px]:block"><span className="block text-[15px] font-semibold">{top}</span><span className="block text-[19px] font-extrabold">{name}</span>{what && <span className="mt-0.5 block text-[14px] font-semibold leading-[1.15]">{what}</span>}</span>
  return (
    <nav aria-label="Project tour">
      {prev && <button type="button" onClick={() => onGo(prev)} aria-label={`Previous: ${byId[prev].name}`} className={`${tab} -left-1 rounded-r-[26px] bg-paper`}>{arrow(L, 'size-[34px]')}{words('Previous', i === 0 ? 'Start' : byId[prev].name)}</button>}
      <button type="button" onClick={goNext} aria-label={nextLabel} className={`${tab} -right-1 rounded-l-[26px] bg-mango`}>
        {arrow(R, 'size-[34px]')}{next ? words(i < 0 ? 'Start here' : 'Next', i < 0 ? 'Project 1' : byId[next].name, GOALS[next].what) : words('Finish', 'About me')}
      </button>
    </nav>
  )
}

export function ZoomPad({ cam, onOverview }) {
  const b = 'ink grid size-[46px] place-items-center rounded-[15px] bg-paper shadow-[0_4px_0_#26143f] transition-transform hover:-translate-y-0.5 active:translate-y-1'
  const icon = (d) => <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#26143F" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
  return (
    <div className="fixed right-3 z-10 flex flex-col gap-2 max-md:bottom-[84px] md:bottom-[172px] md:right-4 max-[1180px]:md:bottom-[112px]">
      <button type="button" className={`${b} max-md:hidden`} aria-label="Zoom in" onClick={() => cam.zoomStep(1.35)}>{icon('M12 4v16M4 12h16')}</button>
      <button type="button" className={`${b} max-md:hidden`} aria-label="Zoom out" onClick={() => cam.zoomStep(1 / 1.35)}>{icon('M4 12h16')}</button>
      <button type="button" className={b} aria-label="Show the whole map" onClick={onOverview}>{icon('M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6')}</button>
    </div>
  )
}

export function MiniMap({ cam, boxes, here, onGrab }) {
  const view = useRef(null)
  const svg = useRef(null)
  useEffect(() => cam.subscribe((c) => {
    const w = c.vw / c.z, h = c.vh / c.z
    const r = view.current
    if (!r) return
    r.setAttribute('x', c.x - w / 2); r.setAttribute('y', c.y - h / 2); r.setAttribute('width', w); r.setAttribute('height', h)
  }), [cam])
  const move = (e) => {
    if (e.type === 'pointermove' && !e.buttons) return
    const r = svg.current.getBoundingClientRect()
    if (e.type === 'pointerdown') { onGrab(); cam.stop(); e.currentTarget.setPointerCapture(e.pointerId) }
    cam.x = ((e.clientX - r.left) / r.width - 0.5) * 4600
    cam.y = ((e.clientY - r.top) / r.height - 0.5) * 3500
    cam.apply()
  }
  return (
    <div className="ink fixed bottom-4 right-4 z-10 hidden overflow-hidden rounded-[20px] bg-sea shadow-[0_6px_0_#26143f] min-[1180px]:block">
      <svg ref={svg} viewBox="-2300 -1750 4600 3500" width="184" height="140" className="block cursor-crosshair touch-none" onPointerDown={move} onPointerMove={move} role="img" aria-label="Mini-map. Drag to move around.">
        {ISLANDS.map((i) => {
          const b = boxes.current[i.id]
          return <rect key={i.id} x={i.wide[0] - (b?.w ?? 1000) / 2} y={i.wide[1] - (b?.h ?? 740) / 2} width={b?.w ?? 1000} height={b?.h ?? 740} rx="200" fill={i.color} stroke={here === i.id ? '#FF5D5D' : '#26143F'} strokeWidth={here === i.id ? 90 : 60} />
        })}
        <rect ref={view} rx="90" fill="#fff" fillOpacity=".25" stroke="#FFFDF6" strokeWidth="60" />
      </svg>
    </div>
  )
}
