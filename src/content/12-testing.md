# Testing

You have **69 automated tests in VTMS** and **80+ in Digital Classroom**. Most MERN candidates have none, so interviewers **will** dig in: "What do you test? How? What tools?" This page gives you the vocabulary and simple examples to talk about your tests confidently.

:::warn
**Only claim the tools you used.** Before the interview, open your test files and note the **runner** (Jest, Vitest, Node's built-in test runner, Mocha), the **libraries** (Supertest, React Testing Library) and **3 example tests** you can describe.
:::

## Key terms in plain English

| Term | What it means (simply) |
|---|---|
| Unit test | Tests one small function or component on its own. |
| Integration test | Tests several parts together, e.g. an API route + the database. |
| End-to-end (E2E) test | A robot uses the real app in a browser like a user (Playwright, Cypress). |
| Assertion | The check: "I expect this result" (`expect(sum(2, 3)).toBe(5)`). |
| Mock | A fake version of something slow or external (an email API, `fetch`). |
| Test runner | The tool that finds and runs tests: Jest, Vitest, Mocha, `node --test`. |
| Coverage | The percentage of code lines that ran during tests. |
| Regression | A bug that comes back after being fixed; a test prevents it. |

## Basics

### What are unit, integration and end-to-end tests? (test pyramid) {basic} {p1}

:::quick
**Unit: one function, fast, many of them. Integration: parts together (route + DB). E2E: the whole app in a browser, slow, few of them. The pyramid: lots of unit, some integration, a few E2E.**
**Why it matters:** the first testing question in almost every interview.
:::

```mermaid
flowchart TB
  E["E2E: few<br/>Playwright / Cypress · slow, realistic"]
  I["Integration: some<br/>Supertest + test database"]
  U["Unit: many<br/>Jest / Vitest · fast, focused"]
  E --- I --- U
```

:::say
- **Unit tests** check **one function or component** in isolation. They're **fast**, so I write the most of these, for things like the **matching score** or **time-zone conversion**.
- **Integration tests** check parts **working together**, like an **API route with a test database**, using **Supertest**.
- **End-to-end tests** drive the **real app in a browser** with **Playwright or Cypress**. They're slow, so only for **critical flows** like login and booking.
- That's the **test pyramid**: many unit, some integration, few E2E.
:::

### What do you test, and what don't you test? {mid} {p1}

:::quick
**Test business rules, edge cases, permissions, and every bug you fix. Don't test libraries or trivial code. Your examples: matching score rules, UTC conversion, role checks, exactly-once saves, "missing data is not zero".**
**Why it matters:** links testing theory to your projects; this is where you shine.
:::

:::say
- I test **business rules** first: in VTMS, the **100-point matching score** and **time-zone conversion**; in Digital Classroom, the **"used" rule** and that **missing data shows as "awaiting data"**, not zero.
- I test **edge cases**: empty lists, duplicates, retries, boundaries like exactly 10 minutes.
- I test **permissions**: a teacher can't see another school's data; a request without a token gets **401**, the wrong role gets **403**.
- When I **fix a bug, I add a test** for it, so it can't come back.
- I **don't** test the framework itself, like whether Express parses JSON.
:::

## Tools

### How do you write a unit test with Jest or Vitest? {basic} {p2}

:::quick
**`describe` groups tests, `it`/`test` defines one, `expect(actual).toBe(expected)` asserts. Use `toEqual` for objects and arrays, `toThrow` for errors, and `async` tests with `await` or `resolves`/`rejects`.**
**Why it matters:** they may ask you to write one live.
:::

```js
// score.js
export function matchScore(teacher, school) {
  let score = 0;
  if (teacher.language === school.language) score += 40;
  if (teacher.subjects.includes(school.subject)) score += 40;
  if (teacher.freeSlots.some((s) => school.slots.includes(s))) score += 20;
  return score;
}

// score.test.js
import { describe, it, expect } from "vitest";   // same API in Jest
import { matchScore } from "./score.js";

describe("matchScore", () => {
  const school = { language: "Telugu", subject: "Maths", slots: ["Mon 10"] };

  it("gives 100 for a perfect match", () => {
    const t = { language: "Telugu", subjects: ["Maths"], freeSlots: ["Mon 10"] };
    expect(matchScore(t, school)).toBe(100);
  });

  it("gives 0 when nothing matches", () => {
    const t = { language: "Hindi", subjects: ["Science"], freeSlots: [] };
    expect(matchScore(t, school)).toBe(0);
  });
});
```

:::say
- I group related tests with **`describe`**, write each case with **`it`**, and assert with **`expect`**.
- **`toBe`** for simple values, **`toEqual`** for objects and arrays, **`toThrow`** for errors, and **async/await** for promises.
- Each test follows **Arrange, Act, Assert**: set up data, call the function, check the result.
- I name tests as **sentences**, like "gives 0 when nothing matches", so a failure explains itself.
:::

:::note
The scoring rules above are a **simplified example**, not VTMS's real 100-point rules. Use your real ones in the interview.
:::

### How do you test an Express API? (Supertest) {mid} {p2}

:::quick
**Export the Express `app` without calling `listen`, then use Supertest: `await request(app).post("/api/login").send({...}).expect(200)`. Use a separate test database and reset it before each test.**
**Why it matters:** the most useful kind of backend test, and the one interviewers ask about.
:::

```js
import request from "supertest";
import { app } from "../app.js";           // app.js exports app; server.js calls app.listen()

describe("POST /api/bookings", () => {
  it("returns 401 without a token", async () => {
    await request(app).post("/api/bookings").send({ slotId: 1 }).expect(401);
  });

  it("returns 400 for invalid input", async () => {
    const res = await request(app)
      .post("/api/bookings")
      .set("Authorization", `Bearer ${await loginAs("teacher")}`)
      .send({ slotId: "abc" });
    expect(res.status).toBe(400);
  });
});
```

:::say
- I **separate the app from the server**: `app.js` builds the Express app, `server.js` calls `listen`. Then **Supertest** can call routes **without opening a port**.
- I test **status codes and response bodies**: 401 without a token, 403 with the wrong role, 400 for bad input, 201 on success.
- Tests use a **separate test database** that's **reset before each test**, so tests don't depend on each other. **Never the live database.**
:::

### How do you test React components? (React Testing Library) {mid} {p2}

:::quick
**Render the component, find elements the way a user would (`getByRole`, `getByLabelText`), interact with `userEvent`, and assert what the user sees. Don't test internal state.**
**Why it matters:** the standard way to test React today.
:::

```jsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Todos from "./Todos";

test("adds a todo", async () => {
  render(<Todos />);
  await userEvent.type(screen.getByLabelText("New todo"), "Buy milk");
  await userEvent.click(screen.getByRole("button", { name: "Add" }));
  expect(screen.getByText("Buy milk")).toBeInTheDocument();
});
```

:::say
- With **React Testing Library** I test **what the user sees and does**, not the component's internals.
- I find elements by **role, label or text**, which also checks **accessibility**.
- I use **`userEvent`** to type and click, and **`findBy…`** queries to wait for async updates.
- For API calls I **mock `fetch`** or use **MSW**, which fakes the server at the network level.
:::

### What is mocking? When do you mock? {mid} {p2}

:::quick
**A mock replaces something slow, random or external (email API, payment API, time, `fetch`) with a fake you control. Mock the edges of your system, not your own logic.**
**Why it matters:** shows you know how to keep tests fast and reliable.
:::

```js
import { vi, it, expect } from "vitest";      // Jest: jest.fn(), jest.useFakeTimers()
import { sendReminder } from "./reminders.js";

it("sends the email once", async () => {
  const mailer = { send: vi.fn().mockResolvedValue({ ok: true }) };   // fake email service
  await sendReminder({ id: 1, email: "t@x.com" }, mailer);
  expect(mailer.send).toHaveBeenCalledTimes(1);
});

// Control time: vi.useFakeTimers(); vi.setSystemTime(new Date("2027-01-10T09:00:00Z"));
```

:::say
- **Mocking** swaps a real dependency for a **fake** I control, so tests are **fast** and **repeatable**.
- I mock the **edges**: **email and payment APIs**, **`fetch`**, and **time** (fake timers), for example to test that a reminder fires **one hour before**.
- I **don't mock my own business logic**, otherwise the test proves nothing.
- Passing dependencies in as **parameters** (dependency injection) makes mocking easy.
:::

## Process

### What is TDD? Do you use it? {mid} {p3}

:::quick
**Test-driven development: write a failing test → write the minimum code to pass → refactor. Honest answer: you use it for tricky rules and bug fixes, not for every line.**
**Why it matters:** a common opinion question; an honest, practical answer wins.
:::

:::say
- **TDD** is **red, green, refactor**: write a **failing test**, write just enough code to **pass**, then **clean up**.
- I use it for **business rules with clear inputs and outputs**, like scoring or the "used" rule, and **always for bug fixes**: first a test that reproduces the bug, then the fix.
- For UI exploration I usually build first, then add tests once the design settles.
:::

### Is 100% code coverage a good goal? {mid} {p3}

:::quick
**No. Coverage shows which lines ran, not whether the checks are good. Aim for high coverage of business logic and critical paths; use the coverage report to find untested areas.**
**Why it matters:** a quick judgement question.
:::

:::say
- **Coverage** only says which lines **ran** during tests, not that the results were **checked properly**.
- Chasing **100%** leads to useless tests of trivial code.
- I aim for **strong coverage of business rules and critical flows** (auth, bookings, saving data) and use the report to **spot gaps**.
:::

### How do tests fit into CI/CD? {basic} {p2}

:::quick
**On every push or pull request, CI (e.g. GitHub Actions) installs, lints, runs tests and builds; if anything fails, the merge or deploy is blocked.**
**Why it matters:** connects testing to DevOps, a common "good to have".
:::

```yaml
# .github/workflows/test.yml
name: test
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: npm test
      - run: npm run build
```

:::say
- In **CI**, every push or pull request runs **install, lint, tests and build** automatically, for example with **GitHub Actions**.
- If a test fails, the **merge or deploy is blocked**, so broken code doesn't reach users.
- Then **CD** deploys automatically, like **Vercel and Render** do when the main branch changes.
:::
