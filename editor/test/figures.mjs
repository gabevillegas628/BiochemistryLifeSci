// The figure form must write back exactly what it read, and never touch what it cannot.
import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import { assetFolder, buildFigure, buildImage, captionToHtml, imagePaths, nextLabel, parseFigure, parseImage } from '../src/figure.js'
import { parseChapter, parseFragment, meaning, schema } from '../src/markdown.js'

const book = path.resolve(import.meta.dirname, '../..')
let figures = 0
for (const f of fs.readdirSync(book).filter(f => /^\d.*\.md$/.test(f))) {
  const src = fs.readFileSync(path.join(book, f), 'utf8')
  for (const [figure] of src.matchAll(/<figure[\s\S]*?<\/figure>/g)) {
    figures++
    const parsed = parseFigure(figure)
    assert.ok(parsed, `${f}: figure is not editable as a form`)
    assert.equal(buildFigure(parsed), figure)
  }
  for (const p of imagePaths(src)) assert.ok(fs.existsSync(path.join(book, p)), `${f}: ${p} is missing`)
}

const fig = { src: 'Assets/Ch01/a-1.png', alt: 'A "quoted" <alt> & more', label: 'Figure 1.1.', caption: 'CO<sub>2</sub> in *E. coli*, K < 5 & rising.\n\nImage by [Someone](https://en.wikipedia.org/wiki/Heme_(protein)).', place: 'fig-right', width: 380 }
const html = buildFigure(fig)
assert.ok(!/\n\s*\n/.test(html), 'no blank lines inside a figure')
assert.equal(buildFigure(parseFigure(html)), html)
assert.equal(captionToHtml('<script>x</script>'), '&lt;script&gt;x&lt;/script&gt;')
assert.equal(captionToHtml('[x](javascript:alert)'), '[x](javascript:alert)')
assert.equal(parseFigure('<figure style="x">\n<img src="a" alt="">\n</figure>'), null)
assert.deepEqual(parseImage(buildImage({ src: 'a.png', alt: 'x [y]' })), { src: 'a.png', alt: 'x y' })
assert.deepEqual(imagePaths(`${html}\n\n![b](Assets/Ch01/b.png)\n![c](https://x.org/c.png)`), ['Assets/Ch01/a-1.png', 'Assets/Ch01/b.png'])
assert.equal(assetFolder('01-thermodynamics.md'), 'Assets/Ch01')
assert.equal(nextLabel('02-x.md', ['Figure 2.4.', 'Figure 1.9.']), 'Figure 2.5.')

// A figure put between two paragraphs is one block, and leaves the paragraphs alone.
const ch = parseChapter('One.\n\nTwo.\n')
const withFigure = schema.nodes.doc.create(null, [ch.doc.child(0), parseFragment(html).firstChild, ch.doc.child(1)])
assert.equal(ch.serialize(withFigure), `One.\n\n${html}\n\nTwo.\n`)
assert.equal(meaning(parseChapter(ch.serialize(withFigure)).doc), meaning(withFigure))
console.log(`${figures} figures in the book read and written back exactly`)
