import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { byId, findAnswer, ANSWERS, FRONT, GREETING, ISLANDS, LINKS, ROUTES, TOUR } from './data.js'
import { prefersCalm, useCompact, useRunner } from './hooks.js'
import { useCamera } from './useCamera.js'
import Sea from './Sea.jsx'
import Island, { Icon, Palm, Rock } from './Island.jsx'
import Dock, { MiniMap, TourNav, ZoomPad } from './Dock.jsx'
import Hub from './Hub.jsx'
import { Goals, Reward, Summary } from './Extras.jsx'
import Tarbiya from './Tarbiya.jsx'
import Azaadi from './islands/Azaadi.jsx'
import ProdDaily from './islands/ProdDaily.jsx'
import Gatekeeper from './islands/Gatekeeper.jsx'
import PayRail from './islands/PayRail.jsx'
import SplitLane from './islands/SplitLane.jsx'
import Sahaay from './islands/Sahaay.jsx'

const PLAY = { azaadi: Azaadi, proddaily: ProdDaily, gatekeeper: Gatekeeper, payrail: PayRail, splitlane: SplitLane, sahaay: Sahaay }

// Scenery hangs off the edges of each island, outside the playable area.
const DECOR = {
  hub: (w, h) => <><Palm x={-w + 2} y={-h + 260} s={1.1} /><Rock x={w - 60} y={h - 4} s={0.9} /></>,
  azaadi: (w, h) => <><Palm x={w + 2} y={-h + 250} s={1} /><Rock x={-w + 60} y={h + 4} /></>,
  proddaily: (w, h) => <><Rock x={w - 40} y={-h + 70} s={0.8} /><Palm x={-w + 4} y={h - 60} s={1.1} flip /></>,
  gatekeeper: (w, h) => <><Rock x={-w + 20} y={-h + 60} s={0.8} /><Palm x={w - 6} y={h - 80} s={1.1} /></>,
  payrail: (w, h) => <><Palm x={w + 46} y={-h + 300} s={1} flip /><Rock x={-w + 30} y={h - 10} /></>,
  splitlane: (w, h) => <><Palm x={w + 2} y={-h + 250} s={1} /><Rock x={w - 60} y={h + 6} s={0.9} /></>,
  sahaay: (w, h) => <><Palm x={w + 2} y={-h + 250} s={1.1} /><Rock x={-w + 30} y={h - 20} s={0.9} /></>,
}

const curve = (a, b, i) => {
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2
  const bend = i % 2 ? 0.12 : -0.12
  return `M${a[0]} ${a[1]}Q${mx - (b[1] - a[1]) * bend} ${my + (b[0] - a[0]) * bend} ${b[0]} ${b[1]}`
}

function Routes({ compact }) {
  const at = (id) => byId[id][compact ? 'tall' : 'wide']
  const calm = prefersCalm()
  return (
    <svg aria-hidden="true" className="pointer-events-none absolute overflow-visible" width="1" height="1">
      {ROUTES.map(([a, b], i) => {
        const d = curve(at(a), at(b), i)
        return (
          <g key={a + b}>
            <path d={d} fill="none" stroke="#2C9F99" strokeWidth="20" strokeLinecap="round" opacity=".45" />
            <path className="march" d={d} fill="none" stroke="#FFFDF6" strokeWidth="10" strokeLinecap="round" strokeDasharray="22 22" />
            {!calm && i % 2 === 0 && (
              <g>
                <path d="M-34 4L34 4L20 24L-20 24Z M0-40L0 4L-24 4Z M6-30L6 4L24 4Z" fill={['#FFFDF6', '#FFB81F', '#FF9EB5'][(i / 2) % 3]} stroke="#26143F" strokeWidth="6" strokeLinejoin="round" />
                <animateMotion dur={`${17 + i * 2}s`} repeatCount="indefinite" path={d} keyPoints="0;1;0" keyTimes="0;.5;1" calcMode="linear" />
              </g>
            )}
          </g>
        )
      })}
    </svg>
  )
}

