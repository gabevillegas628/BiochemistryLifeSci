// Opening, drafting and publishing chapters.
//
// A chapter being edited has four versions: the one on the working branch it started from
// (base), the words on screen (text), the draft last copied to GitHub (synced), and the one
// students see (live). Drafts live on their own branch. Save commits the text to the working
// branch; Publish copies that one chapter from there to the branch Pulse reads. Whenever
// another device or another tool has moved something, the two are merged paragraph by
// paragraph and the author is asked only where both changed the same one.
import { diffLines, diffWordsWithSpace } from 'diff'
import * as gh from './github.js'
import * as store from './store.js'
import { form } from './dialog.js'
import { imagePaths } from './figure.js'
import { forgetSaved, loadLocal, localImage } from './images.js'
import { parseChapter, merge3 } from './markdown.js'
import { blockLevel, brokenMath, commands, createEditor, editCurrentBlock, setBlock } from './editor.js'

const $ = id => document.getElementById(id)
const { config } = gh
const LAST = 'chapter-editor:last'

let chapter = null // { path, baseSha, base, text, synced, draftSha, draftAt, live: { sha, text } | null, md }
let saveTimer, syncTimer
const written = {} // branch:path -> what we just replaced, because GitHub can serve it a little longer

// ─── Status line ─────────────────────────────────────────────────────────────

let problem = ''
function showStatus(busy) {
  const c = chapter
  let s = ''
  if (busy) s = busy
  else if (problem) s = problem
  else if (c && c.text === c.base) s = !canPublish(c) ? `Saved to ${config.branch}` : c.live?.text === c.base ? 'Published' : `Saved to ${config.branch}, not published`
  else if (c && gh.token.get()) s = c.synced === c.text ? 'Draft backed up to GitHub' : 'Draft saved here, backing up soon'
  else if (c) s = 'Draft saved on this device only'
  $('status').textContent = s
  $('status').classList.toggle('problem', !busy && !!problem)
  $('save').disabled = !c || c.text === c.base
  $('publish').disabled = !c || c.text !== c.base || c.live?.text === c.base || !canPublish(c)
}

// Pulse lists every .md file at the top of the live branch as a chapter, so working notes and
// reports must not be publishable by accident.
const canPublish = c => !!c.live || /^(\d|answer-key-)/.test(c.path)

async function guard(work, busy) {
  if (busy) showStatus(busy)
  try {
    const r = await work()
    problem = ''
    showStatus()
    return r
  } catch (e) {
    problem = e.status === 0 ? 'Offline. Your draft is safe on this device.' : e.message
    showStatus()
    if (!(e instanceof gh.GitHubError)) console.error(e)
    else if (e.status === 401) connect(e.message)
    return undefined
  }
}

// One GitHub conversation at a time, so an autosync cannot interleave with a publish.
let queue = Promise.resolve()
const exclusive = fn => (queue = queue.then(fn, fn))

// ─── Drafts ──────────────────────────────────────────────────────────────────

const draftPath = path => `drafts/${path}.json`
const hasDraft = c => c.text !== c.base

async function keepLocal(c = chapter) {
  const { path, baseSha, base, text, synced, draftSha, draftAt, live } = c
  if (hasDraft(c) || draftSha) await store.save(path, { baseSha, base, text, synced, draftSha, draftAt, live })
  else await store.drop(path)
}

/** Bring the text on screen into `chapter`, and onto this device. */
async function capture() {
  clearTimeout(saveTimer)
  saveTimer = null
  if (!chapter) return
  const text = chapter.md.serialize(editor.view.state.doc)
  if (text === chapter.text) return
  chapter.text = text
  await keepLocal()
  showStatus()
  clearTimeout(syncTimer)
  syncTimer = setTimeout(sync, 15000)
}

async function resolveMerge(mine, base, theirs, what) {
  const m = merge3(mine, base, theirs)
  if (!m.conflicts) return m.text
  const n = m.conflicts === 1 ? 'One paragraph was' : `${m.conflicts} paragraphs were`
  const r = await form({
    title: 'Two versions of the same paragraph',
    text: `${n} changed both here and ${what}. Everything else has been combined. Which wording do you want for ${m.conflicts === 1 ? 'it' : 'those'}?`,
    actions: [{ id: 'mine', label: 'Keep what I have here', primary: true }, { id: 'theirs', label: 'Use the other one' }],
  })
  if (!r) return null
  return merge3(mine, base, theirs, r.action).text
}

const cancelled = () => new gh.GitHubError(-1, 'Two versions still need combining. Reopen the chapter to choose.')

