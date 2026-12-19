import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useRunner } from '../hooks.js'
import { Btn, Head, Tap } from '../Island.jsx'

const L = { stroke: '#26143F', strokeWidth: 6, strokeLinejoin: 'round', strokeLinecap: 'round' }

const Teller = ({ cross }) => (
  <g {...L}>
    <path d="M-34 66C-34 26-20 14 0 14S34 26 34 66Z" fill="#5AB8FF" /><path d="M-8 16L0 40L8 16" fill="#FF5D5D" />
    <circle r="27" cy="-10" fill="#E9B48A" /><path d="M-28-12C-30-42 28-46 28-12C14-18 8-26 2-28C-6-18-16-14-28-12Z" fill="#7A3E1D" />
    <circle cx="-9" cy="-7" r="3" fill="#26143F" stroke="none" /><circle cx="10" cy="-7" r="3" fill="#26143F" stroke="none" />
    <path d={cross ? 'M-9 8q9-9 18 0' : 'M-9 3q9 10 18 0'} fill="none" strokeWidth="5" />
  </g>
)
const Kate = ({ cross }) => (
  <g {...L}>
    <rect x="-32" y="22" width="64" height="44" rx="16" fill="#FF9EB5" /><path d="M0-38V-52" /><circle cy="-56" r="6" fill="#FFF27A" />
    <rect x="-38" y="-38" width="76" height="58" rx="24" fill="#FF9EB5" /><rect x="-26" y="-27" width="52" height="34" rx="14" fill="#FFFDF6" />
    <circle cx="-10" cy="-14" r="4" fill="#26143F" stroke="none" /><circle cx="10" cy="-14" r="4" fill="#26143F" stroke="none" />
    <path d={cross ? 'M-7 1q7-7 14 0' : 'M-7-4q7 8 14 0'} fill="none" strokeWidth="4" />
    <text y="52" textAnchor="middle" stroke="none" fill="#26143F" fontFamily="Bagel Fat One" fontSize="20">KATE</text>
  </g>
)
const Table = ({ fill }) => (
  <g {...L}><path d="M-44-34V34C-44 52 44 52 44 34V-34" fill={fill} /><ellipse cy="-34" rx="44" ry="16" fill="#FFFDF6" /><path d="M-44-10C-44 8 44 8 44-10M-44 13C-44 31 44 31 44 13" fill="none" /></g>
)

const BANDS = [
  { name: 'Riverside', y: 168, price: 'High premium', say: 'The river is basically a flatmate. Priced for it.' },
  { name: 'Mid-slope', y: 112, price: 'Medium premium', say: 'Wet socks in a bad year. Fair middle price.' },
  { name: 'Hilltop', y: 56, price: 'Low premium', say: 'Dry as my humour. No reason to overcharge.' },
]

const GAMES = [
  ['server', 'The slow AI', 'KBC. The bank’s AI assistant crawls at rush hour. Find out why.'],
  ['leap', 'The missing birthday', 'American Express. Some cardholders never got their birthday reward. Roll the date and watch.'],
  ['flood', 'The flood map', 'KBC. The higher a house sits, the less likely it floods. Move it and watch the price.'],
  ['gdpr', 'The forgotten files', 'KBC. Old customer files should have been deleted. Find the four ghosts.'],
]

