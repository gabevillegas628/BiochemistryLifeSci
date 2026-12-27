// One small modal builder on the native <dialog>. Resolves to { action, values }, or null
// if it was dismissed.
export function form({ title, text, fields = [], actions, wide, validate }) {
  return new Promise(resolve => {
    const dlg = document.createElement('dialog')
    if (wide) dlg.className = 'wide'
    const f = document.createElement('form')
    f.method = 'dialog'
    const h = document.createElement('h2')
    h.textContent = title
    f.append(h)
    if (text) { const p = document.createElement('p'); p.textContent = text; f.append(p) }
    const inputs = {}
    for (const field of fields) {
      if (field instanceof Node) { f.append(field); continue }
      const label = document.createElement('label')
      const input = document.createElement(field.type === 'textarea' ? 'textarea' : field.options ? 'select' : 'input')
      if (field.options) input.append(...field.options.map(([value, name]) => new Option(name, value)))
      if (input.tagName === 'INPUT') input.type = field.type ?? 'text'
      if (field.type === 'checkbox') { input.checked = !!field.value; label.className = 'check'; label.append(input, field.label) } else {
        input.value = field.value ?? ''
        input.spellcheck = !!field.prose
        input.autocapitalize = field.prose ? 'sentences' : 'off'
        input.autocomplete = 'off'
        input.className = `${field.mono ? 'mono' : ''} ${field.tall ? 'tall' : ''}`
        label.append(field.label, input)
        if (field.hint) { const s = document.createElement('small'); s.textContent = field.hint; label.append(s) }
      }
      if (field.onInput) { input.addEventListener('input', () => field.onInput(input.value)); field.onInput(input.value) }
      inputs[field.name] = input
      f.append(label)
    }
    const row = document.createElement('div')
    row.className = 'actions'
    const cancel = document.createElement('button')
    cancel.type = 'button'
    cancel.textContent = 'Cancel'
    cancel.onclick = () => dlg.close('')
    for (const a of actions) {
      const b = document.createElement('button')
      b.value = a.id
      b.textContent = a.label
      b.className = a.primary ? 'primary' : a.danger ? 'danger' : ''
      row.append(b)
    }
    if (!(actions.length === 1 && actions[0].label === 'OK')) row.append(cancel)
    const error = document.createElement('p')
    error.className = 'error'
    error.setAttribute('role', 'alert')
    f.append(error, row)
    const read = () => Object.fromEntries(Object.entries(inputs).map(([k, i]) => [k, i.type === 'checkbox' ? i.checked : i.value]))
    if (validate) f.addEventListener('submit', e => {
      error.textContent = validate(e.submitter?.value, read()) ?? ''
      if (error.textContent) e.preventDefault()
    })
    dlg.append(f)
    document.body.append(dlg)
    f.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); f.requestSubmit(f.querySelector('.primary')) } })
    dlg.addEventListener('close', () => {
      const action = dlg.returnValue
      dlg.remove()
      resolve(action ? { action, values: read() } : null)
    })
    dlg.showModal()
  })
}
