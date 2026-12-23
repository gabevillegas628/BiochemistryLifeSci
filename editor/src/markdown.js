// Markdown <-> editor document.
//
// The rule this file exists to keep: text the author did not touch is saved byte for byte.
// Every top-level block remembers the exact source it was parsed from, and an untouched
// block is written back from that source, never re-rendered. A block that was edited has
// only its edit spliced into the original source, and the result is parsed again to check
// that it still says what the editor shows.
import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkMath from 'remark-math'
import remarkGfm from 'remark-gfm'
import { Schema, Fragment } from 'prosemirror-model'
import { MarkdownSerializer } from 'prosemirror-markdown'
import { diff3Merge } from 'node-diff3'

// Same parser and plugins as Pulse's textbook renderer, so both agree on what is what.
const parser = unified().use(remarkParse).use(remarkMath).use(remarkGfm)

const cellAttrs = { align: { default: null } }
const cellDOM = tag => n => [tag, n.attrs.align ? { style: `text-align:${n.attrs.align}` } : {}, 0]

export const schema = new Schema({
  nodes: {
    doc: { content: 'block+' },
    paragraph: { group: 'block', content: 'inline*', parseDOM: [{ tag: 'p' }], toDOM: () => ['p', 0] },
    heading: {
      group: 'block', content: 'inline*', defining: true, attrs: { level: { default: 2 } },
      parseDOM: [1, 2, 3, 4, 5, 6].map(level => ({ tag: `h${level}`, attrs: { level } })),
      toDOM: n => [`h${n.attrs.level}`, 0],
    },
    blockquote: { group: 'block', content: 'block+', defining: true, parseDOM: [{ tag: 'blockquote' }], toDOM: () => ['blockquote', 0] },
    bullet_list: {
      group: 'block', content: 'list_item+', attrs: { loose: { default: false } },
      parseDOM: [{ tag: 'ul' }], toDOM: () => ['ul', 0],
    },
    ordered_list: {
      group: 'block', content: 'list_item+', attrs: { order: { default: 1 }, loose: { default: false } },
      parseDOM: [{ tag: 'ol', getAttrs: d => ({ order: d.hasAttribute('start') ? +d.getAttribute('start') : 1 }) }],
      toDOM: n => ['ol', n.attrs.order === 1 ? {} : { start: n.attrs.order }, 0],
    },
    list_item: { content: 'paragraph block*', defining: true, parseDOM: [{ tag: 'li' }], toDOM: () => ['li', 0] },
    horizontal_rule: { group: 'block', parseDOM: [{ tag: 'hr' }], toDOM: () => ['hr'] },
    table: { group: 'block', content: 'table_row+', isolating: true, parseDOM: [{ tag: 'table' }], toDOM: () => ['table', ['tbody', 0]] },
    table_row: { content: '(table_header | table_cell)+', parseDOM: [{ tag: 'tr' }], toDOM: () => ['tr', 0] },
    table_header: { content: 'inline*', isolating: true, attrs: cellAttrs, parseDOM: [{ tag: 'th' }], toDOM: cellDOM('th') },
    table_cell: { content: 'inline*', isolating: true, attrs: cellAttrs, parseDOM: [{ tag: 'td' }], toDOM: cellDOM('td') },
    math_block: { group: 'block', atom: true, attrs: { tex: {}, raw: { default: null } }, toDOM: n => ['div', { 'data-math-block': n.attrs.tex }], parseDOM: [{ tag: 'div[data-math-block]', getAttrs: d => ({ tex: d.getAttribute('data-math-block') }) }] },
    // Figures, and anything else this editor does not model: kept as source, shown rendered.
    raw_block: { group: 'block', atom: true, attrs: { src: {} }, toDOM: n => ['div', { 'data-raw': n.attrs.src }], parseDOM: [{ tag: 'div[data-raw]', getAttrs: d => ({ src: d.getAttribute('data-raw') }) }] },

    text: { group: 'inline' },
    soft_break: { group: 'inline', inline: true, selectable: false, toDOM: () => ['span', { class: 'soft-break' }, ' '], parseDOM: [{ tag: 'span.soft-break' }], leafText: () => ' ' },
    hard_break: { group: 'inline', inline: true, selectable: false, attrs: { raw: { default: '\\\n' } }, parseDOM: [{ tag: 'br' }], toDOM: () => ['br'], leafText: () => '\n' },
    math_inline: { group: 'inline', inline: true, atom: true, attrs: { tex: {}, display: { default: false }, raw: { default: null } }, toDOM: n => ['span', { 'data-math': n.attrs.tex, 'data-display': String(n.attrs.display) }], parseDOM: [{ tag: 'span[data-math]', getAttrs: d => ({ tex: d.getAttribute('data-math'), display: d.dataset.display === 'true' }) }] },
    raw_inline: { group: 'inline', inline: true, atom: true, attrs: { src: {} }, toDOM: n => ['span', { 'data-raw-inline': n.attrs.src }], parseDOM: [{ tag: 'span[data-raw-inline]', getAttrs: d => ({ src: d.getAttribute('data-raw-inline') }) }] },
  },
  marks: {
    link: { attrs: { href: {}, title: { default: null } }, inclusive: false, parseDOM: [{ tag: 'a[href]', getAttrs: d => ({ href: d.getAttribute('href'), title: d.getAttribute('title') }) }], toDOM: m => ['a', { href: m.attrs.href, title: m.attrs.title }, 0] },
    // Google Docs wraps pasted text in <b style="font-weight:normal">, which is not bold.
    strong: { parseDOM: [{ tag: 'strong' }, { tag: 'b', getAttrs: d => !/^(normal|400)$/.test(d.style.fontWeight) && null }, { style: 'font-weight', getAttrs: v => /^(bold(er)?|[6-9]\d\d)$/.test(v) && null }], toDOM: () => ['strong', 0] },
    em: { parseDOM: [{ tag: 'em' }, { tag: 'i' }, { style: 'font-style=italic' }], toDOM: () => ['em', 0] },
    strike: { parseDOM: [{ tag: 's' }, { tag: 'del' }], toDOM: () => ['s', 0] },
    code: { parseDOM: [{ tag: 'code' }], toDOM: () => ['code', 0] },
  },
})
const N = schema.nodes