export default function SplitLane({ compact, onWin }) {
  const [state, setState] = useState('closed') // closed | melt | split
  const [game, setGame] = useState('server')
  const [beaten, setBeaten] = useState(() => new Set())
  const toy = game === 'server' ? null : game
  const at = GAMES.findIndex(([id]) => id === game)
  const beat = (id) => setBeaten((b) => (b.has(id) ? b : new Set(b).add(id)))
  const melt = state === 'melt'
  const split = state === 'split'
  const spring = { type: 'spring', stiffness: 110, damping: 13 }
  const needle = split ? 42 : melt ? -70 : -62

  return (
    <div>
      <Head id="splitlane" title="Split-Lane" compact={compact}>Four real problems, four tiny games. In each one the cause was hiding underneath.</Head>

      <div role="group" aria-label="Pick a game" className={`mb-4 grid gap-3 ${compact ? 'grid-cols-2' : 'grid-cols-4'}`}>
        {GAMES.map(([id, name], i) => (
          <button key={id} type="button" aria-pressed={game === id} onClick={() => setGame(id)} className={`chunky !justify-start bg-paper !px-3 text-left leading-tight ${compact ? 'text-[16px]' : 'text-[18px]'}`}>
            <span className={`font-fat grid size-[32px] shrink-0 place-items-center rounded-full border-[3px] border-ink text-[17px] text-ink ${beaten.has(id) ? 'bg-leaf' : 'bg-mango'}`}>{beaten.has(id) ? <svg viewBox="0 0 10 10" className="size-4"><path d="M1.500 5.500 4 8l4.500-6" fill="none" stroke="#26143F" strokeWidth="2" /></svg> : i + 1}</span>
            <span className="text-left"><span className="block text-[14px] font-semibold">Game {i + 1} of 4</span>{name}</span>
          </button>
        ))}
      </div>
      <p className={`mb-4 font-bold leading-snug ${compact ? 'text-[18px]' : 'text-[21px]'}`}>{GAMES[at][2]}</p>

      {toy && (
        <motion.div key={toy} initial={{ opacity: 0, scale: 0.94, rotate: -1 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 320, damping: 20 }} className={`ink flex flex-col justify-center rounded-[36px] bg-paper shadow-[0_10px_0_#26143f] ${compact ? 'min-h-[430px] p-4' : 'min-h-[375px] p-8'}`}>
          {toy === 'leap' && <Leap compact={compact} onDone={() => beat('leap')} />}
          {toy === 'flood' && <Flood compact={compact} onDone={() => beat('flood')} />}
          {toy === 'gdpr' && <Gdpr onDone={() => beat('gdpr')} />}
        </motion.div>
      )}
      <div className={toy ? 'hidden' : compact ? '' : 'grid grid-cols-[1fr_300px] gap-7'}>
        <div className="ink relative overflow-hidden rounded-[36px] shadow-[0_10px_0_#26143f] transition-colors duration-500" style={{ background: split ? '#DDF7E9' : melt ? '#FFD9CF' : '#FFF1C9' }}>
          <svg viewBox="0 0 660 350" className="block w-full" role="img" aria-label={state === 'closed' ? 'A steaming server with its hood shut' : melt ? 'A bank teller and the KATE bot tugging on one database table' : 'The teller and KATE each using their own lane and their own table'}>
            {/* lanes */}
            <motion.g animate={{ opacity: split ? 1 : 0 }} transition={{ duration: 0.3 }}>
              {[[92, '#5AB8FF'], [258, '#FF9EB5']].map(([y, c]) => (
                <g key={y}><path d={`M120 ${y}H540`} stroke="#26143F" strokeWidth="54" strokeLinecap="round" /><path d={`M120 ${y}H540`} stroke={c} strokeWidth="42" strokeLinecap="round" />
                  <path className="flow" d={y < 200 ? `M150 ${y}H500` : `M500 ${y}H150`} stroke="#FFFDF6" strokeWidth="11" strokeDasharray="28 32" strokeLinecap="round" /></g>
              ))}
              {split && <path className="flow" d="M560 130V216" stroke="#26143F" strokeWidth="7" strokeDasharray="4 16" strokeLinecap="round" />}
              <text x="320" y="46" textAnchor="middle" fontFamily="Bagel Fat One" fontSize="25" fill="#26143F">Write lane</text>
              <text x="320" y="318" textAnchor="middle" fontFamily="Bagel Fat One" fontSize="25" fill="#26143F">Read lane</text>
            </motion.g>
            {/* tug of war ropes */}
            {melt && <g className="jitter"><path d="M130 190Q210 206 290 180" stroke="#26143F" strokeWidth="15" fill="none" /><path d="M130 190Q210 206 290 180" stroke="#D9A066" strokeWidth="7" fill="none" /><path d="M530 190Q450 206 370 180" stroke="#26143F" strokeWidth="15" fill="none" /><path d="M530 190Q450 206 370 180" stroke="#D9A066" strokeWidth="7" fill="none" /></g>}

            <motion.g initial={false} animate={split ? { x: 560, y: 92, scale: 0.95 } : { x: 330, y: 185, scale: state === 'closed' ? 0 : 1.15 }} transition={spring}><g className={melt ? 'jitter' : ''}><Table fill="#5AB8FF" /></g></motion.g>
            <motion.g initial={false} animate={split ? { x: 560, y: 258, scale: 0.95 } : { x: 330, y: 185, scale: 0 }} transition={spring}><Table fill="#FF9EB5" /></motion.g>
            <motion.g initial={false} animate={state === 'closed' ? { x: -80, y: 190 } : split ? { x: 78, y: 88, scale: 0.95 } : { x: [96, 82, 102, 96], y: 180, scale: 1.15, rotate: [0, -9, 5, 0] }} transition={melt ? { duration: 0.7, repeat: Infinity } : spring}><Teller cross={melt} /></motion.g>
            <motion.g initial={false} animate={state === 'closed' ? { x: 740, y: 190 } : split ? { x: 78, y: 262, scale: 0.95 } : { x: [564, 578, 558, 564], y: 180, scale: 1.15, rotate: [0, 9, -5, 0] }} transition={melt ? { duration: 0.6, repeat: Infinity } : spring}><Kate cross={melt} /></motion.g>
            {melt && <text x="330" y="62" textAnchor="middle" fontFamily="Bagel Fat One" fontSize="31" fill="#26143F">One table. Two bullies.</text>}

            {/* closed server */}
            <motion.g initial={false} animate={{ opacity: state === 'closed' ? 1 : 0, y: state === 'closed' ? 0 : -260, rotate: state === 'closed' ? 0 : -18 }} transition={{ duration: 0.45 }}>
              {[270, 330, 392].map((x, i) => <circle key={x} className="puff" style={{ animationDelay: `${i * 0.5}s` }} cx={x} cy="78" r="17" fill="#fff" stroke="#26143F" strokeWidth="5" />)}
              <g className="jitter" style={{ animationDuration: '.4s' }} {...L}>
                <rect x="200" y="112" width="260" height="196" rx="26" fill="#8A7BB5" /><path d="M190 132q0-32 34-32H436q34 0 34 32Z" fill="#FF5D5D" />
                <path d="M300 116H360" strokeWidth="9" /><path d="M226 258h60M226 278h60" /><circle cx="400" cy="268" r="11" fill="#FF5D5D" /><circle cx="432" cy="268" r="11" fill="#FFB81F" />
                <path d="M278 176l18 9-18 9M382 176l-18 9 18 9M306 222q24-18 48 0" fill="none" />
              </g>
            </motion.g>
          </svg>
        </div>

        <div className={compact ? 'mt-5 flex flex-col items-center' : 'flex flex-col items-center'}>
          <svg viewBox="0 0 240 142" className={compact ? 'w-[220px]' : 'w-[270px]'} {...L} role="img" aria-label={split ? 'Speedometer: quick' : 'Speedometer: crawling'}>
            <path d="M16 126A104 104 0 0 1 224 126Z" fill="#FFFDF6" />
            <path d="M36 122A84 84 0 0 1 78 49" stroke="#FF5D5D" strokeWidth="17" fill="none" strokeLinecap="butt" /><path d="M85 45A84 84 0 0 1 155 45" stroke="#FFB81F" strokeWidth="17" fill="none" strokeLinecap="butt" /><path d="M162 49A84 84 0 0 1 204 122" stroke="#7CCB3F" strokeWidth="17" fill="none" strokeLinecap="butt" />
            <motion.g initial={false} animate={{ rotate: needle }} transition={{ type: 'spring', stiffness: 70, damping: 6 }} style={{ originX: '120px', originY: '124px', transformBox: 'view-box' }}><path d="M120 124V52" strokeWidth="9" /></motion.g>
            <circle cx="120" cy="124" r="12" fill="#26143F" />
          </svg>
          <div aria-live="polite" className="min-h-[104px] text-center">
            {split ? (
              <motion.div initial={{ scale: 0.4 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 300, damping: 11 }}>
                <p className="font-fat text-[38px] leading-none">-25% wait</p><p className="font-fat mt-1 text-[38px] leading-none">+8% CSAT</p>
              </motion.div>
            ) : <p className="pt-2 text-[19px] font-semibold leading-snug">{melt ? 'There it is. Branch staff and KATE, the AI, fighting over one table. Give each their own lane.' : 'Everyone blamed the AI. Open it up and look.'}</p>}
          </div>
          {state === 'closed' && <Tap><Btn className="text-[21px]" onClick={() => setState('melt')}>Pop the server hood</Btn></Tap>}
          {melt && <Tap><Btn tone="leaf" className="text-[20px]" onClick={() => { setState('split'); onWin(); beat('server') }}>Split Read/Write Architecture</Btn></Tap>}
          {split && <Btn tone="paper" onClick={() => setState('closed')}>Break it again</Btn>}
        </div>
      </div>

      <div className={`mt-6 flex flex-wrap items-center gap-4 ${compact ? 'min-h-[104px]' : 'min-h-[52px]'}`}>
        <p className="pl-4 text-[19px] font-bold">{beaten.size} of 4 solved</p>
        {beaten.has(game) && at < 3 && <Btn onClick={() => setGame(GAMES[at + 1][0])}>Next game: {GAMES[at + 1][1].toLowerCase()}</Btn>}
      </div>
    </div>
  )
}

