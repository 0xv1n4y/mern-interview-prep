# 9 · My projects ⭐

This is **the most important document**. At 3+ years, interviewers spend 30–50% of the technical round on *your* work, and startups care about it even more. Know these stories so well you could tell them half-asleep.

:::note
**How to read each card:** ⚡ **Quick answer** = your 10-second version → 📖 **Explanation** and diagrams → 🎤 **Interview answer** = the full story, point by point. Say each story **out loud**, in about 2 minutes, then stop and let them ask.
:::

:::warn
**Only say what's true.** Where a card says *"Adapt this"*, check the detail against your actual code before the interview. If you're asked about something you didn't build, say *"I didn't need that at this scale, but I'd do it like this…"*. That's a strong answer, not a weak one.
:::

## How to present any project

### What is the 5-step project story? {basic} {p1}

:::quick
**Problem → My idea → Architecture → Key decisions → Result. About 2 minutes, then stop.**
**Why it matters:** leading with the problem makes you memorable; leading with the tech stack makes you sound like everyone else.
:::

**📖 Explanation**

```mermaid
flowchart LR
  P["1 · Problem<br/>who suffered, why"] --> I["2 · My idea<br/>the one-line solution"] --> A["3 · Architecture<br/>3 boxes on a whiteboard"] --> D["4 · Key decisions<br/>2 trade-offs I made"] --> R["5 · Result<br/>status, numbers, learning"]
```

**Numbers you can always quote:**

| Project | Numbers |
|---|---|
| VTMS | 590 classrooms · 100-point matching · reminders 1 day + 1 hour before · 69 tests · pilot in December |
| Digital Classroom | 590 classrooms · 64 schools · 4 weeks idea to pilot · 12 releases · 80+ tests · ~70 bytes per record |
| EMR upgrade | 4 weeks · plug-in modules, zero core changes · 2,000+ Jan Aushadhi generics · AI-drafted SOAP notes, doctor e-signs · 2 environments |

:::say
- I **lead with the problem**, not the tech stack: "classes were being missed" is more memorable than "I used React and MongoDB".
- Then **my idea** in one line, the **architecture** as three boxes, and **two decisions** with their trade-offs.
- I finish with the **result**: status, numbers and what I learned.
- I say **"I"** for what I did; I was the sole developer, so I own it.
:::

### Which project should you lead with? (it depends on the job) {basic} {p1}

:::quick
**Read the job description first, then lead with the project that proves its top 2–3 must-haves: AI or health-tech → EMR; Node + PostgreSQL or startup → Digital Classroom; React or product UI → VTMS.**
**Why it matters:** the same three projects, ordered for the company, make you sound like a perfect fit.
:::

**📖 Explanation**

| If the job asks for | Lead with | Your proof |
|---|---|---|
| AI / LLM features, health-tech, care-tech | **EMR upgrade** | AI-drafted SOAP notes, de-identified data, doctor e-sign, 4 weeks |
| Node.js + PostgreSQL, owning features end to end | **Digital Classroom** | idea → pilot in 4 weeks, exactly-once saves, 80+ tests |
| React, dashboards, matching or booking logic | **VTMS** | React 19, 100-point matching, time zones, reminders, 69 tests |
| "Uses AI tools daily" | Digital Classroom or EMR | AI wrote code; you decided, tested and approved |
| Testing | Digital Classroom + VTMS | 80+ and 69 automated tests |
| DevOps / deployments | any | Render, Neon, Vercel; test vs live environments; backup before every change |

:::say
- I'd pick the project that **matches your stack**. For example, for this role I'd start with **[project]** because it uses **[their must-haves]**.
- Then I'd mention **one more project** in one line, for the other half of the stack.
- I'd keep each story to **about two minutes** and let you pick what to go deeper on.
:::

:::warn
**About TypeScript:** your projects are mainly JavaScript. Don't claim they're written in TypeScript unless they are. Say: *"My projects are mostly JavaScript; I use TypeScript in newer work and I'm comfortable with it."*
:::

## VTMS: Virtual Teachers Management System

### Walk me through VTMS. (2-minute story) {basic} {p1}

:::quick
**A MERN platform that matches volunteer teachers worldwide to rural classrooms: 100-point matching, time-zone-safe scheduling, reminders, three dashboards.**
**Why it matters:** your best React + Node + product-thinking story.
:::

**📖 Explanation**

| Step | VTMS |
|---|---|
| Problem | 590 smart classrooms, but no subject teachers; volunteers abroad couldn't reach schools; spreadsheets, missed classes |
| Idea | One platform that matches the right volunteer to the right class at the right time |
| Architecture | React → Express API → MongoDB; three dashboards (teacher, school, admin) |
| Decisions | 100-point matching; store times in UTC; reminders + check-ins |
| Result | RBAC, audit log, 69 tests; pilot in December |

