import { ALL_PAGES, CONTENT, TOP_ORDER } from '@/pages'
import { parsePage, type Page, type Question } from '@/lib/parse'
import { doneKey, store } from '@/lib/store'

const cache = new Map<string, Page>()
export function getPage(slug: string): Page | null {
  if (!CONTENT[slug]) return null
  if (!cache.has(slug)) cache.set(slug, parsePage(CONTENT[slug]))
  return cache.get(slug)!
}

export function pageStats(slug: string) {
  if (slug === 'top100') {
    const qs = topQuestions()
    return { total: qs.length, done: qs.filter((x) => store.get(doneKey(x.page, x.q.id)) === '1').length, stars: 0 }
  }
  const page = getPage(slug)
  const qs = page ? page.sections.flatMap((s) => s.questions) : []
  const done = qs.filter((q) => store.get(doneKey(slug, q.id)) === '1').length
  return { total: qs.length, done, stars: qs.filter((q) => q.star).length }
}

/** A question together with the page it lives on (ticks are stored per page, so they stay in sync). */
export type PagedQuestion = { page: string; pageTitle: string; q: Question }

function pageTitle(slug: string) { return ALL_PAGES.find((p) => p.slug === slug)?.title ?? slug }

function questionsOf(slug: string): PagedQuestion[] {
  return (getPage(slug)?.sections ?? []).flatMap((s) => s.questions.map((q) => ({ page: slug, pageTitle: pageTitle(slug), q })))
}

let top: PagedQuestion[] | null = null
/** Every P1 question, in study order (simple pages → coding → 3+ years topics → your story). */
export function topQuestions(): PagedQuestion[] {
  top ??= TOP_ORDER.flatMap((slug) => questionsOf(slug).filter((x) => x.q.priority === 'p1'))
  return top
}

/** Questions that can be answered out loud (have a short or spoken answer); used by the mock interview. */
export function speakable(pool: 'p1' | 'p12' | 'all'): PagedQuestion[] {
  const pages = ALL_PAGES.filter((p) => !p.special && p.slug !== 'index').map((p) => p.slug)
  return pages.flatMap(questionsOf).filter(({ q }) =>
    (pool === 'all' || q.priority === 'p1' || (pool === 'p12' && q.priority === 'p2'))
    && q.blocks.some((b) => b.kind === 'box' && (b.type === 'quick' || b.type === 'say'))
    && !q.blocks.some((b) => b.kind === 'practice'))
}

export type SearchItem = { page: string; pageTitle: string; group: string; id: string; title: string; star: boolean; text: string }
let index: SearchItem[] | null = null
export function searchIndex(): SearchItem[] {
  index ??= ALL_PAGES.flatMap((p) => (getPage(p.slug)?.sections ?? []).flatMap((s) =>
    s.questions.map((q) => ({ page: p.slug, pageTitle: p.title, group: p.group, id: q.id, title: q.title.replace(/`/g, ''), star: q.star, text: q.text.toLowerCase() }))))
  return index
}
