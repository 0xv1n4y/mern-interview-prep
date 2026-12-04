# Next.js (basics)

Next.js is on your resume and in many React job descriptions, so expect **3–5 basic questions**. You don't need to be an expert. You need to explain **what it adds on top of React**, the **rendering options**, and **server vs client components**, in simple words, and be honest about how much you've used it.

:::warn
**Be honest about your level.** Say: *"I've used Next.js at a basic level: pages, routing and API routes. My production work is mostly React with Vite and a separate Express API, and I'm comfortable going deeper."* Then answer the basics below confidently.
:::

## Key terms in plain English

| Term | What it means (simply) |
|---|---|
| Framework | React is a UI library; Next.js is a full framework around it (routing, server, build). |
| CSR | Client-side rendering: the browser gets almost-empty HTML and JavaScript builds the page. |
| SSR | Server-side rendering: the server builds the HTML for each request. |
| SSG | Static site generation: HTML built once at build time. |
| ISR | Incremental static regeneration: static pages rebuilt in the background every N seconds. |
| Server Component | A React component that runs only on the server; sends HTML, no JS to the browser. |
| Client Component | A normal React component that runs in the browser (`"use client"`), can use state and events. |
| Hydration | The browser attaches React's event handlers to server-made HTML. |
| App Router | The newer routing system in the `app/` folder (since Next.js 13). |

## Basics

### What is Next.js, and why use it instead of plain React? {basic} {p2}

:::quick
**A React framework that adds file-based routing, server rendering (SSR/SSG/ISR) for speed and SEO, API routes on the same project, image and font optimisation, and easy deployment on Vercel.**
**Why it matters:** the first Next.js question, every time.
:::

:::simple
React gives you the bricks. Next.js gives you the bricks plus the building plan, plumbing and electricity: routing, server and build are already set up.
:::

:::say
- **React** is a library for building UI; **Next.js** is a **framework** built on React.
- It adds **file-based routing**, **server-side rendering and static generation** for **faster first load and better SEO**, **API routes** in the same project, and **image optimisation**.
- I'd choose it for **public, SEO-heavy sites** like a marketplace or blog. For an **internal dashboard** behind a login, **React with Vite** and a separate API is often simpler.
:::

### What are CSR, SSR, SSG and ISR? {mid} {p2}

:::quick
**CSR: built in the browser. SSR: HTML built on the server for every request (always fresh). SSG: HTML built once at build time (fastest). ISR: static, but rebuilt every N seconds.**
**Why it matters:** the core Next.js concept; explain when to use each.
:::

| Mode | HTML is built… | Good for |
|---|---|---|
| **CSR** | in the browser | dashboards behind login |
| **SSR** | on the server, **every request** | personalised or always-fresh pages |
| **SSG** | once, at **build time** | blog posts, docs, marketing pages |
| **ISR** | at build, then **re-built every N seconds** | product or listing pages that change sometimes |

```js
// App Router: choose per fetch or per page
await fetch(url, { cache: "force-cache" });          // static (SSG-like)
await fetch(url, { cache: "no-store" });             // dynamic (SSR)
await fetch(url, { next: { revalidate: 60 } });      // ISR: refresh at most every 60 s
```

:::say
- **CSR** sends JavaScript that builds the page **in the browser**; fine for dashboards, weak for SEO.
- **SSR** builds HTML **on the server for each request**, so it's always **fresh** and **SEO-friendly**, but every request costs server time.
- **SSG** builds pages **once at build time**: the **fastest**, served from a CDN, for content that rarely changes.
- **ISR** is SSG that **rebuilds in the background** every few seconds or minutes, good for **listings and product pages**.
:::

### What are Server Components and Client Components? {mid} {p2}

:::quick
**In the App Router, components are Server Components by default: they run on the server, can read the database directly, and send no JavaScript. Add `"use client"` only for interactivity (state, effects, onClick, browser APIs).**
**Why it matters:** the biggest change in modern Next.js; interviewers check you understand it.
:::

```jsx
// app/teachers/page.jsx: Server Component (default)
import { db } from "@/lib/db";
import FavouriteButton from "./FavouriteButton";

export default async function TeachersPage() {
  const teachers = await db.teacher.findMany();      // runs on the server only
  return teachers.map((t) => (
    <div key={t.id}>{t.name} <FavouriteButton id={t.id} /></div>
  ));
}

// app/teachers/FavouriteButton.jsx: Client Component
"use client";
import { useState } from "react";
export default function FavouriteButton({ id }) {
  const [fav, setFav] = useState(false);
  return <button onClick={() => setFav(!fav)}>{fav ? "★" : "☆"}</button>;
}
```

:::say
- In the **App Router**, components are **Server Components by default**. They run **only on the server**, can **fetch data or query the database directly**, and send **no JavaScript** to the browser, so pages are lighter.
- When I need **state, effects, event handlers or browser APIs**, I mark that component **`"use client"`**.
- The best pattern is to keep pages as **server components** and make only the **small interactive parts** client components.
- Secrets and database code **stay on the server**, never in client components.
:::

### How does routing work in Next.js? (App Router) {basic} {p2}

:::quick
**Folders in `app/` become URLs: `app/about/page.jsx` → `/about`; `[id]` folders are dynamic (`/teachers/42`); `layout.jsx` wraps child pages; `loading.jsx` and `error.jsx` handle states; `<Link>` navigates without a full reload.**
**Why it matters:** a basic, very common question.
:::

