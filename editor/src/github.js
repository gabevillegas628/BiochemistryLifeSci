// The few GitHub calls the editor needs. The browser talks to api.github.com directly, so
// there is no server in between and the token never leaves this device except to GitHub.
const API = 'https://api.github.com'
const TOKEN_KEY = 'chapter-editor:token'

export const config = {
  repo: 'gabevillegas628/BiochemistryLifeSci',
  branch: 'working', // where chapters are edited
  liveBranch: 'master', // what Pulse shows students
  draftBranch: 'editor-drafts',
  ...JSON.parse(localStorage.getItem('chapter-editor:config') ?? '{}'), // for testing
}

export const token = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: t => (t ? localStorage.setItem(TOKEN_KEY, t) : localStorage.removeItem(TOKEN_KEY)),
}

export class GitHubError extends Error {
  constructor(status, message) { super(message); this.status = status }
}

async function call(path, { method = 'GET', body, auth = token.get(), raw } = {}) {
  let res
  try {
    res = await fetch(`${API}/repos/${config.repo}${path}`, {
      method,
      cache: 'no-store',
      headers: { Accept: raw ? 'application/vnd.github.raw+json' : 'application/vnd.github+json', ...(auth && { Authorization: `Bearer ${auth}` }) },
      body: body && JSON.stringify(body),
    })
  } catch {
    throw new GitHubError(0, 'Could not reach GitHub.')
  }
  if (res.ok && raw) return res.blob()
  if (res.ok) return res.status === 204 ? null : res.json()
  const { message = '' } = await res.json().catch(() => ({}))
  if (res.status === 401) throw new GitHubError(401, 'GitHub did not accept the access token. It may have expired.')
  if (res.status === 403 && /rate limit/i.test(message)) throw new GitHubError(403, 'GitHub is limiting requests without a token. Connect GitHub, or wait an hour.')
  throw new GitHubError(res.status, message || `GitHub returned ${res.status}.`)
}

const encode = bytes => {
  let bin = ''
  for (const b of bytes) bin += String.fromCharCode(b)
  return btoa(bin)
}
const decode = b64 => new TextDecoder('utf-8', { ignoreBOM: true }).decode(Uint8Array.from(atob(b64.replace(/\s/g, '')), c => c.charCodeAt(0)))
const url = path => `/contents/${path.split('/').map(encodeURIComponent).join('/')}`

export async function listChapters() {
  const files = await call(`${url('')}?ref=${encodeURIComponent(config.branch)}`)
  return files.filter(f => f.type === 'file' && f.name.endsWith('.md')).map(f => f.name)
}

/** { sha, text }, or null if the file (or its branch) does not exist. */
export async function getFile(path, branch) {
  try {
    const f = await call(`${url(path)}?ref=${encodeURIComponent(branch)}`)
    return { sha: f.sha, text: decode(f.content) }
  } catch (e) {
    if (e.status === 404) return null
    throw e
  }
}

/** Commit one file. `sha` is the version being replaced; GitHub refuses if it is not current. */
export async function putFile(path, branch, { text, sha, message }) {
  const r = await call(url(path), { method: 'PUT', body: { message, branch, content: encode(new TextEncoder().encode(text)), ...(sha && { sha }) } })
  return r.content.sha
}

/** Names of the files in a folder; empty if there is no such folder on that branch. */
export async function listFolder(path, branch) {
  try {
    return (await call(`${url(path)}?ref=${encodeURIComponent(branch)}`)).map(f => f.name)
  } catch (e) {
    if (e.status === 404) return []
    throw e
  }
}

/** An image's bytes, or null. The plain contents call stops at 1 MB; this one does not. */
export async function getImage(path, branch) {
  try {
    return await call(`${url(path)}?ref=${encodeURIComponent(branch)}`, { raw: true })
  } catch (e) {
    if (e.status === 404) return null
    throw e
  }
}

/** Add an image. Names carry a hash of the content, so one already there is the same image. */
export async function addImage(path, branch, blob, message) {
  const body = { message, branch, content: encode(new Uint8Array(await blob.arrayBuffer())) }
  try {
    await call(url(path), { method: 'PUT', body })
  } catch (e) {
    if (!(e.status === 422 && /sha/i.test(e.message))) throw e
  }
}

export const deleteFile = (path, branch, { sha, message }) => call(url(path), { method: 'DELETE', body: { message, branch, sha } })

export async function ensureDraftBranch() {
  try {
    await call(`/git/ref/heads/${config.draftBranch}`)
  } catch (e) {
    if (e.status !== 404) throw e
    const head = await call(`/git/ref/heads/${config.branch}`)
    await call('/git/refs', { method: 'POST', body: { ref: `refs/heads/${config.draftBranch}`, sha: head.object.sha } })
  }
}

/** The file as it was when the two branches last met: how to tell if students' copy moved on its own. */
export async function getShared(path) {
  const { merge_base_commit: { sha } } = await call(`/compare/${config.branch}...${config.liveBranch}?per_page=1`)
  return getFile(path, sha)
}

/** Merge the live branch back into the working one, so neither falls behind the other. */
export const mergeBack = () => call('/merges', { method: 'POST', body: { base: config.branch, head: config.liveBranch, commit_message: `Merge ${config.liveBranch} into ${config.branch}` } })

/** Prove a token can write, without leaving anything behind: an unreferenced blob. */
export const testToken = auth => call('/git/blobs', { method: 'POST', auth, body: { content: 'ok', encoding: 'utf-8' } })

export const isConflict = e => e.status === 409 || (e.status === 422 && /sha/i.test(e.message))
