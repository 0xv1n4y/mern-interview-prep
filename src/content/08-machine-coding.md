# Machine coding (React)

In a machine-coding round you get **45–90 minutes** to build a small, working React feature while the interviewer watches or reviews it later. They check: **does it work, is the state clean, are components split sensibly, and do you handle loading, errors and edge cases?** Below are the tasks asked most often, each with a plan, the core code and what to say.

:::note
**Practise for real:** run `npm create vite@latest practice -- --template react`, then build each task from an empty file in **under 40 minutes** without looking. Read the solution only afterwards. The two pure-logic problems at the end run here in the browser.
:::

## The approach

### How do you approach a machine-coding round? {basic} {p1}

:::quick
**Clarify requirements (5 min) → sketch components and state → build the simplest working version → add edge cases (empty, loading, error) → polish and refactor → explain your choices.**
**Why it matters:** a working simple version beats a half-finished perfect one.
:::

**📖 Explanation**

```mermaid
flowchart LR
  A["Clarify<br/>must-haves vs extras"] --> B["Plan<br/>components + state"] --> C["Make it work<br/>happy path"] --> D["Edge cases<br/>empty · loading · error"] --> E["Clean up<br/>names, split, a11y"]
```

**Checklist interviewers use:**

| They look for | How to show it |
|---|---|
| Working feature | build the happy path first, commit early |
| State design | keep the **minimum** state; derive the rest (e.g. filtered list) |
| Component split | small components with clear props |
| Edge cases | empty list, loading, error, double clicks, very long text |
| Accessibility | real `<button>`, labels on inputs, keyboard works |
| Communication | say what you're doing and why, ask before adding extras |

:::say
- First I **clarify the must-haves** and write them as a short list, so I don't build the wrong thing.
- I sketch the **components and the state**: what data changes, and who owns it.
- I build the **simplest working version first**, then add **loading, error and empty states**.
- I keep state **minimal and derive** the rest, like computing the filtered list instead of storing it.
- At the end I **refactor**, name things clearly, and explain what I'd add with more time: tests, accessibility, performance.
:::

## Most-asked tasks

### Build a todo list with add, toggle, delete and filters {basic} {p1}

:::quick
**One `todos` array in state; add/toggle/delete return new arrays; the filter (all / active / done) is separate state, and the visible list is derived, not stored.**
**Why it matters:** the most common first task; it tests immutable updates and derived state.
:::

```jsx
import { useState } from "react";

export default function Todos() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all"); // all | active | done

  const add = (e) => {
    e.preventDefault();
    const title = text.trim();
    if (!title) return;                                   // ignore empty input
    setTodos((t) => [...t, { id: crypto.randomUUID(), title, done: false }]);
    setText("");
  };
  const toggle = (id) => setTodos((t) => t.map((x) => (x.id === id ? { ...x, done: !x.done } : x)));
  const remove = (id) => setTodos((t) => t.filter((x) => x.id !== id));

  const visible = todos.filter((x) => filter === "all" || (filter === "done" ? x.done : !x.done)); // derived
  const left = todos.filter((x) => !x.done).length;

  return (
    <div>
      <form onSubmit={add}>
        <input aria-label="New todo" value={text} onChange={(e) => setText(e.target.value)} />
        <button>Add</button>
      </form>
      {["all", "active", "done"].map((f) => (
        <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>
      ))}
      {visible.length === 0 ? <p>Nothing here.</p> : (
        <ul>
          {visible.map((x) => (
            <li key={x.id}>
              <label><input type="checkbox" checked={x.done} onChange={() => toggle(x.id)} /> {x.title}</label>
              <button onClick={() => remove(x.id)} aria-label={`Delete ${x.title}`}>✕</button>
            </li>
          ))}
        </ul>
      )}
      <p>{left} left</p>
    </div>
  );
}
```

:::say
- I keep **one array of todos** with an `id`, `title` and `done`, plus the **input text** and the **filter**.
- Every update creates a **new array** (`map`, `filter`, spread), so React sees the change.
- The **visible list is derived** from todos and filter, so there's no second copy to keep in sync.
- I use a **stable id** as the key, not the index, because items can be deleted.
- Extras if there's time: **save to localStorage**, edit on double-click, "clear completed".
:::

### Build a search box with debounce that calls an API {mid} {p1}

:::quick
**Store the query; in a `useEffect`, wait 300 ms after the last keystroke, fetch with an `AbortController`, and show loading, error and empty states. Abort the old request when the query changes.**
**Why it matters:** combines debounce, effects, cleanup and race conditions: a favourite 3-year question.
:::

