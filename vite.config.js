import path from 'path'
import {existsSync, readdirSync, readFileSync, writeFileSync} from 'node:fs'
import {defineConfig, loadEnv} from 'vite'
import compression from 'vite-plugin-compression'

let dirname = import.meta.dirname;
let srcDir = path.join(dirname, 'src');
const DEFAULT_THEME_BASE_URL = 'https://ani-rss-css.wushuo.top';

const ignoredDirectories = new Set(['.git', '.idea', '.vscode', 'dist', 'node_modules']);

function findThemeEntries(directory, entries = {}) {
    for (const item of readdirSync(directory, {withFileTypes: true})) {
        if (item.isDirectory()) {
            if (!ignoredDirectories.has(item.name)) {
                findThemeEntries(path.join(directory, item.name), entries);
            }
            continue;
        }

        if (['index.css', 'index.js'].includes(item.name)) {
            const filename = path.join(directory, item.name);

            const entryName = path.relative(srcDir, filename)

            entries[entryName] = filename;
        }
    }

    return entries;
}

const themeEntries = findThemeEntries(srcDir);

function renderThemesJson(baseUrl) {
    const cleanBase = String(baseUrl || DEFAULT_THEME_BASE_URL).replace(/\/+$/, '');
    const raw = readFileSync(path.join(dirname, 'themes.json'), 'utf-8');
    const data = JSON.parse(raw);

    if (Array.isArray(data.themes)) {
        data.themes = data.themes.map((theme) => {
            if (!theme?.url || /^https?:\/\//i.test(theme.url)) {
                return theme;
            }
            const cleanPath = String(theme.url).replace(/^\/+/, '');
            return {
                ...theme,
                url: `${cleanBase}/${cleanPath}`,
            };
        });
    }

    return `${JSON.stringify(data, null, 2)}\n`;
}

/**
 * 动态生成 themes.json：
 * - dev 模式：自动注入当前 http://127.0.0.1:<port>（可通过命令行 THEME_BASE_URL 覆盖）
 * - build 模式：优先读取命令行 THEME_BASE_URL，其次读取 .env / .env.local 中的 THEME_BASE_URL
 */
function themesJsonPlugin(buildBaseUrl) {
    let resolvedOutDir = path.join(dirname, 'dist');

    return {
        name: 'ani-rss-themes-json',
        configResolved(config) {
            resolvedOutDir = path.resolve(config.root, config.build.outDir);
        },
        configureServer(server) {
            server.middlewares.use((req, res, next) => {
                const pathname = req.url?.split('?')[0];
                if (pathname !== '/themes.json') {
                    return next();
                }

                const address = server.httpServer?.address();
                const port = typeof address === 'object' && address?.port
                    ? address.port
                    : (server.config.server.port || 5173);
                const baseUrl = process.env.THEME_BASE_URL || `http://127.0.0.1:${port}`;

                res.setHeader('Content-Type', 'application/json; charset=utf-8');
                res.setHeader('Access-Control-Allow-Origin', '*');
                res.end(renderThemesJson(baseUrl));
            });
        },
        closeBundle() {
            writeFileSync(path.join(resolvedOutDir, 'themes.json'), renderThemesJson(buildBaseUrl), 'utf-8');
        }
    };
}

/**
 * 开发模式下将 /<theme>/... 映射到 /src/<theme>/...，
 * 并对 CSS 请求自动附加 ?direct 以返回原始 text/css，方便直接在 ANI-RSS 中 @import 本地预览。
 */
function devThemeRewritePlugin() {
    return {
        name: 'ani-rss-dev-theme-rewrite',
        configureServer(server) {
            server.middlewares.use((req, res, next) => {
                if (!req.url) {
                    return next();
                }

                const [pathname, query = ''] = req.url.split('?');
                if (
                    pathname.startsWith('/@')
                    || pathname.startsWith('/node_modules/')
                    || pathname.startsWith('/src/')
                    || pathname === '/themes.json'
                ) {
                    return next();
                }

                const cleanPath = pathname.replace(/^\/+/, '');
                if (!cleanPath) {
                    return next();
                }

                const targetFile = path.join(srcDir, cleanPath);
                if (!existsSync(targetFile)) {
                    return next();
                }

                const params = new URLSearchParams(query);
                if (cleanPath.endsWith('.css') && !params.has('direct') && !params.has('import')) {
                    params.set('direct', '');
                }
                const nextQuery = params.toString();
                req.url = `/src/${cleanPath}${nextQuery ? `?${nextQuery}` : ''}`;
                next();
            });
        }
    };
}

export default defineConfig(({mode}) => {
    const env = loadEnv(mode, dirname, '');
    const buildBaseUrl = process.env.THEME_BASE_URL || env.THEME_BASE_URL || DEFAULT_THEME_BASE_URL;

    return {
    base: './',
    server: {
        cors: true,
        host: true,
    },
    plugins: [
        themesJsonPlugin(buildBaseUrl),
        devThemeRewritePlugin(),
        compression({
            filter: true,
            // 输出压缩日志
            verbose: true,
            // 是否禁用压缩
            disable: false,
            // 对超过10KB的文件进行压缩
            threshold: 1024,
            // 使用gzip压缩
            algorithm: 'gzip',
            // 压缩后文件的扩展名
            ext: '.gz'
        }),
    ],
    build: {
        outDir: 'dist',
        emptyOutDir: true,
        assetsInlineLimit: 0,
        cssCodeSplit: true,
        cssMinify: 'lightningcss',
        chunkSizeWarningLimit: 1024,
        rollupOptions: {
            input: themeEntries,
            output: {
                entryFileNames: '[name]',
                assetFileNames: (assetInfo) => {
                    let {originalFileName} = assetInfo;
                    let normalized = originalFileName.replace(/^src[\\/]/, '');

                    let extname = path.extname(normalized);

                    if (['.css', '.js'].includes(extname)) {
                        return normalized;
                    }

                    let dir = path.dirname(normalized);
                    return `${dir}/[name]-[hash].[ext]`
                },
            }
        }
    }
    };
})
