import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useRunner } from '../hooks.js'
import { AGENTS, ROADMAP } from '../data.js'
import { Btn, Cover, Head, Icon, Tap } from '../Island.jsx'

const GATES = ['Truth', 'Nothing lost', 'Draft', 'Right box', 'Safe send', 'Ready']
const WHAT = ['Checked against the live calendar and sent mail?', 'Every saved item handled first?', 'Does it match the source?', 'Anything left over from the last task?', 'Is the note really attached?', 'All complete? Then Tarbiya decides.']
const ROGUE = [
  { say: 'Email all 187 club members: free yacht party tonight!', why: 'No yacht in the source. No party either. Blocked.' },
  { say: 'Tell the dean: you already agreed to be keynote.', why: 'The dean agreed to nothing. Blocked.' },
  { say: 'Confirm the speaker. They definitely said yes.', why: 'The inbox shows no reply at all. Blocked.' },
]
const CLEAN = ['Move the PM Club board call to Thursday, 4 pm.', 'Draft a thank-you note to last week’s speaker.', 'Flag the three emails that need a reply today.']

function Bot({ kind, busy, mad, compact }) {
  const c = { plan: '#FFB81F', comms: '#5AB8FF', qa: mad ? '#FF5D5D' : '#7CCB3F' }[kind]
  const eye = mad && kind === 'qa' ? <><path d="M42 56l18 8M98 56l-18 8" /><circle cx="54" cy="70" r="5" fill="#26143F" /><circle cx="86" cy="70" r="5" fill="#26143F" /></> : <g className="blinky"><circle cx="54" cy="66" r="7" fill="#26143F" /><circle cx="86" cy="66" r="7" fill="#26143F" /></g>
  return (
    <motion.svg viewBox="0 0 140 170" className={compact ? 'h-[88px]' : 'h-[118px]'} style={{ overflow: 'visible' }} animate={busy ? { y: [0, -12, 0], rotate: [0, -3, 3, 0] } : { y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: busy ? 0.5 : 2.8 }}
      stroke="#26143F" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" fill="none" aria-hidden="true">
      <path d="M70 34V16" /><circle cx="70" cy="11" r="8" fill={busy ? '#FFF27A' : '#FFFDF6'} />
      <path d="M26 118q-20 6-16 26M114 118q20 6 16 26" strokeWidth="9" />
      <rect x="34" y="98" width="72" height="52" rx="16" fill={c} />
      <rect x="20" y="34" width="100" height="66" rx="24" fill={c} /><rect x="34" y="46" width="72" height="40" rx="16" fill="#FFFDF6" />
      {eye}<path d={mad && kind === 'qa' ? 'M60 81h20' : 'M60 77q10 8 20 0'} strokeWidth="5" />
      <path d="M52 150v14M88 150v14" strokeWidth="9" />
      {kind === 'plan' && <path d="M54 116h32M54 130h20" strokeWidth="5" />}
      {kind === 'comms' && <g fill="#FFB81F"><path d="M60 122v-8a10 10 0 0 1 20 0v8" fill="none" /><rect x="53" y="121" width="34" height="22" rx="5" /></g>}
      {kind === 'qa' && <g><circle cx="67" cy="121" r="12" fill="#FFFDF6" /><path d="M76 130l11 11" strokeWidth="8" /></g>}
    </motion.svg>
  )
}