:::say
- **Problem:** Swashodhan Trust runs **590 smart classrooms** in rural Telangana, but many schools **don't have subject teachers**. Volunteers abroad wanted to teach but had **no way to reach** these schools. It all ran on **spreadsheets and phone calls**, and classes were missed because of **time-zone mix-ups and no reminders**.
- **Idea:** **one platform** that matches the right volunteer to the right classroom at the right time.
- **What I built:** a MERN app with **three dashboards**: teacher, school and Trust admin. A school requests a teacher, VTMS **ranks volunteers with a 100-point score** (subject, language, time slot, day, class level, weekly capacity), and the school picks one. The teacher accepts a **single class or a whole series**.
- **Hardest parts:** **time zones** (9:30 pm in Los Angeles is 10 am the next day in India) and making sure **classes actually happen**: reminders **1 day and 1 hour before**, plus check-ins and attendance.
- **Result:** role-based access, an **audit log** and **69 automated tests**; we **pilot in December**.
:::

### Draw the VTMS architecture. {mid} {p2}

:::quick
**React 19 (Vercel) → Express REST API (Render) → MongoDB Atlas, plus Cloudinary for images and Nodemailer for emails.**
**Why it matters:** be ready to draw three boxes on a whiteboard in under a minute.
:::

**📖 Explanation**

```mermaid
flowchart LR
  subgraph Users
    T["👩‍🏫 Teacher"]
    S["🏫 School"]
    A["🛡️ Trust admin"]
  end
  FE["React 19 + Vite + Tailwind<br/>(Vercel)"]
  API["Node.js + Express REST API<br/>(Render)<br/>auth · RBAC · matching · scheduling"]
  DB[("MongoDB Atlas")]
  CL["Cloudinary<br/>(images)"]
  M["Nodemailer<br/>(emails, reminders)"]
  T & S & A --> FE --> API --> DB
  API --> CL
  API --> M
```

:::say
- It's a classic **three-tier MERN** setup.
- The **React frontend on Vercel** talks to an **Express REST API on Render**, which stores data in **MongoDB Atlas**.
- The API handles **authentication**, **role-based access** for the three user types, the **matching engine** and **scheduling**.
- **Cloudinary** stores uploaded images, and **Nodemailer** sends notifications and reminder emails.
:::

:::tip
- "Why separate frontend and backend hosting?" → they deploy and scale independently; Vercel is optimised for static frontends while Render runs the long-lived Node server.
- "Why MongoDB?" → see the card below.
:::

### How does the 100-point matching engine work? {mid} {p1}

:::quick
**Filter out teachers who can't take the class, score the rest out of 100 on six criteria, sort, and let the school choose.**
**Why it matters:** shows algorithm design plus product judgement (the human makes the final call).
:::

**📖 Explanation**

```mermaid
flowchart TB
  R["School request<br/>subject · language · class · day · time"] --> F["1 · Filter: hard rules<br/>(e.g. teacher available, has capacity left)"]
  F --> SC["2 · Score each teacher (0–100)<br/>subject · language · time slot<br/>day · class level · capacity"]
  SC --> SO["3 · Sort by score, highest first"] --> UI["4 · School picks from the ranked list"]
```

:::say
- Each request has a **subject, language, class level, day and time slot**.
- First I **filter out** teachers who can't possibly take it, for example with **no capacity left** that week.
- Every remaining teacher gets **points for each matching criterion**, up to **100**.
- The list is **sorted by score**, so the school sees the best matches first.
- The **school still makes the final choice**, because people know things a score can't capture.
:::

:::note
**Adapt this:** check the exact weights in your code (for example, subject vs language points) and which criteria are hard filters. A good answer to *"why those weights?"*: "Subject and language matter most, because a class fails without them; time and capacity decide whether it's actually possible."
:::

:::tip
- "How would this scale to 10,000 teachers?" → filter in the database query first (indexes on subject, language, availability), score only the remaining candidates, and cache results per request.
- "Why not machine learning?" → "With pilot-sized data, transparent rules are easier to explain to schools and to debug. ML could come later, once we have outcome data such as which matches led to completed classes."
:::

### How did you handle time zones? {mid} {p2}

:::quick
**Store one standard time (UTC) plus the user's time zone; convert only when displaying.**
**Why it matters:** one time-zone bug means a classroom waits for a teacher who never comes.
:::

**📖 Explanation**

```mermaid
flowchart LR
  T["Teacher picks<br/>Mon 9:30 pm (Los Angeles)"] --> UTC["Stored in DB as UTC<br/>Tue 04:30 UTC"] --> S["School sees<br/>Tue 10:00 am IST"]
  UTC --> T2["Teacher sees<br/>Mon 9:30 pm PT"]
```

:::say
- Every class time is **saved in UTC**, together with the **user's time zone**.
- When I show a time, I **convert it to the viewer's own time zone**.
- So a teacher in **Los Angeles** and a school in **India** see the **same class in their local times**.
- **Reminders** are scheduled from the **UTC value**, so they fire at the right moment, even when **daylight saving** changes.
:::

:::note
**Adapt this:** confirm which library or method you used (for example `Intl.DateTimeFormat`, date-fns-tz or Luxon) and where conversion happens (frontend vs backend).
:::

:::tip
"What about daylight saving time?" → "Storing UTC plus an IANA zone name like `America/Los_Angeles` (not a fixed offset like −8) means DST is handled correctly by the date library."
:::

