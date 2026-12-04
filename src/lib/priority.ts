// Labels and colours for the P1/P2/P3 study priority shown on every question.
export const PRIORITY: Record<string, { label: string; title: string; cls: string }> = {
  p1: { label: 'P1', title: 'P1: asked in most interviews', cls: 'border-rose-500/40 bg-rose-500/10 text-rose-600 dark:text-rose-400' },
  p2: { label: 'P2', title: 'P2: often asked at 3+ years', cls: 'border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-400' },
  p3: { label: 'P3', title: 'P3: only if you have time', cls: 'border-border bg-muted text-muted-foreground' },
}
