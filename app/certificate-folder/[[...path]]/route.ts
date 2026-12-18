import { readFile } from 'fs/promises'
import path from 'path'
import { NextResponse } from 'next/server'

const ROOT = path.join(process.cwd(), 'certificate-folder')

const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path?: string[] }> }
) {
  const { path: parts = [] } = await params
  if (parts.some((part) => !part || part.startsWith('.'))) {
    return new NextResponse('Not found', { status: 404 })
  }

  const relative = parts.length ? parts.join('/') : 'index.html'
  const file = path.resolve(ROOT, relative)
  if (file !== ROOT && !file.startsWith(ROOT + path.sep)) {
    return new NextResponse('Not found', { status: 404 })
  }

  try {
    const data = await readFile(file)
    const type = TYPES[path.extname(file).toLowerCase()] ?? 'application/octet-stream'
    return new NextResponse(data, {
      headers: {
        'Content-Type': type,
        'Cache-Control': 'public, max-age=0, must-revalidate',
      },
    })
  } catch {
    return new NextResponse('Not found', { status: 404 })
  }
}
