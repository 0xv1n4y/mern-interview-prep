# Web fundamentals & security

These are the **warm-up questions** of many technical rounds ("What happens when you type a URL?") and the **follow-ups to every auth question** ("How do you stop XSS?"). Short, clear answers here make a strong first impression.

## Key terms in plain English

| Term | What it means (simply) |
|---|---|
| DNS | The internet's phone book: turns `google.com` into an IP address. |
| TCP | A reliable connection between two computers; data arrives complete and in order. |
| TLS / HTTPS | Encryption on top of HTTP, so nobody in between can read or change the data. |
| Status code | A 3-digit result: 2xx OK, 3xx redirect, 4xx your mistake, 5xx server's mistake. |
| Cache-Control | A header that tells the browser how long it may reuse a response. |
| CDN | Servers near the user that keep copies of static files. |
| XSS | Attacker's script runs inside your page (cross-site scripting). |
| CSRF | Another site tricks the browser into sending a request with your cookies. |
| CORS | Browser rule about which other websites may read your API's responses. |
| OWASP Top 10 | The 10 most common web security risks, published by OWASP. |

## How the web works

### What happens when you type a URL and press Enter? {mid} {p1}

:::quick
**DNS finds the IP → TCP connection → TLS handshake (HTTPS) → browser sends an HTTP request → server (maybe via CDN/load balancer) returns HTML → browser parses HTML, loads CSS/JS, builds the DOM, and paints the page.**
**Why it matters:** a classic opener; a clear step-by-step answer shows you understand the whole stack.
:::

**📖 Explanation**

```mermaid
flowchart LR
  A["1 · DNS<br/>name → IP"] --> B["2 · TCP + TLS<br/>secure connection"] --> C["3 · HTTP request<br/>GET /"] --> D["4 · Server<br/>CDN → LB → app → DB"] --> E["5 · Response<br/>HTML"] --> F["6 · Render<br/>DOM + CSS → paint"]
```

:::say
- The browser first checks its **cache**, then asks **DNS** to turn the domain into an **IP address**.
- It opens a **TCP connection** to that IP and, for HTTPS, does a **TLS handshake** to agree on encryption.
- It sends an **HTTP request**, like `GET /` with headers and cookies.
- The request may pass a **CDN** and a **load balancer** before reaching the **app server**, which may query a **database** and returns **HTML**.
- The browser **parses the HTML** into the **DOM**, downloads **CSS and JavaScript**, builds the **CSSOM**, then does **layout and paint**. JavaScript can then make more API calls.
:::

### HTTP vs HTTPS: what does HTTPS protect? {basic} {p2}

