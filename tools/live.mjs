import assert from 'node:assert/strict'
import { lua, ui, call } from './check.mjs'

const wait = ms => new Promise(resolve => setTimeout(resolve, ms))
const ge = code => lua(`return jsonEncode((function() ${code} end)())`)
const settings = () => ge('return extensions.advancedRPC.getSettings()')

async function until(fn, label) {
  for (let attempt = 0; attempt < 32; attempt++) {
    if (await fn()) return
    await wait(250)
  }
  throw new Error('Timed out: ' + label)
}
async function open() {
  await call('set_ui_state', { route: 'pause' })
  await until(() => ui('return [...document.querySelectorAll("button")].some(b=>b.textContent.trim().endsWith("Mods"))'), 'Mods tab')
  await ui('const b=[...document.querySelectorAll("button")].find(b=>b.textContent.trim().endsWith("Mods"));b.click();return true')
  await until(() => ui('return [...document.querySelectorAll("button")].some(b=>b.textContent.trim().endsWith("AdvancedRPC"))'), 'AdvancedRPC entry')
  await ui('const b=[...document.querySelectorAll("button")].find(b=>b.textContent.trim().endsWith("AdvancedRPC"));b.click();return true')
  await until(() => ui('return !!document.querySelector("[data-tab=Profiles]") && !document.querySelector(".arpc-error")'), 'settings mount')
}
async function tab(name) {
  await ui(`document.querySelector('[data-tab=${JSON.stringify(name)}]').click();return true`)
}
async function click(action) {
  await ui(`document.querySelector('[data-action=${JSON.stringify(action)}]').click();return true`)
}
async function input(field, value) {
  await ui(`const e=document.querySelector('[data-field=${JSON.stringify(field)}] input');if(!e)throw new Error('Missing input');Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(e,${JSON.stringify(value)});e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));return true`)
}
async function select(field, label) {
  await ui(`document.querySelector('[data-field=${JSON.stringify(field)}] .bng-dropdown').click();return true`)
  await until(() => ui(`return [...document.querySelectorAll('.dropdown-option')].some(e=>e.textContent.trim()===${JSON.stringify(label)})`), 'dropdown ' + field)
  await ui(`const option=[...document.querySelectorAll('.dropdown-option')].find(e=>e.textContent.trim()===${JSON.stringify(label)});option.click();return true`)
}