### How do reminders work (1 day and 1 hour before)? {mid} {p2}

:::quick
**Each booking gets two reminder times from its UTC start; a scheduled job sends due reminders and marks them "sent".**
**Why it matters:** the "sent" flag means no duplicates, and a restart loses nothing.
:::

:::say
- When a class is booked, it gets reminder times **1 day and 1 hour before**, calculated from its **UTC start time**.
- A **scheduled job** checks regularly for reminders that are **due and not yet sent**.
- It sends the **email and in-app notification**, then **marks them as sent**, so nothing goes out twice.
- Because reminders live **in the database**, a **server restart** doesn't lose them.
:::

:::note
**Adapt this:** say exactly how you schedule them in your code, for example a cron job (`node-cron`) or a queue. Mention the "sent" flag that prevents duplicates; it shows reliability thinking.
:::

### How did you secure VTMS? (RBAC, auth, audit log) {mid} {p2}

:::quick
**Auth middleware verifies the token → `requireRole` checks the role → handler runs → every change goes to an audit log.**
**Why it matters:** a teacher can't call admin endpoints even if they guess the URL.
:::

**📖 Explanation**

```mermaid
flowchart LR
  Req["Request + token"] --> Auth["auth middleware<br/>verify token → req.user"] --> Role["requireRole('admin')<br/>check req.user.role"] --> H["Route handler"]
  H --> Log["Audit log<br/>who · what · when"]
```

:::say
- Every protected route goes through an **auth middleware** that **verifies the token** and attaches the user.
- A second middleware, **`requireRole`**, checks whether that **role is allowed**.
- So a **teacher can't call admin endpoints**, even if they guess the URL.
- **Sensitive settings are encrypted**, and every change goes to an **audit log**: who did it and when.
- That matters for a Trust working with **schools and children's data**.
:::

:::tip
"Where do you store the token?" → be honest about your implementation. The ideal answer: an **HttpOnly, Secure** cookie, so JavaScript can't read it (protects against XSS).
:::

### What do your 69 automated tests cover? {mid} {p2}

:::quick
**The risky parts: matching score, time-zone conversion, role-based access (403 checks) and the booking flow.**
**Why it matters:** shows you test what breaks silently, not just UI snapshots.
:::

:::say
- They focus on the parts where a bug would **hurt a real classroom**.
- The **matching score**, **time-zone conversion**, **role-based access** (a teacher must get **403** on admin routes), and the **booking flow**.
- I prioritised **business logic and permissions** over UI snapshots, because those **break silently**.
:::

:::note
**Adapt this:** open your test folder and note the framework (Jest or Vitest, Supertest for APIs) and 3 concrete test names you can quote.
:::

### Why MongoDB for VTMS and not SQL? {mid} {p2}

:::quick
**Teacher profiles are flexible and nested (subjects, languages, weekly slots), which fit documents. For strict, related data, you chose PostgreSQL in Digital Classroom.**
**Why it matters:** shows you choose the database by the shape of the data, not by habit.
:::

:::say
- Teacher profiles have **flexible, nested data**: lists of subjects, languages and weekly availability slots.
- Those fit **naturally as documents**.
- I knew the **MERN stack well**, and **Atlas** made hosting simple.
- For data with **strict relationships and exactly-once guarantees**, I chose **PostgreSQL** in Digital Classroom.
- So I **pick the database based on the shape of the data**.
:::

### What was the hardest problem in VTMS, and what would you improve? {mid} {p2}

:::quick
**Hardest: time (time zones, recurring series, reminders). Next: automatic meeting links, a teacher mobile app, Telugu/Hindi, and tuning matching with real outcomes.**
**Why it matters:** "what would you improve" shows product thinking beyond code.
:::

:::say
- The **hardest part was time**: time zones, **recurring series** and reminders, because one bug means **children waiting for a teacher who never comes**.
- I fixed that by **storing everything in UTC** and **testing the conversions heavily**.
- To improve it, I'd add **automatic Zoom links**, a **mobile app for teachers**, and **Telugu and Hindi** for school staff.
- Once the pilot gives real data, I'd use **outcomes** (completed classes, feedback scores) to **tune the matching weights**.
:::

## Digital Classroom Utilization Monitoring

### Walk me through Digital Classroom Monitoring. (2-minute story) {basic} {p1}

:::quick
**590 classrooms couldn't prove they were used. You built an offline Android app on each TV box, a Node.js + PostgreSQL API that saves every record exactly once, and a dashboard, from idea to pilot in 4 weeks.**
**Why it matters:** your strongest Node.js + PostgreSQL story.
:::

**📖 Explanation**

| Step | Digital Classroom |
|---|---|
| Problem | 590 classrooms, 64 schools; daily WhatsApp photos proved little; broken boxes unnoticed for weeks |
| Idea | "What if each classroom could report for itself?" |
| Architecture | Android app (offline) → Node.js API → PostgreSQL; Trust dashboard |
| Decisions | >10 min = used; missing data ≠ zero; exactly-once uploads; one year of storage on the box |
| Result | Online pilot in 4 weeks; 12 releases; 80+ tests; next: 2-school pilot |