async function getCurrent(path, branch) {
  const f = await gh.getFile(path, branch)
  const p = written[`${branch}:${path}`]
  if (f && p && f.sha === p.oldSha && Date.now() - p.at < 120000) return { sha: p.sha, text: p.text }
  return f
}

/** Work out the current state of a chapter from this device and the three branches. */
async function reconcile(path, local) {
  const [saved, live] = await Promise.all([getCurrent(path, config.branch), getCurrent(path, config.liveBranch)])
  if (!saved) throw new gh.GitHubError(404, `${path} is not in the repository.`)
  let c = local ? { ...local } : { baseSha: saved.sha, base: saved.text, text: saved.text, synced: null, draftSha: null, draftAt: 0 }

  if (gh.token.get()) {
    const file = await gh.getFile(draftPath(path), config.draftBranch)
    const remote = file && { ...JSON.parse(file.text), draftSha: file.sha }
    const unsynced = c.text !== (c.synced ?? c.base)
    if (remote && remote.draftSha !== c.draftSha && remote.at > (c.draftAt ?? 0)) {
      const text = unsynced ? await resolveMerge(c.text, c.synced ?? c.base, remote.text, 'on another device') : remote.text
      if (text === null) throw cancelled()
      c = { baseSha: remote.baseSha, base: remote.base, text, synced: remote.text, draftSha: remote.draftSha, draftAt: remote.at }
    } else if (!remote && c.draftSha) {
      // Saved or discarded on another device.
      if (!unsynced) c.text = c.base
      c = { ...c, synced: null, draftSha: null, draftAt: 0 }
    }
  }

  if (c.baseSha !== saved.sha) {
    const text = hasDraft(c) ? await resolveMerge(c.text, c.base, saved.text, `on the ${config.branch} branch`) : saved.text
    if (text === null) throw cancelled()
    c = { ...c, text, baseSha: saved.sha, base: saved.text }
  }
  return { ...c, path, live }
}

function show(c) {
  const same = chapter?.path === c.path && chapter.text === c.text
  const md = same ? chapter.md : parseChapter(c.text)
  const scroll = scrollY
  chapter = { ...c, md }
  if (!same) {
    editor.load(md.doc)
    fillOutline()
    scrollTo(0, scroll)
  }
}

const backedUp = new Set() // images sent to the draft branch since the page was opened

const sync = () => exclusive(async () => {
  clearTimeout(syncTimer)
  await capture()
  const c = chapter
  if (!c || !gh.token.get() || c.text === (c.synced ?? c.base)) return showStatus()
  return guard(async () => {
    const message = `Draft: ${c.path}`
    if (!hasDraft(c)) {
      if (c.draftSha) await gh.deleteFile(draftPath(c.path), config.draftBranch, { sha: c.draftSha, message })
      Object.assign(c, { draftSha: null, synced: null, draftAt: 0 })
      return keepLocal(c)
    }
    const { text } = c
    const at = Date.now()
    const body = { text: JSON.stringify({ at, baseSha: c.baseSha, base: c.base, text }), sha: c.draftSha, message }
    const put = () => gh.putFile(draftPath(c.path), config.draftBranch, body)
    try {
      for (const p of imagePaths(text).filter(p => localImage(p) && !backedUp.has(p))) {
        const send = () => gh.addImage(p, config.draftBranch, localImage(p), `Draft image: ${p}`)
        await send().catch(async e => { if (e.status !== 404) throw e; await gh.ensureDraftBranch(); return send() })
        backedUp.add(p)
      }
      c.draftSha = await put().catch(async e => {
        if (e.status !== 404) throw e
        await gh.ensureDraftBranch()
        return put()
      })
      Object.assign(c, { synced: text, draftAt: at })
      await keepLocal(c)
    } catch (e) {
      if (!gh.isConflict(e)) throw e
      // Another device saved a draft since we last looked. Combine; the next sync sends it.
      show(await reconcile(c.path, c))
      await keepLocal()
      syncTimer = setTimeout(sync, 1000)
    }
  }, 'Backing up draft')
})

// ─── Images ──────────────────────────────────────────────────────────────────

/** Which of a chapter's images a branch does not have yet. */
async function missingImages(text, branch) {
  const paths = imagePaths(text)
  const folders = [...new Set(paths.map(p => p.slice(0, p.lastIndexOf('/'))))]
  const have = new Set()
  for (const f of folders) for (const name of await gh.listFolder(f, branch)) have.add(`${f}/${name}`)
  return paths.filter(p => !have.has(p) && !have.has(decodeURI(p)))
}

