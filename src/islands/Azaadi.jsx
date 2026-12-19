import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { LINKS } from '../data.js'
import { prefersCalm, useRunner } from '../hooks.js'
import { Btn, Head, LinkBtn, Tap } from '../Island.jsx'

const JARGON = [
  { id: 'apr', label: 'APR compounding', scary: 'A nominal APR of 24%, compounding monthly, capitalises accrued interest into principal.',
    plain: 'You owe €1,000 and pay nothing back for a year. Each month they charge interest on last month’s interest too. By December you owe about €1,268.',
    bars: [['You borrowed', 1000, '€1,000'], ['You now owe', 1268, '€1,268']] },
  { id: 'tax', label: 'Tax drag', scary: 'Annual distributions induce tax drag, eroding terminal value versus the pre-tax CAGR.',
    plain: 'Picture €10,000 growing 6% a year for 20 years. If tax nibbles one point off every year, you finish with about €5,500 less. Small nibble, big bite.',
    bars: [['No nibbling', 32071, '€32,071'], ['With the nibble', 26533, '€26,533']] },
  { id: 'amort', label: 'Amortization', scary: 'Early instalments of the amortization schedule are predominantly interest-weighted.',
    plain: 'On a €200,000 loan over 20 years at 4%, your first payment is about €1,212. Only €545 of that shrinks the loan. The rest is the bank’s thank-you.',
    bars: [['Goes to the bank', 667, '€667'], ['Shrinks your loan', 545, '€545']] },
]
const GUARDS = ['Is the safety buffer protected?', 'Explaining, not advising?', 'Plain words only?']

