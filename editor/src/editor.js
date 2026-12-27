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
import { browserAdaptor } from 'mathjax-full/js/adaptors/browserAdaptor.js'
import DOMPurify from 'dompurify'
import { schema, parseFragment } from './markdown.js'
import { buildFigure, buildImage, nextLabel, parseFigure, parseImage } from './figure.js'
import { keep, prepare, showImage } from './images.js'
import { form } from './dialog.js'
import { drawMath, explain, startMath } from './math.js'

const { nodes: N, marks: M } = schema

let chapterPath = () => '' // set by createEditor

document.head.append(startMath(browserAdaptor()))

function renderMath(el, tex, display) {
  const { node, error } = drawMath(tex, display)
  el.classList.toggle('math-error', !!error || !tex.trim())
  el.title = error ? explain(error) : ''
  if (error || !tex.trim()) el.textContent = tex.trim() || 'empty equation'
  else el.replaceChildren(node)
  return error
}

/** Equations in a chapter that students would see as an error. */
export function brokenMath(doc) {
  const out = []
  doc.descendants(n => { if (n.type === N.math_inline || n.type === N.math_block) { const { error } = drawMath(n.attrs.tex, n.type === N.math_block); if (error) out.push(explain(error)) } })
  return out
}

// ─── Dialogs that edit one node ──────────────────────────────────────────────