:::say
- **Problem:** the Trust had installed **590 digital classrooms** across **64 schools**, but **couldn't tell if they were actually used**. Schools sent **WhatsApp photos** every day, which took teachers' time and **proved very little**, and a broken box could go **unnoticed for weeks**.
- **My question:** what if **each classroom could report for itself**?
- **What I built**, from idea to an **online pilot in four weeks**, has three parts:
- An **Android app** on each classroom TV box records time in **approved learning apps**, **works offline**, and uploads at **noon and 6 pm**.
- A **Node.js and PostgreSQL** server checks each device's key and stores **every record exactly once**.
- A **dashboard** shows the Trust which classrooms **need help**, with **one-click Excel reports**.
- **Rules I set:** more than **10 minutes** of learning apps counts as used, and **missing data is never counted as zero**.
- **Result:** **12 tested releases** and **over 80 automated tests**; next is a **two-school pilot**.
:::

### Draw the Digital Classroom architecture. {mid} {p2}

:::quick
**Android app (SQLite, offline) → HTTPS + device key, twice a day → Node.js API → PostgreSQL (Neon) ← Trust dashboard.**
**Why it matters:** shows offline-first design and a secure device-to-server flow.
:::

**📖 Explanation**

```mermaid
flowchart LR
  subgraph Classroom["Each classroom (580+ boxes)"]
    APP["T95 Monitor app<br/>Android · SQLite<br/>records app time offline"]
  end
  API["Node.js API (Render)<br/>device-key check · validation<br/>exactly-once save · daily rules"]
  DB[("PostgreSQL (Neon)")]
  DASH["Trust dashboard<br/>calendars · targets · online status<br/>pairing · Excel reports"]
  APP -->|"HTTPS + device key<br/>noon & 6 pm uploads"| API --> DB
  DASH --> API
```

:::say
- Each classroom box runs an **Android app** that records learning-app usage into a **local SQLite database**, so nothing is lost when the internet drops.
- **Twice a day** it uploads a batch over **HTTPS with its own device key**.
- The **Node.js API** checks the key, **validates** the records and saves them in **PostgreSQL**, **ignoring duplicates**.
- The **Trust dashboard** reads from the same API: calendars, online status and reports.
:::

### How did you guarantee "every record is saved exactly once"? {adv} {p1}

:::quick
**Each record has a unique key (device + sequence number), PostgreSQL has a unique constraint on it, and inserts use `ON CONFLICT DO NOTHING`, so a retried batch never doubles totals.**
**Why it matters:** idempotency is a senior-level concept, and the same idea protects payments and bookings.
:::

**📖 Explanation**

```mermaid
sequenceDiagram
  participant Dev as Classroom box
  participant API as Node API
  participant DB as PostgreSQL
  Dev->>API: Upload batch (records 101 to 150)
  API->>DB: INSERT … ON CONFLICT DO NOTHING
  DB-->>API: saved
  API--xDev: ❌ reply lost (network drop)
  Dev->>API: Retry the same batch
  API->>DB: INSERT … ON CONFLICT DO NOTHING
  DB-->>API: duplicates ignored ✅
  API-->>Dev: Confirmed, records 101 to 150 are safe
  Note over Dev: deletes only confirmed records later
```

:::say
- Rural internet is unreliable, so the box must be able to **resend safely**.
- Every record has a **unique identity**: the **device plus its own record number**.
- The database has a **unique constraint** on that, and the insert uses **"on conflict do nothing"**.
- So if a reply is lost and the box **sends the same batch again**, the duplicates are **ignored** and totals **never double**.
- The box only treats records as sent **after the server confirms** them.
- This is called making the upload **idempotent**: doing it twice has the same effect as doing it once. For a **marketplace**, the same idea stops a **payment or booking being recorded twice**.
:::

:::note
**Adapt this:** check the exact unique key in your schema (for example `device_id + sequence_number`), and mention that the whole batch is saved in one transaction ("all in one step").
:::

:::tip
"Why not just check whether a record exists before inserting?" → "Check-then-insert has a race condition when two requests arrive together. A database unique constraint is atomic and always correct."
:::

### Why PostgreSQL here instead of MongoDB? {mid} {p2}

:::quick
**Very structured, related data (schools → classrooms → devices → events) with a hard no-duplicates rule. PostgreSQL enforces that with constraints and transactions.**
**Why it matters:** "correctness rules live in the database" is a great line for a PostgreSQL role.
:::

:::say
- This data is **very structured**: schools, classrooms, devices and usage events, with **clear relationships**.
- There's a **hard requirement for no duplicates**.
- PostgreSQL gives me **unique constraints, transactions and joins** for reports, out of the box.
- So the **correctness rules live in the database itself**, not only in my code.
- For VTMS's **flexible profile data**, MongoDB was the better fit.
:::

### What do "used" and "missing data" mean? Why do these rules matter? {mid} {p2}

