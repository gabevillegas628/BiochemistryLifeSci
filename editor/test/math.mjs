// Every equation in the book, through the same MathJax setup as Pulse. A failure here is an
// error message in a chapter, so it is reported by file and equation.
import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import { liteAdaptor } from 'mathjax-full/js/adaptors/liteAdaptor.js'
import { parseChapter } from '../src/markdown.js'
import { drawMath, startMath } from '../src/math.js'

startMath(liteAdaptor())
assert.match(drawMath('\\ce{H2O}').error, /Undefined control sequence/)
for (const ok of ['A \\xrightleftharpoons{x} B', 'A \\overset{\\mathrm{p}K_{a1}\\,=\\,2.15}{\\rightleftharpoons} B', '\\cancel{x}', 'A \\xrightarrow{x} B', '\\begin{array}{c} a \\cr b \\end{array}']) assert.equal(drawMath(ok).error, null)

const book = path.resolve(import.meta.dirname, '../..')
let count = 0
const bad = []
for (const f of fs.readdirSync(book).filter(f => f.endsWith('.md'))) {
  parseChapter(fs.readFileSync(path.join(book, f), 'utf8')).doc.descendants(n => {
    if (!n.type.name.startsWith('math_')) return
    count++
    const { error } = drawMath(n.attrs.tex, n.type.name === 'math_block')
    if (error) bad.push(`  ${f}: ${error} in ${n.attrs.tex.slice(0, 80)}`)
  })
}
console.log(`${count} equations drawn, ${bad.length} that Pulse cannot show`)
bad.forEach(b => console.log(b))
process.exit(bad.length ? 1 : 0)
