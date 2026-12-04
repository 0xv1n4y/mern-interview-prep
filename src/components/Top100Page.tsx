import { useState } from 'react'
import { ChevronsUpDown, ListChecks, Timer } from 'lucide-react'
import { Accordion } from '@/components/ui/accordion'
import { Progress } from '@/components/ui/progress'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { Button } from '@/components/ui/button'
import { QuestionItem } from '@/components/QuestionItem'
import { TopicIcon } from '@/components/TopicIcon'
import { topQuestions, type PagedQuestion } from '@/lib/data'
import { href } from '@/lib/router'
import { doneKey, store, useStoreVersion } from '@/lib/store'
import { ALL_PAGES } from '@/pages'

/** The home page: every P1 question from all pages, in the order to study them. Ticks sync with each topic page. */
export function Top100Page() {
  useStoreVersion()
  const all = topQuestions()
  const [filter, setFilter] = useState<'all' | 'todo'>('all')
  const [open, setOpen] = useState<string[]>([])
  const isDone = (x: PagedQuestion) => store.get(doneKey(x.page, x.q.id)) === '1'
  const done = all.filter(isDone).length
  const key = (x: PagedQuestion) => `${x.page}:${x.q.id}`

  // Group by page, keeping study order and one running number.
  const groups: { slug: string; items: { x: PagedQuestion; n: number }[] }[] = []
  all.forEach((x, i) => {
    if (groups[groups.length - 1]?.slug !== x.page) groups.push({ slug: x.page, items: [] })
    groups[groups.length - 1].items.push({ x, n: i + 1 })
  })
  const shown = (x: PagedQuestion) => filter === 'all' || !isDone(x)

  return (
    <article className="mx-auto w-full max-w-3xl px-4 pb-24 pt-8 sm:px-6 lg:pt-10">
      <p className="mb-2 text-sm font-medium text-muted-foreground">Start here</p>
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Top {all.length} for January</h1>
      <p className="mt-3 text-[17px] text-muted-foreground">
        The <span className="font-medium text-rose-600 dark:text-rose-400">P1</span> questions asked in most Full Stack (MERN) interviews for 3+ years, in the order to study them.
        Learn each one until you can <span className="font-medium text-foreground">say the answer out loud</span> without looking, then tick it.
        Ticks are shared with the topic pages. When you've done a block, test yourself in the{' '}
        <a href={href('mock')} className="font-medium text-foreground underline underline-offset-4">mock interview</a>.
      </p>

      <div className="mt-6 rounded-xl border border-border/70 bg-card p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <span className="text-muted-foreground"><span className="font-medium text-foreground">{all.length}</span> must-know questions from {groups.length} topics</span>
          <span className="tabular-nums text-muted-foreground">{done}/{all.length} done</span>
        </div>
        <Progress value={all.length ? (done / all.length) * 100 : 0} className="mt-3 h-1.5" />
      </div>

      <div className="sticky top-14 z-10 -mx-4 mt-6 flex flex-wrap items-center gap-2 border-b border-border/60 bg-background/90 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
        <ToggleGroup type="single" value={filter} onValueChange={(v) => v && setFilter(v as typeof filter)} variant="outline" size="sm">
          <ToggleGroupItem value="all" className="px-3">All</ToggleGroupItem>
          <ToggleGroupItem value="todo" className="px-3"><ListChecks /> Not done</ToggleGroupItem>
        </ToggleGroup>
        <Button variant="outline" size="sm" asChild><a href={href('mock')}><Timer /> Mock interview</a></Button>
        <div className="flex-1" />
        <Button variant="ghost" size="sm" onClick={() => setOpen((o) => (o.length ? [] : all.filter(shown).map(key)))}>
          <ChevronsUpDown /> {open.length ? 'Collapse all' : 'Expand all'}
        </Button>
      </div>

      <div className="mt-8 space-y-12">
        {groups.map((g) => {
          const items = g.items.filter(({ x }) => shown(x))
          if (!items.length) return null
          const info = ALL_PAGES.find((p) => p.slug === g.slug)!
          const gDone = g.items.filter(({ x }) => isDone(x)).length
          return (
            <section key={g.slug} id={g.slug} className="scroll-mt-28 space-y-4">
              <div className="flex items-center gap-2.5">
                <TopicIcon name={info.icon} className="size-7" />
                <h2 className="flex-1 text-xl font-semibold tracking-tight sm:text-2xl">
                  <a href={href(g.slug)} className="hover:underline hover:underline-offset-4">{info.title}</a>
                  <span className="ml-2 text-sm font-normal text-muted-foreground">{info.group}</span>
                </h2>
                <span className="text-sm tabular-nums text-muted-foreground">{gDone}/{g.items.length}</span>
              </div>
              <Accordion type="multiple" value={open} onValueChange={setOpen} className="space-y-2.5">
                {items.map(({ x, n }) => (
                  <QuestionItem key={key(x)} value={key(x)} q={x.q} n={n} pageId={x.page} pageTitle={x.pageTitle} />
                ))}
              </Accordion>
            </section>
          )
        })}
        {all.every((x) => !shown(x)) && (
          <p className="rounded-xl border border-dashed p-8 text-center text-muted-foreground">All {all.length} done. Now run a few mock interviews.</p>
        )}
      </div>
    </article>
  )
}