/** Put a chapter's images on a branch before the chapter itself, so it never shows a gap. */
async function sendImages(text, branch, sources, { strict } = {}) {
  for (const path of await missingImages(text, branch)) {
    let blob = localImage(path)
    for (const from of sources) blob ??= await gh.getImage(path, from)
    if (blob) await gh.addImage(path, branch, blob, `Add image ${path}`)
    else if (strict) throw new gh.GitHubError(-1, `Not published: the image ${path} is not on GitHub. Click that figure and choose the image again.`)
  }
}

// ─── Opening ─────────────────────────────────────────────────────────────────

async function openChapter(path) {
  await capture()
  if (chapter && chapter.path !== path) await sync()
  localStorage.setItem(LAST, path)
  await exclusive(async () => {
    const local = await store.load(path)
    const fresh = await guard(() => reconcile(path, local), 'Opening')
    if (fresh) { show(fresh); await keepLocal() } else if (local) show({ ...local, path }) // offline, or undecided: carry on from here
    else { $('chapters').value = chapter?.path ?? ''; return }
    $('chapters').value = path
    document.body.classList.add('ready')
    scrollTo(0, +localStorage.getItem(`chapter-editor:scroll:${path}`) || 0)
    showStatus()
  })
}

const title = name => {
  const t = name.replace(/\.md$/, '').replace(/-/g, ' ')
  const m = /^(\d+) (.*)$/.exec(t)
  const cap = s => s[0].toUpperCase() + s.slice(1)
  return m ? `${+m[1]}. ${cap(m[2])}` : cap(name.replace(/\.md$/, '').replace(/^answer-key-/, 'answer key '))
}

async function fillChapters() {
  const cached = JSON.parse(localStorage.getItem('chapter-editor:list') ?? '[]')
  const names = (await guard(gh.listChapters, 'Loading chapters')) ?? cached
  localStorage.setItem('chapter-editor:list', JSON.stringify(names))
  const group = (label, list) => {
    if (!list.length) return []
    const g = document.createElement('optgroup')
    g.label = label
    g.append(...list.map(n => new Option(title(n), n)))
    return [g]
  }
  $('chapters').replaceChildren(
    ...group('Chapters', names.filter(n => /^\d/.test(n))),
    ...group('Answer keys and other files', names.filter(n => !/^\d/.test(n))),
  )
  return names
}

function fillOutline() {
  const options = [new Option('Jump to section', '')]
  editor.view.state.doc.forEach((n, pos) => {
    if (n.type.name === 'heading' && n.attrs.level < 4) options.push(new Option('\u00a0\u00a0'.repeat(n.attrs.level - 1) + n.textContent, pos))
  })
  $('outline').replaceChildren(...options)
}

// ─── Publishing ──────────────────────────────────────────────────────────────

function changeList(before, after) {
  const box = document.createElement('div')
  box.className = 'changes'
  const parts = diffLines(before, after)
  let count = 0
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i]
    if (!p.added && !p.removed) continue
    const next = parts[i + 1]
    const pair = p.removed && next?.added
    const pieces = pair ? diffWordsWithSpace(p.value, next.value) : [p]
    if (pair) i++
    if (pieces.every(x => !x.value.trim())) continue
    count++
    const el = document.createElement('p')
    for (const x of pieces) {
      const s = document.createElement(x.added ? 'ins' : x.removed ? 'del' : 'span')
      // Long unchanged stretches are cut so the change itself is in view.
      s.textContent = !x.added && !x.removed && x.value.length > 160 ? `${x.value.slice(0, 70)} … ${x.value.slice(-70)}` : x.value
      el.append(s)
    }
    box.append(el)
  }
  return { box, count }
}

const heading = path => title(path).replace(/^(\d+)\. .*/, 'Chapter $1')

/** Commit to a branch, remembering the version replaced. */
async function commit(path, branch, { text, sha, message }) {
  const now = await gh.putFile(path, branch, { text, sha, message }).catch(e => {
    if (gh.isConflict(e)) throw new gh.GitHubError(409, 'The chapter changed on GitHub just now. Try again to pick up the change.')
    throw e
  })
  written[`${branch}:${path}`] = { oldSha: sha, sha: now, text, at: Date.now() }
  return now
}