```
app/
  layout.jsx              ← shared shell (navbar) for every page
  page.jsx                → /
  teachers/
    page.jsx              → /teachers
    loading.jsx           ← shown while the page loads
    [id]/
      page.jsx            → /teachers/42   (const { id } = await params → "42")
  api/
    teachers/route.js     → /api/teachers  (GET, POST handlers)
```

:::say
- Next.js uses **file-based routing**: each **folder** in `app/` is a URL segment, and **`page.jsx`** makes it a page.
- **Dynamic routes** use square brackets, like **`[id]`**, and the value arrives in **`params`** (in Next.js 15 you `await params`).
- **`layout.jsx`** wraps pages and **keeps its state** between navigations; **`loading.jsx`** and **`error.jsx`** give built-in loading and error screens.
- I navigate with **`<Link>`**, which **prefetches** and avoids full page reloads.
:::

### How do you build an API in Next.js? (Route Handlers) {basic} {p2}

:::quick
**Create `app/api/<name>/route.js` and export functions named after HTTP methods (`GET`, `POST`…). They run on the server and return `Response.json(...)`.**
**Why it matters:** shows you can build full stack inside one Next.js project.
:::

```js
// app/api/teachers/route.js
export async function GET(request) {
  const city = new URL(request.url).searchParams.get("city");
  const teachers = await db.teacher.findMany({ where: { city } });
  return Response.json(teachers);
}

export async function POST(request) {
  const body = await request.json();
  if (!body.name) return Response.json({ error: "name is required" }, { status: 400 });
  const teacher = await db.teacher.create({ data: body });
  return Response.json(teacher, { status: 201 });
}
```

:::say
- In the App Router, an API endpoint is a **`route.js`** file that exports functions named after **HTTP methods**.
- They run **on the server**, so they can use **secrets and the database**.
- For a **small app** this replaces a separate Express server. For a **bigger backend** with jobs, sockets or many clients, I'd still keep a **separate Express API**.
:::

### How do you deploy Next.js, and how do environment variables work? {basic} {p2}

:::quick
**Push to GitHub and import into Vercel (zero config), or `next build` + `next start` on any Node server or Docker. Env vars are server-only unless prefixed `NEXT_PUBLIC_`, which puts them into the browser bundle.**
**Why it matters:** a practical question; the `NEXT_PUBLIC_` rule catches people out.
:::

:::say
- The easiest way is **Vercel**: connect the GitHub repo and every push **deploys**, with **preview URLs** for pull requests.
- It also runs anywhere with **`next build`** and **`next start`**, or in **Docker**.
- **Environment variables** are **server-only by default**. Only variables starting with **`NEXT_PUBLIC_`** are sent to the browser, so I **never put secrets** in those.
:::

## A step further

### What are Server Actions? {mid} {p3}

:::quick
**Async functions marked `"use server"` that you can call from a form or a client component; they run on the server (e.g. save to the DB) without writing an API route.**
**Why it matters:** newer feature; knowing the idea is enough.
:::

```jsx
// app/teachers/new/page.jsx
async function createTeacher(formData) {
  "use server";
  await db.teacher.create({ data: { name: formData.get("name") } });
  revalidatePath("/teachers");          // refresh the cached list
}

export default function NewTeacher() {
  return <form action={createTeacher}><input name="name" /><button>Save</button></form>;
}
```

:::say
- **Server Actions** are functions marked **`"use server"`** that run **on the server** but can be called **directly from a form** or a client component.
- They remove the need for a separate API route for simple **mutations**, like saving a form.
- I still **validate input and check the user's permissions** inside them, because they're public endpoints underneath.
:::

### What is middleware in Next.js? {mid} {p3}

:::quick
**`middleware.js` at the project root runs before a request reaches a page or API route; used for auth redirects, locale detection, and headers. It runs at the edge, so keep it light.**
**Why it matters:** commonly used for protecting routes.
:::

```js
// middleware.js
import { NextResponse } from "next/server";
export function middleware(request) {
  if (!request.cookies.get("session")) return NextResponse.redirect(new URL("/login", request.url));
}
export const config = { matcher: ["/dashboard/:path*"] };
```

:::say
- **Middleware** runs **before** a request reaches a page or API route.
- I'd use it to **redirect users who aren't logged in** away from `/dashboard`, set headers or pick a language.
- It should stay **light and fast**, and the real **permission checks** still happen on the server where the data is read.
:::

### How does Next.js help with SEO and performance? {mid} {p3}

:::quick
**Server-rendered HTML that search engines can read, the `metadata` export for titles and Open Graph tags, `next/image` (resizing, lazy loading, modern formats), `next/font`, automatic code splitting and link prefetching.**
**Why it matters:** the main business reason companies pick Next.js.
:::

```jsx
// app/teachers/[id]/page.jsx
export async function generateMetadata({ params }) {
  const { id } = await params;          // Next.js 15: params is a Promise
  const t = await getTeacher(id);
  return { title: `${t.name} · Volunteer teacher`, description: t.bio };
}
// <Image src={t.photo} width={200} height={200} alt={t.name} />   from "next/image"
```

:::say
- Pages arrive as **real HTML**, so **search engines and link previews** can read them.
- The **`metadata`** export or **`generateMetadata`** sets the **title, description and Open Graph** tags per page.
- **`next/image`** resizes, **lazy-loads** and serves **modern formats**; **`next/font`** avoids layout shift.
- Next.js also **splits code per route** and **prefetches links**, so navigation feels instant.
:::