function Leap({ compact, onDone }) {
  const [day, setDay] = useState('ready') // ready | skipped | fixed
  const run = useRunner()
  const [flip, setFlip] = useState(28)
  const go = (fixed) => run(async (wait) => {
    setDay('ready'); setFlip(28)
    await wait(700)
    if (fixed) { setFlip(29); setDay('fixed'); onDone() } else { setFlip(1); setDay('skipped') }
  })
  return (
    <div className={`flex items-center gap-6 ${compact ? 'flex-col' : ''}`}>
      <div className="relative shrink-0" style={{ perspective: 500 }}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div key={flip} initial={{ rotateX: 90 }} animate={{ rotateX: 0 }} exit={{ rotateX: -90, opacity: 0 }} transition={{ type: 'spring', stiffness: 200, damping: 14 }} className="ink w-[140px] overflow-hidden rounded-[20px] bg-white text-center">
            <p className="border-b-4 border-ink bg-coral text-[19px] font-extrabold">{flip === 1 ? 'March' : 'February'}</p><p className="font-fat py-2 text-[66px] leading-none">{flip}</p>
          </motion.div>
        </AnimatePresence>
        {day === 'fixed' && Array.from({ length: 16 }, (_, i) => (
          <motion.span key={i} initial={{ x: 60, y: 60, scale: 1 }} animate={{ x: 60 + Math.cos(i * 0.393) * 130, y: 60 + Math.sin(i * 0.393) * 110 + 40, scale: 0, rotate: 300 }} transition={{ duration: 1.1, ease: 'easeOut' }} className="absolute left-0 top-0 size-[18px] rounded-[5px] border-[3px] border-ink" style={{ background: ['#FFB81F', '#FF5D5D', '#5AB8FF', '#7CCB3F'][i % 4] }} />
        ))}
      </div>
      <div className="flex-1">
        <p aria-live="polite" className="min-h-[54px] text-[20px] font-semibold leading-snug">
          {day === 'ready' && 'It’s the 28th of February in a leap year. Someone’s birthday is tomorrow. Roll the date forward.'}
          {day === 'skipped' && 'Straight to March. The old AMEX calendar skipped the 29th, so leap-day cardholders got no birthday rewards. I caught it, and it got fixed.'}
          {day === 'fixed' && 'The 29th exists! Cake, rewards, everyone’s happy.'}
        </p>
        <div className="mt-3 flex flex-wrap gap-3"><Tap show={day === 'ready' && flip === 28}><Btn tone="coral" onClick={() => go(false)}>Roll the buggy date</Btn></Tap>{day !== 'ready' && <Btn tone="leaf" onClick={() => go(true)}>Patch it</Btn>}</div>
        <p className="mt-4 text-[18px] font-semibold leading-snug">Same team, less cake: I automated lost and stolen card deregistration for LATAM. Resolution time dropped 30%.</p>
      </div>
    </div>
  )
}