:::quick
**HTTPS = HTTP over TLS: the data is encrypted (nobody can read it), checked (nobody can change it), and the server is verified by a certificate (you're talking to the real site).**
**Why it matters:** basic security knowledge every developer must have.
:::

:::simple
HTTP is a postcard: anyone handling it can read it. HTTPS is a sealed envelope with the sender's ID card checked.
:::

:::say
- **HTTPS** is HTTP over **TLS**. It gives **encryption**, **integrity** (data can't be changed on the way) and **authentication** (a **certificate** proves the server is who it claims).
- Without it, anyone on the same Wi-Fi could **read passwords or tokens**.
- Platforms like **Vercel and Render** give free certificates; I also mark cookies **`Secure`** so they're only sent over HTTPS.
:::

### What are the common HTTP status codes? {basic} {p1}

:::quick
**200 OK, 201 Created, 204 No Content · 301/302 redirect, 304 Not Modified · 400 Bad Request, 401 not logged in, 403 not allowed, 404 Not Found, 409 Conflict, 422 validation, 429 too many requests · 500 server error, 502/503 upstream down.**
**Why it matters:** asked directly, and inside every REST API question.
:::

| Code | Meaning | When I use it |
|---|---|---|
| 200 / 201 / 204 | OK / Created / OK, nothing to send back | GET, POST create, DELETE |
| 301 / 302 / 304 | moved permanently / temporarily / use your cached copy | redirects, caching |
| 400 / 422 | bad request / validation failed | missing or invalid fields |
| **401 vs 403** | **not logged in** vs **logged in but not allowed** | auth vs role check |
| 404 / 409 | not found / conflict | missing id / duplicate email, seat already booked |
| 429 | too many requests | rate limit |
| 500 / 502 / 503 | server bug / bad gateway / unavailable | unexpected errors |

:::say
- **2xx** means success: **200** OK, **201** created, **204** no content.
- **4xx** means the **client** made a mistake: **400** bad input, **401** not authenticated, **403** authenticated but **not allowed**, **404** not found, **409** conflict, **429** rate-limited.
- **5xx** means the **server** failed: **500** for unexpected errors, **503** when it's down.
- The one interviewers love: **401 is "who are you?"**, **403 is "I know you, but no"**.
:::

### How does HTTP caching work? (Cache-Control, ETag) {mid} {p2}

:::quick
**`Cache-Control: max-age=…` lets the browser reuse a response without asking. When it expires, the browser asks again with `If-None-Match: <ETag>`, and the server replies `304 Not Modified` if nothing changed. Hashed static files can be cached for a year.**
**Why it matters:** an easy performance win that interviewers like.
:::

```http
# Built JS/CSS with a hash in the name (app.3f9a1c.js): cache "forever"
Cache-Control: public, max-age=31536000, immutable

# HTML and API data: always check for a new version
Cache-Control: no-cache
ETag: "v42"            # next request sends If-None-Match: "v42" → 304 if unchanged

# Private data (user profile): never in shared caches
Cache-Control: private, no-store
```

:::say
- **`Cache-Control`** tells the browser **how long** it can reuse a response, with **`max-age`** in seconds.
- An **ETag** is a version tag; the browser sends it back, and the server replies **304 Not Modified** with no body if nothing changed.
- Vite and other bundlers put a **hash in file names**, so those files can be cached for a **year**; when the code changes, the name changes.
- **HTML and private API data** use `no-cache` or `no-store`.
:::

### What is a CDN, and why use one? {basic} {p2}

:::quick
**A CDN is a network of servers around the world that keeps copies of your static files (JS, CSS, images, videos) close to users, so pages load faster and your server does less work.**
**Why it matters:** comes up in performance and system design questions.
:::

:::simple
Instead of one shop in Delhi shipping to all of India, you keep stock in warehouses in every city. Delivery is faster everywhere.
:::

:::say
- A **CDN** stores copies of **static files** on servers **near the user**, so they load with **lower latency**.
- It also **reduces load** on my server and absorbs **traffic spikes**.
- **Vercel** puts React builds on its CDN automatically, and **Cloudinary** serves images through one, as in VTMS.
:::

### How does a browser render a page? (critical rendering path) {mid} {p3}

:::quick
**HTML → DOM, CSS → CSSOM, together → render tree → layout (sizes and positions) → paint → composite. Blocking CSS and scripts delay the first paint, so use `defer`, small CSS and lazy-loading.**
**Why it matters:** the basis for every front-end performance answer.
:::

:::say
- The browser turns **HTML into the DOM** and **CSS into the CSSOM**, combines them into a **render tree**, then does **layout**, **paint** and **composite**.
- **CSS blocks rendering** and normal **`<script>` tags block parsing**, so I use **`defer`** or modules, keep critical CSS small and **lazy-load images** below the fold.
- Changing layout properties like width causes **reflow**, which is expensive; animating **`transform` and `opacity`** is cheap.
:::

## Security

### What is XSS, and how do you prevent it? {mid} {p1}

:::quick
**XSS = an attacker's script runs in your page (e.g. from a comment field) and can steal data or act as the user. Prevent: escape output (React does by default), never inject raw HTML without sanitising (DOMPurify), use a Content-Security-Policy, and keep tokens in HttpOnly cookies.**
**Why it matters:** the most-asked web security question.
:::

```jsx
// ✅ Safe: React escapes text, so <script> is shown as text
<p>{comment.text}</p>

// ❌ Dangerous: raw HTML from a user
<div dangerouslySetInnerHTML={{ __html: comment.html }} />

// ✅ If you must render HTML, clean it first
import DOMPurify from "dompurify";
<div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(comment.html) }} />
```

:::say
- **XSS** is when **attacker-controlled script runs in my page**, for example from a comment or a profile name, and can **steal tokens** or act as the user.
- **React escapes** values in JSX by default, so the main risk is **`dangerouslySetInnerHTML`**; I avoid it, or sanitise with **DOMPurify**.
- I add a **Content-Security-Policy** header (Helmet does this) to block inline and unknown scripts.
- I keep auth tokens in **HttpOnly cookies**, so even if XSS happens, JavaScript **can't read the token**.
:::

### What is CSRF, and how do you prevent it? {mid} {p2}

:::quick
**CSRF = another site makes the user's browser send a request to your site with the user's cookies. Prevent: `SameSite=Lax/Strict` cookies, CSRF tokens for cookie-based forms, and never change data on GET. Bearer tokens in headers are not sent automatically, so they're not affected.**
**Why it matters:** comes right after "where do you store the JWT?".
:::

:::say
- **CSRF** tricks a logged-in user's browser into sending a **request to my site** from another site, and the browser **attaches my cookies automatically**.
- The main defence today is **`SameSite` cookies** (`Lax` or `Strict`), which aren't sent on cross-site requests.
- For **cookie-based** apps I add a **CSRF token** that the attacker's site can't read, and I **never change data with GET**.
- If the API uses an **`Authorization: Bearer` header**, CSRF isn't a risk because browsers don't add that header on their own, but then **XSS** becomes the bigger worry.
:::

### Where should you store a JWT: localStorage or an HttpOnly cookie? {mid} {p1}

:::quick
**HttpOnly + Secure + SameSite cookie is safer against XSS (JavaScript can't read it); localStorage is simpler but any XSS can steal the token. A common pattern: short-lived access token in memory + refresh token in an HttpOnly cookie.**
**Why it matters:** asked in nearly every auth discussion; there's no single "right" answer, so explain the trade-off.
:::

| | localStorage | HttpOnly cookie |
|---|---|---|
| Readable by JavaScript | yes → **XSS can steal it** | **no** |
| Sent automatically | no (you add the header) | yes → need **SameSite / CSRF** care |
| Works across subdomains / mobile apps | easy | needs cookie setup |

:::say
- **localStorage** is easy, but **any XSS can read and steal** the token.
- An **HttpOnly, Secure, SameSite cookie** can't be read by JavaScript, so it's **safer against XSS**; I then handle **CSRF** with SameSite and tokens.
- A good pattern is a **short-lived access token** (15 minutes) in memory and a **refresh token** in an **HttpOnly cookie**, with **rotation** on refresh.
- Whatever I choose, I keep tokens **short-lived** and can **revoke** refresh tokens on logout.
:::

### What are HttpOnly, Secure and SameSite cookie flags? {basic} {p2}

:::quick
**HttpOnly: JavaScript can't read it. Secure: only sent over HTTPS. SameSite (Strict / Lax / None): controls sending on cross-site requests (CSRF protection).**
**Why it matters:** quick follow-up to auth answers.
:::

```js
res.cookie("refresh", token, {
  httpOnly: true,      // not readable by JS → safer from XSS
  secure: true,        // HTTPS only
  sameSite: "lax",     // not sent on most cross-site requests → CSRF protection
  maxAge: 7 * 24 * 60 * 60 * 1000,
  path: "/api/auth",
});
```

:::say
- **HttpOnly** hides the cookie from JavaScript, which protects it from **XSS**.
- **Secure** means it's only sent over **HTTPS**.
- **SameSite** controls cross-site sending: **Strict** never, **Lax** only on top-level navigation, **None** always (and then it must be Secure).
:::

### How do you secure an Express app? (Helmet, CORS, validation) {mid} {p2}

:::quick
**Helmet for security headers, strict CORS allow-list, validate every input (Zod/Joi), parameterised queries, hashed passwords (bcrypt), rate limiting on auth, secrets in env vars, HTTPS, and no stack traces in production errors.**
**Why it matters:** a checklist answer that shows production experience.
:::

```js
import helmet from "helmet";
import cors from "cors";
app.use(helmet());                                                    // CSP, HSTS, no-sniff…
app.use(cors({ origin: ["https://myapp.com"], credentials: true }));  // allow-list, not "*"
app.use(express.json({ limit: "100kb" }));                            // stop huge bodies
```

:::say
- **Helmet** sets security headers like **Content-Security-Policy**, **HSTS** and **X-Content-Type-Options**.
- **CORS** uses an **allow-list** of my front-end origins, never `*` with credentials.
- I **validate** every request body with **Zod or Joi**, use **parameterised queries** against injection, and **hash passwords** with **bcrypt**.
- **Rate limiting** on login, secrets in **environment variables**, **HTTPS** only, and in production I return **generic error messages** without stack traces.
- In VTMS I also added **role-based access control** and an **audit log**.
:::

### What is the OWASP Top 10? Name a few. {mid} {p3}

:::quick
**A list of the most common web security risks. Know these: broken access control, cryptographic failures, injection (SQL, NoSQL, XSS), insecure design, security misconfiguration, vulnerable components, authentication failures, SSRF.**
**Why it matters:** shows awareness; name 4–5 with one defence each.
:::

:::say
- The **OWASP Top 10** is a widely used list of the **most common web application risks**.
- **Broken access control**: users reaching data they shouldn't. I check **ownership and roles on the server** for every request.
- **Injection**: SQL, NoSQL or command injection. I use **parameterised queries** and **validation**.
- **Cryptographic failures**: weak hashing or plain-text data. I use **bcrypt** and **HTTPS**.
- **Security misconfiguration** and **vulnerable components**: default settings and old packages. I run **`npm audit`** and keep dependencies updated.
:::
