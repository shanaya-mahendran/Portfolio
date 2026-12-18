import { readFileSync, readdirSync } from 'fs'
import vm from 'node:vm'
import path from 'path'

const root = process.cwd()
const folder = path.join(root, 'certificate-folder')
const source = readFileSync(path.join(folder, 'data.js'), 'utf8')
const sandbox = {}
let entries

try {
  vm.runInNewContext(source, sandbox, { timeout: 1000 })
  entries = sandbox.CERTIFICATES
} catch (error) {
  console.error(`Certificate check failed: certificate-folder/data.js could not be read: ${error.message}`)
  process.exit(1)
}

if (!Array.isArray(entries) || entries.length === 0) {
  console.error('Certificate check failed: no certificate entries found in certificate-folder/data.js.')
  process.exit(1)
}

const problems = []

entries.forEach((entry, index) => {
  if (!entry || typeof entry !== 'object') {
    problems.push(`Entry ${index + 1}: is not an object`)
    return
  }
  for (const field of ['src', 'title', 'issuer', 'date', 'category']) {
    const value = entry[field]
    if (typeof value !== 'string' || !value.trim()) {
      problems.push(`Entry ${index + 1}: ${field} is missing`)
    } else if (/placeholder/i.test(value)) {
      problems.push(`Entry ${index + 1}: ${field} "${value}"`)
    }
  }
  if (entry.verifyUrl !== undefined && (typeof entry.verifyUrl !== 'string' || !/^https?:\/\//.test(entry.verifyUrl))) {
    problems.push(`Entry ${index + 1}: verifyUrl must be an http(s) link or omitted`)
  }
})

// No rendered TODO text in the certificates page.
const pageDir = path.join(root, 'app', 'certificates')
for (const name of readdirSync(pageDir)) {
  if (!/\.(tsx?|jsx?)$/.test(name)) continue
  const lines = readFileSync(path.join(pageDir, name), 'utf8').split(/\r?\n/)
  lines.forEach((line, index) => {
    if (/\[TODO\b/i.test(line)) {
      problems.push(`app/certificates/${name}:${index + 1}: rendered TODO text: ${line.trim()}`)
    }
  })
}

if (problems.length > 0) {
  console.error('Certificate check failed: certificate data or page still contains placeholders or TODOs.')
  console.error(problems.join('\n'))
  console.error('Resolve them before building.')
  process.exit(1)
}

console.log(`Certificate data OK: ${entries.length} entries, no placeholders, no rendered TODOs.`)