function Flood({ compact, onDone }) {
  const [b, setB] = useState(0)
  const band = BANDS[b]
  return (
    <div className={`flex items-center gap-6 ${compact ? 'flex-col' : ''}`}>
      <svg viewBox="0 0 380 220" className={compact ? 'w-full' : 'w-[400px] shrink-0'} {...L} role="img" aria-label={`House at ${band.name}: ${band.price}`}>
        <path d="M4 216V186H100L130 130H210L240 74H376V216Z" fill="#7CCB3F" />
        <path d="M4 216V170q12-10 24 0t24 0 24 0 24 0V190L90 216Z" fill="#5AB8FF" />
        <motion.g initial={false} animate={{ x: [64, 170, 308][b], y: [186, 130, 74][b] }} transition={{ type: 'spring', stiffness: 170, damping: 12 }}>
          <rect x="-24" y="-38" width="48" height="38" fill="#FFFDF6" /><path d="M-34-38L0-68L34-38Z" fill="#FF5D5D" /><rect x="-7" y="-22" width="14" height="22" fill="#FFB81F" />
        </motion.g>
      </svg>
      <div className="flex-1">
        <div className="flex flex-wrap gap-2">{BANDS.map((x, i) => <Btn key={x.name} tone="paper" aria-pressed={i === b} onClick={() => { setB(i); if (i) onDone() }} className="!px-3 text-[17px]">{x.name}</Btn>)}</div>
        <p className="font-fat mt-4 text-[28px] leading-none">{band.price}</p><p className="text-[19px] font-semibold">{band.say}</p>
        <p className="mt-3 text-[18px] font-semibold leading-snug">At KBC I matched policy tables with flood maps and co-designed a three-band elevation model with the underwriters. Losses on high-risk claims fell 12%.</p>
      </div>
    </div>
  )
}

