// The writing surface: ProseMirror with views for equations, figures and tables.
import { EditorState, NodeSelection, Plugin, TextSelection } from 'prosemirror-state'
import { EditorView } from 'prosemirror-view'
import { baseKeymap, chainCommands, exitCode, lift, setBlockType, toggleMark, wrapIn } from 'prosemirror-commands'
import { keymap } from 'prosemirror-keymap'
import { history, redo, undo } from 'prosemirror-history'
import { InputRule, inputRules, textblockTypeInputRule, wrappingInputRule } from 'prosemirror-inputrules'
import { liftListItem, sinkListItem, splitListItem, wrapInList } from 'prosemirror-schema-list'
import { gapCursor } from 'prosemirror-gapcursor'
import { dropCursor } from 'prosemirror-dropcursor'
import { Fragment, Slice } from 'prosemirror-model'
import katex from 'katex'
import DOMPurify from 'dompurify'
import { schema, parseFragment } from './markdown.js'
import { config } from './github.js'
import { form } from './dialog.js'

const { nodes: N, marks: M } = schema

const imageUrl = src => (/^https?:/.test(src) ? src : `https://raw.githubusercontent.com/${config.repo}/${config.branch}/${src}`)

export function renderMath(el, tex, displayMode) {
  try {
    katex.render(tex, el, { displayMode, output: 'html', strict: false })
    el.classList.remove('math-error')
    return true
  } catch (e) {
    el.textContent = tex || 'empty equation'
    el.title = e.message
    el.classList.add('math-error')
    return false
  }
}

// ─── Dialogs that edit one node ──────────────────────────────────────────────

async function editMath(view, pos, node) {
  const isNew = !node
  const preview = document.createElement('div')
  preview.className = 'math-preview'
  const result = await form({
    title: isNew ? 'Insert equation' : 'Edit equation',
    fields: [
      { name: 'tex', label: 'LaTeX', type: 'textarea', value: node?.attrs.tex ?? '', mono: true, onInput: v => renderMath(preview, v, true) },
      preview,
      ...(isNew ? [{ name: 'display', label: 'Center it on its own line', type: 'checkbox' }] : []),
    ],
    actions: [{ id: 'ok', label: isNew ? 'Insert' : 'Save', primary: true }, ...(isNew ? [] : [{ id: 'delete', label: 'Delete', danger: true }])],
  })
  view.focus()
  if (!result) return
  const tex = result.values.tex.trim()
  const { tr } = view.state
  if (result.action === 'delete' || (!isNew && !tex)) return view.dispatch(tr.delete(pos, pos + node.nodeSize))
  if (!tex) return
  if (!isNew) {
    if (tex !== node.attrs.tex.trim()) view.dispatch(tr.setNodeMarkup(pos, null, { ...node.attrs, tex, raw: null }, node.marks))
    return
  }
  const math = N.math_inline.create({ tex, display: result.values.display }, null, result.values.display ? null : view.state.storedMarks ?? view.state.selection.$from.marks())
  view.dispatch(tr.replaceSelectionWith(result.values.display ? N.paragraph.create(null, math) : math, false).scrollIntoView())
}

async function editSource(view, pos, node, source) {
  const result = await form({
    title: node.type === N.raw_block && /^\s*<figure/.test(source) ? 'Edit figure' : 'Edit as Markdown',
    fields: [{ name: 'src', label: 'Markdown source', type: 'textarea', value: source, mono: true, tall: true }],
    actions: [{ id: 'ok', label: 'Save', primary: true }, { id: 'delete', label: 'Delete', danger: true }],
  })
  view.focus()
  if (!result) return
  const { tr } = view.state
  const src = result.values.src
  if (result.action === 'delete' || !src.trim()) return view.dispatch(tr.delete(pos, pos + node.nodeSize))
  if (src === source) return
  let content = parseFragment(src)
  if (node.isInline) content = content.childCount === 1 && content.firstChild.isTextblock ? content.firstChild.content : Fragment.from(N.raw_inline.create({ src }))
  view.dispatch(tr.replaceWith(pos, pos + node.nodeSize, content))
}

export function editCurrentBlock(view, sourceOf) {
  const { selection, doc } = view.state
  const index = Math.min(selection.$from.index(0), doc.childCount - 1)
  let pos = 0
  for (let i = 0; i < index; i++) pos += doc.child(i).nodeSize
  const node = doc.child(index)
  return editSource(view, pos, node, sourceOf(node))
}

