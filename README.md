# ANI-RSS Custom CSS

这里收集了可直接用于 ANI-RSS 的自定义 CSS 主题。所有主题按英文目录存放在 `src/` 下，每个主题入口统一为 `index.css`，静态资源放在各自主题的 `assets/` 目录中。

> 完整主题清单、标签与在线地址请直接查看 [`themes.json`](./themes.json) 或在 ANI-RSS 内置主题市场中浏览。

## 构建

```bash
pnpm install
pnpm build
```

构建会递归扫描 `src/` 下所有主题的 `index.css` / `index.js`，将本地 `@import` 模块合并、压缩后平铺输出到 `dist/`（保持 `<theme>/index.css` 与 `assets/` 的目录结构），并复制 `themes.json` 至 `dist/`。部署时将 `dist/` 作为站点根目录即可。

## 使用方法

在 ANI-RSS 的「设置 → 基本设置 → 页面设置 → 自定义 CSS」中填入对应主题的 `@import` 地址即可：

```css
@import url("https://ani-rss-css.wushuo.top/mygo/index.css");
```

- 可同时导入多个文件，但建议一次只启用一个完整主题，避免样式互相覆盖。
- 部分主题附带可选增强脚本（`index.js`），可按需粘贴到「自定义 JavaScript」中；不粘贴也可正常使用对应 CSS。

## 目录结构

```text
ani-rss-css/
├── src/
│   └── <theme-name>/
│       ├── index.css      # 主题入口样式
│       ├── index.js       # 可选增强脚本
│       └── assets/        # 本地化图片、字体、SVG 等资源
├── themes.json            # 主题索引与元信息
├── vite.config.js         # 构建配置
└── dist/                  # 构建产物（站点根目录）
```

## 资源与注意事项

- 静态图片与字体资源已尽量本地化至对应主题的 `assets/` 目录，并通过相对路径引用。
- 背景图片优先提供 AVIF / WebP 多格式，借助 `image-set()` 由浏览器自动选择最优格式。
- 依赖随机壁纸接口的主题均内置纯色或渐变兜底，接口异常时不会出现空白背景。
- 主题更新后如界面未立即生效，请尝试强制刷新浏览器缓存。