async function editMath(view, pos, node) {
  const isNew = !node
  const preview = document.createElement('div')
  preview.className = 'math-preview'
  const warning = document.createElement('p')
  warning.className = 'error'
  warning.setAttribute('role', 'status')
  const block = node?.type === N.math_block
  const draw = tex => { const error = renderMath(preview, tex, block); warning.textContent = error ? explain(error) : '' }
  const result = await form({
    title: isNew ? 'Insert equation' : 'Edit equation',
    fields: [
      { name: 'tex', label: 'LaTeX', type: 'textarea', value: node?.attrs.tex ?? '', mono: true, onInput: draw },
      preview, warning,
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

// ─── Figures ─────────────────────────────────────────────────────────────────

/** The part of the figure form that takes an image: choose, paste, drop, or copy from a link. */
function imagePicker(src, first) {
  const box = document.createElement('div')
  box.className = 'picker'
  const img = document.createElement('img')
  img.alt = ''
  const note = document.createElement('p')
  note.setAttribute('role', 'status')
  const file = document.createElement('input')
  Object.assign(file, { type: 'file', accept: 'image/*' })
  const choose = document.createElement('label')
  choose.className = 'choose'
  choose.append(src ? 'Replace image' : 'Choose image', file)
  const link = document.createElement('input')
  Object.assign(link, { type: 'url', placeholder: 'or paste an image or its web address here' })
  link.setAttribute('aria-label', 'Image web address')
  box.append(img, note, choose, link)
  const picked = { busy: false, image: null }
  let turn = 0
  const take = async input => {
    const mine = ++turn
    picked.busy = true
    note.className = ''
    note.textContent = 'Preparing the image'
    try {
      const image = await prepare(input, chapterPath())
      if (mine !== turn) return
      picked.image = image
      img.src = URL.createObjectURL(image.blob)
      note.textContent = `${image.path.split('/').pop()}, ${image.blob.size < 1e6 ? `${Math.ceil(image.blob.size / 1000)} KB` : `${(image.blob.size / 1e6).toFixed(1)} MB`}`
    } catch (e) {
      if (mine !== turn) return
      note.className = 'error'
      note.textContent = e.message
    }
    picked.busy = false
  }
  file.addEventListener('change', () => file.files[0] && take(file.files[0]))
  link.addEventListener('input', () => { if (/^https:\/\/\S+\.\S+\/\S+$/.test(link.value.trim())) take(link.value.trim()) })
  box.addEventListener('paste', e => { const f = imageIn(e.clipboardData); if (f) { e.preventDefault(); take(f) } })
  box.addEventListener('dragover', e => e.preventDefault())
  box.addEventListener('drop', e => { e.preventDefault(); const f = imageIn(e.dataTransfer); if (f) take(f) })
  if (src) showImage(img, src)
  if (first) take(first)
  return { box, picked }
}

const imageIn = data => [...(data?.files ?? [])].find(f => f.type.startsWith('image/'))

const SIZES = [['', 'Full size, up to the page width'], ['560', 'Large'], ['380', 'Medium'], ['240', 'Small']]

async function figureForm({ title, fig, file, actions, plain }) {
  const { box, picked } = imagePicker(fig.src, file)
  const sizes = SIZES.some(([v]) => v === fig.width) ? SIZES : [...SIZES, [fig.width, `${fig.width} pixels wide`]]
  const r = await form({
    title,
    fields: [
      box,
      ...(plain ? [] : [
        { name: 'label', label: 'Figure number', value: fig.label, prose: true },
        { name: 'caption', label: 'Caption', type: 'textarea', value: fig.caption, prose: true, hint: 'You can use *italics*, <sub>2</sub> and [link text](https://address). Equations do not work here. If the image is not yours, credit the author, license and source.' },
      ]),
      { name: 'alt', label: 'Description for students who cannot see it', value: fig.alt, prose: true },
      ...(plain ? [] : [
        { name: 'place', label: 'Position', value: fig.place, options: [['', 'Centered'], ['fig-left', 'Left, with text beside it'], ['fig-right', 'Right, with text beside it']] },
        { name: 'width', label: 'Size', value: fig.width, options: sizes },
      ]),
    ],
    actions,
    validate: action => (action === 'delete' ? null : picked.busy ? 'The image is still being prepared. Try again in a moment.' : !picked.image && !fig.src ? 'Choose an image first.' : null),
  })
  if (r && r.action !== 'delete' && picked.image) await keep(picked.image)
  return r && { action: r.action, fig: { ...fig, ...r.values, src: picked.image?.path ?? fig.src } }
}

async function insertFigure(view, file) {
  const sources = []
  view.state.doc.descendants(n => { if (n.type === N.raw_block) sources.push(n.attrs.src) })
  const r = await figureForm({
    title: 'Insert figure', file,
    fig: { src: '', alt: '', label: nextLabel(chapterPath(), sources), caption: '', place: '', width: '' },
    actions: [{ id: 'ok', label: 'Insert', primary: true }],
  })
  view.focus()
  if (!r) return
  const { state } = view
  const { $from } = state.selection
  const figure = N.raw_block.create({ src: buildFigure(r.fig) })
  // A figure goes after the paragraph, list or table the cursor is in, or takes an empty line.
  const index = Math.min($from.index(0), state.doc.childCount - 1)
  let pos = 0
  for (let i = 0; i < index; i++) pos += state.doc.child(i).nodeSize
  const here = state.doc.child(index)
  const empty = here.type === N.paragraph && !here.childCount
  const end = pos + here.nodeSize
  const tr = empty ? state.tr.replaceWith(pos, end, figure) : state.tr.insert(end, figure)
  const at = empty ? pos : end
  // Leave somewhere to go on typing when the figure is the last thing in the chapter.
  if (at + figure.nodeSize === tr.doc.content.size) tr.insert(tr.doc.content.size, N.paragraph.create())
  view.dispatch(tr.setSelection(NodeSelection.create(tr.doc, at)).scrollIntoView())
}

async function editFigure(view, pos, node) {
  const { src } = node.attrs
  const fig = node.isInline ? parseImage(src) : parseFigure(src)
  if (!fig) return editSource(view, pos, node, src)
  const $pos = view.state.doc.resolve(pos)
  const r = await figureForm({
    title: node.isInline ? 'Edit image' : 'Edit figure', fig, plain: node.isInline,
    actions: [
      { id: 'ok', label: 'Save', primary: true },
      ...(node.isInline ? [] : [...($pos.nodeBefore ? [{ id: 'up', label: 'Move up' }] : []), ...($pos.parent.childCount > $pos.index() + 1 ? [{ id: 'down', label: 'Move down' }] : [])]),
      { id: 'delete', label: 'Delete', danger: true },
    ],
  })
  view.focus()
  if (!r) return
  const { tr } = view.state
  if (r.action === 'delete') return view.dispatch(tr.delete(pos, pos + node.nodeSize))
  const next = node.isInline ? buildImage(r.fig) : buildFigure(r.fig)
  const changed = next === (node.isInline ? buildImage(fig) : buildFigure(fig)) ? node : node.type.create({ src: next }, null, node.marks)
  if (r.action === 'up' || r.action === 'down') {
    const target = r.action === 'up' ? pos - $pos.nodeBefore.nodeSize : pos + view.state.doc.nodeAt(pos + node.nodeSize).nodeSize
    tr.delete(pos, pos + node.nodeSize).insert(target, changed)
    return view.dispatch(tr.setSelection(NodeSelection.create(tr.doc, target)).scrollIntoView())
  }
  if (changed !== node) view.dispatch(tr.replaceWith(pos, pos + node.nodeSize, changed))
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
  const draw = n => renderMath(dom, n.attrs.tex, node.type === N.math_block)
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
  const image = parseImage(src)
  if (image) {
    dom.className = 'raw raw-image'
    const img = document.createElement('img')
    showImage(img, image.src)
    img.alt = image.alt
    dom.append(img)
  } else if (tag === 'div' && /^\s*<(figure|img|table|div|p)\b/i.test(src)) {
    const html = DOMPurify.sanitize(src, { FORBID_TAGS: ['style', 'form', 'input'], FORBID_ATTR: ['style', 'id'] })
    dom.innerHTML = html
    // DOMPurify output is inserted once; only image addresses are changed afterwards.
    dom.querySelectorAll('img').forEach(i => showImage(i, i.getAttribute('src') ?? ''))
    const fig = dom.querySelector('figure')
    dom.className = `raw raw-html ${['fig-left', 'fig-right'].find(c => fig?.classList.contains(c)) ?? ''}`
  } else {
    dom.className = 'raw raw-source'
    dom.textContent = src
  }
  dom.title = 'Click to edit'
  dom.addEventListener('click', e => {
    e.preventDefault()
    editFigure(view, getPos(), view.state.doc.nodeAt(getPos()))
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
        // A copied picture or screenshot. Word and Docs also attach a picture of copied text,
        // which is told apart by the text that comes with it.
        const image = imageIn(event.clipboardData)
        if (image && !event.clipboardData.getData('text/plain').trim()) { insertFigure(view, image); return true }
        if (!inCell(view.state)) return false
        const text = event.clipboardData?.getData('text/plain').replace(/\s+/g, ' ').trim()
        if (text) view.dispatch(view.state.tr.insertText(text).scrollIntoView())
        return true
      },
      handleDrop(view, event) {
        const image = imageIn(event.dataTransfer)
        if (!image) return false
        const at = view.posAtCoords({ left: event.clientX, top: event.clientY })
        if (at) view.dispatch(view.state.tr.setSelection(TextSelection.near(view.state.doc.resolve(at.pos))))
        insertFigure(view, image)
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

export function createEditor(mount, onUpdate, getPath) {
  chapterPath = getPath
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
  figure: { run: (_s, _d, v) => insertFigure(v), enabled: () => true },
  rule: { run: (s, d) => { if (inCell(s)) return false; d?.(s.tr.replaceSelectionWith(N.horizontal_rule.create()).scrollIntoView()); return true } },
}

export const setBlock = (view, level) => (level ? setBlockType(N.heading, { level }) : setBlockType(N.paragraph))(view.state, view.dispatch)
export const blockLevel = state => {
  const { parent } = state.selection.$from
  return state.selection instanceof NodeSelection || !(parent.type === N.heading || parent.type === N.paragraph) ? null : parent.attrs.level ?? 0
}
