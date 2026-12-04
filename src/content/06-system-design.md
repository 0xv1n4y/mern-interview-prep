# System design basics

At 3+ years, many companies add a **15–30 minute design question**: "Design a URL shortener", "Design a booking system", "How would you scale this API?". They don't expect Google-scale answers. They want to see you **ask questions, draw simple boxes, choose a database, and talk about trade-offs**. Everything here is explained in plain words with your own projects as examples.

:::note
**Draw while you talk.** Use 4–6 boxes: client → API → database, then add cache, queue or storage only when a requirement needs it. Say the trade-off for every box you add.
:::

## Key terms in plain English

| Term | What it means (simply) |
|---|---|
| Scalability | The app keeps working well when users grow from 100 to 100,000. |
| Load balancer | A traffic police that spreads requests across several servers. |
| Horizontal scaling | Add **more servers**. Vertical scaling = make one server **bigger**. |
| Stateless server | The server keeps no user data in its memory, so any server can answer any request. |
| Cache | A fast, temporary copy of data (often in Redis) so you don't hit the database every time. |
| Queue | A waiting line for background jobs (emails, reports) so the user doesn't wait. |
| CDN | Servers around the world that keep copies of your static files close to users. |
| Replication | Copies of the database: one main (writes), others (reads, backup). |
| Rate limiting | "Max 100 requests a minute per user", to stop abuse. |
| Latency | How long one request takes. Throughput = how many requests per second. |

## The method

### How do you approach a system design question? {basic} {p1}

:::quick
**Requirements (functional + scale) → API endpoints → data model → simple diagram → then scale: cache, queue, replicas, CDN → trade-offs and what you'd monitor.**
**Why it matters:** a clear structure matters more than knowing every technology.
:::

**📖 Explanation**

```mermaid
flowchart LR
  R["1 · Requirements<br/>features + users + scale"] --> A["2 · API<br/>main endpoints"] --> D["3 · Data model<br/>tables / collections"] --> H["4 · High-level design<br/>boxes + arrows"] --> S["5 · Scale + trade-offs<br/>cache, queue, replicas"]
```

**Questions to ask first:** How many users? Reads vs writes (which is more)? Does data need to be exactly right (payments) or can it be a few seconds old (likes)? Any real-time need? Mobile or web?

:::say
- I start by **asking questions**: the **main features**, **how many users**, and whether it's **read-heavy or write-heavy**.
- Then I write the **main API endpoints** and the **data model**.
- I draw a **simple design first**: client, API server, database.
- Only then I **scale it**: a **cache** for hot reads, a **queue** for slow work, **read replicas**, a **CDN** for static files, a **load balancer** with several stateless servers.
- For each choice I say the **trade-off**, and finish with **what I'd monitor**: errors, latency, queue length.
:::

## Classic questions

### Design a URL shortener (like bit.ly) {mid} {p1}

:::quick
**POST /shorten creates a short code (base62 of an id, or random 7 chars) stored with the long URL; GET /:code looks it up (cache first) and redirects with 301/302. Read-heavy, so cache hot codes in Redis.**
**Why it matters:** the most common beginner design question.
:::

**📖 Explanation**

```mermaid
flowchart LR
  U["Browser"] --> LB["Load balancer"] --> API["Node API<br/>(several copies)"]
  API --> C["Redis cache<br/>code → URL"]
  API --> DB[("Database<br/>urls table")]
```

| Part | Choice |
|---|---|
| API | `POST /api/shorten { url }` → `{ code }` · `GET /:code` → redirect |
| Table | `urls(code PRIMARY KEY, long_url, created_at, user_id, clicks)` |
| Short code | **base62** (a–z, A–Z, 0–9) of an auto-increment id, or 7 random chars checked for collisions. 62⁷ ≈ 3.5 trillion codes |
| Redirect | **302** if you want to count every click; **301** lets browsers cache it |
| Scale | reads ≫ writes → **Redis cache**, read replicas; count clicks **asynchronously** (queue) |

:::say
- **Requirements:** create a short link, redirect fast, maybe count clicks. It's **read-heavy**: one link created, clicked thousands of times.
- **API:** `POST /shorten` returns a code; `GET /:code` **redirects**.
- **Code generation:** I'd convert an **auto-increment id to base62**, which is short and never collides, or generate **7 random characters** and retry on a collision.
- **Storage:** a simple `urls` table with the **code as primary key**, so lookups are instant.
- **Scale:** put **hot codes in Redis**, run **several stateless API servers** behind a load balancer, and **count clicks through a queue** so redirects stay fast.
- I'd add **rate limiting** on create, and **validate URLs** to block malicious links.
:::

