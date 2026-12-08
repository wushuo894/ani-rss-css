# ANI-RSS Custom CSS

这里收集了一些可直接用于 ANI-RSS 的自定义 CSS 主题。主题已按英文目录整理，每个主题入口统一为 `index.css`，资源放在主题自己的
`assets/` 目录里。

## 构建

```bash
pnpm install
pnpm build
```

构建会递归查找所有主题的 `index.css`，将本地 `@import` 模块合并、压缩后输出到 `dist/`，同时保持原有主题目录结构以及图片、字体、SVG 等资源的路径和文件名。构建入口直接使用 CSS，不需要 `index.html`；部署时请将 `dist/` 作为站点根目录。

## 使用方法

在 ANI-RSS 的自定义 CSS 中填入一行 `@import` 即可：

```css
@import url("https://ani-rss-css.wushuo.top/mygo/index.css");
```

也可以导入多个文件，但建议一次只启用一个完整主题，避免样式互相覆盖。

## 目录结构

```text
mygo/
  index.css
  assets/

random-transparent/
  index.css

minecraft/
  index.css
  assets/

cyberpunk2077/
  index.css
  assets/

bocchi-the-rock/
  index.css
  assets/

frieren/
  index.css
  assets/

seitokai-ni-mo-ana-wa-aru/
  index.css
  assets/

nigumiaomiao/
  index.css
  assets/

k-on/
  index.css
  assets/

panty-and-stocking/
  index.css
  assets/

bunny-girl-senpai/
  index.css
  assets/

mayonaka-heart-tune/
  index.css
  assets/

rick-and-morty/
  index.css
  assets/

quintessential-quintuplets/
  index.css
  assets/

2-5-dimensional-seduction/
  index.css
  assets/

makeine/
  index.css
  assets/

sakura-no-toki/
  index.css
  assets/

sakura-no-toki-2/
  index.css
  README.md
  ai/
  honma/
  makoto/
  rin/
  rina/
  shizuku/
  yuumi/

senren-banka/
  index.css
  assets/

miuix/
  index.css
  index.js

paper/
  index.css

neon/
  index.css

sakura/
  index.css

glass/
  index.css

liquid-glass/
  index.css

terminal/
  index.css

github/
  index.css

calendar/
  index.css

material/
  index.css
  index.js

autobangumi/
  index.css
  index.js
  assets/

acg-wallpaper/
  index.css

acg-starry/
  index.css

acg-peach/
  index.css

acg-cyber/
  index.css

acg-glass/
  index.css

bing-mist/
  index.css

bing-night/
  index.css

genshin-login/
  index.css
  index.js
```

## 主题列表

