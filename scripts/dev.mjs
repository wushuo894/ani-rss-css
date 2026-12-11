import {existsSync, readFileSync, statSync} from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import {renderThemesJson, ROOT_DIR, SRC_DIR} from './shared.mjs'

const PORT = Number(process.env.PORT || 5173)
const HOST = process.env.HOST || '0.0.0.0'

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.avif': 'image/avif',
    '.webp': 'image/webp',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml; charset=utf-8',
    '.ico': 'image/x-icon',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.ttf': 'font/ttf',
}

function firstHeader(value) {
    if (!value) return ''
    return String(Array.isArray(value) ? value[0] : value).split(',')[0].trim()
}

function resolveRequestBaseUrl(req, routePrefix = '') {
    if (process.env.THEME_BASE_URL) {
        return process.env.THEME_BASE_URL
    }
    const proto = firstHeader(req.headers['x-forwarded-proto']) || (req.socket.encrypted ? 'https' : 'http')
    const host = firstHeader(req.headers['x-forwarded-host']) || firstHeader(req.headers.host) || `127.0.0.1:${PORT}`
    const forwardedPrefix = firstHeader(req.headers['x-forwarded-prefix']).replace(/\/+$/, '')
    const prefix = forwardedPrefix || routePrefix.replace(/\/+$/, '')
    return `${proto}://${host}${prefix}`
}

const server = http.createServer((req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS')
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate')
    res.setHeader('Pragma', 'no-cache')
    res.setHeader('Expires', '0')

    if (req.method === 'OPTIONS') {
        res.writeHead(204)
        res.end()
        return
    }

    const pathname = decodeURIComponent((req.url || '/').split('?')[0])

    if (pathname === '/themes.json' || pathname.endsWith('/themes.json')) {
        const routePrefix = pathname.slice(0, -'/themes.json'.length)
        const baseUrl = resolveRequestBaseUrl(req, routePrefix)
        const {json} = renderThemesJson(baseUrl)
        res.writeHead(200, {'Content-Type': MIME_TYPES['.json']})
        res.end(json)
        return
    }

    if (pathname === '/' || pathname.endsWith('/') || pathname.endsWith('/index.html')) {
        const indexHtmlPath = path.join(ROOT_DIR, 'index.html')
        if (existsSync(indexHtmlPath)) {
            res.writeHead(200, {'Content-Type': MIME_TYPES['.html']})
            res.end(readFileSync(indexHtmlPath))
            return
        }
    }

    const relPath = pathname.replace(/^\/+/, '')
    const target = path.resolve(SRC_DIR, relPath)
    if (!relPath || !target.startsWith(`${SRC_DIR}${path.sep}`) || !existsSync(target) || !statSync(target).isFile()) {
        res.writeHead(404, {'Content-Type': 'text/plain; charset=utf-8'})
        res.end('Not Found')
        return
    }

    const ext = path.extname(target).toLowerCase()
    res.writeHead(200, {'Content-Type': MIME_TYPES[ext] || 'application/octet-stream'})
    res.end(readFileSync(target))
})

server.listen(PORT, HOST, () => {
    console.log(`➜ ani-rss-css dev server: http://127.0.0.1:${PORT}`)
    console.log(`➜ themes.json:            http://127.0.0.1:${PORT}/themes.json`)
})
