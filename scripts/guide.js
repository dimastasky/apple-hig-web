// All task text and drafts live in this tab only.
const normalize = text => text.toLowerCase().replaceAll('ё', 'е')
const app = document.querySelector('#app')
const layouts = { en: app.cloneNode(true), ru: document.querySelector('#ru').content }
const lookup = new Map()
for (const root of Object.values(layouts)) {
  for (const article of root.querySelectorAll('article')) {
    const previous = lookup.get(article.id) || article.id
    lookup.set(article.id, normalize(previous + ' ' + article.textContent))
  }
}

const fieldsById = new Map()
const edits = { en: new Map(), ru: new Map() }
const recent = {}
let active = 'all'
let mode = 'detailed'
let openCurrentComposer

function mount(lang, state = { query: '', selected: new Set() }) {
  const ui = locales[lang]
  const prompts = lang === 'ru' ? russianPrompts : englishPrompts
  document.documentElement.lang = lang
  document.title = ui.title
  const layout = layouts[lang].cloneNode(true)
  app.replaceChildren(...layout.childNodes)
  const element = selector => app.querySelector(selector)
  const all = selector => Array.from(app.querySelectorAll(selector))
  const find = element('input[type="search"]')
  const filters = all('nav button')
  const mobileSection = element('#mobile-section')
  for (const button of filters) {
    mobileSection.add(new Option(button.firstChild.textContent, button.dataset.key))
  }
  const entries = all('article').map(article => ({
    article,
    group: article.closest('#list > section').id,
    checkbox: article.querySelector('input'),
    name: article.querySelector('h3,h4').textContent,
    lookup: lookup.get(article.id),
  }))
  const sections = all('#list section').reverse()
  const selected = () => entries.filter(item => item.checkbox.checked)
  find.value = state.query
  for (const item of entries) item.checkbox.checked = state.selected.has(item.article.id)

  function refresh() {
    const tokens = normalize(find.value).split(/\s+/).filter(Boolean)
    const saved = selected().length
    element('#count').textContent = saved
    element('#count').hidden = !saved
    element('[data-key=saved] span').textContent = saved
    mobileSection.value = active
    filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.key === active)))
    let hits = 0
    for (const { article, group, checkbox, lookup } of entries) {
      const matches = active === 'all' || active === group || (active === 'saved' && checkbox.checked)
      article.hidden = !matches || !tokens.every(token => lookup.includes(token))
      const details = article.querySelector('details')
      if (details && tokens.length && !article.hidden) details.open = true
      if (!article.hidden) hits++
    }
    for (const section of sections) section.hidden = !section.querySelector('article:not([hidden])')
    element('#total').textContent = ui.found + hits
    element('#reset').hidden = active === 'all' && !tokens.length
    element('#nothing').hidden = hits > 0
    element('#nothing').textContent = active === 'saved' && !saved
      ? ui.empty
      : ui.noMatch
  }

  find.addEventListener('input', refresh)
  mobileSection.addEventListener('change', () => {
    active = mobileSection.value
    refresh()
  })
  filters.forEach(button => button.addEventListener('click', () => {
    active = button.dataset.key
    refresh()
    window.scrollTo(0, 0)
  }))

  element('#list').addEventListener('change', event => {
    const wasFocused = event.target === document.activeElement
    const visible = entries.filter(item => !item.article.hidden)
    const position = visible.findIndex(item => item.checkbox === event.target)
    refresh()
    if (active === 'saved' && wasFocused) {
      const next = visible[position + 1] || visible[position - 1]
      if (next) next.checkbox.focus()
      else element('#reset').focus()
    }
  })
  element('#reset').addEventListener('click', () => {
    find.value = ''
    active = 'all'
    refresh()
    find.focus()
  })
  const modal = element('dialog')
  const promptText = element('#prompt')
  const copied = element('#copy-state')
  const scenario = element('#scenario')
  const task = element('#task')
  const notes = element('#notes')
  const topics = element('#topics')
  const switchDraft = element('#draft-mode')
  const fieldKey = () => mode === 'custom' ? 'custom' : template.id
  const modes = all('[data-mode]')
  const drafts = edits[lang]
  let template
  let draft
  let revision = 0

  function buildPrompt() {
    const name = template.id === 'page' ? draft.task.trim() : draft.task.trim().replace(/[.?!]+$/, '')
    const fallback = mode === 'custom' ? ui.fallback : '[' + (template.field || '') + ']'
    const body = template.text.replace('{task}', () => name || fallback)
    const items = draft.topics ? selected() : []
    const parts = ['$apple-hig-web' + (mode === 'detailed' ? '\n\n' : ' ') + body]
    if (draft.notes.trim()) parts.push(draft.notes.trim())
    if (items.length) parts.push(ui.focus + '\n' +
      items.map(item => '• ' + item.name + ' (' + item.article.id + ')').join('\n'))
    return parts.join('\n\n')
  }

  function showText() {
    revision++
    copied.textContent = ''
    promptText.value = draft.manual ? draft.text : buildPrompt()
    promptText.scrollTop = 0
  }

  function showDraft() {
    const count = selected().length
    task.value = draft.task
    notes.value = draft.notes
    topics.checked = draft.topics
    element('#fields').hidden = draft.manual
    element('#manual-info').hidden = !draft.manual
    element('#target-field').hidden = !template.field
    element('#target-field span').textContent = template.field || ''
    task.placeholder = template.placeholder || ''
    task.required = Boolean(template.field && mode !== 'custom' && !draft.manual)
    element('#hint').textContent = template.hint || ''
    element('#no-topics').hidden = count > 0
    element('.topics').hidden = count === 0
    element('#included').textContent = ui.include + ' (' + count + ')'
    promptText.readOnly = !draft.manual
    switchDraft.textContent = draft.manual ? ui.back :
      draft.text === undefined ? ui.edit : ui.reopen
    showText()
  }

  function choose(id) {
    template = prompts[mode].find(item => item.id === id) || prompts[mode][0]
    recent[mode] = scenario.value = template.id
    // The three original actions share a task. Each ready-made scenario has its own draft.
    if (!drafts.has(template.id)) drafts.set(template.id, { task: '', notes: '', topics: true, manual: false })
    draft = drafts.get(template.id)
    Object.assign(draft, fieldsById.get(fieldKey()))
    showDraft()
  }

  function changeMode(value) {
    mode = value
    modes.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.mode === mode)))
    element('#scenario-label').textContent = mode === 'custom' ? ui.action : ui.scenario
    scenario.replaceChildren(...prompts[mode].map(item => new Option(item.title, item.id)))
    choose(recent[mode])
  }

  modes.forEach(button => button.addEventListener('click', () => changeMode(button.dataset.mode)))
  scenario.addEventListener('change', () => choose(scenario.value))
  element('#fields').addEventListener('input', () => {
    const fields = {task: task.value, notes: notes.value, topics: topics.checked}
    Object.assign(draft, fields)
    fieldsById.set(fieldKey(), fields)
    showText()
  })
  promptText.addEventListener('input', () => {
    draft.text = promptText.value
    revision++
    copied.textContent = ''
  })
  switchDraft.addEventListener('click', () => {
    if (draft.text === undefined) draft.text = buildPrompt()
    else if (draft.manual && draft.text === buildPrompt()) delete draft.text
    draft.manual = !draft.manual
    showDraft()
    if (draft.manual) promptText.focus()
  })

  function openComposer() {
    changeMode(mode)
    element('#compose').focus({ preventScroll: true })
    if (!modal.open) modal.showModal()
    element('.composer').scrollTop = 0
    modal.scrollTop = 0
    element('[data-mode][aria-pressed=true]').focus({ preventScroll: true })
  }
  element('#compose').addEventListener('click', openComposer)
  element('#close').addEventListener('click', () => modal.close())
  element('#copy').addEventListener('click', async () => {
    if (task.required && !task.value.trim().replace(/^[.?!]+$/, '')) {
      copied.textContent = ui.required.replace('{}', template.field)
      task.focus()
      return
    }
    if (draft.manual && template.field && promptText.value.includes('[' + template.field + ']')) {
      copied.textContent = ui.replace.replace('{}', template.field)
      promptText.focus()
      const start = promptText.value.indexOf('[' + template.field + ']')
      promptText.setSelectionRange(start, start + template.field.length + 2)
      return
    }
    if (!promptText.value.trim()) {
      copied.textContent = ui.blank
      promptText.focus()
      return
    }
    const current = revision
    try {
      await navigator.clipboard.writeText(promptText.value)
      if (revision === current) copied.textContent = ui.copied
    } catch {
      if (revision !== current) return
      promptText.focus()
      promptText.select()
      copied.textContent = ui.selectCopy
    }
  })
  openCurrentComposer = openComposer
  for (const button of all('.language')) {
    button.addEventListener('click', () => {
      const open = modal.open
      const next = {
        query: find.value,
        selected: new Set(selected().map(item => item.article.id)),
        open,
        switched: true,
        expanded: element('details').open,
      }
      if (open) modal.close()
      mount(lang === 'en' ? 'ru' : 'en', next)
    })
  }
  element('details').open = Boolean(state.expanded)
  refresh()
  if (state.open) openComposer()
  if (state.switched) element(state.open ? 'dialog .language' : 'header .language').focus({ preventScroll: true })
}

mount(new URLSearchParams(location.search).get('lang') === 'ru' ? 'ru' : 'en')
function openFromHash() {
  if (location.hash === '#generator' && !app.querySelector('dialog').open) openCurrentComposer()
}
openFromHash()
window.addEventListener('hashchange', openFromHash)