:::quick
**Used = more than 10 minutes of approved learning apps in a day (counted up to the school's target). Missing data shows as "awaiting data", never zero.**
**Why it matters:** your best "product decision" story: getting it wrong would unfairly blame schools.
:::

:::say
- Defining **"used"** was the hardest decision, and it **wasn't technical**.
- Only **approved learning apps** count, and only **time on screen**.
- **More than 10 minutes** in a day marks the classroom as used, against a **120 to 180 minute target** per school.
- Each day counts **only up to its target**, so one very long day can't hide several unused ones.
- **Missing data is never counted as zero**: it shows as **"awaiting data"**, because a classroom with no internet isn't a classroom that wasn't used.
:::

:::proj
This is a great answer to "Tell me about a time you made a product decision", and to "how do you make trade-offs?".
:::

### How does replacing a broken box keep the classroom's history? {mid} {p2}

:::quick
**The classroom and the device are separate. A one-time pairing code (valid 24 hours) links a new box; the old key is revoked; history stays with the classroom.**
**Why it matters:** shows data modelling that matches the real world.
:::

:::say
- I **separated the classroom from the device**.
- Each classroom has a **permanent code**; each box has its **own ID and key**.
- When a box fails, the admin generates a **one-time pairing code**, valid for **24 hours**, and types it on the new box.
- The **old box's key is revoked** immediately.
- All uploaded history **stays attached to the classroom**, not the hardware.
:::

### How did you decide to keep a year of records on the box? {mid} {p2}

:::quick
**Measured instead of guessed: ~70 bytes per record → ~56 MB a year, under 1% of free space. Keep a year; never delete unconfirmed records.**
**Why it matters:** a data-driven decision, written up before changing the app.
:::

**📖 Explanation**

| Measurement | Value |
|---|---|
| 30,885 real records | 2.1 MB (~70 bytes each) |
| 6 hours a day | ~0.15 MB a day |
| One year | ~56 MB (80 MB at most) |
| Free space on the box | ~9.4 GB |

:::say
- Instead of guessing, **I measured**: 30,885 real records took **2.1 MB**, about **70 bytes each**.
- A box running 6 hours a day creates about **0.15 MB a day**, so a year is roughly **56 MB**, **under 1%** of the free space.
- So we **keep confirmed records for a year**, delete the oldest only if free space drops **below 1 GB**, and **never delete a record the server hasn't confirmed**.
- I wrote it up as a **one-page decision note** before changing the app.
:::

### You built this with AI tools. What exactly did YOU do? {mid} {p1}

:::quick
**AI wrote much of the code and tests; you decided what to build, wrote the requirements, set the rules, tested every release on a real box and approved it.**
**Why it matters:** most companies now expect AI tools in your daily workflow. Say this confidently.
:::

**📖 Explanation**

| My part | The AI's part |
|---|---|
| Decide what to measure and why | Write the Android app, server and dashboard code |
| Write requirements in plain words | Write and run 80+ automated tests |
| Set rules: nothing goes live without approval; no plain-text PINs | Lay out options with trade-offs |
| Install every release on a real box | |
| Check results against the raw data | |

:::say
- I used **ChatGPT, Codex and later Claude Code** to write much of the code and the tests.
- I was responsible for **everything around that**: deciding **what to measure and why**, and writing the **requirements in plain language**.
- I set **rules**, like "nothing goes live without my approval" and "never store PINs in plain text".
- I **installed every release on a real classroom box** and **checked results against the raw data** before approving it.
- AI made me **faster**, but the **design, decisions and verification were mine**, and I can walk you through any part of the code.
:::

:::warn
Don't sound defensive or say "AI did it all". Make sure you **can** explain the key code paths: the upload endpoint, the duplicate handling and the daily usage calculation. Read through them once before each interview.
:::

## EMR upgrade: OpenEMR + AI-drafted notes

### Walk me through the EMR upgrade. (2-minute story) {basic} {p1}

:::quick
**The Trust's hospital ran a plain OpenEMR → you upgraded it in 4 weeks as plug-in modules, with zero changes to OpenEMR's core → guided reception, nurse and doctor screens, AI-drafted notes the doctor signs, Indian medicines and guidelines, video consultation.**
**Why it matters:** your best **AI + health-tech** story. AI and health-tech roles will ask about it first.
:::

**📖 Explanation (in simple words)**

An **EMR** (electronic medical record) is the hospital's software for patient records: registration, vitals, the doctor's notes and prescriptions. **OpenEMR** is a free, open-source EMR used worldwide. Out of the box it is generic and hard for a small Indian clinic, so I added what the clinic needed **on top of it**, without editing OpenEMR's own code.

```mermaid
flowchart LR
  R["Reception<br/>register patient"] --> N["Nurse<br/>vitals, BP, BMI"]
  N --> V["Video call<br/>nurse to doctor"]
  N --> D["Doctor<br/>AI-drafted note"]
  V --> D
  D --> S["Doctor reviews<br/>and e-signs"]
  S --> P["Case sheet<br/>+ generic medicines<br/>in the patient's language"]
```

| What I added | Why it helps |
|---|---|
| **Guided workflows** for reception, nurse and doctor | each person sees only their next step, so fewer mistakes |
| **AI-drafted SOAP notes** from de-identified data | saves the doctor typing time; the doctor reviews and **e-signs** |
| **Indian medicine search** with **2,000+ Jan Aushadhi generics** | doctors can prescribe cheap generic medicines quickly |
| **Indian guidelines** for BP, BMI and diabetes | readings are flagged using Indian cut-offs, not foreign ones |
| **Translated case sheets** | patients get the summary in their own language |
| **Nurse-to-doctor video consultation** | a nurse in the field can connect the patient to a remote doctor |
| **Two environments** + **a backup before every change** | nothing is tried first on the live hospital system |

:::say
- **Problem:** the Trust's hospital used **OpenEMR**, but it was **generic and hard to use** for a small Indian clinic: long forms, foreign guidelines, no Indian medicine list.
- **My idea:** instead of rewriting or forking the EMR, I **upgraded it in four weeks** as **plug-in modules**, with **zero changes to OpenEMR's core code**, so future OpenEMR updates stay safe.
- **What it does:** **guided screens** for reception, nurse and doctor; **AI-drafted SOAP notes** created from **de-identified** data, which the **doctor reviews and e-signs**; an **Indian medicine search** with **over 2,000 Jan Aushadhi generics**; **Indian BP, BMI and diabetes guidelines**; **translated case sheets**; and **nurse-to-doctor video consultation**.
- **Safety:** I worked with **two environments**, test and live, and took **a backup before every change**.
- **Result:** the clinic got a workflow that fits Indian practice, and doctors spend less time typing. I learned how to add **AI to a sensitive system safely**: AI suggests, the doctor decides.
:::

:::note
**Adapt this:** before the interview, check the exact details you'll be asked next: which **AI model or API** drafts the notes, where the system is **hosted**, how many **modules** you built, and **one real bug** you fixed. Say only what you can explain.
:::

### Why plug-in modules instead of changing OpenEMR's code? {mid} {p1}

:::quick
**OpenEMR releases updates and security fixes; if you edit its core, every update breaks your changes. Modules sit on top, so you can update OpenEMR and keep your features.**
**Why it matters:** shows you think about maintenance, not just about shipping.
:::

**📖 Explanation**

Think of OpenEMR as a **phone** and the modules as **apps**. You install apps; you don't rewrite the phone's operating system. When the phone updates, your apps keep working.

| | Edit the core | Plug-in modules (what I did) |
|---|---|---|
| OpenEMR updates and security fixes | painful: merge conflicts every time | easy: core stays untouched |
| Risk of breaking existing screens | high | low, changes are isolated |
| Turning a feature off | hard | disable the module |

:::say
- OpenEMR gets **regular updates and security fixes**. If I edit its **core files**, every update becomes a **painful merge**, and the hospital ends up stuck on an old, unsafe version.
- So I built everything as **modules** that **plug into OpenEMR's extension points**, with **zero core changes**.
- That keeps upgrades **safe**, keeps my changes **isolated**, and lets us **switch a feature off** without touching the rest.
:::

### How do the AI-drafted SOAP notes work, and how do you keep patient data safe? {mid} {p1}

:::quick
**Visit data → remove anything that identifies the patient → send only that to the AI → AI drafts a SOAP note → the doctor edits, approves and e-signs. AI never makes the final decision.**
**Why it matters:** the most-asked AI question for health-tech: "how do you use an LLM with sensitive data?"
:::

**📖 Explanation**

**SOAP** is the standard format for a doctor's note:
- **S**ubjective: what the patient says ("headache for 3 days").
- **O**bjective: what is measured (BP, temperature, weight).
- **A**ssessment: what the doctor thinks it is.
- **P**lan: medicines, tests and follow-up.

```mermaid
flowchart LR
  A["Visit data<br/>complaints + vitals"] --> B["De-identify<br/>remove name, phone,<br/>address, IDs"]
  B --> C["AI model<br/>drafts SOAP note"]
  C --> D["Doctor<br/>edits and approves"]
  D --> E["E-sign<br/>saved to the record"]
```

:::say
- At the end of a visit, the system collects the **complaints and vitals** the nurse and doctor entered.
- Before anything goes to the AI, it is **de-identified**: no name, phone number, address or ID numbers leave the system.
- The AI returns a **draft SOAP note**: subjective, objective, assessment and plan.
- The **doctor reviews, edits and e-signs** it. Nothing is saved as final without the doctor's signature.
- So **AI saves typing time**, but the **doctor stays responsible** for every word. That's the rule I follow for AI in healthcare: **AI suggests, a human decides**.
:::

:::tip
**Follow-ups to expect:** "What if the AI is wrong?" → *the doctor must review and sign; the draft is clearly marked as a draft.* "Why de-identify?" → *patient privacy and data-protection law (India's DPDP Act); the AI provider never sees who the patient is.*
:::

### What is de-identification, and how is it different from encryption? {mid} {p2}

:::quick
**De-identification removes the details that say who the patient is (name, phone, address, IDs). Encryption scrambles data so only someone with the key can read it. You use both.**
**Why it matters:** a common follow-up to any AI + health data story.
:::

:::say
- **De-identification** means **removing personal identifiers** like name, phone number, address and ID numbers, so the remaining medical data **can't be linked to a person**.
- **Encryption** means **scrambling** the data so only someone with the **key** can read it; the data still contains the identity.
- For the AI notes, I **de-identify before sending** anything outside, and the connection is **encrypted with HTTPS**.
:::

### How did you make the EMR fit Indian clinics? {mid} {p2}

:::quick
**Jan Aushadhi generic medicine search (2,000+), Indian BP, BMI and diabetes cut-offs, and case sheets translated into the patient's language.**
**Why it matters:** shows you build for the real users, not just the spec.
:::

:::say
- **Medicines:** I added a search over **more than 2,000 Jan Aushadhi generic medicines**, the low-cost government generics, so doctors can prescribe **affordable** options quickly.
- **Guidelines:** readings like **BP, BMI and blood sugar** are checked against **Indian guidelines**. For example, Indian BMI cut-offs for overweight are **lower** than the Western ones.
- **Language:** the **case sheet** given to the patient is **translated**, so they can read their own diagnosis and instructions.
- The point: the software should match **how this clinic actually works**.
:::

### How does the nurse-to-doctor video consultation work? {mid} {p2}

:::quick
**The nurse records vitals with the patient, starts a video call with a remote doctor from the patient's record, and the doctor completes the note and prescription in the same system.**
**Why it matters:** telemedicine is a big part of rural health-tech.
:::

:::say
- In rural clinics a **doctor isn't always present**, but a **nurse** is.
- The nurse registers the patient, records **vitals**, and starts a **video consultation** with a doctor **from the patient's record**.
- The doctor sees the vitals and history, talks to the patient, and finishes the **SOAP note and prescription** in the same EMR.
- So the patient gets a **doctor's consultation** without travelling to the city.
:::

:::note
**Adapt this:** know which **video tool or library** you used and how the call is linked to the patient's record before you say more than this.
:::

### How did you avoid breaking a live hospital system? {mid} {p1}

:::quick
**Two environments (test and live), every change tried on test first, a backup before every change, and modules that can be switched off.**
**Why it matters:** "how do you deploy safely?" is asked in every project deep dive.
:::

:::say
- I kept **two environments**: a **test** copy and the **live** hospital system.
- Every change went to **test first**; I checked the full reception → nurse → doctor flow there.
- Before **every change to live**, I took a **backup**, so we could **restore quickly** if something went wrong.
- And because everything is a **module**, a broken feature can be **switched off** without taking the whole EMR down.
:::

### What are the risks of AI in healthcare, and what would you improve next? {adv} {p2}

:::quick
**Risks: wrong drafts (hallucinations), privacy, and doctors trusting the draft too much. Controls: de-identification, mandatory doctor review and e-sign, audit trail. Next: measure how much doctors edit the drafts.**
**Why it matters:** shows mature, responsible AI thinking.
:::

:::say
- **Wrong output:** an AI can write something that sounds right but isn't. That's why the doctor **must review and sign**.
- **Privacy:** patient data must not leak. That's why only **de-identified** data goes to the AI.
- **Over-trust:** busy doctors may sign without reading. Next I'd **track how much each draft is edited** and show the draft clearly as a draft.
- I'd also add **evaluation**: compare AI drafts with the final signed notes to see where the AI is weak.
:::

## TaskFlow (personal project)

### Walk me through TaskFlow. {basic} {p2}

:::quick
**A full-stack task manager with productivity analytics (heatmaps, weekly charts, streaks), built with React + Redux Toolkit and Node + Express + MongoDB, with production touches like optimistic updates and rate limiting.**
**Why it matters:** a live, clickable demo of your React and API skills.
:::

:::say
- **TaskFlow** is a full-stack task manager I built to **go beyond basic CRUD**.
- It adds **productivity analytics**: completion **heatmaps**, weekly charts, category breakdowns and **streaks**.
- Frontend: **React, Redux Toolkit, Tailwind** and **Recharts**. Backend: **Node, Express and MongoDB**, with **Clerk** for authentication.
- I focused on **production details**: **optimistic updates with rollback**, **rate limiting**, **Helmet**, restricted **CORS** and **compound indexes**.
- It's **live on Vercel and Render**.
:::

### What are optimistic updates, and how did you roll back on failure? {mid} {p2}

:::quick
**Update the screen immediately, keep a copy of the old state, call the API, and restore the copy with an error message if it fails.**
**Why it matters:** the app feels instant, and you handle the failure path properly.
:::

**📖 Explanation**

```mermaid
sequenceDiagram
  participant U as User
  participant UI as React/Redux
  participant API as API
  U->>UI: Tick task as done
  UI->>UI: Update the screen immediately ✅
  UI->>API: PATCH /tasks/:id
  alt success
    API-->>UI: 200 OK (keep the change)
  else failure
    API-->>UI: error
    UI->>UI: Restore the previous state ↩️ + show an error
  end
```

:::say
- Instead of waiting for the server, the UI **updates immediately**, so the app feels instant.
- Before changing it, I **keep a copy of the previous state**.
- If the API call **fails**, I **restore that copy** and show an error.
- It's a trade-off: **better perceived speed**, with a bit more code for failures.
:::

### Why compound indexes, rate limiting and Helmet in TaskFlow? {mid} {p2}

:::quick
**Compound index (user + date) for fast analytics queries; rate limit (300 requests / 15 min) against abuse; Helmet for security headers; CORS limited to your frontend.**
**Why it matters:** shows you think about performance and security, not just features.
:::

:::say
- Analytics queries filter by **user and date**, so a **compound index on user ID plus date** finds one user's tasks for a period **without scanning everything**.
- **Rate limiting**, **300 requests per 15 minutes**, protects the API from **abuse and accidental loops**.
- **Helmet** sets **security headers**, for example against clickjacking and content sniffing.
- **CORS** only allows **my frontend's domain** to call the API.
:::

## Other projects and experience (short answers)

### Real-time chat: how does Socket.io work? {mid} {p2}

:::quick
**Socket.io keeps a two-way WebSocket open; each chat is a room; messages are saved to MongoDB and emitted to the room; the JWT is verified in the handshake.**
**Why it matters:** your real-time experience in one breath.
:::

**📖 Explanation**

```mermaid
flowchart LR
  A["User A"] <-->|"WebSocket"| S["Socket.io server"] <-->|"WebSocket"| B["User B"]
  S --> R["Rooms: one per chat"]
  S --> DB[("MongoDB<br/>messages")]
```

:::say
- HTTP is **request-response**, so the server can't push messages.
- **Socket.io** keeps a **persistent two-way WebSocket** open.
- Each chat is a **room**: the server **saves** a message to MongoDB and **emits** it to everyone in that room.
- The **typing indicator** is just a lightweight "typing" event.
- I secured it by **verifying the JWT during the handshake**.
:::

:::tip
"How would you scale chat across multiple servers?" → "Use the Socket.io Redis adapter so servers share room events, with sticky sessions on the load balancer."
:::

### Snowa Technologies: what did you build there? {basic} {p2}

:::quick
**A complete full-stack dashboard application: 20+ responsive React/Redux/Material-UI pages, 15+ Node/Express APIs, and the MongoDB data layer (schema design, aggregation pipelines, indexes).**
**Why it matters:** your professional team experience (Jul 2023 – Feb 2025).
:::

:::say
- At **Snowa Technologies** (July 2023 to February 2025), I developed a **complete full-stack dashboard application**.
- On the frontend, **20+ responsive pages** in **React, Redux and Material-UI**.
- On the backend, **15+ REST API endpoints** in **Node and Express**, with **validation** and **centralised error handling**.
- I owned the **MongoDB schema design**, and optimised **aggregation pipelines and compound indexes**, plus **lazy loading and code splitting** on the frontend.
- That's where I learned to think about the **whole flow**, from the UI down to the database query.
:::

:::note
**Adapt this:** have one concrete example ready: one specific dashboard page, what data it showed, and one bug or performance problem you fixed there. (These claims match your resume, so be ready to go one level deeper on any of them.)
:::

## Cross-questions they'll ask about any project

### What was your role? Did you work in a team? {basic} {p2}

:::quick
**Sole developer at the Trust (requirements to deployment); team member at Snowa with code reviews.**
**Why it matters:** companies want both: independent ownership and team habits.
:::

:::say
- At **Swashodhan** I'm the **sole developer**: I handle everything from **gathering requirements** with the programme staff to **design, coding, testing and deployment**.
- That's made me comfortable **owning a product end to end** and **working independently**.
- At **Snowa** I worked **within a team**, building dashboard pages and APIs, with **code reviews**.
:::

### What would you do differently if you started again? {mid} {p2}

:::quick
**Write a short design note before every major feature, and set up tests and CI from day one.**
**Why it matters:** shows reflection and maturity.
:::

:::say
- I'd write a **short design note** before every major feature, like I did for record storage in Digital Classroom.
- It **saved rework** and let others **review decisions early**.
- I'd also set up **automated tests and CI from day one**, instead of adding most tests later.
:::

### How do you deploy, and how do you handle environment variables? {basic} {p2}

:::quick
**Frontends on Vercel, APIs on Render, databases on Atlas/Neon; auto-deploy from GitHub; secrets only in platform environment variables.**
**Why it matters:** DevOps is a "good to have" in most full-stack job descriptions.
:::

:::say
- The **frontends deploy on Vercel** and the **APIs on Render**, both **automatically from GitHub** when I push to main.
- Databases are **MongoDB Atlas** and **Neon PostgreSQL**, with **separate test and live databases**.
- **Secrets** live in each platform's **environment variables**, never in the code; I keep a **`.env.example`** with names only.
- I **check logs** on Render and **test the deployed version** before announcing a release.
:::

### How do you test and debug production issues? {mid} {p2}

:::quick
**Reproduce → check logs and the failing request → write a failing test → fix → keep the test.**
**Why it matters:** shows a calm, repeatable process.
:::

:::say
- I **reproduce** the issue first, and check the **server logs** and the **exact request** that failed.
- I **write a test that fails** because of the bug, **fix it**, and **keep the test** so it can't come back.
- In Digital Classroom, field feedback from installers was usually **fixed the same day**, because each release went through the **tests and a real box** before going live.
:::
