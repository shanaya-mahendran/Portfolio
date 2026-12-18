import { mkdir, stat } from 'fs/promises'
import { readFileSync } from 'fs'
import vm from 'node:vm'
import path from 'path'
import sharp from 'sharp'

const root = process.cwd()
const folder = path.join(root, 'certificate-folder')
const source = readFileSync(path.join(folder, 'data.js'), 'utf8')
const sandbox = {}
vm.runInNewContext(source, sandbox, { timeout: 1000 })
const entries = Array.isArray(sandbox.CERTIFICATES) ? sandbox.CERTIFICATES : []

const outDir = path.join(folder, 'assets', 'thumbs')
await mkdir(outDir, { recursive: true })

let made = 0
for (const cert of entries) {
  if (!cert || typeof cert.src !== 'string') continue
  const src = path.join(folder, cert.src)
  const name = path.basename(cert.src).replace(/\.[^.]+$/, '.webp')
  const out = path.join(outDir, name)
  let fresh = false
  try {
    const [a, b] = await Promise.all([stat(src), stat(out)])
    fresh = b.mtimeMs >= a.mtimeMs
  } catch {
    fresh = false
  }
  if (fresh) continue
  const info = await sharp(src)
    .rotate()
    .resize({ width: 600, height: 600, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(out)
  made += 1
  console.log(`thumb: ${cert.src} -> assets/thumbs/${name} (${info.width}x${info.height})`)
}
console.log(`Certificate thumbnails ready: ${entries.length} entries, ${made} generated.`)
