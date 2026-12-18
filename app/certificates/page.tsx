import type { Metadata, Viewport } from 'next'
import { readFileSync } from 'fs'
import path from 'path'
import vm from 'node:vm'
import sharp from 'sharp'
import CertificatesLanding from './CertificatesLanding'
import type { WallEntry } from './CertificatesWall'
import './certificates.css'

const TITLE = 'Certificates | Shanaya Mahendran'
const DESCRIPTION =
  'Certificates and awards earned by Shanaya Mahendran, in a digital folder you can open and a wall you can browse.'

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F6EFE4' },
    { media: '(prefers-color-scheme: dark)', color: '#1C0A0F' },
  ],
}

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/certificates' },
  openGraph: {
    type: 'website',
    title: TITLE,
    description: DESCRIPTION,
    url: '/certificates',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
}

type RawCertificate = {
  src: string
  title: string
  issuer: string
  date: string
  category: string
  verifyUrl?: string
}

const FOLDER_BASE = '/certificate-folder/'

/* Same file the folder loads with a <script> tag: certificate-folder/data.js */
function readCertificates(): RawCertificate[] {
  const source = readFileSync(
    path.join(process.cwd(), 'certificate-folder', 'data.js'),
    'utf8'
  )
  const sandbox: { CERTIFICATES?: unknown } = {}
  vm.runInNewContext(source, sandbox, { timeout: 1000 })
  const list = sandbox.CERTIFICATES
  if (!Array.isArray(list)) return []
  return list.map((item: Record<string, unknown>) => ({
    src: String(item.src ?? ''),
    title: String(item.title ?? ''),
    issuer: String(item.issuer ?? ''),
    date: String(item.date ?? ''),
    category: String(item.category ?? ''),
    verifyUrl:
      typeof item.verifyUrl === 'string' && item.verifyUrl.trim()
        ? item.verifyUrl.trim()
        : undefined,
  }))
}

function encodePath(value: string): string {
  return value.split('/').map(encodeURIComponent).join('/')
}

function thumbPathFor(src: string): string {
  const name = path.basename(src).replace(/\.[^.]+$/, '.webp')
  return `${FOLDER_BASE}assets/thumbs/${encodeURIComponent(name)}`
}

async function buildWallEntries(raw: RawCertificate[]): Promise<WallEntry[]> {
  return Promise.all(
    raw.map(async (cert, index) => {
      let width = 1600
      let height = 1131
      try {
        const meta = await sharp(path.join(process.cwd(), 'certificate-folder', cert.src)).metadata()
        width = meta.width ?? width
        height = meta.height ?? height
      } catch {
        /* keep the default landscape size if the file cannot be read */
      }
      return {
        id: `cert-${index + 1}`,
        title: cert.title,
        issuer: cert.issuer,
        date: cert.date,
        category: cert.category,
        fullSrc: FOLDER_BASE + encodePath(cert.src),
        thumbSrc: thumbPathFor(cert.src),
        width,
        height,
        verifyUrl: cert.verifyUrl,
      }
    })
  )
}

function buildStatsLine(entries: RawCertificate[]): string | null {
  if (entries.length === 0) return null
  const issuers = new Set(entries.map((entry) => entry.issuer.trim()).filter(Boolean)).size
  const years: number[] = []
  for (const entry of entries) {
    for (const match of entry.date.matchAll(/\b(?:19|20)\d{2}\b/g)) {
      years.push(Number(match[0]))
    }
  }
  if (years.length === 0) return null
  const firstYear = Math.min(...years)
  const lastYear = Math.max(...years)
  const span = firstYear === lastYear ? `${firstYear}` : `${firstYear} to ${lastYear}`
  return `${entries.length} certificates from ${issuers} issuers, ${span}.`
}

export default async function CertificatesPage() {
  const raw = readCertificates()
  const hasPlaceholders = raw.some((entry) =>
    [entry.title, entry.issuer, entry.date, entry.category].some((value) =>
      /placeholder/i.test(value)
    )
  )
  const entries = await buildWallEntries(raw)
  const statsLine = hasPlaceholders ? null : buildStatsLine(raw)

  return (
    <div className="certificates-page">
      <CertificatesLanding
        entries={entries}
        showPrivacyLine={false}
        statsLine={statsLine}
      />
    </div>
  )
}
