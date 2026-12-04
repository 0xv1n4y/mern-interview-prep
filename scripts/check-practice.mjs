// Runs every :::practice block's tests against its :::solution code, in Node. Usage: node scripts/check-practice.mjs [files...]
import { readFileSync, readdirSync } from 'node:fs'
const dir = new URL('../src/content/', import.meta.url)
const files = process.argv.slice(2).length ? process.argv.slice(2) : readdirSync(dir).filter(f => f.endsWith('.md'))
let fail = 0, total = 0
for (const f of files) {
  const md = readFileSync(new URL(f, dir), 'utf8')
  const re = /^### (.*)\n[\s\S]*?:::practice\n[\s\S]*?```js tests\n([\s\S]*?)```[\s\S]*?:::solution\n```js\n([\s\S]*?)```/gm
  for (const m of md.matchAll(re)) {
    if (m[1].includes(':::practice')) continue
    total++
    const results = []
    const check = (a, e, l) => results.push({ ok: JSON.stringify(a) === JSON.stringify(e), l, a: JSON.stringify(a), e: JSON.stringify(e) })
    try { await new Function('check', `return (async () => {\n${m[3]}\n${m[2]}\n})()`)(check) }
    catch (e) { results.push({ ok: false, l: 'threw ' + e.message }) }
    const bad = results.filter(r => !r.ok)
    if (bad.length || !results.length) { fail++; console.log(`FAIL ${f} :: ${m[1]}`, bad) }
  }
}
console.log(`${total - fail}/${total} practice solutions pass`)
process.exit(fail ? 1 : 0)
