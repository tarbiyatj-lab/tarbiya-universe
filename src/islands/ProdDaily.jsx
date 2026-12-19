import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { LINKS } from '../data.js'
import { Btn, Head, LinkBtn, Tap } from '../Island.jsx'

const NOISE = ['47 open tabs', 'Thread, 1 of 38', '10 hot takes', 'Must read!!!', 'AI will end AI', 'Free webinar', 'Growth hack', 'Repost', 'Newsletter #212']
const BRIEFS = [['Duolingo', 'Why streaks beat grammar'], ['Cursor', 'An editor rebuilt around the model'], ['Linear', 'Speed as the whole feature'], ['Figma', 'The browser was the moat'], ['Notion', 'Lego for paperwork']]

export default function ProdDaily({ compact, active, visited, onWin }) {
  const [on, setOn] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [b, setB] = useState(0)
  useEffect(() => { if (!active) { setOn(false); return } const t = setInterval(() => setB((x) => (x + 1) % BRIEFS.length), 3200); return () => clearInterval(t) }, [active])

  const view = compact ? { w: 340, h: 480, s: 1 } : { w: 640, h: 416, s: 0.62 }

  const tray = (
    <div className={`relative ${compact ? 'h-[92px]' : 'h-[112px]'}`}>
      <AnimatePresence mode="popLayout">
        <motion.div key={b} initial={{ y: -60, scale: 0.6, rotate: -8, opacity: 0 }} animate={{ y: 0, scale: 1, rotate: -2, opacity: 1 }} exit={{ x: 130, rotate: 20, opacity: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 16 }}
          className="ink absolute inset-x-0 rounded-[18px] bg-paper px-4 py-2 shadow-[0_6px_0_#26143f]">
          <p className="font-fat text-[24px] leading-tight">{BRIEFS[b][0]}</p>
          <p className="text-[17px] font-semibold leading-tight">{BRIEFS[b][1]}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  )

  return (
    <div>
      <Head id="proddaily" title="ProdDaily" compact={compact}>The internet shouts about products all day. This takes one apart properly, every day, and hands you the bit worth knowing.</Head>
      <div className={compact ? '' : 'grid grid-cols-[290px_1fr] gap-7'}>
        {/* noise goes in, one brief comes out */}
        <div className={compact ? 'mb-6' : 'flex flex-col'}>
          <div className={`relative overflow-hidden ${compact ? 'h-[120px]' : 'h-[160px]'}`} aria-hidden="true">
            {NOISE.map((n, i) => (
              <span key={n} className="falling ink absolute left-1/2 top-0 -ml-[64px] w-[128px] rounded-[12px] px-2 py-0.5 text-center text-[15px] font-bold leading-tight"
                style={{ '--x': `${((i * 67) % 190) - 95}px`, '--r': `${((i * 41) % 60) - 30}deg`, background: ['#FFFDF6', '#FF9EB5', '#93D2FF', '#C3ABFA'][i % 4], animation: `fall 3.4s ${i * -0.38}s linear infinite` }}>{n}</span>
            ))}
          </div>
          <svg viewBox="0 0 290 190" className="relative -mt-9 block w-full overflow-visible" stroke="#26143F" strokeWidth="6" strokeLinejoin="round" role="img" aria-label="A cartoon machine squeezing a noisy pile of products into one teardown a day">
            <path d="M6 8L284 8L206 86L84 86Z" fill="#7B4BD6" /><rect x="60" y="84" width="170" height="98" rx="18" fill="#FF5D5D" />
            <g className="spin"><circle cx="104" cy="133" r="24" fill="#FFB81F" strokeDasharray="11 8" strokeWidth="11" /><circle cx="104" cy="133" r="17" fill="#FFB81F" /></g>
            <g className="spin" style={{ animationDirection: 'reverse', animationDuration: '4s' }}><circle cx="152" cy="146" r="15" fill="#93D2FF" strokeDasharray="8 6" strokeWidth="9" /><circle cx="152" cy="146" r="10" fill="#93D2FF" /></g>
            <circle cx="202" cy="112" r="9" fill="#7CCB3F" /><path d="M188 138h28M188 152h28" strokeLinecap="round" />
            <text x="145" y="43" textAnchor="middle" fill="#FFFDF6" stroke="none" fontFamily="Bagel Fat One" fontSize="24">Too many products</text>
            <text x="145" y="68" textAnchor="middle" fill="#FFFDF6" stroke="none" fontFamily="Bagel Fat One" fontSize="20">in here</text>
          </svg>
          <div className="mt-2">{tray}</div>
        </div>

        {/* the live app */}
        <div className={`ink relative rounded-[36px] bg-sky shadow-[0_10px_0_#26143f] ${compact ? 'p-3' : 'p-5'}`}>
          <div className="mb-3 flex items-center gap-2">
            {['#FF5D5D', '#FFB81F', '#7CCB3F'].map((c) => <span key={c} className="size-[18px] rounded-full border-[3px] border-ink" style={{ background: c }} />)}
            <span className="ml-1 truncate rounded-full border-[3px] border-ink bg-paper px-3 text-[15px] font-bold">proddaily.vercel.app</span>
            {on && <button type="button" onClick={() => setOn(false)} className="ml-auto shrink-0 rounded-full border-[3px] border-ink bg-mango px-3 text-[15px] font-bold">Let go</button>}
          </div>
          <div className="ink relative mx-auto max-w-full overflow-hidden rounded-[20px] bg-[#101425]" style={{ width: compact ? '100%' : view.w, height: view.h }}>
            {visited && (
              <iframe title="ProdDaily, live" src={LINKS.proddaily} loading="lazy" onLoad={() => setLoaded(true)} tabIndex={on ? 0 : -1} data-nopan
                style={{ width: compact ? '100%' : view.w / view.s, height: view.h / view.s, transform: `scale(${view.s})`, transformOrigin: '0 0', border: 0, pointerEvents: on ? 'auto' : 'none' }} />
            )}
            {!loaded && <p className="absolute inset-0 grid place-items-center text-[20px] font-bold text-paper">Warming up the machine</p>}
            {loaded && !on && (
              <div className="absolute inset-0 grid place-items-center bg-ink/35">
                <Tap><Btn onClick={() => { setOn(true); onWin() }} className="text-[21px]">Click to try the real app</Btn></Tap>
              </div>
            )}
          </div>
          <div className={`mt-4 flex items-center gap-4 ${compact ? 'flex-col items-stretch text-center' : ''}`}>
            <LinkBtn href={LINKS.proddaily} className="shrink-0">Open Full ProdDaily Live</LinkBtn>
            <p className="text-[16px] font-semibold leading-tight">Real app, live right now. While you’re driving, scrolling moves the app and not the map.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