const initial = await settings()
const initialCount = initial.settings.profiles.length
const created = []
try {
  await open()
  assert.equal(await ui('return document.querySelector(".arpc-credit").textContent'), 'made by wolary (w0kx)')
  assert.equal(await ui('return document.querySelector(".arpc-version").textContent'), 'v1.2.0')
  await until(() => ui('const icon=document.querySelector(".arpc-logo");return !!icon && icon.complete && icon.naturalWidth>0'), 'mod icon')
  assert((await settings()).contexts.includes('career_delivery'))
  assert((await settings()).variables.career_activity)
  await input('updateInterval', '1')
  await until(async () => (await settings()).settings.updateInterval === 1, 'fast interval autosave')
  await input('updateInterval', '8')
  await until(async () => (await settings()).settings.updateInterval === 8, 'interval autosave')
  assert.equal((await settings()).saved, true)
  console.log('PASS native menu, icon, credit, version, career controls and fast interval autosave')
  for (const [label, general] of [['Deutsch', 'Allgemein'], ['Français', 'Général']]) {
    await select('language', label)
    await until(() => ui('return document.querySelector("[data-tab=General]").textContent.trim()===' + JSON.stringify(general)), label)
  }
  await select('language', 'Русский')
  await until(() => ui('return document.querySelector("[data-tab=General]").textContent.trim()==="Основное"'), 'Russian interface')
  assert((await ui('return document.querySelector("[data-field=trackedPlayer]").textContent')).includes('Игрок для отображения'))
  await input('trackedPlayer', '3')
  await until(async () => (await settings()).settings.trackedPlayer === 2, 'local player autosave')
  await input('trackedPlayer', '1')
  await select('language', 'English')
  await until(() => ui('return document.querySelector("[data-tab=General]").textContent.trim()==="General"'), 'English interface')
  assert((await settings()).contexts.includes('splitscreen'))
  assert((await settings()).variables.local_player)
  console.log('PASS German, French, Russian and English interface switching and local player selection')
  await tab('Profiles')
  for (const [name, context] of [['Career', 'career'], ['RLS Career Overhaul', 'rls_career'], ['Deliveries', 'career_delivery'], ['BeamMP', 'beammp'], ['Split Screen', 'splitscreen'], ['GPS route', 'route'], ['Racing', 'race'], ['Drifting', 'drift']]) {
    if (context === 'rls_career' && process.argv.includes('--no-rls')) continue
    await select('preset', name)
    await click('create-preset')
    await until(async () => (await settings()).settings.profiles.length === initialCount + 1, 'preset ' + name)
    const data = await settings()
    const profile = data.settings.profiles.at(-1)
    created.push(profile.id)
    assert.equal(profile.name, name)
    assert.equal(data.settings.rules[0].context, context)
    assert.equal(data.settings.rules[0].profileId, profile.id)
    await click('delete')
    await click('delete')
    await until(async () => (await settings()).settings.profiles.length === initialCount, 'remove preset ' + name)
    created.pop()
  }
  console.log('PASS all presets through the settings UI, matching rules and deletion cleanup')
  await tab('Profiles')
  await click('duplicate')
  await until(async () => (await settings()).settings.profiles.length === initialCount + 1, 'profile duplication')
  let snapshot = await settings()
  const duplicated = snapshot.settings.profiles.at(-1).id
  created.push(duplicated)
  await input('name', 'RPC validation')
  await until(async () => (await settings()).settings.profiles.some(p => p.id === duplicated && p.name === 'RPC validation'), 'profile rename')
  await tab('Text')
  const text = 'Cruising {map|Main menu} — "quoted" \\ route'
  await input('details', text)
  await until(async () => (await settings()).settings.profiles.some(p => p.id === duplicated && p.details === text), 'template autosave')
  await tab('Profiles')
  await click('export')
  await until(() => ui('return document.querySelector("[data-field=profileJson] textarea").value.length > 10'), 'profile export')
  const exported = await ui('return document.querySelector("[data-field=profileJson] textarea").value')
  assert.equal(JSON.parse(exported).profile.details, text)
  await click('import')
  await until(async () => (await settings()).settings.profiles.length === initialCount + 2, 'profile import')
  snapshot = await settings()
  created.push(snapshot.settings.profiles.at(-1).id)
  console.log('PASS duplicate, rename, Unicode/quote serialization, export and import')
  await tab('Rules')
  await click('add-rule')
  await until(async () => Array.isArray((await settings()).settings.rules) && (await settings()).settings.rules.length > 0, 'automatic rule')
  await until(async () => (await ge('return extensions.advancedRPC.getStatus()')).profileId === created.at(-1), 'rule activation')
  await tab('Images')
  await input('largeImage', 'lvl_italy')
  await until(async () => (await settings()).settings.profiles.at(-1).largeImage === 'lvl_italy', 'image edit')
  const externalImages = true
  if (externalImages) {
    await input('largeImage', 'https://cdn.discordapp.com/embed/avatars/0.png')
    await input('smallImage', 'https://cdn.discordapp.com/embed/avatars/1.png')
    await input('largeText', 'Карта: {map|Main menu}')
    await input('smallText', 'made by wolary (w0kx)')
    await until(async () => (await settings()).settings.profiles.at(-1).smallText === 'made by wolary (w0kx)', 'image captions autosave')
    await input('largeImage', 'https://example.com/' + 'a'.repeat(130))
    await click('check-images')
    await until(() => ui('return document.querySelector("[data-image-check=large]")?.dataset.result==="too_long"'), 'native image length validation')
    await input('largeImage', 'https://cdn.discordapp.com/embed/avatars/0.png')
    await click('retry-images')
    await until(() => ui('return [...document.querySelectorAll("[data-image-check]")].every(e=>["loaded","unavailable","blocked","timeout","http_error"].includes(e.dataset.result))'), 'image retry result')
    console.log('PASS native image length error and retry with network result: ' + JSON.stringify(await ui('return [...document.querySelectorAll("[data-image-check]")].map(e=>({slot:e.dataset.imageCheck,result:e.dataset.result}))')))
  }
  await tab('Preview')
  await until(() => ui('return !!document.querySelector(".arpc-presence")'), 'preview')
  assert((await ui('return document.querySelector(".arpc-presence").textContent')).includes('Cruising '))
  if (externalImages) {
    await until(() => ui('return document.querySelectorAll(".arpc-art [title]").length===2'), 'both image captions in preview')
    const titles = await ui('return [...document.querySelectorAll(".arpc-art [title]")].map(e=>e.title)')
    assert(titles[0].startsWith('Карта: '))
    assert.equal(titles[1], 'made by wolary (w0kx)')
    console.log('PASS both HTTPS image fields, Cyrillic captions and resolved preview hover text')
  }
  console.log('PASS ordered rules, image settings and rendered preview')
  await call('reload_ui')
  await until(() => ui('return window.bngUiBootstrap?.status?.done===true', 96), 'CEF reload')
  await open()
  snapshot = await settings()
  assert.equal(snapshot.settings.updateInterval, 8)
  assert.equal(snapshot.settings.profiles.length, initialCount + 2)
  assert.equal(snapshot.saved, true)
  console.log('PASS persistence after closing and reloading CEF')
} finally {
  await call('set_ui_state', { route: 'pause' })
  await wait(600)
  let current = await settings()
  const rules = JSON.stringify(initial.settings.rules).startsWith('[') ? initial.settings.rules : []
  const general = Object.fromEntries(['enabled', 'transport', 'applicationId', 'updateInterval', 'units', 'automatic', 'selectedProfileId', 'language', 'trackedPlayer'].map(key => [key, initial.settings[key]]))
  const args = JSON.stringify({ revision: current.revision, patch: { general, rules } })
  const patched = await ge(`return extensions.advancedRPC.setSettingsFromUI(jsonDecode([========[${args}]========]))`)
  assert(patched.settings && !patched.conflict, 'Restore initial settings')
  for (const id of created) {
    current = await settings()
    if (!current.settings.profiles.some(profile => profile.id === id)) continue
    const request = JSON.stringify({ revision: current.revision, action: 'delete', id })
    const result = await ge(`return extensions.advancedRPC.profileAction(jsonDecode([========[${request}]========]))`)
    assert(result.settings, 'Remove validation profile')
  }
  const final = await settings()
  assert.equal(final.settings.profiles.length, initialCount)
  assert.equal(final.settings.updateInterval, initial.settings.updateInterval)
  assert.deepEqual(final.settings, initial.settings)
  console.log('PASS validation profiles removed; initial settings restored')
}
