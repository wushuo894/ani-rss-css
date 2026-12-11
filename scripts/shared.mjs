import {existsSync, readdirSync, readFileSync} from 'node:fs'
import path from 'node:path'

export const ROOT_DIR = path.resolve(import.meta.dirname, '..')
export const SRC_DIR = path.join(ROOT_DIR, 'src')
export const DIST_DIR = path.join(ROOT_DIR, 'dist')
export const DEFAULT_THEME_BASE_URL = 'https://ani-rss-css.wushuo.top'

/** 解析 .env / .env.local 中的键值对（后者优先，环境变量优先级最高） */
function readEnvFile(filePath) {
    if (!existsSync(filePath)) return {}
    const env = {}
    for (const rawLine of readFileSync(filePath, 'utf-8').split(/\r?\n/)) {
        const line = rawLine.trim()
        if (!line || line.startsWith('#')) continue
        const eq = line.indexOf('=')
        if (eq === -1) continue
        const key = line.slice(0, eq).trim()
        let val = line.slice(eq + 1).trim()
        if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
            val = val.slice(1, -1)
        }
        env[key] = val
    }
    return env
}

export function loadThemeBaseUrl() {
    const fileEnv = {
        ...readEnvFile(path.join(ROOT_DIR, '.env')),
        ...readEnvFile(path.join(ROOT_DIR, '.env.local')),
    }
    return process.env.THEME_BASE_URL || fileEnv.THEME_BASE_URL || DEFAULT_THEME_BASE_URL
}

/** 扫描 src 下全部主题入口（index.css / index.js） */
export function findThemeEntries(directory = SRC_DIR, list = []) {
    for (const item of readdirSync(directory, {withFileTypes: true})) {
        const fullPath = path.join(directory, item.name)
        if (item.isDirectory()) {
            findThemeEntries(fullPath, list)
            continue
        }
        if (item.name === 'index.css' || item.name === 'index.js') {
            list.push({
                fullPath,
                relPath: path.relative(SRC_DIR, fullPath).replace(/\\/g, '/'),
                ext: path.extname(item.name),
            })
        }
    }
    return list
}

/** 读取并渲染 themes.json，将相对路径补全为完整 URL */
export function renderThemesJson(baseUrl) {
    const cleanBase = String(baseUrl || DEFAULT_THEME_BASE_URL).replace(/\/+$/, '')
    const raw = readFileSync(path.join(ROOT_DIR, 'themes.json'), 'utf-8')
    const data = JSON.parse(raw)
    const relativeUrls = []

    if (Array.isArray(data.themes)) {
        data.themes = data.themes.map((theme) => {
            if (!theme?.url || /^https?:\/\//i.test(theme.url)) {
                return theme
            }
            const cleanPath = String(theme.url).replace(/^\/+/, '')
            relativeUrls.push(cleanPath)
            return {
                ...theme,
                url: `${cleanBase}/${cleanPath}`,
            }
        })
    }

    return {
        json: `${JSON.stringify(data, null, 2)}\n`,
        relativeUrls,
    }
}
