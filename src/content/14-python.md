# Python (basics)

Python is on your resume, and **AI full-stack roles** often ask for it. As a JavaScript developer you don't need deep Python. You need to **answer basic questions honestly**, compare it with JavaScript, and read or write simple code. Most answers here show **Python next to the JavaScript you already know**.

:::warn
**Be honest about your level.** Say: *"I use Python at a basic level, for scripts and small tools. My main stack is JavaScript and Node, and I pick up Python quickly because the ideas are the same."* Only claim what you've actually done.
:::

## Key terms in plain English

| Term | What it means (simply) |
|---|---|
| Interpreter | Runs Python code line by line (`python script.py`). |
| Indentation | Python uses spaces, not `{ }`, to mark blocks. Wrong indent = error. |
| list | Like a JS array: `[1, 2, 3]`, can change. |
| tuple | A list that can't change: `(1, 2)`. |
| dict | Like a JS object or Map: `{"name": "Vinay"}`. |
| set | Unique values: `{1, 2, 3}`. |
| pip | Python's npm: installs packages. |
| venv | A separate folder of packages per project, like `node_modules`. |
| FastAPI / Flask / Django | Python web frameworks; FastAPI is the closest to Express. |

## Basics

### How is Python different from JavaScript? {basic} {p2}

:::quick
**Python uses indentation instead of braces, has no `let/const` (just assign), uses `None/True/False`, `and/or/not`, and `def` for functions. It's popular for scripts, data and AI; JavaScript runs in browsers and Node.**
**Why it matters:** the natural first question for a JS developer.
:::

| | JavaScript | Python |
|---|---|---|
| Blocks | `{ }` | indentation (4 spaces) |
| Variables | `let x = 5` | `x = 5` |
| Empty value | `null`, `undefined` | `None` |
| Booleans / logic | `true`, `&&`, `\|\|`, `!` | `True`, `and`, `or`, `not` |
| Function | `function add(a, b) {}` / arrow | `def add(a, b):` / `lambda` |
| Array / object | `[]`, `{}` | `list []`, `dict {}` |
| Strict equal | `===` | `==` (no type juggling) |
| Packages | npm, `package.json` | pip, `requirements.txt` / `pyproject.toml` |
| Async | built in everywhere | `async`/`await` with `asyncio` |

:::say
- Python uses **indentation** to mark blocks instead of braces, and I just **assign** variables without `let` or `const`.
- It has **`None`, `True`, `False`** and the words **`and`, `or`, `not`**.
- Its **`==` doesn't do type juggling**, so `1 == "1"` is **False**, like JavaScript's `===`.
- JavaScript **runs in the browser** and on Node; Python is strong in **scripting, data and AI**, which is why many AI backends use it.
:::

### What are list, tuple, dict and set? {basic} {p2}

:::quick
**list = changeable array `[ ]`; tuple = fixed list `( )`; dict = key-value pairs `{k: v}` (like a JS object or Map); set = unique values `{ }`.**
**Why it matters:** the most-asked Python basics question.
:::

```python
nums = [3, 1, 2]          # list: ordered, changeable
nums.append(4)            # JS: nums.push(4)

point = (10, 20)          # tuple: can't change (good for fixed pairs, dict keys)

user = {"name": "Vinay", "city": "Hyderabad"}   # dict: like a JS object
user["role"] = "dev"
print(user.get("age", 0))                       # 0 if missing (no KeyError)

tags = {"react", "node", "react"}               # set: {"react", "node"}
print("node" in tags)                            # True, fast lookup
```

:::say
- A **list** is an ordered, **changeable** collection, like a JavaScript array.
- A **tuple** is like a list but **can't be changed**, good for fixed data like coordinates.
- A **dict** stores **key-value pairs**, like a JavaScript object or Map; `get` gives a default when a key is missing.
- A **set** keeps **unique values** and checks membership quickly, like a JavaScript `Set`.
:::

### What is a list comprehension? {basic} {p2}

:::quick
**A one-line way to build a list from another: `[x * 2 for x in nums if x > 1]`, like JS `nums.filter(x => x > 1).map(x => x * 2)`.**
**Why it matters:** the most "Pythonic" feature; often asked to write one.
:::

```python
nums = [1, 2, 3, 4]
doubled = [x * 2 for x in nums]                 # [2, 4, 6, 8]
evens = [x for x in nums if x % 2 == 0]         # [2, 4]
squares = {x: x * x for x in nums}              # dict comprehension {1: 1, 2: 4, ...}
```

:::say
- A **list comprehension** builds a new list in **one readable line**: `[expression for item in list if condition]`.
- It's the Python version of **`filter` plus `map`** in JavaScript.
- There are also **dict and set comprehensions** with the same idea.
:::

### How do functions work? What are `*args` and `**kwargs`? {mid} {p3}

:::quick
**`def` defines a function; parameters can have defaults. `*args` collects extra positional arguments into a tuple (like JS rest `...args`); `**kwargs` collects extra named arguments into a dict.**
**Why it matters:** common follow-up after basics.
:::

```python
def greet(name, greeting="Hello"):
    return f"{greeting}, {name}!"            # f-string = JS template literal

greet("Vinay")                    # "Hello, Vinay!"
greet("Vinay", greeting="Hi")     # named argument

def total(*args, **kwargs):
    print(args)     # (1, 2, 3)
    print(kwargs)   # {'tax': 0.18}
total(1, 2, 3, tax=0.18)
```

:::say
- Functions are defined with **`def`**, can have **default values**, and can be called with **named arguments**.
- **`*args`** gathers extra **positional** arguments into a **tuple**, like JavaScript's **rest parameter**.
- **`**kwargs`** gathers extra **named** arguments into a **dict**.
- **f-strings**, like `f"Hi {name}"`, work like JavaScript **template literals**.
:::