/** Draft to working branch. One press, no questions: nothing here reaches students. */
async function save() {
  await capture()
  if (!chapter || !hasDraft(chapter)) return
  if (!gh.token.get() && !(await connect())) return
  await exclusive(async () => {
    const fresh = await guard(() => reconcile(chapter.path, chapter), 'Checking for changes')
    if (!fresh) return
    show(fresh)
    await keepLocal()
    const c = chapter
    if (!hasDraft(c)) return showStatus()
    await guard(async () => {
      const { text } = c
      await sendImages(text, config.branch, [config.draftBranch])
      c.baseSha = await commit(c.path, config.branch, { text, sha: c.baseSha, message: `${title(c.path).replace(/^(\d+)\. /, 'Chapter $1: ')}: edits` })
      c.base = text
      await keepLocal(c)
      await forgetSaved(imagePaths(text))
      if (c.draftSha) {
        // A leftover draft file is harmless (it equals what was saved), so do not fail on it.
        await gh.deleteFile(draftPath(c.path), config.draftBranch, { sha: c.draftSha, message: `Saved: ${c.path}` }).catch(() => {})
        Object.assign(c, { draftSha: null, synced: null, draftAt: 0 })
        await keepLocal(c)
      }
    }, `Saving to ${config.branch}`)
  })
}

/** Working branch to students, for this chapter alone. */
async function publish() {
  await capture()
  if (!gh.token.get() && !(await connect())) return
  await exclusive(async () => {
    const checked = await guard(async () => {
      const fresh = await reconcile(chapter.path, chapter)
      const shared = fresh.live && (await gh.getShared(fresh.path))
      return { fresh, images: await missingImages(fresh.text, config.liveBranch), moved: !!fresh.live && fresh.live.text !== shared?.text && fresh.live.text !== fresh.base }
    }, 'Checking for changes')
    if (!checked) return
    show(checked.fresh)
    await keepLocal()
    showStatus()
    const c = chapter
    if (hasDraft(c) || c.live?.text === c.base) return // something new arrived; the buttons now say so
    const { box, count } = changeList(c.live?.text ?? '', c.base)
    const broken = brokenMath(editor.view.state.doc)
    const warning = document.createElement('p')
    warning.className = 'error'
    if (broken.length) warning.textContent = `${broken.length === 1 ? 'One equation' : `${broken.length} equations`} will show students an error, marked red in the chapter. ${broken[0]}`
    const r = await form({
      title: `Publish ${heading(c.path)} to students`,
      text: c.live
        ? `${count === 1 ? 'One change' : `${count} changes`} will go live. Pulse can take up to an hour to show it.${checked.images.length ? ` ${checked.images.length === 1 ? 'One new image goes' : `${checked.images.length} new images go`} with it.` : ''}${checked.moved ? ` Careful: ${config.liveBranch} was also edited on its own, and publishing replaces that. Anything marked red that you did not remove yourself will be lost.` : ''}`
        : 'Students do not have this one yet. Publishing adds it to Pulse, which can take up to an hour.',
      fields: [warning, box, { name: 'message', label: 'Note for the history', value: `${title(c.path).replace(/^(\d+)\. /, 'Chapter $1: ')}: edits` }],
      actions: [{ id: 'ok', label: 'Publish', primary: true }],
      wide: true,
    })
    if (!r) return
    await guard(async () => {
      const text = c.base
      await sendImages(text, config.liveBranch, [config.branch], { strict: true })
      const sha = await commit(c.path, config.liveBranch, { text, sha: c.live?.sha, message: r.values.message.trim() || `Publish ${c.path}` })
      c.live = { sha, text }
      // Both branches now hold the same chapter, so this merges cleanly. If something else in
      // the repository conflicts, the publish still stands and git can sort it out later.
      await gh.mergeBack().catch(() => {})
    }, 'Publishing')
  })
}

async function discard() {
  await capture()
  if (!hasDraft(chapter)) return
  const r = await form({
    title: 'Discard this draft?',
    text: `${title(chapter.path)} goes back to the version on ${config.branch}, on all your devices.`,
    actions: [{ id: 'ok', label: 'Discard draft', danger: true }],
  })
  if (!r) return
  show({ ...chapter, text: chapter.base })
  await keepLocal()
  await sync()
  showStatus()
}

// ─── Connecting ──────────────────────────────────────────────────────────────

