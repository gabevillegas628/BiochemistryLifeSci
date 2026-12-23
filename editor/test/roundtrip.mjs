// Runs the editor's load/save path over every chapter and answer key in the book.
//   1. Open and save with no edits: the file must be identical.
//   2. Type one word into every editable block, one at a time: only that block's text may
//      change, by exactly that word, and nothing else in the file may move.
//   3. Make all of those edits at once: the file must read back as what the editor shows.
// Pass file names to check only those, e.g. to split the book across processes.
import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import { EditorState } from 'prosemirror-state'
import { parseChapter, parseFragment, merge3, meaning, schema } from '../src/markdown.js'

const book = path.resolve(import.meta.dirname, '../..')
const only = process.argv.slice(2)
const files = fs.readdirSync(book).filter(f => f.endsWith('.md')).concat('Docs/backlog.md', 'Docs/biochem_companion_handoff.md')
  .filter(f => !only.length || only.includes(f))
let edits = 0
const failures = []

for (const file of files) {
  const src = fs.readFileSync(path.join(book, file), 'utf8')
  const ch = parseChapter(src)
  if (ch.serialize(ch.doc) !== src) failures.push(`${file}: changed without an edit`)

  const state = EditorState.create({ doc: ch.doc })
  const all = state.tr
  ch.doc.descendants((node, pos) => {
    if (!node.isTextblock || !node.childCount) return
    // Halfway through the first run of text, at a word boundary.
    let at = null
    node.forEach((c, off) => {
      const sp = c.isText ? c.text.indexOf(' ', 1) : -1
      if (at === null && sp > 0 && c.text[sp - 1] !== ' ') at = pos + 1 + off + sp
    })
    if (at === null) return
    all.insertText(' zebra', all.mapping.map(at))
    const out = ch.serialize(state.apply(state.tr.insertText(' zebra', at)).doc)
    edits++
    const i = out.indexOf(' zebra')
    if (i < 0 || out.slice(0, i) + out.slice(i + 6) !== src) failures.push(`${file}: edit near "${node.textContent.slice(0, 50)}" disturbed other text`)
  })
  if (meaning(parseChapter(ch.serialize(all.doc)).doc) !== meaning(all.doc)) failures.push(`${file}: edited everywhere, reads back differently`)
}

// Things a person can type that markdown would otherwise misread.
const para = 'Alpha beta gamma delta.\n\n- one\n- two\n'
const check = (name, src, edit, expected) => {
  const ch = parseChapter(src)
  const state = EditorState.create({ doc: ch.doc })
  const next = state.apply(edit(state)).doc
  const out = ch.serialize(next)
  if (expected !== undefined && out !== expected) failures.push(`${name}: got ${JSON.stringify(out)}`)
  if (meaning(parseChapter(out).doc) !== meaning(next)) failures.push(`${name}: reads back differently as ${JSON.stringify(out)}`)
}
const type = (text, at = 6) => s => s.tr.insertText(text, at)
check('asterisks', para, type(' 2*3*4'))
check('asterisk pair', para, type(' *not italic* '))
check('dollars', para, type(' costs $5 and $6 '))
check('concentration brackets', para, type(' [ATP]'), 'Alpha [ATP] beta gamma delta.\n\n- one\n- two\n')
check('underscores', para, type(' _x_ '))
check('html-like', para, type(' <b>x</b> '))
check('number at line start', para, type('1. ', 1))
check('hash at line start', para, type('# ', 1))
check('dash at line start', para, type('- ', 1))
check('pipe in table', '| a b | c |\n|---|---|\n| d e | f |\n', s => { let p; s.doc.descendants((n, q) => { if (n.isText && n.text === 'd e') p = q }); return s.tr.insertText('|x|', p + 1) })
check('split paragraph', para, s => s.tr.split(12), 'Alpha beta\n\ngamma delta.\n\n- one\n- two\n')
check('delete paragraph', 'A\n\nB\n\nC\n', s => s.tr.delete(3, 6), 'A\n\nC\n')
check('bold including a trailing space', para, s => s.tr.addMark(1, 7, schema.mark('strong')), '**Alpha** beta gamma delta.\n\n- one\n- two\n')
check('new list item', para, s => { let p; s.doc.descendants((n, q) => { if (n.isText && n.text === 'one') p = q }); return s.tr.split(p + 3, 2) }, para)
check('new equation', para, s => s.tr.insert(6, schema.nodes.math_inline.create({ tex: 'K_m' })), 'Alpha$K_m$ beta gamma delta.\n\n- one\n- two\n')
check('replace block from markdown', para, s => s.tr.replaceWith(0, s.doc.firstChild.nodeSize, parseFragment('| a |\n|---|\n| b |')), '| a |\n|---|\n| b |\n\n- one\n- two\n')

assert.deepEqual(merge3('a\n\nB\n\nc', 'a\n\nb\n\nc', 'a\n\nb\n\nC'), { text: 'a\n\nB\n\nC', conflicts: 0 })
assert.equal(merge3('X', 'b', 'Y').conflicts, 1)
assert.equal(merge3('X', 'b', 'Y', 'theirs').text, 'Y')

console.log(`${files.length} files opened and saved, ${edits} single edits checked, ${failures.length} failures`)
failures.slice(0, 30).forEach(f => console.log('  ' + f))
process.exit(failures.length ? 1 : 0)