### Design a booking system that never double-books (like VTMS sessions) {mid} {p1}

:::quick
**Slots table with capacity; booking runs in a transaction that locks the slot row (`SELECT … FOR UPDATE`) or does a conditional update (`seats_left > 0`); a unique constraint stops the same user booking twice; reminders go through a scheduled job.**
**Why it matters:** links straight to your VTMS work, and tests concurrency thinking.
:::

**📖 Explanation**

```mermaid
flowchart LR
  T["Teacher / user"] --> API["API<br/>POST /bookings"]
  API -->|"transaction<br/>check + reserve"| DB[("PostgreSQL<br/>slots, bookings")]
  API --> Q["Queue / scheduler"]
  Q --> N["Email + in-app<br/>reminders"]
```

```sql
-- Safe "book one seat": succeeds only if a seat is left (atomic, no race)
UPDATE slots SET seats_left = seats_left - 1
WHERE id = $1 AND seats_left > 0
RETURNING id;          -- no row returned → sold out

-- Same person can't book the same slot twice
ALTER TABLE bookings ADD CONSTRAINT one_per_user UNIQUE (slot_id, user_id);
```

:::say
- **Problem:** two people click "book" on the last seat at the same moment. Without care, **both succeed**.
- I'd store **slots with capacity** and **bookings**, and make the reservation **atomic**: either a **conditional update** (`seats_left > 0`) or a **transaction with a row lock**.
- A **unique constraint** on slot + user stops **duplicate bookings**, even if the request is retried.
- **Reminders** (like VTMS's 1 day and 1 hour before) run from a **scheduler or queue**, not inside the request.
- In VTMS I handled **time zones** by storing times in **UTC** and converting for each user.
:::

### How would you scale a Node.js API from 100 to 100,000 users? {mid} {p2}

:::quick
**Measure first → fix slow queries and add indexes → cache hot reads (Redis) → make servers stateless and run several behind a load balancer → move slow work to queues → read replicas → CDN for static files.**
**Why it matters:** the most common "scale" follow-up to any project.
:::

:::say
- First I **measure**: find the slow endpoints and queries. Often an **index** or removing an **N+1 query** fixes most of it.
- Then **cache** data that's read often and changes rarely, in **Redis**, with an expiry.
- I keep the API **stateless**: sessions in JWTs or Redis, files in cloud storage. Then I can run **many copies behind a load balancer** (or PM2 cluster mode on one machine).
- **Slow work** like emails, PDFs and image processing goes to a **queue** with background workers.
- For the database: **connection pooling**, **read replicas** for heavy reads, and later **partitioning**.
- Static files go to a **CDN**. And I add **monitoring**: response time, error rate, CPU and memory.
:::

## Building blocks

### What is caching? When and how would you use Redis? {mid} {p2}

:::quick
**A cache keeps a fast copy of data that's read often. Cache-aside: check Redis → if missing, read the DB, save to Redis with a TTL. Hard part: invalidation (delete the key when the data changes).**
**Why it matters:** caching comes up in almost every design discussion.
:::

:::simple
Keeping your most-used books on your desk instead of walking to the library every time. If a book gets a new edition, you must swap the copy on your desk.
:::

```js
// cache-aside with Redis (node-redis v4)
async function getTeacher(id) {
  const key = `teacher:${id}`;
  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached);                         // hit
  const teacher = await db.teachers.findById(id);                 // miss → DB
  await redis.set(key, JSON.stringify(teacher), { EX: 300 });     // keep 5 minutes
  return teacher;
}
// on update: await redis.del(`teacher:${id}`)
```

:::say
- A **cache** stores a **fast copy** of data that's **read often and changes rarely**, so we skip the database.
- I use **cache-aside**: check Redis, on a miss read the DB and save it with a **TTL**.
- The hard part is **invalidation**: when the data changes I **delete the key**, and the TTL is a safety net.
- I **don't cache** things that must be exactly right in real time, like seat counts during booking.
:::

### What is rate limiting, and how do you add it? {mid} {p2}

:::quick
**Limit how many requests a user or IP can make in a time window (e.g. 5 logins a minute). In Express: `express-rate-limit`; with several servers, store the counters in Redis.**
**Why it matters:** protects login, OTP and public APIs from abuse.
:::

```js
import rateLimit from "express-rate-limit";
app.use("/api/auth/login", rateLimit({ windowMs: 60_000, limit: 5, standardHeaders: "draft-7" }));
// over the limit → 429 Too Many Requests
```

:::say
- Rate limiting caps requests per **user or IP** in a **time window**, and returns **429 Too Many Requests** when exceeded.
- I put **strict limits** on **login, OTP and password reset**, and looser ones on normal APIs.
- With **several servers**, the counters must be **shared**, so I store them in **Redis**.
- Common algorithms: **fixed window**, **sliding window** and **token bucket**.
:::

### What is a message queue? When would you use one? {mid} {p2}

:::quick
**A queue holds jobs so slow work (emails, reports, image resizing) runs in the background. The API adds a job and replies at once; workers process jobs and retry on failure. Node: BullMQ (Redis), or RabbitMQ / SQS / Pub/Sub.**
**Why it matters:** the standard answer to "this request is too slow".
:::

```mermaid
flowchart LR
  API["API<br/>adds job, replies 202"] --> Q["Queue<br/>(Redis / BullMQ)"] --> W1["Worker"]
  Q --> W2["Worker"]
  W1 --> E["Email / notification"]
```

:::say
- A **queue** separates **accepting** work from **doing** it. The API **adds a job** and replies immediately; **workers** process jobs in the background.
- Good for **emails, reminders, PDFs, image processing** and calls to slow third-party APIs.
- Queues give **retries with backoff** when something fails, and let me **add more workers** when the load grows.
- Jobs should be **idempotent**, safe to run twice, like my exactly-once saves in Digital Classroom.
:::

### How do you handle file uploads (images, PDFs)? {mid} {p2}

:::quick
**Don't store files in the database or on the server's disk. Upload to cloud storage (S3 / GCS), ideally straight from the browser with a short-lived signed URL; save only the file's key and metadata in the DB; serve through a CDN.**
**Why it matters:** a very common feature, and the wrong answer (store in the DB) is easy to spot.
:::

```mermaid
flowchart LR
  B["Browser"] -->|"1 · ask for upload URL"| API["API"]
  API -->|"2 · signed URL (5 min)"| B
  B -->|"3 · PUT file directly"| S["Cloud storage<br/>(S3 / GCS)"]
  B -->|"4 · save key + metadata"| API --> DB[("Database")]
```

:::say
- I **don't put files in the database** or on the server's disk, because servers get replaced and scale out.
- The API gives the browser a **short-lived signed URL**, and the browser **uploads straight to cloud storage**. That keeps big files off my server.
- I **check type and size**, store only the **file key and metadata** in the database, and serve files through a **CDN**.
- For images I'd create **thumbnails** in a background job.
:::

### Monolith vs microservices: which would you choose? {mid} {p2}

:::quick
**Start with a well-structured monolith (one deployable app, clear modules). Split into services only when a part needs to scale or deploy separately, or separate teams own it.**
**Why it matters:** shows practical judgement instead of buzzwords.
:::

| | Monolith | Microservices |
|---|---|---|
| Deploy | one app | many small apps |
| Good for | small teams, early products | big teams, parts with very different load |
| Pain | grows messy if not modular | network calls, debugging, data consistency, DevOps cost |

:::say
- For a **small team or a new product**, I'd start with a **modular monolith**: one app, but with clear modules like auth, bookings and payments.
- **Microservices** help when **teams are large** or one part needs to **scale or deploy on its own**, but they add **network failures, distributed data and DevOps work**.
- All my projects are **monoliths with clear layers** (routes, services, data), which was the right call for one developer.
:::

### How do you design reminders or notifications (email, WhatsApp, push)? {mid} {p3}

:::quick
**Store each reminder with a send time; a scheduler (cron or delayed queue jobs) picks due ones, sends through a provider, marks them sent, and retries failures. Keep it idempotent so nobody gets two messages.**
**Why it matters:** VTMS sends reminders 1 day and 1 hour before each session; expect this follow-up.
:::

:::say
- When a session is booked, I **create reminder records** with a **send time** in UTC, like **1 day** and **1 hour before**.
- A **scheduler** (a cron job every minute, or **delayed jobs** in BullMQ) picks reminders that are **due and not sent**.
- A worker sends them through the **provider** (email or WhatsApp API), marks them **sent**, and **retries** on failure.
- If a session is **cancelled or moved**, I cancel or reschedule its reminders.
- I make sending **idempotent**, with a "sent" flag or unique key, so a retry never sends **twice**.
:::
