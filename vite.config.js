import path from 'path'
import {existsSync, readdirSync} from 'node:fs'
import {defineConfig} from 'vite'
import compression from 'vite-plugin-compression'

let dirname = import.meta.dirname;
let srcDir = path.join(dirname, 'src');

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

export default defineConfig({
    base: './',
    server: {
        cors: true,
        host: true,
    },
    plugins: [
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
})