async function editLink(state, dispatch, view) {
  if (toggleMark(M.link)(state) && state.doc.rangeHasMark(state.selection.from, state.selection.to, M.link)) {
    return toggleMark(M.link)(state, dispatch)
  }
  if (state.selection.empty) {
    await form({ title: 'Add a link', text: 'Select the words you want to link first.', actions: [{ id: 'ok', label: 'OK', primary: true }] })
    return view.focus()
  }
  const result = await form({ title: 'Add a link', fields: [{ name: 'href', label: 'Web address', type: 'url', value: 'https://' }], actions: [{ id: 'ok', label: 'Add link', primary: true }] })
  view.focus()
  if (result?.values.href.trim()) toggleMark(M.link, { href: encodeURI(decodeURI(result.values.href.trim())).replace(/[()]/g, c => (c === '(' ? '%28' : '%29')) })(view.state, view.dispatch)
}

// ─── Node views ──────────────────────────────────────────────────────────────

const mathView = (tag, isDisplay) => (node, view, getPos) => {
  const dom = document.createElement(tag)
  const display = isDisplay(node)
  dom.className = display ? 'math math-display' : 'math'
  const draw = n => renderMath(dom, n.attrs.tex, display)
  draw(node)
  dom.addEventListener('click', () => editMath(view, getPos(), view.state.doc.nodeAt(getPos())))
  return {
    dom,
    update(n) {
      if (n.type !== node.type || isDisplay(n) !== display) return false
      if (n.attrs.tex !== node.attrs.tex) draw(n)
      node = n
      return true
    },
    ignoreMutation: () => true,
  }
}

const rawView = tag => (node, view, getPos) => {
  const dom = document.createElement(tag)
  const { src } = node.attrs
  const image = /^!\[([^\]]*)\]\((\S+?)(?:\s+"[^"]*")?\)$/.exec(src)
  if (image) {
    dom.className = 'raw raw-image'
    const img = document.createElement('img')
    img.src = imageUrl(image[2])
    img.alt = image[1]
    dom.append(img)
  } else if (tag === 'div' && /^\s*<(figure|img|table|div|p)\b/i.test(src)) {
    const html = DOMPurify.sanitize(src, { FORBID_TAGS: ['style', 'form', 'input'], FORBID_ATTR: ['style', 'id'] })
    dom.innerHTML = html
    // DOMPurify output is inserted once; only image addresses are changed afterwards.
    dom.querySelectorAll('img').forEach(i => { i.src = imageUrl(i.getAttribute('src') ?? '') })
    const fig = dom.querySelector('figure')
    dom.className = `raw raw-html ${['fig-left', 'fig-right'].find(c => fig?.classList.contains(c)) ?? ''}`
  } else {
    dom.className = 'raw raw-source'
    dom.textContent = src
  }
  dom.title = 'Click to edit'
  dom.addEventListener('click', e => {
    e.preventDefault()
    editSource(view, getPos(), view.state.doc.nodeAt(getPos()), src)
  })
  return { dom, ignoreMutation: () => true }
}

// ─── Behaviour ───────────────────────────────────────────────────────────────

const cellAround = $pos => {
  for (let d = $pos.depth; d > 0; d--) if ($pos.node(d).type.name.startsWith('table_') && $pos.node(d).isTextblock) return d
  return 0
}
const inCell = state => cellAround(state.selection.$from) > 0

/** Move between table cells. Enter must never split a cell, which would break the table. */
const moveCell = step => (state, dispatch) => {
  const { $from } = state.selection
  const d = cellAround($from)
  if (!d) return false
  const cells = []
  const tableStart = $from.start(d - 2)
  const columns = $from.node(d - 1).childCount
  $from.node(d - 2).descendants((n, p) => { if (n.isTextblock) { cells.push(tableStart + p + 1); return false } return true })
  const target = cells[cells.indexOf($from.start(d)) + step(columns)]
  if (target !== undefined && dispatch) {
    const size = state.doc.resolve(target).parent.content.size
    dispatch(state.tr.setSelection(TextSelection.create(state.doc, target, target + size)).scrollIntoView())
  }
  return true
}

const hardBreak = (state, dispatch) => {
  if (state.selection.$from.parent.type !== N.paragraph) return false
  dispatch?.(state.tr.replaceSelectionWith(N.hard_break.create()).scrollIntoView())
  return true
}

const keys = {
  'Mod-z': undo, 'Mod-y': redo, 'Shift-Mod-z': redo,
  'Mod-b': toggleMark(M.strong), 'Mod-i': toggleMark(M.em), 'Mod-k': (s, d, v) => { editLink(s, d, v); return true },
  'Mod-m': (_s, _d, v) => { editMath(v); return true },
  Enter: chainCommands(moveCell(c => c), splitListItem(N.list_item)),
  'Shift-Enter': chainCommands(moveCell(c => -c), exitCode, hardBreak),
  Tab: chainCommands(moveCell(() => 1), sinkListItem(N.list_item)),
  'Shift-Tab': chainCommands(moveCell(() => -1), liftListItem(N.list_item)),
}

