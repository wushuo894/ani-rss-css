import {createHash} from 'node:crypto'
import {existsSync, mkdirSync, readFileSync, rmSync, writeFileSync} from 'node:fs'
import path from 'node:path'
import {gzipSync} from 'node:zlib'
import {transform as esbuildTransform} from 'esbuild'
import {bundleAsync as bundleCss, transform as transformCss} from 'lightningcss'
import {DIST_DIR, findThemeEntries, loadThemeBaseUrl, renderThemesJson, ROOT_DIR, SRC_DIR} from './shared.mjs'

const GZIP_THRESHOLD = 1024
const GZIP_EXTS = new Set(['.css', '.js', '.json', '.svg', '.html'])

const startTime = performance.now()
rmSync(DIST_DIR, {recursive: true, force: true})
mkdirSync(DIST_DIR, {recursive: true})

/** 已复制到 dist 的静态资源缓存：源绝对路径 -> dist 相对路径（posix） */
const copiedAssets = new Map()
let gzipCount = 0

function writeOutput(relPath, content) {
    const outPath = path.join(DIST_DIR, relPath)
    mkdirSync(path.dirname(outPath), {recursive: true})
    const buf = Buffer.isBuffer(content) ? content : Buffer.from(content)
    writeFileSync(outPath, buf)

    const ext = path.extname(relPath).toLowerCase()
    if (GZIP_EXTS.has(ext) && buf.length >= GZIP_THRESHOLD) {
        writeFileSync(`${outPath}.gz`, gzipSync(buf, {level: 9}))
        gzipCount++
    }
}

function emitHashedAsset(sourceAbsPath) {
    const cached = copiedAssets.get(sourceAbsPath)
    if (cached) return cached

    const buf = readFileSync(sourceAbsPath)
    const hash = createHash('sha256').update(buf).digest('base64url').slice(0, 8)
    const relFromSrc = path.relative(SRC_DIR, sourceAbsPath).replace(/\\/g, '/')
    const parsed = path.posix.parse(relFromSrc)
    const hashedRel = path.posix.join(parsed.dir, `${parsed.name}-${hash}${parsed.ext}`)

    writeOutput(hashedRel, buf)
    copiedAssets.set(sourceAbsPath, hashedRel)
    return hashedRel
}

function rewriteAssetUrl(rawUrl, sourceAbsPath, entryAbsPath) {
    const trimmed = rawUrl.trim()
    if (!trimmed || /^(?:https?:|data:|blob:|#|\/\/)/i.test(trimmed)) {
        return rawUrl
    }

    const [cleanUrl, suffix = ''] = trimmed.split(/(?=[?#])/)
    const assetAbsPath = path.resolve(path.dirname(sourceAbsPath), cleanUrl)
    if (!existsSync(assetAbsPath)) {
        throw new Error(`资源不存在: ${rawUrl}（引用自 ${path.relative(SRC_DIR, sourceAbsPath)}）`)
    }

    const hashedRel = emitHashedAsset(assetAbsPath)
    const entryDirRel = path.posix.dirname(path.relative(SRC_DIR, entryAbsPath).replace(/\\/g, '/'))
    let rel = path.posix.relative(entryDirRel, hashedRel)
    if (!rel.startsWith('.')) {
        rel = `./${rel}`
    }
    return `${rel}${suffix}`
}

const entries = findThemeEntries()
let cssCount = 0
let jsCount = 0

for (const entry of entries) {
    if (entry.ext === '.css') {
        const {code} = await bundleCss({
            filename: entry.fullPath,
            minify: true,
            resolver: {
                read(filePath) {
                    const transformed = transformCss({
                        filename: filePath,
                        code: readFileSync(filePath),
                        visitor: {
                            Url(url) {
                                return {
                                    ...url,
                                    url: rewriteAssetUrl(url.url, filePath, entry.fullPath),
                                }
                            },
                        },
                    })
                    return Buffer.from(transformed.code).toString('utf-8')
                },
            },
        })
        writeOutput(entry.relPath, Buffer.from(code))
        cssCount++
    } else if (entry.ext === '.js') {
        const source = readFileSync(entry.fullPath, 'utf-8')
        const {code} = await esbuildTransform(source, {
            minify: true,
            loader: 'js',
            sourcefile: entry.relPath,
        })
        writeOutput(entry.relPath, code)
        jsCount++
    }
}

const baseUrl = loadThemeBaseUrl()
const {json, relativeUrls} = renderThemesJson(baseUrl)
const missing = relativeUrls.filter((rel) => !existsSync(path.join(DIST_DIR, rel)))
if (missing.length) {
    throw new Error(`themes.json 中存在未构建出的主题路径:\n  - ${missing.join('\n  - ')}`)
}
writeOutput('themes.json', json)

const indexHtmlPath = path.join(ROOT_DIR, 'index.html')
if (existsSync(indexHtmlPath)) {
    writeOutput('index.html', readFileSync(indexHtmlPath))
}

const elapsed = Math.round(performance.now() - startTime)
console.log(
    `✓ 构建完成 (${elapsed}ms) — ${cssCount} CSS, ${jsCount} JS, ${copiedAssets.size} 资源, ${gzipCount} gzip (base: ${baseUrl})`
)