export default function Azaadi({ compact, active, onWin }) {
  const [pick, setPick] = useState(JARGON[0])
  const [careful, setCareful] = useState(true)
  const [phase, setPhase] = useState('idle') // idle | listening | checking | speaking | done
  const [checks, setChecks] = useState(0)
  const [words, setWords] = useState(0)
  const [waited, setWaited] = useState(0)
  const run = useRunner()
  const list = pick.plain.split(' ')

  const reset = (next = pick) => { window.speechSynthesis?.cancel(); run(async () => {}); setPick(next); setPhase('idle'); setChecks(0); setWords(0) }
  useEffect(() => { if (!active) window.speechSynthesis?.cancel() }, [active])

  const talk = () => run(async (wait) => {
    window.speechSynthesis?.cancel()
    setPhase('listening'); setChecks(0); setWords(0)
    await wait(1500)
    setPhase('checking')
    const step = careful ? 620 : 210
    for (let i = 1; i <= 3; i++) { await wait(step); setChecks(i) }
    setWaited((step * 3) / 1000)
    await wait(200)
    setPhase('speaking')
    if (prefersCalm()) setWords(list.length)
    else for (let i = 1; i <= list.length; i++) { await wait(105); setWords(i) }
    setPhase('done')
    onWin()
  })
  const aloud = () => {
    const u = new SpeechSynthesisUtterance(pick.plain.replaceAll('€', ' euros ').replace(/ euros ([\d,]+)/g, '$1 euros'))
    u.rate = 0.98
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(u)
  }

  const answering = phase === 'speaking' || phase === 'done'
  const max = Math.max(...pick.bars.map((b) => b[1]))
  const busy = phase === 'listening' || phase === 'checking' || phase === 'speaking'

  return (
    <div>
      <Head id="azaadi" title="Azaadi" compact={compact}>Money talk, translated. A voice-first AI companion for anyone who has ever nodded along at the bank.</Head>
      <div className={compact ? 'space-y-5' : 'grid grid-cols-[330px_1fr] gap-8'}>
        <div>
          <p className="mb-2 text-[18px] font-bold">1. Pick something scary</p>
          <div className={compact ? 'flex flex-wrap gap-2' : 'flex flex-col gap-3'}>
            {JARGON.map((j) => <Btn key={j.id} tone="paper" aria-pressed={pick.id === j.id} onClick={() => reset(j)} className={compact ? 'text-[16px]' : ''}>{j.label}</Btn>)}
          </div>
          <p className="mb-2 mt-5 text-[18px] font-bold">2. Choose the trade-off</p>
          <div className="flex gap-2">
            <Btn tone="paper" aria-pressed={!careful} onClick={() => { setCareful(false); reset() }} className="flex-1">Quick</Btn>
            <Btn tone="paper" aria-pressed={careful} onClick={() => { setCareful(true); reset() }} className="flex-1">Careful</Btn>
          </div>
          <p className="mt-3 text-[17px] font-semibold leading-snug">
            {careful
              ? 'Waits a beat longer and shows you the picture. With money, I’d rather be right than fast.'
              : 'Starts talking sooner, but you lose the picture. Silence feels broken in a voice app, so this one is tempting.'}
          </p>
          <p className="mt-5 text-[18px] font-bold">3. Press the microphone to hear it in plain words</p>
        </div>

        {/* the radio */}
        <div className="relative">
          <svg aria-hidden="true" className="absolute -top-[46px] right-16 h-[60px] w-[80px]" viewBox="0 0 80 60"><path d="M10 60L52 10" stroke="#26143F" strokeWidth="7" strokeLinecap="round" /><circle cx="56" cy="9" r="8" fill="#FF5D5D" stroke="#26143F" strokeWidth="4" /></svg>
          <div className={`ink relative rounded-[40px] bg-grape shadow-[0_10px_0_#26143f] ${compact ? 'p-3' : 'p-5'}`}>
            <div aria-live="polite" className={`ink flex flex-col rounded-[26px] ${answering ? 'bg-paper' : 'bg-[#2F1B52] text-paper'} ${compact ? 'min-h-[372px] p-4' : 'min-h-[318px] p-6'}`}>
              {!answering && (
                <motion.div key={pick.id} initial={{ rotate: -3, scale: 0.9 }} animate={{ rotate: 0, scale: 1 }} className={phase === 'checking' ? 'jitter' : ''}>
                  <p className={`font-fat leading-tight text-[#FF8FA6] ${compact ? 'text-[23px]' : 'text-[30px]'}`}>“{pick.scary}”</p>
                </motion.div>
              )}
              {phase === 'idle' && <p className="mt-auto pt-4 text-[19px] font-semibold">Nobody talks like this at dinner. Press the mic for plain words.</p>}
              {phase === 'listening' && <p className="mt-auto pt-4 text-[19px] font-semibold">Listening. And wincing.</p>}
              {phase === 'checking' && (
                <ul className="mt-auto space-y-1.5 pt-4">
                  {GUARDS.map((g, i) => (
                    <motion.li key={g} animate={{ opacity: i < checks ? 1 : 0.4, x: i < checks ? 0 : 8 }} className="flex items-center gap-2 text-[18px] font-semibold">
                      <span className={`grid size-6 place-items-center rounded-full border-[3px] border-paper ${i < checks ? 'bg-leaf' : ''}`}>{i < checks && <svg viewBox="0 0 10 10" className="size-3"><path d="M1.500 5.500 4 8l4.500-6" fill="none" stroke="#26143F" strokeWidth="2.400" /></svg>}</span>{g}
                    </motion.li>
                  ))}
                </ul>
              )}
              {answering && (
                <motion.div initial={{ scale: 0.8, y: 20 }} animate={{ scale: 1, y: 0 }} transition={{ type: 'spring', stiffness: 300, damping: 17 }} className="flex flex-1 flex-col">
                  <p className={`font-semibold leading-snug ${compact ? 'text-[19px]' : 'text-[23px]'}`}>
                    {list.map((w, i) => <span key={i} className={i < words ? (i === words - 1 && phase === 'speaking' ? 'rounded bg-mango' : '') : 'opacity-25'}>{w} </span>)}
                  </p>
                  {careful && (
                    <div className="mt-auto space-y-2 pt-4">
                      {pick.bars.map(([l, v, t], i) => (
                        <div key={l} className="flex items-center gap-2 text-[16px] font-bold">
                          <span className={compact ? 'w-[94px] shrink-0 leading-tight' : 'w-[140px] shrink-0'}>{l}</span>
                          <span className="h-[26px] min-w-0 flex-1"><motion.span initial={{ width: 0 }} animate={{ width: `${(v / max) * 100}%` }} transition={{ type: 'spring', stiffness: 60, damping: 11, delay: 0.4 + i * 0.35 }} className={`ink block h-full rounded-[10px] ${i ? 'bg-mango' : 'bg-sky'}`} /></span>
                          <span className="w-[64px] text-right">{t}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </div>

            <div className={`mt-4 flex items-center justify-center ${compact ? 'gap-3' : 'gap-6'}`}>
              <Waves on={phase === 'listening' || phase === 'speaking'} n={compact ? 6 : 10} />
              <Tap show={phase === 'idle'}>
                {phase === 'listening' && [0, 0.5].map((d) => <span key={d} className="absolute inset-0 rounded-full bg-mango" style={{ animation: `ring 1s ${d}s ease-out infinite` }} />)}
                <motion.button type="button" aria-label={busy ? 'Azaadi is busy' : `Ask Azaadi to explain ${pick.label}`} onClick={talk} disabled={busy} whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.85 }}
                  className={`ink relative grid size-[92px] place-items-center rounded-full shadow-[0_6px_0_#26143f] ${phase === 'listening' ? 'bg-coral' : 'bg-mango'}`}>
                  <svg viewBox="0 0 40 40" width="50" height="50" fill="none" stroke="#26143F" strokeWidth="3.600" strokeLinecap="round"><rect x="14.500" y="4" width="11" height="19" rx="5.500" fill="#FFFDF6" /><path d="M8.500 18.500a11.500 11.500 0 0 0 23 0M20 30v6M14 36h12" /></svg>
                </motion.button>
              </Tap>
              <Waves on={phase === 'listening' || phase === 'speaking'} n={compact ? 6 : 10} />
            </div>
          </div>
          <div className="mt-5 flex min-h-[52px] flex-wrap items-center gap-3">
            <AnimatePresence>
              {phase === 'done' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-wrap items-center gap-3">
                  {'speechSynthesis' in window && <Btn tone="paper" onClick={aloud}>Read it aloud</Btn>}
                  <p className="text-[17px] font-semibold">This toy waited {waited.toFixed(1)}s before talking.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
      <div className={`flex items-center gap-4 ${compact ? 'mt-3 flex-col items-stretch text-center' : 'mt-1'}`}>
        <LinkBtn href={LINKS.azaadi} tone="coral" className={`glow ${compact ? 'text-[18px]' : 'shrink-0 px-6 text-[21px]'}`}>Launch Real Azaadi App on Google AI Studio</LinkBtn>
        <p className="text-[16px] font-semibold">The radio above is a toy I made for this page. The real one opens in a new tab and may ask for a Google sign-in.</p>
      </div>
    </div>
  )
}

const Waves = ({ on, n }) => (
  <span aria-hidden="true" className="flex h-[56px] items-center gap-[7px]">
    {Array.from({ length: n }, (_, i) => (
      <span key={i} className="w-[8px] rounded-full bg-paper" style={{ height: 14 + ((i * 37) % 42), transform: 'scaleY(.25)', animation: on ? `wave ${0.45 + ((i * 13) % 7) / 14}s ease-in-out ${i * 0.05}s infinite` : 'none' }} />
    ))}
  </span>
)