function Gdpr({ onDone }) {
  const [found, setFound] = useState([])
  const ghosts = [3, 8, 12, 17]
  const all = found.length === ghosts.length
  return (
    <div>
      <p className="text-[20px] font-semibold leading-snug" aria-live="polite">{all ? 'All gone. At KBC that clean-up was automated, and it kept €450K+ of regulatory exposure off the books.' : `Some of these files should have been deleted years ago. Click the ghosts. ${ghosts.length - found.length} to go.`}</p>
      <div className="mt-3 flex flex-wrap gap-2.5">
        {Array.from({ length: 20 }, (_, i) => {
          const ghost = ghosts.includes(i)
          const gone = found.includes(i)
          return (
            <motion.button key={i} type="button" aria-label={ghost ? 'Forgotten record' : 'Record in use'} disabled={gone} onClick={() => { if (!ghost) return; if (found.length === ghosts.length - 1) onDone(); setFound((f) => [...f, i]) }} whileTap={{ scale: 0.8, rotate: ghost ? 0 : 12 }} animate={gone ? { y: -40, opacity: 0, scale: 1.4 } : { y: 0, opacity: 1 }}>
              <svg width="52" height="56" viewBox="0 0 52 56" {...L} strokeWidth="4.500" aria-hidden="true">
                {ghost ? <><path d="M8 50V24C8 2 44 2 44 24V50L35 43L26 50L17 43Z" fill="#E4DAFF" /><circle cx="20" cy="24" r="2.500" fill="#26143F" /><circle cx="33" cy="24" r="2.500" fill="#26143F" /></> : <><path d="M8 6H32L44 18V50H8Z" fill="#FFE08A" /><path d="M17 26H34M17 36H28" /></>}
              </svg>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
