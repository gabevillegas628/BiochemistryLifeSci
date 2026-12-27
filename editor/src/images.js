// Image files on their way into the book. A new image is kept on this device, copied to the
// draft branch with the draft, committed to the working branch by Save, and copied to the
// live branch by Publish. Files are named by content, so two images never collide.
import { assetFolder } from './figure.js'
import { config } from './github.js'
import * as store from './store.js'

const MAX_SIDE = 2000 // twice the width Pulse shows a chapter at, for sharp screens
const MAX_BYTES = 1.5e6
const DAY = 864e5

const local = new Map() // repository path -> { blob, url, at }

export async function loadLocal() {
  for (const key of await store.keys()) {
    if (!key.startsWith('image:')) continue
    const { blob, at } = await store.load(key)
    local.set(key.slice(6), { blob, at, url: URL.createObjectURL(blob) })
  }
}

export const localImage = path => local.get(path)?.blob

/** Forget images the book already has; by then GitHub serves them. */
export async function forgetSaved(paths) {
  for (const p of paths) if (local.has(p) && Date.now() - local.get(p).at > DAY) { await store.drop(`image:${p}`); local.delete(p) }
}

const raw = (path, branch) => `https://raw.githubusercontent.com/${config.repo}/${branch}/${encodeURI(path)}`

/** Show an image wherever it has got to: this device, the working branch, or a draft. */
export function showImage(img, src) {
  if (/^https?:/.test(src)) { img.src = src; return }
  const tries = [local.get(src)?.url, raw(src, config.branch), raw(src, config.draftBranch)].filter(Boolean)
  img.onerror = () => { if (tries.length) img.src = tries.shift(); else img.onerror = null }
  img.src = tries.shift()
}

const loadElement = (url, cors) => new Promise((resolve, reject) => {
  const img = new Image()
  if (cors) img.crossOrigin = 'anonymous'
  img.onload = () => resolve(img)
  img.onerror = reject
  img.src = url
})

async function encode(img, type) {
  const scale = Math.min(1, MAX_SIDE / Math.max(img.naturalWidth, img.naturalHeight))
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(img.naturalWidth * scale))
  canvas.height = Math.max(1, Math.round(img.naturalHeight * scale))
  const g = canvas.getContext('2d')
  g.imageSmoothingQuality = 'high'
  g.drawImage(img, 0, 0, canvas.width, canvas.height)
  const as = t => new Promise(r => canvas.toBlob(r, t, 0.92))
  const blob = await as(type)
  // A big photo saved as PNG would be megabytes for every student who opens the chapter.
  return blob.size > MAX_BYTES && type === 'image/png' ? as('image/webp') : blob
}

const EXT = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/gif': 'gif', 'image/svg+xml': 'svg' }

/** Prepare a chosen, pasted or dropped file, or an image at a web address. */
export async function prepare(input, chapterPath) {
  let blob, name
  if (typeof input === 'string') {
    let img
    try { img = await loadElement(input, true) } catch { throw new Error('That site does not let its image be copied. Save the image to your device, then choose the file.') }
    name = decodeURIComponent(new URL(input).pathname.split('/').pop())
    blob = await encode(img, /\.jpe?g$/i.test(name) ? 'image/jpeg' : 'image/png')
  } else {
    name = input.name || 'image'
    blob = input
    if (input.type !== 'image/svg+xml' && input.type !== 'image/gif') {
      const url = URL.createObjectURL(input)
      try {
        const img = await loadElement(url)
        // Photos are always re-encoded: phones write the place they were taken into the file,
        // and this repository is public.
        const fits = Math.max(img.naturalWidth, img.naturalHeight) <= MAX_SIDE && input.size <= MAX_BYTES
        if (input.type !== 'image/png' || !fits) blob = await encode(img, input.type === 'image/jpeg' ? 'image/jpeg' : 'image/png')
      } catch { throw new Error('This browser cannot read that file as an image. Try a PNG or JPEG.') } finally { URL.revokeObjectURL(url) }
    } else {
      try { await loadElement(URL.createObjectURL(input)) } catch { throw new Error('That file is not a readable image.') }
    }
  }
  if (blob.size > 8e6) throw new Error('That image is over 8 MB, which is too heavy for students on phones.')
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', await blob.arrayBuffer()))
  const hash = [...digest.slice(0, 3)].map(b => b.toString(16).padStart(2, '0')).join('')
  const base = name.replace(/\.[^.]*$/, '').normalize('NFKD').replace(/[^\w]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'image'
  return { path: `${assetFolder(chapterPath)}/${base}-${hash}.${EXT[blob.type] ?? 'png'}`, blob }
}

export async function keep({ path, blob }) {
  if (local.has(path)) return
  const at = Date.now()
  await store.save(`image:${path}`, { blob, at })
  local.set(path, { blob, at, url: URL.createObjectURL(blob) })
}