```jsx
import { useEffect, useState } from "react";

export default function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState("idle"); // idle | loading | error | done

  useEffect(() => {
    const q = query.trim();
    if (!q) { setResults([]); setStatus("idle"); return; }
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setStatus("loading");
      try {
        const res = await fetch(`/api/users?q=${encodeURIComponent(q)}`, { signal: controller.signal });
        if (!res.ok) throw new Error(res.statusText);
        setResults(await res.json());
        setStatus("done");
      } catch (err) {
        if (err.name !== "AbortError") setStatus("error");
      }
    }, 300);                                    // debounce
    return () => { clearTimeout(timer); controller.abort(); }; // cancel old timer + request
  }, [query]);

  return (
    <div>
      <input aria-label="Search users" value={query} onChange={(e) => setQuery(e.target.value)} />
      {status === "loading" && <p>Loading…</p>}
      {status === "error" && <p role="alert">Something went wrong. Try again.</p>}
      {status === "done" && results.length === 0 && <p>No results.</p>}
      <ul>{results.map((u) => <li key={u.id}>{u.name}</li>)}</ul>
    </div>
  );
}
```

:::say
- The input updates `query` on every keystroke, but the **effect waits 300 ms**, so we call the API only when the user pauses.
- The **cleanup function** clears the timer and **aborts the previous request**. That fixes the **race condition** where an old, slow response overwrites a newer one.
- I track a **status** so the UI shows **loading, error, empty and results** clearly.
- I **encode the query** in the URL, and ignore `AbortError` because it's expected.
- In a real app I'd move this into a **`useDebounce` hook** or use **React Query**, which handles caching and cancellation.
:::

### Build pagination or infinite scroll for a list {mid} {p2}

:::quick
**Pagination: keep `page` in state, fetch `?page=&limit=`, disable Prev/Next at the ends. Infinite scroll: an `IntersectionObserver` on a sentinel at the bottom loads the next page and appends.**
**Why it matters:** every list in a real product needs one of these.
:::

```jsx
import { useEffect, useRef, useState } from "react";

export function InfiniteList() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const sentinel = useRef(null);

  useEffect(() => {                       // load a page whenever `page` changes
    let ignore = false;
    setLoading(true);
    fetch(`/api/posts?page=${page}&limit=20`).then((r) => r.json()).then((data) => {
      if (ignore) return;
      setItems((old) => [...old, ...data.items]);
      setHasMore(data.hasMore);
      setLoading(false);
    });
    return () => { ignore = true; };
  }, [page]);

  useEffect(() => {                       // when the sentinel is visible, ask for the next page
    const el = sentinel.current;
    if (!el || !hasMore) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !loading) setPage((p) => p + 1);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [hasMore, loading]);

  return (
    <>
      <ul>{items.map((p) => <li key={p.id}>{p.title}</li>)}</ul>
      {loading && <p>Loading…</p>}
      {hasMore ? <div ref={sentinel} style={{ height: 1 }} /> : <p>You've reached the end.</p>}
    </>
  );
}
```

:::say
- For **pagination** I keep the **page number** in state (or in the URL, so refresh and back work), fetch with **page and limit**, and disable buttons at the ends.
- For **infinite scroll** I put an empty **sentinel** div at the bottom and watch it with an **IntersectionObserver**; when it appears, I load the next page and **append**.
- I guard against **double loading** with a `loading` flag and stop when the server says **`hasMore: false`**.
- For very long lists I'd add **virtualisation** (react-window) so only visible rows are in the DOM.
:::

### Build a modal dialog {mid} {p2}

:::quick
**Render it in a portal, close on Escape and on backdrop click (not on content click), move focus into it, and return focus when it closes.**
**Why it matters:** tests portals, event handling and accessibility.
:::

```jsx
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

export function Modal({ open, onClose, title, children }) {
  const box = useRef(null);
  useEffect(() => {
    if (!open) return;
    const before = document.activeElement;           // to restore focus later
    box.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); before?.focus(); };
  }, [open, onClose]);

  if (!open) return null;
  return createPortal(
    <div className="backdrop" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={title} tabIndex={-1} ref={box}
           className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>{title}</h2>
        {children}
        <button onClick={onClose}>Close</button>
      </div>
    </div>,
    document.body,
  );
}
```

:::say
- I render the modal with **`createPortal` into `document.body`**, so parent styles like `overflow: hidden` or `z-index` can't clip it.
- It closes on **Escape** and on a **backdrop click**; clicks inside call `stopPropagation` so they don't close it.
- For accessibility: **`role="dialog"`, `aria-modal`**, focus moves **into** the dialog and goes **back** to the button that opened it.
- In production I'd use the native **`<dialog>`** element or a library like Radix, which also **traps focus**.
:::