### How do you handle errors in Python? {basic} {p3}

:::quick
**`try / except / else / finally`, like JS `try / catch / finally`. Catch specific exceptions (`ValueError`, `KeyError`), and `raise` your own.**
**Why it matters:** basic, but shows clean coding habits.
:::

```python
def parse_age(text):
    try:
        age = int(text)
    except ValueError:                 # JS: catch (err)
        raise ValueError(f"Not a number: {text}")
    else:
        return age                     # runs only if no exception
    finally:
        print("checked")               # always runs
```

:::say
- Python uses **`try` and `except`**, like `try/catch` in JavaScript, plus **`finally`** that always runs.
- I catch **specific exceptions** like `ValueError` or `KeyError`, not everything.
- I **`raise`** my own errors with a clear message, like `throw` in JavaScript.
:::

### Mutable vs immutable types, and `is` vs `==` {mid} {p3}

:::quick
**Mutable (can change in place): list, dict, set. Immutable: int, float, str, tuple. `==` compares values; `is` checks if it's the same object (use `is` only for `None`).**
**Why it matters:** a classic Python trick question.
:::

```python
a = [1, 2]
b = a              # same list (like JS reference types)
b.append(3)
print(a)           # [1, 2, 3]

print([1, 2] == [1, 2])   # True  (same values)
print([1, 2] is [1, 2])   # False (different objects)
if value is None: ...     # the right way to check None

def add_item(item, items=[]):   # ❌ the default list is shared between calls
    items.append(item)
    return items
def add_item(item, items=None): # ✅
    items = items or []
    items.append(item)
    return items
```

:::say
- **Mutable** types like **list, dict and set** can change in place; **immutable** ones like **int, str and tuple** can't.
- Like objects in JavaScript, assigning a list to another variable **shares the same list**.
- **`==`** compares **values**; **`is`** checks whether two names point to the **same object**. I use `is` mainly for **`is None`**.
- A famous trap: a **mutable default argument** is shared between calls, so I use **`None`** as the default.
:::

### How do you manage packages and virtual environments? {basic} {p3}

:::quick
**Create a venv per project (`python -m venv .venv`), activate it, `pip install` packages, and save them in `requirements.txt` (`pip freeze`). Like `node_modules` + `package.json`.**
**Why it matters:** practical setup question.
:::

```bash
python -m venv .venv
.venv\Scripts\activate          # Windows   (macOS/Linux: source .venv/bin/activate)
pip install fastapi uvicorn
pip freeze > requirements.txt   # like package.json dependencies
pip install -r requirements.txt # like npm install
```

:::say
- I create a **virtual environment** per project so packages don't clash, like each Node project has its own **`node_modules`**.
- I install with **pip** and record versions in **`requirements.txt`** (or `pyproject.toml`), like **`package.json`**.
- I add **`.venv`** to `.gitignore`, just like `node_modules`.
:::

### What is FastAPI? Compare it with Express. {mid} {p2}

:::quick
**FastAPI is a fast Python web framework: routes are decorated functions, request data is validated with type hints (Pydantic), and it auto-generates API docs at `/docs`. Express is the Node equivalent with middleware and manual validation.**
**Why it matters:** AI backends are often FastAPI; showing the Express mapping makes you credible.
:::

```python
# main.py · run: uvicorn main:app --reload
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

app = FastAPI()

class Teacher(BaseModel):          # like a Zod schema: validates the body
    name: str
    city: str

teachers: list[Teacher] = []

@app.get("/teachers")              # Express: app.get("/teachers", (req, res) => ...)
def list_teachers(city: str | None = None):     # ?city=Hyderabad
    return [t for t in teachers if city is None or t.city == city]

@app.post("/teachers", status_code=201)
def create_teacher(t: Teacher):
    if any(x.name == t.name for x in teachers):
        raise HTTPException(status_code=409, detail="Already exists")
    teachers.append(t)
    return t
```

:::say
- **FastAPI** is a modern Python framework for **APIs**; it's the closest thing to **Express**.
- Routes are functions with **decorators** like `@app.get`, and **query parameters and the body** come in as **typed arguments**.
- It **validates** the body with **Pydantic** models, like **Zod** in Node, and **generates API docs** automatically at `/docs`.
- It's popular for **AI services**, because the AI and data libraries are in Python. A common setup is a **React front end**, a **Node API**, and a small **FastAPI service** for the AI part.
:::

### Practice-style: reverse a string, count words, remove duplicates in Python {basic} {p3}

:::quick
**Slicing `s[::-1]` reverses; `collections.Counter` counts; `list(dict.fromkeys(items))` removes duplicates and keeps the order.**
**Why it matters:** if they ask you to code in Python, these one-liners save you.
:::

```python
s = "hello"
print(s[::-1])                          # "olleh"   (JS: [...s].reverse().join(""))

from collections import Counter
words = "the cat and the hat".split()
print(Counter(words).most_common(1))    # [('the', 2)]

items = [3, 1, 3, 2, 1]
print(list(dict.fromkeys(items)))       # [3, 1, 2]  keeps order (JS: [...new Set(items)])

print(sorted(items, reverse=True))      # [3, 3, 2, 1, 1]
print(len(items), sum(items), max(items))
```

:::say
- To **reverse** a string I use slicing, **`s[::-1]`**.
- To **count** things I use **`Counter`** from the `collections` module.
- To **remove duplicates and keep order**, **`dict.fromkeys`**, like `new Set` in JavaScript.
- If I'm unsure of exact syntax in a live test, I **say so and write the logic clearly**; the approach matters more.
:::
