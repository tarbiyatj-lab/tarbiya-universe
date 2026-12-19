import { useEffect, useMemo, useRef } from 'react'
import { byId, FRONT, GOALS, LINKS, MODE, SUMMARY, TOUR } from './data.js'
import { Btn, Icon, LinkBtn } from './Island.jsx'
import Tarbiya from './Tarbiya.jsx'

// Native dialog: focus, Escape and background blocking come for free.
function Sheet({ onClose, label, children }) {
  const ref = useRef(null)
  useEffect(() => { ref.current.showModal() }, [])
  return (
    <dialog ref={ref} aria-label={label} onClose={onClose} onClick={(e) => e.target === ref.current && ref.current.close()} className="sheet ink">
      <div className="p-5 md:p-9">{children(() => ref.current.close())}</div>
    </dialog>
  )
}

const Cv = () => __CV_READY__
  ? <a href={LINKS.cv} download="Tarbiya_Jamil_CV.pdf" className="chunky bg-mango text-[18px]">Download CV<Icon name="down" /></a>
  : <LinkBtn href={LINKS.cvRequest} className="text-[18px]">Request CV</LinkBtn>

export function Summary({ onClose }) {
  return (
    <Sheet onClose={onClose} label="Tarbiya in 60 seconds">
      {(close) => (
        <>
          <div className="flex items-start justify-between gap-4">
            <h2 className="font-fat text-[34px] leading-none md:text-[50px]">Me, in 60 seconds</h2>
            <Btn tone="coral" icon="x" onClick={close}>Close</Btn>
          </div>
          <p className="mt-3 max-w-[640px] text-[19px] font-semibold leading-snug md:text-[22px]">{SUMMARY.line}</p>
          <div className="mt-6 grid gap-8 md:grid-cols-2">
            <ul className="space-y-3">
              {SUMMARY.wins.map(([n, t]) => (
                <li key={n}><span className="font-fat block text-[25px] leading-none">{n}</span><span className="text-[17px] font-semibold leading-snug">{t}</span></li>
              ))}
            </ul>
            <ol className="space-y-3 border-l-[6px] border-ink pl-5">
              {SUMMARY.roles.map(([c, r, d]) => (
                <li key={c}><span className="block text-[19px] font-extrabold leading-tight">{c}</span><span className="block text-[17px] font-semibold leading-snug">{r}, {d}</span></li>
              ))}
            </ol>
          </div>
          <p className="mt-6 text-[17px] font-semibold">Also: President of the HEC Product Management Club, published poet, and {FRONT.place.toLowerCase().replace('bangkok', 'Bangkok')}.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Cv />
            <LinkBtn href={LINKS.email} tone="coral" className="text-[18px]">Email me</LinkBtn>
            <LinkBtn href={LINKS.linkedin} tone="sky" className="text-[18px]">LinkedIn</LinkBtn>
            <LinkBtn href={LINKS.classic} tone="paper" className="text-[18px]">The serious version</LinkBtn>
          </div>
        </>
      )}
    </Sheet>
  )
}

export function Goals({ onClose, onGo }) {
  return (
    <Sheet onClose={onClose} label="Six projects, six different goals">
      {(close) => (
        <>
          <div className="flex items-start justify-between gap-4">
            <h2 className="font-fat text-[32px] leading-none md:text-[46px]">Six projects, six different goals</h2>
            <Btn tone="coral" icon="x" onClick={close}>Close</Btn>
          </div>
          <ol className="mt-6 space-y-3">
            {TOUR.map((id) => (
              <li key={id}>
                <button type="button" onClick={() => { close(); onGo(id) }} style={{ background: byId[id].color }}
                  className="ink grid w-full items-center gap-x-6 gap-y-1 rounded-[22px] px-4 py-2.5 text-left transition-transform hover:-translate-y-0.5 active:translate-y-1 md:grid-cols-[250px_1fr]">
                  <span><span className="font-fat block text-[23px] leading-tight">{GOALS[id].goal}</span><span className="block text-[17px] font-bold leading-tight">{byId[id].name}</span></span>
                  <span className="flex items-center justify-between gap-3 text-[17px] font-semibold leading-snug md:text-[18px]"><span>{GOALS[id].how} {GOALS[id].worth}</span><Icon className="size-[22px]" /></span>
                </button>
              </li>
            ))}
          </ol>
        </>
      )}
    </Sheet>
  )
}

const CONFETTI = ['#FFB81F', '#FF5D5D', '#7CCB3F', '#5AB8FF', '#FF9EB5', '#7B4BD6']
export function Reward({ onClose }) {
  const bits = useMemo(() => Array.from({ length: 46 }, (_, i) => ({ left: `${(i * 37) % 100}%`, background: CONFETTI[i % 6], animationDelay: `${(i % 12) * 0.13}s`, animationDuration: `${2.2 + (i % 5) * 0.35}s` })), [])
  return (
    <Sheet onClose={onClose} label="Quest complete">
      {(close) => (
        <>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">{bits.map((s, i) => <span key={i} className="confetti" style={s} />)}</div>
          <div className="relative flex items-center gap-5 max-md:flex-col max-md:text-center">
            <Tarbiya talking className="w-[170px] shrink-0 md:w-[230px]" />
            <div>
              <h2 className="font-fat text-[36px] leading-none md:text-[52px]">{FRONT.done}</h2>
              <div className="mt-5 flex flex-wrap gap-3 max-md:justify-center">
                {FRONT.quest.map((id, i) => (
                  <span key={id} className="font-fat grid size-[94px] place-items-center rounded-full border-4 border-dashed border-ink text-center text-[15px] leading-tight" style={{ background: byId[id].color, transform: `rotate(${[-9, 6, -4, 10][i]}deg)` }}>{byId[id].name}<br />{FRONT.stamp}</span>
                ))}
              </div>
            </div>
          </div>
          <div className="relative mt-6">
            <p className="text-[19px] font-semibold leading-snug">
              {MODE === 'games'
                ? 'How I designed this: one goal, one thing to fix per island, an answer the second you touch it, and the reasoning right behind it. Nothing is locked, because nobody likes a gate before the fun.'
                : 'Every one of those was a real problem first. The reasoning behind each is under “How I decided” on its island.'}
            </p>
            <div className="mt-5 flex flex-wrap gap-3 max-md:justify-center">
              <LinkBtn href={LINKS.email} tone="coral" className="text-[19px]">Email the real Tarbiya</LinkBtn>
              <Cv />
              <Btn tone="paper" onClick={close}>Keep playing</Btn>
            </div>
          </div>
        </>
      )}
    </Sheet>
  )
}