| 主题               | 入口                           | 说明                                                                                                                                                       |
|--------------------|--------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------|
| MyGO               | `mygo/index.css`               | MyGO 风格主题，背景图和 Logo 已本地化到 `mygo/assets/`，背景优先使用 AVIF/WebP。                                                                           |
| Random Transparent | `random-transparent/index.css` | 随机二次元背景图透明主题，横屏/竖屏使用随机图片接口，保留柔和渐变兜底。                                                                                    |
| Minecraft          | `minecraft/index.css`          | 我的世界风格主题，背景图、苦力怕 SVG 已本地化到 `minecraft/assets/`，背景优先使用 AVIF/WebP。                                                              |
| Cyberpunk 2077     | `cyberpunk2077/index.css`      | 赛博朋克 2077 风格主题，使用 Cyberpunk.net 背景图和 Logo，本地化后配合扫描线与高对比控件。                                                                 |
| Bocchi the Rock!   | `bocchi-the-rock/index.css`    | 孤独摇滚风格主题，使用官方 PC 壁纸、移动端主视觉图和 Logo，本地化后配合粉/黄/蓝乐队配色。                                                                  |
| Sousou no Frieren  | `frieren/index.css`            | 葬送的芙莉莲风格主题，勇者小队夕阳壁纸与标题 Logo，搭配苍月草蓝与暖金旅途配色，自适应浅色与深色模式。                                                      |
| 学生会也有洞！     | `seitokai-ni-mo-ana-wa-aru/index.css` | 学生会也有洞！校园波普风主题，搭配朱红、晴空蓝与青柠绿元气配色，自适应浅色与深色模式。                                                                |
| 尼古喵喵           | `nigumiaomiao/index.css`       | 尼古喵喵街头暗巷猫娘主题，涂鸦琥珀黄 Logo 搭配薄荷青与晴空蓝配色，自适应浅色与深色模式。                                                                  |
| 轻音少女 (K-ON!)   | `k-on/index.css`               | 放学后茶会暖木部室主题，搭配吉太红、奶油金与校服蓝配色，自适应浅色与深色模式。                                                                              |
| 吊带袜天使         | `panty-and-stocking/index.css` | 吊带袜天使美式波普潮酷主题，搭配霓虹粉紫、天使红与闪电黄配色，自适应浅色与深色模式。                                                                        |
| 青春猪头少年       | `bunny-girl-senpai/index.css`  | 湘南七里滨车站与樱岛麻衣主题，搭配澄澈海蓝、暖米校服与暮紫点缀，自适应浅色与深色模式。                                                                      |
| 午夜的倾心旋律     | `mayonaka-heart-tune/index.css` | 广播部暮光与粉蓝新月主题，搭配浪漫粉紫与星夜蓝配色，自适应浅色与深色模式。                                                                                 |
| 瑞克和莫蒂         | `rick-and-morty/index.css`     | 传送门青蓝与荧光酸绿主题，融合蒸汽波迷幻霓虹视觉，自适应浅色与深色模式。                                                                                    |
| 五等分的新娘       | `quintessential-quintuplets/index.css` | 五姐妹与漫天花瓣主题，搭配柔粉主色与五色应援点缀，自适应浅色与深色模式。                                                                            |
| 2.5次元的诱惑      | `2-5-dimensional-seduction/index.css` | 虹光羽毛与甜美天蓝粉红主题，清透梦幻，自适应浅色与深色模式。                                                                                         |
| 败犬女主太多了！   | `makeine/index.css`            | 盛夏晴空积雨云与天台合影主题，搭配汽水蓝、橘橙与柠檬黄配色，自适应浅色与深色模式。                                                                          |
| Sakura no Toki     | `sakura-no-toki/index.css`     | 樱之刻风格主题，使用官网樱花主视觉图和 Logo，两张背景图会定时柔和切换。                                                                                    |
| Sakura no Toki 2   | `sakura-no-toki-2/README.md`   | 樱之刻多壁纸主题，7 个角色变体共用根目录样式，桌面与移动端壁纸均提供 AVIF 和 WebP。                                                                        |
| Senren Banka       | `senren-banka/index.css`       | 千恋＊万花风格主题，使用官网芳乃壁纸和 Logo，桌面/竖屏自适应，搭配朱红、金与青蓝和风配色。                                                                 |
| Miuix (HyperOS)    | `miuix/index.css`              | 小米 HyperOS / Miuix 设计风格主题，配色取自 Miuix 官方 ColorScheme，分层表面 + 大圆角 + 弹簧动画，自适应明暗。可选 `miuix/index.js` 提供平滑圆角与水波纹。 |
| 纸感极简           | `paper/index.css`              | 宋体标题，方角线框，稿纸横纹，自适应浅色与深色模式。                                                                                                       |
| 午夜霓虹           | `neon/index.css`               | 窄体全大写，切角扫光，透视网格（深色模式）。                                                                                                               |
| 樱花物语           | `sakura/index.css`             | 圆体，药丸按钮，飘落花瓣，自适应浅色与深色模式。                                                                                                           |
| 云海玻璃           | `glass/index.css`              | 细体大字距，毛玻璃，流动极光，自适应浅色与深色模式。                                                                                                       |
| 液态玻璃           | `liquid-glass/index.css`       | 复刻 Apple Liquid Glass 折射高光边与胶囊控件，自适应明暗。                                                                                                 |
| 绿光终端           | `terminal/index.css`           | 等宽全大写，`[方括号]` 按钮，CRT 扫描线（深色模式）。                                                                                                      |
| 代码仓库           | `github/index.css`             | GitHub Primer 字栈与 1px 细边框风格，自适应浅色与深色模式。                                                                                                |
| 挂历               | `calendar/index.css`           | 楷体 + DIN 数字，月历方格排版，自适应浅色与深色模式。                                                                                                      |
| 质感设计 M3        | `material/index.css`           | Material Design 3 风格，全圆角胶囊与涟漪动效，自适应明暗。可选 `material/index.js` 提供指针坐标真涟漪与动态取色。                                          |
| AutoBangumi        | `autobangumi/index.css`        | 复刻 AutoBangumi Soft Ink 设计语言，Inter 字栈与填充式控件，自适应明暗。可选 `autobangumi/index.js` 切换布局。                                               |
| 二次元 · 随机壁纸  | `acg-wallpaper/index.css`      | 随机二次元横竖屏壁纸，玻璃药丸与 hover 光晕，自适应明暗。                                                                                                  |
| 二次元 · 星空夜    | `acg-starry/index.css`         | 随机二次元壁纸搭配细线框与星芒外发光（深色模式）。                                                                                                         |
| 二次元 · 蜜桃樱    | `acg-peach/index.css`          | 随机二次元壁纸搭配圆体与蜜桃渐变（浅色模式）。                                                                                                             |
| 二次元 · 电子霓虹  | `acg-cyber/index.css`          | 随机二次元壁纸搭配双层描边与霓虹配色（深色模式）。                                                                                                         |
| 二次元 · 玻璃      | `acg-glass/index.css`          | 随机二次元壁纸搭配可调透明度毛玻璃表面，自适应明暗。                                                                                                       |
| 必应 4K · 晨雾     | `bing-mist/index.css`          | 必应 4K 随机壁纸，衬线标题与摄影画册排法（浅色模式）。                                                                                                     |
| 必应 4K · 夜航     | `bing-night/index.css`         | 必应 4K 随机壁纸，DIN 冷峻字体与实心暗块（深色模式）。                                                                                                     |
| 原神启动 · 登录页  | `genshin-login/index.css`      | 仅作用于登录页的启动器弹窗样式，可与其他主题叠加使用。可选 `genshin-login/index.js` 开启三维天空背景。                                                     |

