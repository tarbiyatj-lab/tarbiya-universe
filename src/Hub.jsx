import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { GOALS, LINKS, PROMPTS, TOUR } from './data.js'
import { useTyper } from './hooks.js'
import { Btn, Icon, LinkBtn, Tap } from './Island.jsx'
import Tarbiya from './Tarbiya.jsx'

const TONES = ['bg-sky', 'bg-leaf', 'bg-blush', 'bg-paper']

export default function Hub({ compact, line, talking, onDone, onAsk, onGo, onGoals }) {
  const [q, setQ] = useState('')
  const { shown, typing } = useTyper(line.text, line.turn, onDone)
  const send = (e) => {
    e.preventDefault()
    if (!q.trim()) return
    onAsk(q)
    setQ('')
  }

  return (
    <div>
      <div className={compact ? 'flex flex-col items-center' : 'flex items-end gap-6'}>
        <motion.div
          key={line.turn}
          initial={{ scale: 0.7, rotate: -3 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 320, damping: 16 }}
          className={`ink relative rounded-[32px] bg-paper ${compact ? 'order-1 mb-6 min-h-[228px] w-full px-5 py-4 text-[19px]' : 'order-2 mb-24 min-h-[250px] flex-1 px-8 py-6 text-[25px]'} font-semibold leading-snug`}
        >
          <p aria-hidden="true">{shown}{typing && <span className="ml-0.5 inline-block h-[1em] w-[4px] translate-y-[3px] animate-pulse bg-coral" />}</p>
          <p className="sr-only" role="status">{line.text}</p>
          <AnimatePresence>
            {line.start && (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-3 flex flex-wrap gap-3">
                <Tap><Btn onClick={() => onGo(TOUR[0])}>Show me your work</Btn></Tap>
                <Btn tone="paper" onClick={onGoals}>See all 6 projects</Btn>
              </motion.div>
            )}
            {line.links && (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-3 flex flex-wrap gap-3">
                <LinkBtn href={LINKS.email} tone="coral">Email me</LinkBtn>
                <LinkBtn href={LINKS.linkedin} tone="sky">LinkedIn</LinkBtn>
                <LinkBtn href={LINKS.github} tone="paper">GitHub</LinkBtn>
              </motion.div>
            )}
            {line.go && (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-3 flex flex-wrap gap-3">
                <Btn onClick={() => onGo(line.go)}>See {GOALS[line.go].what}</Btn>
                <Btn tone="paper" icon={null} onClick={() => onGo('hub')}>Stay here</Btn>
                {line.also && <Btn tone="paper" onClick={() => onGo(line.also)}>Or {GOALS[line.also].what}</Btn>}
              </motion.div>
            )}
          </AnimatePresence>
          <svg aria-hidden="true" className={`absolute overflow-visible ${compact ? 'left-1/2 top-full -mt-1 -translate-x-1/2' : 'bottom-10 right-full -mr-1'}`} width="34" height="34" viewBox="0 0 34 34">
            <path d={compact ? 'M0 0L17 28L34 0' : 'M34 0L4 22L34 34'} fill="#FFFDF6" stroke="#26143F" strokeWidth="4" strokeLinejoin="round" />
          </svg>
        </motion.div>
        <div className={compact ? 'order-2' : 'order-1'}>
          <Tarbiya talking={talking} className={compact ? 'w-[230px]' : 'w-[390px]'} />
        </div>
      </div>

      <div className={`ink relative rounded-[30px] bg-ink ${compact ? '-mt-3 p-3' : '-mt-4 p-4'}`}>
        <p className={`mb-2.5 font-bold text-paper ${compact ? 'text-[17px]' : 'text-[19px]'}`}>Or click a question and I’ll answer it</p>
        <div className={`grid gap-3 ${compact ? '' : 'grid-cols-2'}`}>
          {PROMPTS.map((p, i) => (
            <motion.button key={p.id} type="button" whileHover={{ scale: 1.025, rotate: i % 2 ? 0.8 : -0.8 }} whileTap={{ scale: 0.95 }} onClick={() => onAsk(p.id)}
              className={`flex min-h-[50px] items-center justify-between gap-3 rounded-[18px] px-4 py-2 text-left font-bold leading-tight ${TONES[i]} ${compact ? 'text-[17px]' : 'text-[19px]'}`}>
              {p.chip}<Icon />
            </motion.button>
          ))}
        </div>
        <form onSubmit={send} className="mt-3 flex gap-3">
          <input data-nopan value={q} onChange={(e) => setQ(e.target.value)} maxLength={160} aria-label="Ask cartoon Tarbiya a question" placeholder="Or type your own question"
            className={`min-w-0 flex-1 select-text rounded-[18px] bg-paper px-4 py-2 font-semibold placeholder:text-ink/65 ${compact ? 'text-[17px]' : 'text-[20px]'}`} />
          <button type="submit" className="rounded-[18px] bg-mango px-5 text-[19px] font-extrabold transition-transform hover:scale-105 active:scale-95">Ask</button>
        </form>
      </div>
    </div>
  )
}
