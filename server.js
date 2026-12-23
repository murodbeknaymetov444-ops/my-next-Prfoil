import { createServer } from 'node:http'
import { createReadStream, existsSync, statSync } from 'node:fs'
import { extname, join, normalize, resolve } from 'node:path'
import { gzipSync } from 'node:zlib'

const PORT = Number(process.env.PORT) || 3000
const ROOT = resolve(process.cwd(), 'dist')

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.webmanifest': 'application/manifest+json'
}

const COMPRESSIBLE = new Set(['.html', '.js', '.css', '.json', '.svg', '.txt', '.xml', '.webmanifest'])

function sendFile(req, res, filePath) {
  const ext = extname(filePath).toLowerCase()
  const type = MIME[ext] || 'application/octet-stream'
  const stats = statSync(filePath)
  const headers = {
    'Content-Type': type,
    'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=31536000, immutable',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin'
  }

  const acceptEncoding = req.headers['accept-encoding'] || ''
  if (COMPRESSIBLE.has(ext) && acceptEncoding.includes('gzip')) {
    headers['Content-Encoding'] = 'gzip'
    headers['Vary'] = 'Accept-Encoding'
    res.writeHead(200, headers)
    if (req.method === 'HEAD') return res.end()
    res.end(gzipSync(createReadStream ? requireBuffer(filePath) : Buffer.alloc(0)))
    return
  }

  headers['Content-Length'] = stats.size
  res.writeHead(200, headers)
  if (req.method === 'HEAD') return res.end()
  createReadStream(filePath).pipe(res)
}

let readFileSync
import('node:fs').then((fs) => {
  readFileSync = fs.readFileSync
})

function requireBuffer(filePath) {
  return readFileSync ? readFileSync(filePath) : Buffer.alloc(0)
}

const server = createServer(async (req, res) => {
  try {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { Allow: 'GET, HEAD' })
      return res.end('Method Not Allowed')
    }

    const url = new URL(req.url, 'http://localhost')
    const decoded = decodeURIComponent(url.pathname)
    const safePath = normalize(decoded).replace(/^(\.\.[/\\])+/, '')
    let filePath = join(ROOT, safePath)

    if (!filePath.startsWith(ROOT)) {
      res.writeHead(403)
      return res.end('Forbidden')
    }

    const isAsset = extname(safePath) !== ''
    if (!existsSync(filePath) || statSync(filePath).isDirectory()) {
      if (isAsset) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
        return res.end('Not Found')
      }
      filePath = join(ROOT, 'index.html')
    }

    sendFile(req, res, filePath)
  } catch (error) {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' })
    res.end('Internal Server Error')
  }
})

if (!existsSync(ROOT)) {
  console.warn('[server] dist/ not found — run "npm run build" first.')
}

server.listen(PORT, '0.0.0.0', () => {
  console.log(`NAYMETOV portfolio running on http://0.0.0.0:${PORT}`)
})
