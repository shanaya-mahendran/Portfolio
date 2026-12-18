import { spawn } from 'node:child_process'
import { mkdir, writeFile, rm } from 'node:fs/promises'
import path from 'node:path'
import os from 'node:os'

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const PORT = 9336
const HOST = 'http://127.0.0.1:3001'
const OUT = path.join(process.cwd(), 'screenshots', 'site')
const profile = path.join(os.tmpdir(), 'site-chrome-' + Date.now())
await mkdir(OUT, { recursive: true })
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', '--disable-gpu', '--force-device-scale-factor=1', 'about:blank'], { stdio: 'ignore' })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
let wsUrl
for (let i = 0; i < 60 && !wsUrl; i++) { try { const l = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); wsUrl = l.find((t) => t.type === 'page')?.webSocketDebuggerUrl } catch {} if (!wsUrl) await sleep(200) }
const ws = new WebSocket(wsUrl)
await new Promise((res) => (ws.onopen = res))
let id = 1
const pending = new Map()
const events = []
ws.onmessage = (ev) => {
  const m = JSON.parse(ev.data)
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m.result); pending.delete(m.id) }
  else if (m.method === 'Runtime.exceptionThrown') events.push(m.params.exceptionDetails?.exception?.description || 'exception')
  else if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') events.push(m.params.args?.map((a) => a.value || a.description).join(' '))
}
const cdp = (method, params = {}) => new Promise((res) => { const i = id++; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })) })
const ev = async (expression) => { const r = await cdp('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true }); if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails.exception?.description || r.exceptionDetails)); return r.result.value }
await cdp('Page.enable'); await cdp('Runtime.enable')

const problems = []
const routes = ['/', '/about', '/education', '/projects', '/arena', '/impact', '/skills', '/contact', '/blog']
let slugArena = null, slugImpact = null

async function setViewport(w, h, touch = false) {
  await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: touch })
  await cdp('Emulation.setTouchEmulationEnabled', { enabled: touch, maxTouchPoints: 5 })
}
async function goto(route) {
  events.length = 0
  await cdp('Page.navigate', { url: HOST + route })
  for (let i = 0; i < 100; i++) {
    await sleep(150)
    if (await ev(`document.readyState === 'complete' && !!document.querySelector('nav, .navbar')`).catch(() => false)) break
  }
  await sleep(1700)
  await ev(`(() => { const st = document.createElement('style'); st.textContent = 'nextjs-portal{display:none!important}'; document.head.append(st); window.scrollTo({ top: 0, behavior: 'instant' }); })()`)
  await sleep(200)
}
async function theme(t) {
  await ev(`localStorage.setItem('theme', ${JSON.stringify(t)}); document.documentElement.setAttribute('data-theme', ${JSON.stringify(t)})`)
  await sleep(400)
}
async function shot(name, full = false) {
  const params = { format: 'png' }
  if (full) {
    const h = await ev(`document.documentElement.scrollHeight`)
    const w = await ev(`innerWidth`)
    params.clip = { x: 0, y: 0, width: w, height: Math.min(h, 2400), scale: 1 }
    params.captureBeyondViewport = true
  }
  const r = await cdp('Page.captureScreenshot', params)
  await writeFile(path.join(OUT, name + '.png'), Buffer.from(r.data, 'base64'))
}
async function audit(route, label, w, h, t, touch = false, full = false) {
  await setViewport(w, h, touch)
  await goto(route)
  await theme(t)
  const info = await ev(`(() => {
    const cs = (sel, prop) => { const el = document.querySelector(sel); return el ? getComputedStyle(el)[prop] : null }
    return {
      scrollW: document.scrollingElement.scrollWidth, innerW: innerWidth, scrollH: document.scrollingElement.scrollHeight,
      bodyBg: getComputedStyle(document.body).backgroundColor,
      bodyColor: getComputedStyle(document.body).color,
      navText: cs('.nav-links a', 'color'),
      accent: getComputedStyle(document.documentElement).getPropertyValue('--accent').trim(),
      bgSurface: cs('.project-card, .glass-panel, .stat-card, .cert-list-row', 'backgroundColor'),
      h1: document.querySelector('h1')?.textContent?.trim().slice(0, 40) || null,
      h1color: cs('h1', 'color'),
    };
  })()`)
  const line = `[${label}] ${route} sw=${info.scrollW}/${info.innerW} bg=${info.bodyBg} text=${info.bodyColor} h1=${info.h1color} nav=${info.navText} accent=${info.accent}`
  console.log(line)
  if (info.scrollW > info.innerW + 1) problems.push(`horizontal scroll ${label} ${route} ${info.scrollW}/${info.innerW}`)
  if (events.length) problems.push(`console errors ${label} ${route}: ${events.slice(0, 2).join(' | ')}`)
  const wantBg = t === 'light' ? 'rgb(246, 239, 228)' : 'rgb(28, 10, 15)'
  if (info.bodyBg !== wantBg) problems.push(`unexpected body bg ${label} ${route}: ${info.bodyBg}`)
  await shot(`${label}-${route === '/' ? 'home' : route.slice(1).replace(/\//g, '-')}`, full)
  return info
}

for (const t of ['dark', 'light']) {
  for (const route of routes) {
    await audit(route, `1280-${t}`, 1280, 800, t, false, route !== '/')
  }
  // first arena/impact case study slug
  await setViewport(1280, 800)
  await goto('/arena'); await theme(t)
  slugArena = await ev(`(document.querySelector('a[href^="/arena/"]') || {}).getAttribute ? document.querySelector('a[href^="/arena/"]').getAttribute('href') : null`)
  await goto('/impact'); await theme(t)
  slugImpact = await ev(`(document.querySelector('a[href^="/impact/"]') || {}).getAttribute ? document.querySelector('a[href^="/impact/"]').getAttribute('href') : null`)
  if (slugArena) await audit(slugArena, `1280-${t}`, 1280, 800, t, false, true)
  if (slugImpact) await audit(slugImpact, `1280-${t}`, 1280, 800, t, false, true)
}
// phone pass
for (const route of ['/', '/about', '/education', '/projects', '/arena', '/impact', '/skills', '/contact', '/certificates']) {
  await audit(route, '390-dark', 390, 800, 'dark', true, false)
}

// Does the theme follow system preference on first visit (no saved choice)?
await setViewport(1280, 800)
await cdp('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'light' }] })
await cdp('Page.navigate', { url: HOST + '/about' })
for (let i = 0; i < 100; i++) { await sleep(150); if (await ev(`document.readyState === 'complete' && !!document.querySelector('h1')`).catch(() => false)) break }
await sleep(1500)
const sys = await ev(`({ saved: localStorage.getItem('theme'), attr: document.documentElement.getAttribute('data-theme'), bg: getComputedStyle(document.body).backgroundColor })`)
console.log('system-preference first visit:', JSON.stringify(sys))
if (sys.attr !== 'light' || sys.bg !== 'rgb(246, 239, 228)') problems.push('system preference light not followed on first visit: ' + JSON.stringify(sys))

console.log('\n=== PROBLEMS ===')
if (!problems.length) console.log('NONE'); else problems.forEach((p) => console.log(' - ' + p))
ws.close(); chrome.kill(); await sleep(300); try { await rm(profile, { recursive: true, force: true }) } catch {}
process.exit(problems.length ? 1 : 0)