### Build a star rating component {basic} {p2}

:::quick
**Five buttons; `value` comes from props (controlled), `hover` is local state for the preview; a star is filled if its number ≤ (hover || value).**
**Why it matters:** small, but shows controlled components, derived UI and accessibility.
:::

```jsx
import { useState } from "react";

export function StarRating({ value, onChange, max = 5 }) {
  const [hover, setHover] = useState(0);
  return (
    <div role="radiogroup" aria-label="Rating" onMouseLeave={() => setHover(0)}>
      {Array.from({ length: max }, (_, i) => i + 1).map((n) => (
        <button key={n} type="button" role="radio" aria-checked={value === n} aria-label={`${n} star${n > 1 ? "s" : ""}`}
                onMouseEnter={() => setHover(n)} onClick={() => onChange(n)}>
          {n <= (hover || value) ? "★" : "☆"}
        </button>
      ))}
    </div>
  );
}
```

:::say
- It's a **controlled component**: the parent owns `value` and gets changes through `onChange`.
- **Hover** is local UI state for the preview; each star is filled when its number is **at most hover, or value** when not hovering.
- I use **real buttons** with `aria-label`s, so it works with the **keyboard and screen readers**.
:::

### Build a form with validation {mid} {p2}

:::quick
**Keep values and errors in state, validate on blur and on submit, disable submit while sending, show the server error, and reset on success. For bigger forms use React Hook Form + Zod.**
**Why it matters:** every app has forms; this checks controlled inputs and good UX.
:::

```jsx
import { useState } from "react";

const rules = {
  name: (v) => (v.trim() ? "" : "Name is required"),
  email: (v) => (/^\S+@\S+\.\S+$/.test(v) ? "" : "Enter a valid email"),
  password: (v) => (v.length >= 8 ? "" : "At least 8 characters"),
};

export function SignupForm({ onSubmit }) {
  const [values, setValues] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);

  const change = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  const blur = (e) => setErrors((er) => ({ ...er, [e.target.name]: rules[e.target.name](e.target.value) }));

  const submit = async (e) => {
    e.preventDefault();
    const found = Object.fromEntries(Object.keys(rules).map((k) => [k, rules[k](values[k])]));
    setErrors(found);
    if (Object.values(found).some(Boolean)) return;        // stop if any error
    setSending(true);
    try { await onSubmit(values); setValues({ name: "", email: "", password: "" }); }
    catch (err) { setErrors({ form: err.message }); }
    finally { setSending(false); }
  };

  return (
    <form onSubmit={submit} noValidate>
      {["name", "email", "password"].map((f) => (
        <div key={f}>
          <label htmlFor={f}>{f}</label>
          <input id={f} name={f} type={f === "password" ? "password" : "text"} value={values[f]}
                 onChange={change} onBlur={blur} aria-invalid={!!errors[f]} aria-describedby={`${f}-err`} />
          {errors[f] && <small id={`${f}-err`}>{errors[f]}</small>}
        </div>
      ))}
      {errors.form && <p role="alert">{errors.form}</p>}
      <button disabled={sending}>{sending ? "Saving…" : "Sign up"}</button>
    </form>
  );
}
```

:::say
- I keep **one object for values** and one for **errors**, with a single `onChange` that uses the input's **name**.
- I validate a field **on blur**, and **all fields on submit**, so users aren't shouted at while typing.
- While sending, the button is **disabled** to stop double submits, and I show the **server error** if it fails.
- I always **validate again on the server**; client checks are only for user experience.
- For bigger forms I use **React Hook Form with a Zod schema**, shared with the backend.
:::

### Build tabs or an accordion {basic} {p2}

:::quick
**Tabs: one `active` index in state; buttons set it; only the active panel renders. Accordion: a Set (or one id) of open sections; clicking toggles.**
**Why it matters:** quick task to check state design and reusable components.
:::

```jsx
import { useState } from "react";

export function Tabs({ tabs }) {               // tabs = [{ label, content }]
  const [active, setActive] = useState(0);
  return (
    <div>
      <div role="tablist">
        {tabs.map((t, i) => (
          <button key={t.label} role="tab" aria-selected={active === i} onClick={() => setActive(i)}>{t.label}</button>
        ))}
      </div>
      <div role="tabpanel">{tabs[active].content}</div>
    </div>
  );
}

export function Accordion({ items, multiple = false }) {
  const [open, setOpen] = useState(new Set());
  const toggle = (id) => setOpen((prev) => {
    const next = new Set(multiple ? prev : []);
    prev.has(id) ? next.delete(id) : next.add(id);
    return next;
  });
  return items.map((it) => (
    <section key={it.id}>
      <button aria-expanded={open.has(it.id)} onClick={() => toggle(it.id)}>{it.title}</button>
      {open.has(it.id) && <div>{it.body}</div>}
    </section>
  ));
}
```

