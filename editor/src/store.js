// Drafts on this device, in IndexedDB. Whole chapters outgrow localStorage.
const open = new Promise((resolve, reject) => {
  const req = indexedDB.open('chapter-editor', 1)
  req.onupgradeneeded = () => req.result.createObjectStore('drafts')
  req.onsuccess = () => resolve(req.result)
  req.onerror = () => reject(req.error)
})
const run = async (mode, fn) => {
  const tx = (await open).transaction('drafts', mode)
  const req = fn(tx.objectStore('drafts'))
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve(req.result)
    tx.onerror = tx.onabort = () => reject(tx.error)
  })
}
export const load = path => run('readonly', s => s.get(path))
export const save = (path, draft) => run('readwrite', s => s.put(draft, path))
export const drop = path => run('readwrite', s => s.delete(path))
export const drafts = () => run('readonly', s => s.getAllKeys())