## 常用导入

MyGO：

```css
@import url("https://ani-rss-css.wushuo.top/mygo/index.css");
```

随机背景透明主题：

```css
@import url("https://ani-rss-css.wushuo.top/random-transparent/index.css");
```

Minecraft：

```css
@import url("https://ani-rss-css.wushuo.top/minecraft/index.css");
```

Cyberpunk 2077：

```css
@import url("https://ani-rss-css.wushuo.top/cyberpunk2077/index.css");
```

Bocchi the Rock!：

```css
@import url("https://ani-rss-css.wushuo.top/bocchi-the-rock/index.css");
```

葬送的芙莉莲：

```css
@import url("https://ani-rss-css.wushuo.top/frieren/index.css");
```

学生会也有洞！：

```css
@import url("https://ani-rss-css.wushuo.top/seitokai-ni-mo-ana-wa-aru/index.css");
```

尼古喵喵：

```css
@import url("https://ani-rss-css.wushuo.top/nigumiaomiao/index.css");
```

轻音少女：

```css
@import url("https://ani-rss-css.wushuo.top/k-on/index.css");
```

Sakura no Toki：

```css
@import url("https://ani-rss-css.wushuo.top/sakura-no-toki/index.css");
```

Sakura no Toki 2（以 `ai` 为例，其他变体见 `sakura-no-toki-2/README.md`）：

```css
@import url("https://ani-rss-css.wushuo.top/sakura-no-toki-2/ai/index.css");
```

Senren Banka（千恋＊万花）：

```css
@import url("https://ani-rss-css.wushuo.top/senren-banka/index.css");
```

Miuix (HyperOS)：

```css
@import url("https://ani-rss-css.wushuo.top/miuix/index.css");
```

## 资源说明

- 静态远程资源已下载到对应主题的 `assets/` 目录，并通过相对路径引用。
- 图片资源尽量同时提供原图、WebP 和 AVIF；CSS 中使用 `image-set()` 让浏览器自动选择更合适的格式。
- `senren-banka` 使用《千恋＊万花》官网下载页提供的芳乃壁纸；官网注明可在个人使用范围内自由使用。
- `random-transparent` 依赖随机图片接口，这类动态资源保留远程访问；主题内仍有渐变兜底，接口慢或失败时不会露出空白背景。
- 中文 CSS 文件名已迁移为英文目录入口，例如旧的 `我的世界.css` 现在对应 `minecraft/index.css`。
- `miuix` 主题还附带可选增强脚本 `miuix/index.js`（平滑圆角、按钮水波纹、品牌名归一），需手动粘贴到 ANI-RSS 的「自定义
  JS」输入框；不粘贴也能正常使用该主题。
- `material`、`autobangumi`、`genshin-login` 同样附带可选增强脚本 `index.js`，不粘贴 JS 也可单独使用对应 `index.css`。
- `autobangumi/assets/` 内包含 OFL 开源协议的 Inter 字体文件与协议文本。
- `acg-*` 与 `bing-*` 系列使用第三方随机壁纸接口，均保留纯色/渐变兜底。
- 主题更新后如果页面没有变化，尝试强制刷新浏览器缓存。
