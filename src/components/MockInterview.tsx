import { useEffect, useMemo, useState } from 'react'
import { Check, CircleHelp, Eye, Mic2, Play, RotateCcw, SkipForward, Timer, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Callout } from '@/components/Callout'
import { Markdown } from '@/components/Markdown'
import { TopicIcon } from '@/components/TopicIcon'
import { speakable, type PagedQuestion } from '@/lib/data'
import { href } from '@/lib/router'
import { store } from '@/lib/store'
import { cn } from '@/lib/utils'
import { ALL_PAGES } from '@/pages'

type Grade = 'good' | 'partly' | 'missed'
type Settings = { pool: 'p1' | 'p12' | 'all'; count: number; seconds: number; topic: string }
const DEFAULTS: Settings = { pool: 'p1', count: 10, seconds: 120, topic: 'any' }
const SHOWN = new Set(['quick', 'say', 'output', 'tip'])

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

/** Random questions with a timer: answer out loud, reveal the model answer, grade yourself, review the misses. */
export function MockInterview() {
  const [settings, setSettings] = useState<Settings>(() => ({ ...DEFAULTS, ...store.json<Partial<Settings>>('ip2:mock:settings', {}) }))
  const [round, setRound] = useState<PagedQuestion[] | null>(null)
  const [i, setI] = useState(0)
  const [left, setLeft] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [grades, setGrades] = useState<Grade[]>([])

  const pool = useMemo(() => speakable(settings.pool).filter((x) => settings.topic === 'any' || x.page === settings.topic), [settings.pool, settings.topic])
  const topics = useMemo(() => [...new Set(speakable(settings.pool).map((x) => x.page))], [settings.pool])
  const current = round?.[i]
  const finished = round !== null && i >= round.length

  // Countdown; when time is up the answer is revealed.
  useEffect(() => {
    if (!current || revealed) return
    if (left <= 0) { setRevealed(true); return }
    const t = setTimeout(() => setLeft((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [current, revealed, left])

  const update = (patch: Partial<Settings>) => setSettings((s) => { const n = { ...s, ...patch }; store.set('ip2:mock:settings', JSON.stringify(n)); return n })
  const start = () => {
    setRound(shuffle(pool).slice(0, settings.count))
    setI(0); setGrades([]); setRevealed(false); setLeft(settings.seconds)
    window.scrollTo({ top: 0 })
  }
  const grade = (g: Grade) => {
    setGrades((gs) => [...gs, g])
    setI((n) => n + 1); setRevealed(false); setLeft(settings.seconds)
    window.scrollTo({ top: 0 })
  }

  return (
    <article className="mx-auto w-full max-w-3xl px-4 pb-24 pt-8 sm:px-6 lg:pt-10">
      <p className="mb-2 text-sm font-medium text-muted-foreground">Start here</p>
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Mock interview</h1>

      {!round && (
        <>
          <p className="mt-3 text-[17px] text-muted-foreground">
            Random questions, one at a time, with a timer. <span className="font-medium text-foreground">Answer out loud</span> as if the interviewer is in front of you
            (record yourself on your phone if you can). Then reveal the model answer and grade yourself honestly. Missed questions are listed at the end for revision.
          </p>
          <div className="mt-6 grid gap-4 rounded-xl border border-border/70 bg-card p-5 sm:grid-cols-2">
            <label className="space-y-1.5 text-sm">
              <span className="font-medium">Questions from</span>
              <Select value={settings.pool} onValueChange={(v) => update({ pool: v as Settings['pool'], topic: 'any' })}>
                <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="p1">P1 only (Top 100)</SelectItem>
                  <SelectItem value="p12">P1 + P2</SelectItem>
                  <SelectItem value="all">Everything</SelectItem>
                </SelectContent>
              </Select>
            </label>
            <label className="space-y-1.5 text-sm">
              <span className="font-medium">Topic</span>
              <Select value={settings.topic} onValueChange={(v) => update({ topic: v })}>
                <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">All topics (mixed, like a real round)</SelectItem>
                  {topics.map((slug) => {
                    const p = ALL_PAGES.find((x) => x.slug === slug)!
                    return <SelectItem key={slug} value={slug}>{p.title} · {p.group}</SelectItem>
                  })}
                </SelectContent>
              </Select>
            </label>
            <label className="space-y-1.5 text-sm">
              <span className="font-medium">How many</span>
              <Select value={String(settings.count)} onValueChange={(v) => update({ count: Number(v) })}>
                <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
                <SelectContent>{[5, 10, 15, 20].map((n) => <SelectItem key={n} value={String(n)}>{n} questions</SelectItem>)}</SelectContent>
              </Select>
            </label>
            <label className="space-y-1.5 text-sm">
              <span className="font-medium">Time per question</span>
              <Select value={String(settings.seconds)} onValueChange={(v) => update({ seconds: Number(v) })}>
                <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
                <SelectContent>{[60, 90, 120, 180].map((s) => <SelectItem key={s} value={String(s)}>{mmss(s)} minutes</SelectItem>)}</SelectContent>
              </Select>
            </label>
            <div className="flex items-center justify-between gap-3 sm:col-span-2">
              <span className="text-sm text-muted-foreground">{pool.length} questions available</span>
              <Button onClick={start} disabled={!pool.length}><Play /> Start</Button>
            </div>
          </div>
          <Callout type="note" className="mt-6" md={'**How to answer:** use the 4 parts (**What → How → Example → Where I used it**), aim for 30–60 seconds, and finish with your project. For HR questions, 60–90 seconds. Grading: **Got it** = you said the main points clearly; **Partly** = you missed a key point; **Missed** = you didn\'t know.'} />
        </>
      )}

      {current && (
        <div className="mt-6 space-y-4">
          <div className="flex items-center justify-between gap-3 text-sm text-muted-foreground">
            <span>Question {i + 1} of {round!.length}</span>
            <span className={cn('flex items-center gap-1.5 tabular-nums', !revealed && left <= 15 && 'font-semibold text-rose-600 dark:text-rose-400')}>
              <Timer className="size-4" /> {revealed ? 'Answer shown' : mmss(left)}
            </span>
          </div>
          <Progress value={(i / round!.length) * 100} className="h-1.5" />

          <div className="rounded-xl border border-border/70 bg-card p-5">
            <div className="mb-3 flex items-center gap-2 text-sm text-muted-foreground">
              <TopicIcon name={ALL_PAGES.find((p) => p.slug === current.page)?.icon ?? 'plan'} /> {current.pageTitle}
            </div>
            <Markdown md={current.q.title} className="text-xl font-semibold leading-snug" />
            {!revealed && (
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="mr-auto flex items-center gap-2 text-sm text-muted-foreground"><Mic2 className="size-4" /> Answer out loud now.</span>
                <Button variant="outline" onClick={() => setRevealed(true)}><Eye /> Reveal answer</Button>
              </div>
            )}
          </div>

          {revealed && (
            <>
              {current.q.blocks.filter((b) => b.kind === 'box' && SHOWN.has(b.type)).map((b, k) => b.kind === 'box' && <Callout key={k} type={b.type} md={b.md} />)}
              <div className="flex flex-wrap items-center gap-2 rounded-xl border border-border/70 bg-card p-4">
                <span className="mr-auto text-sm font-medium">How did you do?</span>
                <Button variant="outline" onClick={() => grade('missed')}><X className="text-rose-500" /> Missed</Button>
                <Button variant="outline" onClick={() => grade('partly')}><CircleHelp className="text-amber-500" /> Partly</Button>
                <Button onClick={() => grade('good')}><Check /> Got it</Button>
              </div>
              <p className="text-sm text-muted-foreground">
                Want feedback on your wording? Open the <a className="underline underline-offset-4" href={href(current.page, current.q.id)}>question on its page</a> and use the <span className="font-medium">Practice</span> tab's AI coach.
              </p>
            </>
          )}
          {!revealed && (
            <div className="flex justify-end">
              <Button variant="ghost" size="sm" onClick={() => grade('missed')}><SkipForward /> Skip (counts as missed)</Button>
            </div>
          )}
        </div>
      )}

      {finished && (
        <div className="mt-6 space-y-6">
          <div className="rounded-xl border border-border/70 bg-card p-5">
            <p className="text-sm text-muted-foreground">Your score</p>
            <p className="mt-1 text-4xl font-semibold tabular-nums">
              {grades.filter((g) => g === 'good').length}<span className="text-xl text-muted-foreground"> / {grades.length}</span>
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              {grades.filter((g) => g === 'partly').length} partly · {grades.filter((g) => g === 'missed').length} missed.
              {' '}Aim for 8 out of 10 on P1 before your interviews.
            </p>
          </div>
          {grades.some((g) => g !== 'good') && (
            <div>
              <h2 className="mb-3 text-lg font-semibold">Revise these</h2>
              <ul className="space-y-2">
                {round!.map((x, k) => grades[k] !== 'good' && (
                  <li key={k}>
                    <a href={href(x.page, x.q.id)} className="flex items-start gap-3 rounded-lg border border-border/70 bg-card px-4 py-3 hover:bg-muted/50">
                      {grades[k] === 'missed' ? <X className="mt-0.5 size-4 shrink-0 text-rose-500" /> : <CircleHelp className="mt-0.5 size-4 shrink-0 text-amber-500" />}
                      <span className="min-w-0 flex-1"><Markdown md={x.q.title} className="prose-inline" /></span>
                      <span className="shrink-0 text-xs text-muted-foreground">{x.pageTitle}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="flex gap-2">
            <Button onClick={start}><RotateCcw /> New round</Button>
            <Button variant="outline" onClick={() => setRound(null)}>Change settings</Button>
          </div>
        </div>
      )}
    </article>
  )
}