// Rubber ducks. Engineers will know.
const QUACKS = ['Quack. Have you tried reading the error?', "Quack. It's always DNS.", 'Quack. Explain it to me line by line.', 'Quack. Who approved this on a Friday?', 'Quack. Works on my pond.']
const DUCKS = { wide: [[-760, -500], [735, -560], [800, 480], [-770, 520]], tall: [[-310, -420], [312, -420], [312, 420], [-310, 440]] }
function Duck({ at: [x, y], i }) {
  const [quack, setQuack] = useState(null)
  const turns = useRef(0)
  const [rot, setRot] = useState(0)
  useEffect(() => {
    if (quack === null) return
    const t = setTimeout(() => setQuack(null), 2600)
    return () => clearTimeout(t)
  }, [quack])
  return (
    <div className="absolute" style={{ left: x, top: y, transform: 'translate(-50%,-50%)' }}>
      <AnimatePresence>
        {quack !== null && (
          <motion.div initial={{ scale: 0, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0 }} className="ink absolute bottom-full left-1/2 mb-2 w-[210px] rounded-[20px] bg-paper px-3 py-2 text-center text-[18px] font-bold" style={{ x: '-50%' }}>
            {QUACKS[quack]}
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button type="button" aria-label="Rubber duck" whileHover={{ scale: 1.12 }} whileTap={{ scale: 0.8 }} animate={{ rotate: rot }} transition={{ type: 'spring', stiffness: 160, damping: 9 }}
        onClick={() => { setRot((r) => r + 360); setQuack((i + turns.current++) % QUACKS.length) }}>
        <svg className="bob block" width="96" height="90" viewBox="0 0 96 90" stroke="#26143F" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
          <path d="M14 52C6 40 8 34 14 34C24 46 36 44 42 40C32 26 40 8 58 8C76 8 82 26 72 38C88 46 88 76 62 78L36 78C20 78 14 64 14 52Z" fill="#FFD93B" />
          <path d="M74 22L92 26L74 34Z" fill="#FF8A3D" /><circle cx="61" cy="23" r="4" fill="#26143F" stroke="none" /><path d="M34 58q12 10 24-2" fill="none" />
        </svg>
      </motion.button>
    </div>
  )
}

const START = window.location.hash.slice(1) // share a link like /#payrail

export default function App() {
  const stage = useRef(null)
  const world = useRef(null)
  const boxes = useRef({})
  const [cam, onTouch] = useCamera(stage, world)
  const compact = useCompact()
  const [here, setHere] = useState('hub')
  const [visited, setVisited] = useState(() => new Set())
  const [spotlight, setSpotlight] = useState(null)
  const [overviewed, setOverviewed] = useState(false)
  const [pocket, setPocket] = useState(true)
  const [line, setLine] = useState({ ...GREETING, turn: 0 })
  const [talking, setTalking] = useState(true)
  const [won, setWon] = useState(() => new Set())
  const [sheet, setSheet] = useState(null) // 'summary' | 'reward' | 'goals'
  const [stop, setStop] = useState('hub') // where Next and Previous count from
  const rewarded = useRef(false)
  const journey = useRunner()
  const lastGo = useRef('hub')

  const viewFor = useCallback((id) => {
    const b = boxes.current[id]
    const { vw, vh } = cam
    const top = compact ? 152 : cam.vw < 1140 ? 128 : 78
    const bottom = compact ? 150 : 112
    const side = compact ? 8 : 40
    const fitW = (vw - side * 2) / (b.w + (compact ? 22 : 170))
    const fitH = (vh - top - bottom) / (b.h + 56)
    let z = Math.min(fitW, fitH, 1.25)
    let y = b.y + (bottom - top) / 2 / z
    if (z < 0.57 || compact) {
      // Too tall to show whole and stay readable: fit the width, start at the top, let people pan down.
      z = Math.min(fitW, 1.25)
      if (b.h * z > vh - top - bottom) y = b.y - b.h / 2 + (vh / 2 - top - 10) / z
      else y = b.y + (bottom - top) / 2 / z
    }
    return [b.x, y, z]
  }, [cam, compact])

  const go = useCallback((id, duration) => {
    lastGo.current = id
    setStop(id)
    setVisited((v) => (v.has(id) ? v : new Set(v).add(id)))
    setSpotlight(id)
    setPocket(true)
    return cam.fly(...viewFor(id), duration)
  }, [cam, viewFor])

  const overview = useCallback(() => {
    lastGo.current = null
    const r = compact ? { w: 1780, h: 4450 } : { w: 4400, h: 3400 }
    cam.fly(0, compact ? -200 : 0, Math.min(cam.vw / r.w, (cam.vh - 170) / r.h))
  }, [cam, compact])

  // Opening shot: the whole map through the clouds, then down to Tarbiya.
  useEffect(() => {
    journey(async (wait) => {
      await wait(prefersCalm() ? 50 : 900)
      go(byId[START] ? START : 'hub', 1.7)
    })
    onTouch.current = () => { setPocket(false); lastGo.current = null; journey(async () => {}) }
  }, []) // eslint-disable-line

  // Resizing or rotating keeps you on the island you were looking at.
  useEffect(() => {
    let t
    const on = () => { clearTimeout(t); t = setTimeout(() => { if (lastGo.current) cam.fly(...viewFor(lastGo.current), 0.35) }, 160) }
    window.addEventListener('resize', on)
    return () => { clearTimeout(t); window.removeEventListener('resize', on) }
  }, [cam, viewFor])

  // Which island is the camera closest to?
  useEffect(() => cam.subscribe((c) => {
    let best = null
    let bd = Infinity
    for (const [id, b] of Object.entries(boxes.current)) {
      const d = Math.max(Math.abs(c.x - b.x) / (b.w / 2 + 160), Math.abs(c.y - b.y) / (b.h / 2 + 160))
      if (d < bd) { bd = d; best = id }
    }
    setOverviewed(c.z < 0.3 )
    const next = c.z < 0.3 || bd > 1.15 ? null : best
    setHere((p) => (p === next ? p : next))
  }), [cam])

  useEffect(() => { if (here) setVisited((v) => (v.has(here) ? v : new Set(v).add(here))) }, [here])
  useEffect(() => { if (here && !lastGo.current) setStop(here) }, [here])
  useEffect(() => { if (!spotlight) return; const t = setTimeout(() => setSpotlight(null), 3200); return () => clearTimeout(t) }, [spotlight])
  useEffect(() => { if (!here || here === 'hub') return; setPocket(true); const t = setTimeout(() => setPocket(false), compact ? 4200 : 7000); return () => clearTimeout(t) }, [here, compact])

  const ask = useCallback((q) => {
    const a = ANSWERS.find((x) => x.id === q) || findAnswer(q)
    journey(async () => {}) // cancel any trip still waiting to leave
    setTalking(true)
    setLine((l) => ({ ...a, turn: l.turn + 1 }))
  }, [journey])

  const lineDone = useCallback(() => {
    setTalking(false)
    if (line.go) journey(async (wait) => { await wait(prefersCalm() ? 4500 : 1500); go(line.go) })
  }, [line, go, journey])

  useEffect(() => {
    const key = (e) => {
      if (e.target.closest?.('input, textarea, dialog') || e.metaKey || e.ctrlKey || e.altKey) return
      const step = 130
      const acts = {
        ArrowLeft: () => cam.panBy(step, 0), ArrowRight: () => cam.panBy(-step, 0), ArrowUp: () => cam.panBy(0, step), ArrowDown: () => cam.panBy(0, -step),
        '+': () => cam.zoomStep(1.3), '=': () => cam.zoomStep(1.3), '-': () => cam.zoomStep(1 / 1.3), m: overview,
        n: () => { const next = TOUR[TOUR.indexOf(stop) + 1]; if (next) teleport(next) },
        p: () => { const i = TOUR.indexOf(stop); if (i >= 0) teleport(TOUR[i - 1] || 'hub') },
      }
      const n = Number(e.key)
      if (e.key !== ' ' && n >= 0 && n < ISLANDS.length) { journey(async () => {}); go(ISLANDS[n].id) }
      else if (acts[e.key]) { e.preventDefault(); if (e.key.startsWith('Arrow')) { cam.stop(); lastGo.current = null } acts[e.key]() }
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [cam, go, overview, journey, stop]) // eslint-disable-line

  // Tabbing into an island brings the camera along.
  const follow = (e) => {
    const id = e.target.closest('[data-island]')?.dataset.island
    if (id && id !== lastGo.current && id !== here && e.target.matches(':focus-visible')) go(id)
  }
  // Fixing an island's problem earns its stamp. All four earn the reward.
  const win = useCallback((id) => setWon((w) => (w.has(id) ? w : new Set(w).add(id))), [])
  const left = FRONT.quest.filter((id) => !won.has(id))
  useEffect(() => {
    if (left.length || rewarded.current || here === 'splitlane') return // it has four games: never interrupt them
    rewarded.current = true
    const t = setTimeout(() => setSheet('reward'), 2600) // let them enjoy the last fix first
    return () => clearTimeout(t)
  }, [left.length, here])
  useEffect(() => { if (here && !overviewed) history.replaceState(null, '', here === 'hub' ? location.pathname : `#${here}`) }, [here, overviewed])
  const teleport = (id) => { journey(async () => {}); go(id) }
  const contact = () => setSheet('summary')

  return (
    <>
      <Sea cam={cam} />
      <main ref={stage} className="stage" style={{ zIndex: 1 }} onFocus={follow}>
        <div ref={world} className="world">
          <Routes compact={compact} />
          {DUCKS[compact ? 'tall' : 'wide'].map((p, i) => <Duck key={i} at={p} i={i} />)}
          {ISLANDS.map((data) => {
            const Play = PLAY[data.id]
            const awake = here === data.id || here === null || data.id === spotlight
            return (
              <Island key={data.id} data={data} compact={compact} awake={awake} spotlight={spotlight === data.id && data.id !== 'hub'} boxes={boxes} decor={DECOR[data.id]} sign={overviewed} onVisit={() => teleport(data.id)}>
                {data.id === 'hub'
                  ? <Hub compact={compact} line={line} talking={talking} onDone={lineDone} onAsk={ask} onGo={teleport} onGoals={() => setSheet('goals')} />
                  : <Play compact={compact} active={here === data.id} visited={visited.has(data.id)} onGo={teleport} onWin={() => win(data.id)} />}
              </Island>
            )
          })}
        </div>
      </main>
      <Sea cam={cam} front />

      {/* ---------- fixed furniture ---------- */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-10 flex items-start justify-between gap-2 p-3 md:p-4">
        <button type="button" onClick={() => teleport('hub')} className="ink pointer-events-auto rounded-[18px] bg-paper px-3 py-1.5 text-left shadow-[0_5px_0_#26143f] md:px-4">
          <h1 className="font-fat text-[20px] leading-tight md:text-[24px]">Tarbiya Jamil</h1>
          <p className="text-[13px] font-bold leading-tight md:text-[15px]">Technical Product Manager <span className="max-md:block">& AI Product Builder</span></p>
        </button>
        <div className="flex items-center gap-2 md:gap-3">
      <div className="flex items-center gap-2 max-[1139px]:absolute max-[1139px]:right-3 max-[1139px]:top-[114px] md:max-[1139px]:right-4 md:max-[1139px]:top-[84px]">
      <nav aria-label="CV and LinkedIn" className="ink pointer-events-auto flex overflow-hidden rounded-full text-[14px] font-bold shadow-[0_4px_0_#26143f] md:text-[16px]">
        <a href={LINKS.cv} download="Tarbiya_Jamil_CV.pdf" className="flex items-center gap-1.5 bg-paper px-3 py-1 transition-colors hover:bg-mango">
          <svg aria-hidden="true" viewBox="0 0 20 20" className="size-[15px]"><path d="M10 2v11M5 8l5 5 5-5M3 17h14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <span className="md:hidden">CV</span><span className="max-md:hidden">Download CV</span>
        </a>
        <a href={LINKS.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 border-l-[3px] border-ink bg-sky px-3 py-1 transition-colors hover:brightness-110">
          <svg aria-hidden="true" viewBox="0 0 20 20" className="size-[15px]"><rect x="1" y="1" width="18" height="18" rx="4" fill="currentColor" /><path d="M5.5 8.5v6M5.5 5.5v.1M9 14.5v-6M9 11c0-1.6 1-2.6 2.4-2.6s2.1 1 2.1 2.6v3.5" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" fill="none" /></svg>
          <span className="md:hidden">LinkedIn</span><span className="max-md:hidden">Connect on LinkedIn</span>
        </a>
      </nav>
      <button type="button" onClick={() => (left.length ? teleport(left[0]) : setSheet('reward'))} aria-label={left.length ? `${FRONT.questName}, ${4 - left.length} of 4 done. Go to ${byId[left[0]].name}` : 'See your reward'}
        className="ink pointer-events-auto flex items-center gap-2 rounded-full bg-mango px-3 py-1 text-[14px] font-bold shadow-[0_4px_0_#26143f] transition-transform hover:scale-105 active:translate-y-1 md:text-[16px]">
        <span className="max-md:hidden">{left.length ? <><span className="min-[1140px]:max-[1399px]:hidden">{FRONT.questName}</span><span className="hidden min-[1140px]:max-[1399px]:inline">{FRONT.short || 'Quest'}</span></> : 'Reward'}</span>
        <span className="flex gap-1">{FRONT.quest.map((id) => <motion.span key={id} animate={won.has(id) ? { scale: [1, 1.8, 1], rotate: [0, 200, 360] } : {}} className={`size-[16px] rounded-full border-[3px] border-ink ${won.has(id) ? 'bg-leaf' : 'bg-paper'}`} />)}</span>
        <Icon className="size-[15px] max-md:hidden" />
      </button>
      </div>
          <p className="ink hidden rounded-full bg-leaf px-4 py-1 text-[15px] font-bold min-[1640px]:block">{FRONT.place}</p>
          <button type="button" onClick={() => setSheet('summary')} className="chunky pointer-events-auto bg-paper text-[16px] max-md:!px-2.5 md:text-[17px]"><span className="md:hidden">60 sec</span><span className="max-md:hidden">Short on time?</span></button>
          <a href={LINKS.email} className="chunky pointer-events-auto bg-coral text-[16px] max-md:!px-2.5 md:text-[17px]"><span className="md:hidden">Email</span><span className="max-md:hidden">Email me</span></a>
        </div>
      </header>

      {sheet === 'summary' && <Summary onClose={() => setSheet(null)} />}
      {sheet === 'goals' && <Goals onClose={() => setSheet(null)} onGo={teleport} />}
      {sheet === 'reward' && <Reward onClose={() => setSheet(null)} />}

      <AnimatePresence>
        {here && here !== 'hub' && (
          <motion.div key="pocket" initial={{ y: 160 }} animate={{ y: 0 }} exit={{ y: 200 }} transition={{ type: 'spring', stiffness: 220, damping: 20 }}
            className="pointer-events-none fixed left-2 z-10 flex flex-col-reverse items-start gap-2 max-md:bottom-[82px] md:bottom-4 md:left-4">
            <motion.button type="button" whileHover={{ rotate: -6, scale: 1.06 }} whileTap={{ scale: 0.92 }} onClick={() => teleport('hub')} aria-label="Go back and ask Tarbiya something"
              className="ink pointer-events-auto size-[64px] shrink-0 overflow-hidden rounded-full bg-mango md:size-[96px]">
              <Tarbiya headOnly talking={pocket} className="h-full w-full" />
            </motion.button>
            <AnimatePresence mode="wait">
              {pocket && (
                <motion.p key={here} initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }} style={{ originX: 0, originY: 1 }}
                  className="ink mb-1 ml-4 max-w-[230px] rounded-[20px] rounded-bl-none bg-paper px-3 py-2 text-[15px] font-semibold leading-snug md:ml-6 md:max-w-[180px]">
                  {byId[here].hello}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      <Dock here={here} visited={visited} spotlight={spotlight} onGo={teleport} />
      {!overviewed && <TourNav at={stop} compact={compact} onGo={teleport} onFinish={() => setSheet('summary')} />}
      <ZoomPad cam={cam} onOverview={() => { journey(async () => {}); overview() }} />
      {!compact && <MiniMap cam={cam} boxes={boxes} here={here} onGrab={() => { journey(async () => {}); lastGo.current = null }} />}
      <span className="sr-only"><button type="button" onClick={contact}>Skip to contact details</button></span>
    </>
  )
}