// ─── Markdown to document ────────────────────────────────────────────────────

const slice = (n, src) => src.slice(n.position.start.offset, n.position.end.offset)

function inline(nodes, src, marks = []) {
  const out = []
  const leaf = (type, attrs) => out.push(type.create(attrs, null, marks))
  for (const n of nodes) {
    const nest = (name, attrs) => out.push(...inline(n.children, src, schema.mark(name, attrs).addToSet(marks)))
    if (n.type === 'text') {
      n.value.split('\n').forEach((t, i) => {
        if (i) leaf(N.soft_break)
        if (t) out.push(schema.text(t, marks))
      })
    } else if (n.type === 'strong') nest('strong')
    else if (n.type === 'emphasis') nest('em')
    else if (n.type === 'delete') nest('strike')
    else if (n.type === 'inlineCode') out.push(schema.text(n.value, schema.mark('code').addToSet(marks)))
    else if (n.type === 'link' && slice(n, src)[0] === '[') nest('link', { href: n.url, title: n.title ?? null })
    else if (n.type === 'inlineMath') {
      const raw = slice(n, src)
      leaf(N.math_inline, { tex: n.value, display: raw.startsWith('$$'), raw })
    } else if (n.type === 'break') leaf(N.hard_break, { raw: slice(n, src) })
    else leaf(N.raw_inline, { src: slice(n, src) })
  }
  return out
}

function block(n, src) {
  const kids = () => n.children.map(c => block(c, src))
  switch (n.type) {
    case 'paragraph': return N.paragraph.create(null, inline(n.children, src))
    case 'heading': return N.heading.create({ level: n.depth }, inline(n.children, src))
    case 'thematicBreak': return N.horizontal_rule.create()
    case 'blockquote': if (n.children.length) return N.blockquote.create(null, kids()); break
    case 'math': return N.math_block.create({ tex: n.value, raw: slice(n, src) })
    case 'list': {
      if (n.children.some(i => i.checked != null || i.children[0]?.type !== 'paragraph')) break
      const loose = n.spread || n.children.some(i => i.spread)
      const items = n.children.map(i => N.list_item.create(null, i.children.map(c => block(c, src))))
      return n.ordered ? N.ordered_list.create({ order: n.start ?? 1, loose }, items) : N.bullet_list.create({ loose }, items)
    }
    case 'table':
      return N.table.create(null, n.children.map((r, ri) => N.table_row.create(null, r.children.map((c, ci) =>
        (ri ? N.table_cell : N.table_header).create({ align: n.align[ci] ?? null }, inline(c.children, src))))))
  }
  return N.raw_block.create({ src: slice(n, src) })
}

function parseBlocks(src) {
  return parser.parse(src).children.map(n => ({
    node: block(n, src), start: n.position.start.offset, end: n.position.end.offset,
  }))
}

const toDoc = blocks => N.doc.create(null, blocks.length ? blocks.map(b => b.node) : [N.paragraph.create()])