export default function Gatekeeper({ compact, onWin }) {
  const [about, setAbout] = useState(null) // an agent id, or 'roadmap'
  const [step, setStep] = useState(-1) // -1 parked, 0..5 at a gate, 6 delivered
  const [job, setJob] = useState(null)
  const [zap, setZap] = useState(false)
  const [tally, setTally] = useState({ blocked: 0, sent: 0 })
  const [n, setN] = useState({ bad: 0, good: 0 })
  const run = useRunner()
  const busy = job && !job.end
  const agent = AGENTS.find((g) => g.id === about)

  const send = (bad) => run(async (wait) => {
    const key = bad ? 'bad' : 'good'
    const i = n[key]
    setN((p) => ({ ...p, [key]: p[key] + 1 }))
    setZap(false); setStep(-1)
    const j = bad ? { bad, ...ROGUE[i % ROGUE.length] } : { bad, say: CLEAN[i % CLEAN.length], why: 'Six greens. Now it waits for my OK.' }
    setJob(j)
    await wait(1100)
    const last = bad ? 2 : 5
    for (let s = 0; s <= last; s++) { setStep(s); await wait(bad && s === 2 ? 650 : 560) }
    if (bad) { setZap(true); setTally((t) => ({ ...t, blocked: t.blocked + 1 })); setJob({ ...j, end: true }); onWin(); await wait(1300); setZap(false) }
    else { setStep(6); setTally((t) => ({ ...t, sent: t.sent + 1 })); setJob({ ...j, end: true }) }
  })

  const blocked = job?.bad && job.end
  const pos = (s) => (s < 0 ? 4 : s > 5 ? 96 : 13.5 + s * 14.6)
  const working = { plan: busy && step < 0, comms: busy && step < 0, qa: busy && step >= 0 }

  return (
    <div>
      <Head id="gatekeeper" title="Gatekeeper" compact={compact}>My own AI chief of staff, for planning, inbox, coursework and club work. Three agents do the work. Six plain code checks decide what gets through.</Head>

      <div className={`grid ${compact ? 'grid-cols-2 gap-3' : 'grid-cols-[1fr_1fr_1fr_190px] gap-4'}`}>
        {AGENTS.map((g) => (
          <motion.button key={g.id} type="button" onClick={() => setAbout(g.id)} aria-label={`Meet ${g.name}, ${g.role}`} whileHover={{ y: -4 }} whileTap={{ y: 4 }} className={`ink flex items-center rounded-[24px] bg-paper text-left shadow-[0_6px_0_#26143f] ${compact ? 'flex-col p-2 !text-center' : 'gap-3 px-3 py-2'}`}>
            <Bot kind={g.id} busy={working[g.id]} mad={zap || (blocked && g.id === 'qa')} compact={compact} />
            <span><span className={`font-fat block leading-none ${compact ? 'text-[25px]' : 'text-[30px]'}`}>{g.name}</span><span className="block text-[16px] font-semibold leading-tight">{g.role}</span><span className={`mt-1.5 flex items-center gap-1.5 text-[16px] font-extrabold ${compact ? 'justify-center' : ''}`}>Meet {g.name}<Icon className="size-[15px]" /></span></span>
          </motion.button>
        ))}
        <motion.button type="button" onClick={() => setAbout('roadmap')} whileHover={{ y: -4 }} whileTap={{ y: 4 }} className={`ink flex flex-col justify-center rounded-[24px] bg-mango px-4 py-2 text-left shadow-[0_6px_0_#26143f]`}>
          <span className={`font-fat block leading-none ${compact ? 'text-[24px]' : 'text-[28px]'}`}>Roadmap</span><span className="mt-1 block text-[16px] font-semibold leading-tight">What broke, and what I changed</span><span className="mt-1.5 flex items-center gap-1.5 text-[16px] font-extrabold">v1 to v4<Icon className="size-[15px]" /></span>
        </motion.button>
      </div>

      <Cover open={!!agent} onClose={() => setAbout(null)} title={agent ? `${agent.name}, ${agent.role.toLowerCase()}` : ''} compact={compact}>
        {agent && (
          <div key={agent.id} className={compact ? '' : 'flex flex-1 items-center gap-10'}>
            <div className={compact ? 'mb-4 flex items-center gap-4' : 'w-[240px] shrink-0 text-center'}><span className={compact ? '' : 'inline-block origin-bottom scale-[1.7] pb-2 pt-16'}><Bot kind={agent.id} busy compact={compact} /></span><p className="mt-3 text-[18px] font-bold leading-tight">{agent.name} stands for {agent.long}</p></div>
            <dl className={`flex-1 ${compact ? 'space-y-4' : 'space-y-7'}`}>
              {agent.rows.map(([k, v]) => <div key={k}><dt className={`font-fat leading-tight ${compact ? 'text-[23px]' : 'text-[32px]'}`}>{k}</dt><dd className={`font-semibold leading-snug ${compact ? 'text-[19px]' : 'text-[27px]'}`}>{v}</dd></div>)}
            </dl>
          </div>
        )}
        {agent && <div className="mt-6 flex flex-wrap gap-3">{AGENTS.filter((g) => g !== agent).map((g) => <Btn key={g.id} tone="paper" onClick={() => setAbout(g.id)}>Meet {g.name}</Btn>)}<Btn onClick={() => setAbout('roadmap')}>See the roadmap</Btn></div>}
      </Cover>

      <Cover open={about === 'roadmap'} onClose={() => setAbout(null)} title="The roadmap" compact={compact}>
        <p className={`font-semibold leading-snug ${compact ? 'mb-6 text-[19px]' : 'mb-10 text-[26px]'}`}>I run this like a product. Every version fixed something the last one got wrong.</p>
        <ol className={`relative ${compact ? '' : 'my-auto'} ${compact ? 'space-y-5 border-l-[6px] border-ink pl-6' : 'grid grid-cols-5 gap-5 border-t-[6px] border-ink pt-8'}`}>
          {ROADMAP.map(([v, t, d], i) => (
            <motion.li key={v} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.12 }} className="relative">
              <span aria-hidden="true" className={`ink absolute size-[30px] rounded-full ${compact ? '-left-[42px] top-0' : '-top-[50px] left-0'} ${i === 3 ? 'bg-leaf' : i === 4 ? 'bg-paper' : 'bg-grape'}`} />
              <p className="text-[19px] font-extrabold leading-none">{v}</p><p className="font-fat mt-1.5 text-[25px] leading-tight">{t}</p><p className="mt-1.5 text-[19px] font-semibold leading-snug">{d}</p>
            </motion.li>
          ))}
        </ol>
        <p className="mt-auto pt-8 text-[18px] font-semibold">The real one is private, because it holds my inbox. The belt on this island is a toy version of its six gates.</p>
      </Cover>

      <div className={`flex gap-4 ${compact ? 'mt-6 flex-col items-stretch' : 'mt-6 items-center'}`}>
        <p className={`font-extrabold leading-tight ${compact ? 'text-[20px]' : 'text-[22px]'}`}>Your turn. Send one down the belt:</p>
        <Tap show={!job}><Btn tone="coral" onClick={() => send(true)} disabled={!!busy} className={`text-[20px] ${compact ? 'w-full' : ''}`}>Unleash AI Hallucination!</Btn></Tap>
        <Btn tone="leaf" onClick={() => send(false)} disabled={!!busy} className="text-[20px]">Send an honest task</Btn>
      </div>

      {/* conveyor */}
      <div className={`relative ${compact ? 'mt-2 h-[190px]' : 'mt-1 h-[190px]'}`}>
        <div className="absolute inset-x-0 bottom-[34px] h-[34px] rounded-full border-4 border-ink" style={{ backgroundColor: '#5C5470', backgroundImage: 'repeating-linear-gradient(105deg, #5C5470 0 24px, #7A718F 24px 48px)', backgroundSize: '48px 100%', animation: busy ? 'belt .5s linear infinite' : 'none' }} />
        {GATES.map((g, i) => {
          const lit = step > i || (step === i && !job?.bad) || step === 6 || (job?.bad && step === i && i < 2)
          const red = blocked && i === 2
          return (
            <div key={g} className="absolute bottom-[30px] flex -translate-x-1/2 flex-col items-center" style={{ left: `${pos(i)}%`, width: '14%' }}>
              <motion.div animate={red ? { scale: [1, 1.25, 1] } : { scale: step === i ? 1.08 : 1 }} className={`relative rounded-t-[24px] border-4 border-b-0 border-ink ${compact ? 'h-[104px] w-[46px]' : 'h-[126px] w-[86px]'}`}
                style={{ background: red ? '#FF5D5Dcc' : lit ? '#7CCB3Fcc' : '#FFFDF699', boxShadow: red ? '0 0 34px 8px #FF5D5D' : lit ? '0 0 26px 4px #C9FF8F' : 'none' }}>
                <span className={`font-fat absolute inset-x-0 top-1 text-center ${compact ? 'text-[22px]' : 'text-[30px]'}`}>{i + 1}</span>
              </motion.div>
              {!compact && <span className="absolute top-full pt-[8px] text-[17px] font-bold leading-none">{g}</span>}
            </div>
          )
        })}
        <AnimatePresence>
          {zap && (
            <motion.svg key="zap" initial={{ opacity: 0, scale: 0 }} animate={{ opacity: [1, 0.3, 1, 0.5, 1], scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}
              style={{ left: `${pos(2)}%`, width: compact ? '40%' : '31%', originX: 1, originY: 0 }} viewBox="0 0 100 100" preserveAspectRatio="none"
              className={`pointer-events-none absolute z-10 overflow-visible ${compact ? '-top-[70px] h-[200px]' : '-top-[62px] h-[200px]'}`} aria-hidden="true">
              <path d="M86 -4L28 36L52 47L0 100L78 55L54 42L110 10Z" fill="#FFF27A" stroke="#26143F" strokeWidth="6" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
            </motion.svg>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {job && (
            <motion.div key={job.say + n.bad + n.good} initial={{ left: '4%', y: -120, opacity: 0, rotate: 0 }}
              animate={blocked ? { left: `${pos(2)}%`, y: [0, -70, 60], rotate: [0, -30, 200], scale: [1, 1.5, 0], opacity: 1 } : { left: `${pos(step)}%`, y: 0, opacity: 1, rotate: job.bad ? [0, -5, 5, 0] : 0 }}
              exit={{ opacity: 0 }} transition={blocked ? { duration: 0.75 } : { type: 'spring', stiffness: 190, damping: 18 }}
              className="absolute bottom-[58px] z-[5]" style={{ x: '-50%' }}>
              <svg width={compact ? 46 : 70} height={compact ? 41 : 62} viewBox="0 0 70 62" stroke="#26143F" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
                <rect x="4" y="10" width="62" height="48" rx="9" fill={job.bad ? '#FF5D5D' : '#FFFDF6'} />
                {job.bad ? <><path d="M12 10L8 0L24 8M58 10L62 0L46 8" fill="#FF5D5D" /><path d="M18 26l12 5M52 26l-12 5M20 46q15-10 30 0" fill="none" /></> : <path d="M6 16L35 38L64 16" fill="none" />}
              </svg>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className={`mt-4 flex gap-5 ${compact ? 'flex-col' : 'items-center'}`}>
        <div aria-live="polite" className={`ink flex-1 rounded-[24px] bg-paper px-5 py-3 ${compact ? 'min-h-[140px]' : 'min-h-[92px]'}`}>
          {!job && <p className="text-[20px] font-semibold leading-snug">The belt is empty. The red button sends a made-up email, the green one sends real work. Six checks decide which gets out.</p>}
          {job && <>
            <p className="text-[20px] font-bold leading-snug">“{job.say}”</p>
            <p className="mt-1 text-[18px] font-semibold">
              {job.end ? (blocked ? `Gate 3, Draft: ${job.why}` : job.why) : step < 0 ? 'Agents are drafting.' : `Gate ${step + 1}, ${GATES[step]}: ${WHAT[step]}`}
            </p>
          </>}
        </div>
        <p className={`font-bold ${compact ? 'text-[18px]' : 'w-[150px] text-[19px]'}`}>Lies blocked: {tally.blocked}{compact ? ' · ' : <br />}Passed: {tally.sent}</p>
      </div>
    </div>
  )
}