let connecting = null
function connect(reason) {
  connecting ??= (async () => {
    const [owner, name] = config.repo.split('/')
    const q = new URLSearchParams({ name: 'Chapter editor', description: 'Lets the chapter editor save to the textbook', target_name: owner, expires_in: '365', contents: 'write' })
    const steps = document.createElement('ol')
    const add = (...bits) => { const li = document.createElement('li'); li.append(...bits); steps.append(li) }
    const a = document.createElement('a')
    Object.assign(a, { href: `https://github.com/settings/personal-access-tokens/new?${q}`, target: '_blank', rel: 'noopener', textContent: 'Open GitHub’s token page' })
    add(a, '. The name and permission are filled in.')
    add(`Under Repository access, choose “Only select repositories” and pick ${name}.`)
    add('Press Generate token, copy it, and paste it here.')
    let error = reason
    for (;;) {
      const r = await form({
        title: 'Connect GitHub',
        text: error || 'You do this once on each device. The token stays in this browser and can only touch the textbook.',
        fields: [steps, { name: 'token', label: 'Access token', type: 'password' }],
        actions: [{ id: 'ok', label: 'Connect', primary: true }, ...(gh.token.get() ? [{ id: 'forget', label: 'Forget token on this device', danger: true }] : [])],
      })
      if (!r) return false
      if (r.action === 'forget') { gh.token.set(null); showStatus(); return false }
      const t = r.values.token.trim()
      if (!t) { error = 'Paste the token first.'; continue }
      try {
        await gh.testToken(t)
        gh.token.set(t)
        problem = ''
        showStatus()
        return true
      } catch (e) {
        error = e.status === 403 || e.status === 404 ? `That token cannot write to ${name}. Check that the repository is selected and Contents is set to Read and write.` : e.message
      }
    }
  })().finally(() => { connecting = null })
  return connecting
}

// ─── Wiring ──────────────────────────────────────────────────────────────────

const refreshToolbar = view => {
  for (const b of document.querySelectorAll('[data-cmd]')) {
    const cmd = commands[b.dataset.cmd]
    b.disabled = !(cmd.enabled ?? cmd.run)(view.state)
    if (cmd.active) b.setAttribute('aria-pressed', cmd.active(view.state))
  }
  const level = blockLevel(view.state)
  $('style').disabled = level === null
  $('style').value = level ?? 0
}

const editor = createEditor($('page'), (view, docChanged) => {
  refreshToolbar(view)
  if (docChanged) { clearTimeout(saveTimer); saveTimer = setTimeout(capture, 400) }
}, () => chapter?.path ?? '')

for (const b of document.querySelectorAll('[data-cmd]')) {
  b.addEventListener('mousedown', e => e.preventDefault()) // keep the selection and the phone keyboard
  b.addEventListener('click', () => {
    const { run } = commands[b.dataset.cmd]
    run(editor.view.state, editor.view.dispatch, editor.view)
    if (!document.querySelector('dialog')) editor.view.focus()
  })
}
$('style').addEventListener('change', e => { setBlock(editor.view, +e.target.value); editor.view.focus() })
$('source').addEventListener('mousedown', e => e.preventDefault())
$('source').addEventListener('click', () => editCurrentBlock(editor.view, n => chapter.md.sourceOf(n)))
$('chapters').addEventListener('change', e => openChapter(e.target.value))
$('outline').addEventListener('focus', fillOutline)
$('outline').addEventListener('change', e => {
  const dom = editor.view.nodeDOM(+e.target.value)
  if (dom) scrollTo({ top: dom.getBoundingClientRect().top + scrollY - $('bar').offsetHeight - 16 })
  e.target.value = ''
})
$('save').addEventListener('click', save)
$('publish').addEventListener('click', publish)
$('more').addEventListener('change', async e => {
  const action = e.target.value
  e.target.value = ''
  if (action === 'connect') { if (await connect()) { if (chapter) await openChapter(chapter.path) } }
  if (action === 'discard') discard()
  if (action === 'download') {
    await capture()
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([chapter.text], { type: 'text/markdown' }))
    a.download = chapter.path
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 1000)
  }
})
document.addEventListener('visibilitychange', () => {
  if (!chapter) return
  if (document.hidden) sync()
  // Coming back, perhaps after writing on the other device.
  else if (!document.querySelector('dialog')) capture().then(() => exclusive(async () => {
    const before = chapter
    const c = await guard(() => reconcile(before.path, before), 'Checking for changes')
    await capture()
    if (c && chapter === before && before.text === before.md.serialize(editor.view.state.doc)) { show(c); await keepLocal() }
    showStatus()
  }))
})
addEventListener('scroll', () => { if (chapter) localStorage.setItem(`chapter-editor:scroll:${chapter.path}`, Math.round(scrollY)) }, { passive: true })
addEventListener('online', sync)
addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key === 's') { e.preventDefault(); if (!document.querySelector('dialog')) save() } })

await loadLocal().catch(console.error)
const names = await fillChapters()
const last = localStorage.getItem(LAST)
const first = names.includes(last) ? last : names.find(n => /^0*[1-9]/.test(n))
if (first) await openChapter(first)