// ─── Document to markdown, for edited blocks only ────────────────────────────

// Escaping is tried lightest first; serializeBlock keeps the first that reads back right.
const ESCAPES = [
  t => t,
  t => t.replace(/[\\`*_$~|<]/g, '\\$&'),
  t => t.replace(/[\\`*_$~|<>[\]#&!]/g, '\\$&').replace(/^(\s*)([-+])(?=\s|$)/, '$1\\$2').replace(/^(\s*\d+)([.)])(?=\s|$)/, '$1\\$2'),
]
let escapeText = ESCAPES[0]

const mathSource = n => {
  if (n.attrs.raw != null) return n.attrs.raw
  if (n.type === N.math_block) return `$$\n${n.attrs.tex}\n$$`
  return n.attrs.display ? `$$${n.attrs.tex}$$` : `$${n.attrs.tex}$`
}

const isBlank = node => /^(paragraph\(\)|list_item\[\])$/.test(meaning(node))

const list = (state, node, first) => {
  // state.renderList would mark every list tight or loose by an option; ours is per list.
  let i = 0
  node.forEach(item => {
    if (isBlank(item)) return
    if (i) state.flushClose(node.attrs.loose ? 2 : 1)
    const delim = first(i++)
    state.wrapBlock(' '.repeat(delim.length), delim, node, () => {
      item.forEach((child, _o, j) => {
        if (j && !node.attrs.loose) state.flushClose(1)
        state.render(child, item, j)
      })
    })
  })
}

const serializer = new MarkdownSerializer({
  paragraph(s, n) { s.renderInline(n); s.closeBlock(n) },
  heading(s, n) { s.write('#'.repeat(n.attrs.level) + ' '); s.renderInline(n, false); s.closeBlock(n) },
  blockquote(s, n) { s.wrapBlock('> ', null, n, () => s.renderContent(n)) },
  bullet_list(s, n) { list(s, n, () => '- ') },
  ordered_list(s, n) { list(s, n, i => `${n.attrs.order + i}. `) },
  list_item(s, n) { s.renderContent(n) },
  horizontal_rule(s, n) { s.write('---'); s.closeBlock(n) },
  math_block(s, n) { s.text(mathSource(n), false); s.closeBlock(n) },
  raw_block(s, n) { s.text(n.attrs.src, false); s.closeBlock(n) },
  table(s, n) {
    n.forEach((row, _, r) => {
      if (r) s.ensureNewLine()
      s.write('|')
      row.forEach(cell => { s.out += ' '; s.renderInline(cell); s.out += ' |' })
      if (!r) {
        s.ensureNewLine()
        s.write('|')
        row.forEach(cell => { s.out += { left: ':---', right: '---:', center: ':---:' }[cell.attrs.align] ?? '---'; s.out += '|' })
      }
    })
    s.closeBlock(n)
  },
  text(s, n) { s.text(n.marks.some(m => m.type.name === 'code') ? n.text : escapeText(n.text), false) },
  soft_break(s) { s.ensureNewLine() },
  hard_break(s, n, parent, i) { if (i < parent.childCount - 1) s.text(n.attrs.raw, false) },
  math_inline(s, n) { s.text(mathSource(n), false) },
  raw_inline(s, n) { s.text(n.attrs.src, false) },
}, {
  strong: { open: '**', close: '**', mixable: true, expelEnclosingWhitespace: true },
  em: { open: '*', close: '*', mixable: true, expelEnclosingWhitespace: true },
  strike: { open: '~~', close: '~~', mixable: true, expelEnclosingWhitespace: true },
  code: { open: '`', close: '`', escape: false },
  link: { open: '[', close: (_s, m) => `](${m.attrs.href}${m.attrs.title ? ` "${m.attrs.title}"` : ''})`, mixable: true },
})

// What a document says, ignoring differences markdown cannot express or that do not show:
// marks on spaces, spaces at the ends of a paragraph, how a line was wrapped, tight or loose.
export function meaning(node) {
  if (node.isTextblock) {
    let out = ''
    node.forEach(c => {
      const marks = c.marks.map(m => m.type.name + (m.attrs.href ?? '')).sort().join(',')
      if (c.isText) for (const ch of c.text) out += /\s/.test(ch) ? ' ' : `${ch}${marks && `{${marks}}`}`
      else if (c.type === N.soft_break) out += ' '
      else out += `<${c.type.name}:${c.attrs.tex ?? c.attrs.src ?? ''}:${c.attrs.display ?? ''}>`
    })
    return `${node.type.name}${node.attrs.level ?? ''}(${out.replace(/ +/g, ' ').trim()})`
  }
  if (node.isAtom) return `${node.type.name}(${(node.attrs.tex ?? node.attrs.src ?? '').trim()})`
  const kids = []
  node.forEach(c => { const m = meaning(c); if (m !== 'paragraph()' && m !== 'list_item[]') kids.push(m) })
  return `${node.type.name}${node.attrs.order ?? ''}[${kids.join('')}]`
}

const render = node => {
  const md = serializer.serialize(N.doc.create(null, node)).replace(/^\n+|\n+$/g, '')
  return node.isTextblock ? md.trim() : md // splitting a paragraph leaves a space at the cut
}
const readsAs = (src, node) => meaning(toDoc(parseBlocks(src))) === meaning(N.doc.create(null, node))

const tokens = s => s.match(/\w+|\s|[^\w\s]/g) ?? []

/** Apply the difference between two strings to a third. Null if the edit does not fit. */
function splice(edited, base, original) {
  if (base === original) return edited
  let out = ''
  for (const part of diff3Merge(tokens(edited), tokens(base), tokens(original), { excludeFalseConflicts: true })) {
    if (part.conflict) return null
    out += part.ok.join('')
  }
  return out
}

function serializeBlock(node, original) {
  let last = ''
  for (const escape of ESCAPES) {
    escapeText = escape
    const plain = render(node)
    const spliced = original && splice(plain, render(original.node), original.src)
    escapeText = ESCAPES[0]
    if (spliced && readsAs(spliced, node)) return spliced
    if (readsAs(plain, node)) return plain
    last = plain
  }
  return last
}

// ─── A chapter ───────────────────────────────────────────────────────────────

export function parseChapter(src) {
  const blocks = parseBlocks(src)
  const doc = toDoc(blocks)
  const origin = new WeakMap() // editor node -> index of the block it came from
  blocks.forEach((b, i) => origin.set(b.node, i))
  const source = i => src.slice(blocks[i].start, blocks[i].end)
  const written = new WeakMap() // edited node -> its markdown, so typing re-renders one block

  function serialize(current) {
    const nodes = []
    current.forEach(n => { if (origin.has(n) || !isBlank(n)) nodes.push(n) })
    if (!nodes.length) return ''

    // Pair each edited block with the original that sat in the same place.
    const at = nodes.map(n => origin.get(n) ?? null)
    const used = new Set(at.filter(i => i !== null))
    for (let i = 0, prev = -1; i < nodes.length; i++) {
      if (at[i] !== null) { prev = at[i]; continue }
      const guess = prev + 1
      if (guess < blocks.length && !used.has(guess) && blocks[guess].node.type === nodes[i].type) {
        at[i] = guess; used.add(guess); prev = guess
      }
    }

    let out = at[0] === 0 ? src.slice(0, blocks[0].start) : ''
    nodes.forEach((n, i) => {
      if (i) {
        const adjacent = at[i] !== null && at[i - 1] !== null && at[i] === at[i - 1] + 1
        out += adjacent ? src.slice(blocks[at[i - 1]].end, blocks[at[i]].start) : '\n\n'
      }
      if (origin.has(n)) { out += source(origin.get(n)); return }
      const o = at[i]
      if (o !== null && blocks[o].node.eq(n)) { out += source(o); return }
      const hit = written.get(n)
      if (hit && hit.o === o) { out += hit.md; return }
      const md = serializeBlock(n, o === null ? null : { node: blocks[o].node, src: source(o) })
      written.set(n, { o, md })
      out += md
    })
    return out + (at.at(-1) === blocks.length - 1 && blocks.length ? src.slice(blocks.at(-1).end) : '\n')
  }

  return {
    doc,
    serialize,
    /** The markdown behind one top-level block, for "Edit as Markdown". */
    sourceOf: n => (origin.has(n) ? source(origin.get(n)) : serializeBlock(n, null)),
  }
}

/** Parse a fragment typed into the "Edit as Markdown" box. */
export const parseFragment = src => Fragment.from(parseBlocks(src).map(b => b.node))

/** Three-way merge by line. Chapters keep one paragraph per line, so this is by paragraph. */
export function merge3(mine, base, theirs, prefer) {
  let conflicts = 0
  const lines = []
  for (const part of diff3Merge(mine.split('\n'), base.split('\n'), theirs.split('\n'), { excludeFalseConflicts: true })) {
    if (part.ok) lines.push(...part.ok)
    else { conflicts++; lines.push(...(prefer === 'theirs' ? part.conflict.b : part.conflict.a)) }
  }
  return { text: lines.join('\n'), conflicts }
}