const rules = inputRules({
  rules: [
    textblockTypeInputRule(/^(#{1,4})\s$/, N.heading, m => ({ level: m[1].length })),
    wrappingInputRule(/^\s*([-+*])\s$/, N.bullet_list),
    wrappingInputRule(/^(\d+)\.\s$/, N.ordered_list, m => ({ order: +m[1] }), (m, n) => n.childCount + n.attrs.order === +m[1]),
    wrappingInputRule(/^\s*>\s$/, N.blockquote),
    // $K_m$ becomes an equation when the closing dollar is typed. "$5 and $6" does not.
    new InputRule(/(?:^|[^$\\])(\$([^$\s](?:[^$]*[^$\s\\])?)\$)$/, (state, m, start, end) => {
      const from = start + m[0].length - m[1].length
      return state.tr.replaceWith(from, end, N.math_inline.create({ tex: m[2] }, null, state.doc.resolve(from).marks()))
    }),
  ],
})

const plugins = onUpdate => [
  rules, keymap(keys), keymap(baseKeymap), history(), dropCursor(), gapCursor(),
  new Plugin({
    props: {
      // Pasting blocks into a table cell would break the table, so only the words go in.
      handlePaste(view, event) {
        if (!inCell(view.state)) return false
        const text = event.clipboardData?.getData('text/plain').replace(/\s+/g, ' ').trim()
        if (text) view.dispatch(view.state.tr.insertText(text).scrollIntoView())
        return true
      },
      // Bold on a whole pasted heading is the source app's styling, not the author's.
      transformPasted: slice => new Slice(plainHeadings(slice.content), slice.openStart, slice.openEnd),
    },
    view: () => ({ update: (view, prev) => onUpdate(view, !prev.doc.eq(view.state.doc)) }),
  }),
]

const plainHeadings = fragment => {
  const out = []
  fragment.forEach(n => out.push(n.type === N.heading ? n.copy(Fragment.from(n.content.content.map(c => c.mark(M.strong.removeFromSet(c.marks))))) : n.isText || !n.childCount ? n : n.copy(plainHeadings(n.content))))
  return Fragment.from(out)
}

export function createEditor(mount, onUpdate) {
  const state = doc => EditorState.create({ doc, plugins: plugins(onUpdate) })
  const view = new EditorView(mount, {
    state: state(N.doc.createAndFill()),
    attributes: { spellcheck: 'true', autocapitalize: 'sentences', 'aria-label': 'Chapter text', role: 'textbox', 'aria-multiline': 'true' },
    nodeViews: {
      math_inline: mathView('span', n => n.attrs.display),
      math_block: mathView('div', () => true),
      raw_block: rawView('div'),
      raw_inline: rawView('span'),
    },
  })
  return { view, load: doc => { view.updateState(state(doc)); onUpdate(view, false) } }
}

// ─── Toolbar ─────────────────────────────────────────────────────────────────

const inAncestor = (state, type) => {
  const { $from } = state.selection
  for (let d = $from.depth; d > 0; d--) if ($from.node(d).type === type) return true
  return false
}
const toggleList = type => (state, dispatch) => (inAncestor(state, type) ? liftListItem(N.list_item) : wrapInList(type))(state, dispatch)
const markActive = type => state => (state.selection.empty ? !!type.isInSet(state.storedMarks ?? state.selection.$from.marks()) : state.doc.rangeHasMark(state.selection.from, state.selection.to, type))

export const commands = {
  undo: { run: undo },
  redo: { run: redo },
  bold: { run: toggleMark(M.strong), active: markActive(M.strong) },
  italic: { run: toggleMark(M.em), active: markActive(M.em) },
  link: { run: editLink, active: markActive(M.link), enabled: () => true },
  bullets: { run: toggleList(N.bullet_list), active: s => inAncestor(s, N.bullet_list) },
  numbers: { run: toggleList(N.ordered_list), active: s => inAncestor(s, N.ordered_list) },
  quote: { run: (s, d) => (inAncestor(s, N.blockquote) ? lift : wrapIn(N.blockquote))(s, d), active: s => inAncestor(s, N.blockquote) },
  math: { run: (_s, _d, v) => editMath(v), enabled: () => true },
  rule: { run: (s, d) => { if (inCell(s)) return false; d?.(s.tr.replaceSelectionWith(N.horizontal_rule.create()).scrollIntoView()); return true } },
}

export const setBlock = (view, level) => (level ? setBlockType(N.heading, { level }) : setBlockType(N.paragraph))(view.state, view.dispatch)
export const blockLevel = state => {
  const { parent } = state.selection.$from
  return state.selection instanceof NodeSelection || !(parent.type === N.heading || parent.type === N.paragraph) ? null : parent.attrs.level ?? 0
}
