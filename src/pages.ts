// Navigation: one entry per Markdown file in src/content.
/** special = a built-in screen (Top 100, Mock) rather than a Markdown file. */
export type PageInfo = { slug: string; title: string; icon: string; badge?: string; special?: boolean }
export type Group = { name: string; pages: PageInfo[] }

export const GROUPS: Group[] = [
  {
    name: 'Start here',
    pages: [
      { slug: 'top100', title: 'Top 100 for January', icon: 'top', special: true },
      { slug: 'mock', title: 'Mock interview', icon: 'mock', special: true },
      { slug: 'index', title: 'January plan', icon: 'plan' },
    ],
  },
  {
    name: 'Most-asked (simple)',
    pages: [
      { slug: 'm1-javascript', title: 'JavaScript', icon: 'js' },
      { slug: 'm2-react', title: 'React', icon: 'react' },
      { slug: 'm3-node-express', title: 'Node & Express', icon: 'node' },
      { slug: 'm4-mongodb', title: 'MongoDB', icon: 'mongo' },
      { slug: 'm5-sql-postgresql', title: 'SQL & PostgreSQL', icon: 'sql' },
      { slug: 'm6-git-docker-gcp', title: 'Git, Docker & GCP', icon: 'devops' },
    ],
  },
  {
    name: 'Coding rounds',
    pages: [
      { slug: '07-dsa', title: 'DSA patterns', icon: 'dsa' },
      { slug: '08-machine-coding', title: 'Machine coding (React)', icon: 'machine' },
    ],
  },
  {
    name: '3+ years topics',
    pages: [
      { slug: '06-system-design', title: 'System design basics', icon: 'design' },
      { slug: '11-web-security', title: 'Web & security', icon: 'web' },
      { slug: '12-testing', title: 'Testing', icon: 'testing' },
    ],
  },
  {
    name: 'Your story',
    pages: [
      { slug: '09-my-projects', title: 'My projects', icon: 'projects' },
      { slug: '10-hr', title: 'HR & behavioural', icon: 'hr' },
    ],
  },
  {
    name: 'Deep dive',
    pages: [
      { slug: '01-javascript', title: 'JavaScript', icon: 'js' },
      { slug: '01b-typescript', title: 'TypeScript', icon: 'ts' },
      { slug: '02-react', title: 'React', icon: 'react' },
      { slug: '03-node-express', title: 'Node & Express', icon: 'node' },
      { slug: '04-mongodb', title: 'MongoDB', icon: 'mongo' },
      { slug: '05-postgresql', title: 'PostgreSQL', icon: 'sql' },
      { slug: '13-nextjs', title: 'Next.js (basics)', icon: 'next' },
      { slug: '14-python', title: 'Python (basics)', icon: 'python' },
    ],
  },
]

/** Pages the Top 100 list draws P1 questions from, in study order. */
export const TOP_ORDER = [
  'm1-javascript', 'm2-react', 'm3-node-express', 'm4-mongodb', 'm5-sql-postgresql', 'm6-git-docker-gcp',
  '07-dsa', '08-machine-coding', '06-system-design', '11-web-security', '12-testing', '09-my-projects', '10-hr',
]

export const ALL_PAGES = GROUPS.flatMap((g) => g.pages.map((p) => ({ ...p, group: g.name })))

const raw = import.meta.glob('./content/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
export const CONTENT: Record<string, string> = Object.fromEntries(
  Object.entries(raw).map(([file, md]) => [file.replace('./content/', '').replace('.md', ''), md]),
)