:::say
- **Tabs** need only the **active index**; the panel is derived from it.
- The **accordion** keeps a **Set of open ids**; a `multiple` prop decides if several can be open.
- I create a **new Set** on every change so React sees new state, and I add **ARIA roles** like `tablist`, `aria-selected` and `aria-expanded`.
:::

### Build a custom `useFetch` hook {mid} {p2}

:::quick
**Returns `{ data, error, loading }`; fetches when the URL changes; ignores or aborts stale responses in the cleanup.**
**Why it matters:** shows you can pull logic out of components into reusable hooks.
:::

```jsx
import { useEffect, useState } from "react";

export function useFetch(url) {
  const [state, setState] = useState({ data: null, error: null, loading: true });
  useEffect(() => {
    if (!url) return;
    const controller = new AbortController();
    setState({ data: null, error: null, loading: true });
    fetch(url, { signal: controller.signal })
      .then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); })
      .then((data) => setState({ data, error: null, loading: false }))
      .catch((error) => { if (error.name !== "AbortError") setState({ data: null, error, loading: false }); });
    return () => controller.abort();
  }, [url]);
  return state;
}
// const { data, error, loading } = useFetch(`/api/teachers?city=${city}`);
```

:::say
- The hook returns **data, error and loading**, so every component handles the three states the same way.
- It refetches when the **URL changes**, and the cleanup **aborts** the old request so a stale response can't overwrite the new one.
- I check **`res.ok`**, because `fetch` doesn't throw on 404 or 500.
- In production I'd use **React Query**, which adds caching, retries and refetch on focus.
:::

## Logic you can run here

### Practice: Undo / redo history {mid} {p3}

Machine-coding rounds often ask for a **counter or editor with undo and redo**. Write `createHistory(initial)` that returns `{ set(value), undo(), redo(), value() }`. After `set`, the redo list is cleared.

:::practice
```js starter
function createHistory(initial) {
  // your code here
}
```
```js tests
const h = createHistory(0);
h.set(1); h.set(2); h.set(3);
check(h.value(), 3, "after three sets");
h.undo(); h.undo();
check(h.value(), 1, "two undos");
h.redo();
check(h.value(), 2, "one redo");
h.set(10);
h.redo();
check(h.value(), 10, "redo is cleared after a new set");
h.undo(); h.undo(); h.undo(); h.undo();
check(h.value(), 0, "cannot undo past the start");
```
:::

:::hint
Keep three things: a `past` array, the `present` value, and a `future` array.
:::

:::hint
`undo`: push present onto future, pop past into present. `redo` is the mirror. `set`: push present onto past, clear future.
:::

:::solution
```js
function createHistory(initial) {
  let past = [], present = initial, future = [];
  return {
    set(v) { past.push(present); present = v; future = []; },
    undo() { if (past.length) { future.push(present); present = past.pop(); } },
    redo() { if (future.length) { past.push(present); present = future.pop(); } },
    value: () => present,
  };
}
```
**Explain it:** two stacks around the current value. In React you'd keep `{ past, present, future }` in a `useReducer`.
:::

### Practice: Pagination helper {basic} {p2}

Write `paginate(items, page, size)` that returns `{ items, totalPages, hasPrev, hasNext }` for a 1-based `page`.

:::practice
```js starter
function paginate(items, page, size) {
  // your code here
}
```
```js tests
const list = [1, 2, 3, 4, 5, 6, 7];
check(paginate(list, 1, 3), { items: [1, 2, 3], totalPages: 3, hasPrev: false, hasNext: true }, "first page");
check(paginate(list, 3, 3), { items: [7], totalPages: 3, hasPrev: true, hasNext: false }, "last, partial page");
check(paginate([], 1, 3), { items: [], totalPages: 0, hasPrev: false, hasNext: false }, "empty list");
```
:::

:::hint
`start = (page - 1) * size`, then `items.slice(start, start + size)`. Total pages = `Math.ceil(items.length / size)`.
:::

:::solution
```js
function paginate(items, page, size) {
  const totalPages = Math.ceil(items.length / size);
  const start = (page - 1) * size;
  return {
    items: items.slice(start, start + size),
    totalPages,
    hasPrev: page > 1,
    hasNext: page < totalPages,
  };
}
```
**Explain it:** the same maths as the server's `LIMIT size OFFSET (page - 1) * size`.
:::
