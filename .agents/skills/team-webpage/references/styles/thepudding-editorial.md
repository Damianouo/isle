# thepudding-editorial｜The Pudding 數據敘事編輯風規格

## 1. 設計哲學

- **每篇文章是一件作品，首頁是展架**：首頁只做「目錄」，一格一篇，顏色與構圖由該篇自己決定。
  站本身守住白底、黑字、極少 UI，把視覺聲量讓給各篇的截圖與它的單色底。
- **一篇一個高飽和底色**：卡片的方形底色（`--story-bg`）每篇不同（紫 `#9a4cad`、黃 `#fbcd51`、粉 `#f693ff`、
  橘 `#e68f33`、藍 `#4c82b8`、青 `#41b8be`⋯⋯），截圖貼著底部、左右各留 16px，像拍立得。
- **三種聲音分工**：標題用粗重的壓縮襯線（編輯感、有重量），內文用襯線（長文可讀），
  編號、日期、圖例、篩選標籤一律用等寬大寫（資料感、機器感）。三種不混用。
- **俏皮但不花**：貼紙式手繪圖示、logo 微傾斜 -4deg、hover 時傾斜放大 1.05，
  其餘版面方正克制，圓角只有 2 到 6px，零陰影。
- **文章內頁讓資料說話**：奶油底、650px 窄欄正文、圖表放寬到 980 到 1200px、
  圖旁用文字直接標註（annotation）而不是靠圖例解讀；sticky 圖表固定，步驟文字滑過去，圖隨之變化。

## 2. 色彩系統（實測值）

### 站體（首頁、頁尾、選單）

| 用途 | 色值 | 說明 |
|------|------|------|
| 白（首頁底） | `#ffffff` | 首頁 body 底、輸入框底 |
| 墨黑（主字） | `#262626`（gray-900） | 首頁內文、標題、圖示描邊、頁尾與側選單底 |
| 次要灰 | `#6d6d6d`（gray-600） | 卡片 tease 說明、hover 連結色 |
| 邊線灰 | `#cacaca`（gray-300） | `--color-border`、選取底色 |
| 淡灰底 | `#f7f7f7`／`#efefef` | 輸入框底（gray-50）、預設卡片底（gray-100） |
| 螢光綠 | `#3ae660` | focus 外框（`--color-focus`），只在鍵盤聚焦出現 |
| 標記黃 | `#e5e338` | `mark` 螢光筆 |
| 站內品牌色 | 紫 `#a239ca`、藍 `#4717f6`、紅 `#ff533d` | 變數有定義，首頁幾乎不直接上色 |

### 首頁卡片底色（每篇一個，`--story-bg` 行內指定）

`#9a4cad` 紫、`#fbcd51` 黃、`#f693ff` 粉、`#e68f33` 橘、`#f0e4a8` 米黃、`#4c82b8` 藍、`#b51670` 莓紅、
`#bba0ef` 薰衣草、`#41b8be` 青、`#f0d0d3` 淡粉、`#33b9de` 天藍、`#c2d932` 萊姆、`#fde300` 檸檬黃。
規則：中高飽和、彼此不同、不用深色，讓截圖（常為深或白）跳出來。

### 文章內頁（《essential-words》實測）

| 用途 | 色值 | 說明 |
|------|------|------|
| 奶油底 | `#fffff1` | 內頁 body 底 |
| 內文灰 | `#575757` | 全文字色（標題、內文、連結同色） |
| 圖表強調橘 | `#ffaa4a` | 資料帶／標記，語意「被移除」 |
| 圖表強調粉 | `#f493ff` | 資料帶／標記，語意「新增」 |
| 中性帶（沙色） | `#d9d2b8`／`#f0f0d6` | 不變或背景資料帶 |
| 圖例框線 | `oklch(87% 0 0)`（≈ `#dedede`） | 1px 框 |
| 分類色盤（色盲友善，Paul Tol） | `#4477AA #EE6677 #228833 #CCBB44 #66CCEE #AA3377 #BBBBBB` | 多類別圖表用 |

單篇可以完全換肌：《life after death?》是深紫黑底 `#0d0815`、文字 `#fff`、強調薰衣草 `#cfa4ff`、
面板 `#1a0c2b`。結論：**站體固定，每篇自訂 3 到 4 色，用 CSS 變數切換**。

## 3. 字體系統（實測階層）

原站字體皆為授權字型（Gooper SemiCondensed、Atlas Grotesk、Atlas Typewriter、Tiempos Text），**不可取用**。
開源替代：

```css
--pd-serif-display: "Fraunces", "DM Serif Display", "Noto Serif TC", serif;   /* Gooper 替代：粗重標題，字重 800 到 900 */
--pd-serif-text:    "Source Serif 4", "Newsreader", "Noto Serif TC", serif;   /* Tiempos Text 替代：長文內文 */
--pd-sans:          "Hanken Grotesk", "Inter", "Noto Sans TC", sans-serif;     /* Atlas Grotesk 替代：說明、byline */
--pd-mono:          "IBM Plex Mono", "Space Mono", ui-monospace, monospace;    /* Atlas Typewriter 替代：標籤、日期、編號 */
--pd-sans-article:  "Source Sans 3", "Noto Sans TC", sans-serif;               /* 內頁圖表註解，原站本來就用此開源字 */
```

### 首頁

| 層級 | 實測 | 字型 | 備註 |
|------|------|------|------|
| 卡片標題 h3 | 32px／行高 32px／字距 -0.8px／粗體（`<strong>`） | serif-display | 全小寫英文，行高 1 |
| 卡片說明 tease | 16px／22.4px／`#6d6d6d` | sans | 一到兩行 |
| 編號、月份 | 14px／大寫／`#262626` | mono | 編號外加 1px 膠囊框 |
| 篩選標籤 | 12.8px／大寫 | mono | 配 48px 貼紙圖示 |
| 品牌副標 | 14px／18.55px | sans | 「A digital publication that…」 |
| 搜尋輸入 | 16px | mono | 框 `1px solid rgba(48,48,48,.4)`，圓角 6px，padding 8px |

### 文章內頁

| 層級 | 實測 | 字型 |
|------|------|------|
| 內文 p | 20px／29px／`#575757` | serif-text |
| 文章 H1 | 48px／行高 69.6px／500 | serif-text（內頁標題比首頁輕） |
| 章節 H2 | 32px／38.4px／字距 3%／全大寫／上邊距 80px、下 20px | serif-text |
| 圖表標題 H3 | 28px／33.6px／400 | serif-text |
| 圖上標註 annotation | 18px／21.6px | serif-text |
| byline | 18px／27.9px | sans-article |
| 圖表註腳 chart-note | 14px／20.3px | sans-article |
| 圖例 legend | 13px／600／大寫／字距 2% | mono |

字重只用 400／500／700 三檔；標題堆疊靠字型本身的重量，不靠裝飾。

## 4. 版面與間距

- **首頁**：容器 `max-width: 1280px`、左右 padding 16px；頂部三欄（左品牌副標、中 logo、右三個貼紙連結）；
  下方一列搜尋＋六個篩選圖示（Our Faves／Popular／Updating／Your Input／Video／Audio）；
  再下為三欄卡片（桌面每欄 ≈389px，li 內距 `32px 16px`）。
- **卡片結構**：上排「編號膠囊（左）＋月份（右）」→ 1:1 彩色方塊（內含底對齊的截圖，寬 `100% - 32px`，比例 6/7）→
  標題 → 說明。卡片本身無框無陰影無圓角。
- **文章內頁容器寬度（`--max-*` 變數）**：正文 `650px`、中寬 `900px`、圖表 `1200px`；左右安全邊距 `1rem`。
  scrollytelling 舞台實測 980px 寬、800px 高。
- **垂直節奏**：`.story-section` 下邊距 128px；H2 上 80px 下 20px；步驟文字下 padding 80px。
- **圓角尺度**：`--radius-xs .125rem`、`sm .25rem`、`md .5rem`、`lg 1rem`；首頁全站 `--border-radius: 3px`，
  按鈕實測 2px，膠囊（編號）28px。
- **頁尾**：墨黑 `#262626` 側選單（右側抽屜，360px 寬，fixed）；頁尾本體白底，上邊距 60px，
  含 Patreon／訂閱貼紙圖示並排，圖示 180px 寬、-2deg 到 2deg 微傾斜。
- **響應式**：卡片 h3 在窄螢幕以 `clamp(24px, 6vw, 28px)`；padded 寬 `80vw`→手機 `90vw`。
- **暗色**：站體有 `prefers-color-scheme: dark` 規則（bg 換成 `#191919`、字 `#efefef`）。

## 5. 元件規格

### 編號膠囊〔實測〕
`#225`：mono 14px 大寫、`border: 1px solid #262626`、`border-radius: 2em`（實測 28px）、寬 4em、padding 4px、置中。

### 故事卡片〔實測〕
無邊框。`.screenshot`：`aspect-ratio: 1/1; position: relative; overflow: hidden; background: var(--story-bg)`；
內圖 `position:absolute; bottom:0; left:50%; transform: translate(-50%) scale(1)`，hover 變 `scale(1.05)`。

### 篩選列〔實測〕
`<button>` 無底無框、`border-radius: 2px`、mono 12.8px 大寫白（在深色選單）或黑；圖示 48px，
預設 `rotate(2deg)`，hover `rotate(-4deg) scale(1.05)`（偶數個 `-6deg`）；按鈕間距 `margin: 0 16px 0 -8px`。
選中狀態（active）只用 `opacity` 區分，過渡 `.1s`。

### 搜尋框〔實測〕
白底、mono 16px、`1px solid rgba(48,48,48,.4)`、圓角 6px、padding 8px、寬 192px、高 36px。

### 主按鈕（站內極少）〔實測〕
`button:hover { background: var(--color-button-hover) }`，預設按鈕色 `#262626` 底、`#efefef` 字，hover 變 `#4e4e4e`。
首頁沒有填色大按鈕；「More」類按鈕 hover 是 `translateY(-4px)` ＋換灰底。**偽元素：實測首頁按鈕與卡片的
`::before`／`::after` 皆為 none**，沒有厚度或遮罩技巧。

### 圖例 legend〔實測，內頁〕
mono 13px／600／大寫／字距 2%，奶油底，`1px solid oklch(87% 0 0)`，圓角 4px，padding 8px，上邊距 32px。
項目前放小色塊或字母 A 作色彩對照（「Added to 2023 list」「Removed from 1953」）。

### 圖上標註 annotation〔實測，內頁〕
serif 18px／21.6px，最大寬約 228px，直接放在圖表空白處；關鍵詞用 `padding: 0 5.6px` 的標記，
色同圖表強調色（橘或粉），像螢光筆圈出來。不使用引線外的任何框或陰影。

### 圖表註腳 chart-note〔實測〕
sans-article 14px／20.3px／`#575757`，寬 650px，上邊距 16px、下 40px，開頭固定「Data source:」。

### 連結〔實測〕
與內文同色，`text-decoration: underline 2px`，顏色同字色；首頁 hover 變 `#6d6d6d`（並可加 `2px underline`）。

### sticky 舞台＋步驟（scrollytelling）〔實測結構〕
- `.chart-overlay-stage`：`position: sticky; top: 80px; width: 980px; height: 800px`。
- `.chart-overlay-steps`：緊接其後，`margin-top: -800px`（把步驟疊到舞台上方）；
  每步 `padding-bottom: 80px`，步驟文字本身 20px serif、透明底、無卡片框。
- 步驟之間用 `chart-overlay-step-spacer` 空白撐距離，讓每個步驟對應一段捲動。

## 6. 可複用 CSS 起手式

可直接貼進 html 執行（字型走 Google Fonts，離線時自動退回系統襯線與等寬）。

```html
<!doctype html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,800;9..144,900&family=Hanken+Grotesk:wght@400;700&family=IBM+Plex+Mono:wght@400;500&family=Source+Serif+4:wght@400;500&family=Noto+Serif+TC:wght@400;700&display=swap">
<style>
:root {
  --pd-ink: #262626; --pd-muted: #6d6d6d; --pd-line: #cacaca; --pd-bg: #fff;
  --pd-cream: #fffff1; --pd-prose: #575757;
  --pd-orange: #ffaa4a; --pd-pink: #f493ff; --pd-sand: #d9d2b8; --pd-focus: #3ae660;
  --pd-display: "Fraunces", "DM Serif Display", "Noto Serif TC", serif;
  --pd-text: "Source Serif 4", "Noto Serif TC", Georgia, serif;
  --pd-sans: "Hanken Grotesk", "Noto Sans TC", system-ui, sans-serif;
  --pd-mono: "IBM Plex Mono", ui-monospace, Menlo, Consolas, monospace;
  --pd-tilt: 2deg; --pd-fast: .25s;
}
* { box-sizing: border-box; }
body { margin: 0; background: var(--pd-bg); color: var(--pd-ink); font: 16px/1.4 var(--pd-sans); }
a:focus-visible { outline: 2px solid var(--pd-focus); }

/* 首頁目錄 */
.pd-wrap { max-width: 1280px; margin: 0 auto; padding: 0 16px; }
.pd-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 32px 32px; list-style: none; margin: 0; padding: 32px 0; }
.pd-story a { display: block; color: inherit; text-decoration: none; }
.pd-info { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;
  font: 14px var(--pd-mono); text-transform: uppercase; transition: transform var(--pd-fast); }
.pd-id { border: 1px solid var(--pd-ink); border-radius: 2em; width: 4em; padding: 4px; text-align: center; }
.pd-shot { position: relative; aspect-ratio: 1; overflow: hidden; background: var(--bg, #ddd); }
.pd-shot > div { position: absolute; left: 50%; bottom: 0; width: calc(100% - 32px); aspect-ratio: 6 / 7;
  background: #1c1c1c; color: #fff; padding: 12px; font-size: 12px; transform: translateX(-50%) scale(1);
  transition: transform var(--pd-fast); }
.pd-story:hover .pd-info { transform: translateY(-4px); }
.pd-story:hover .pd-shot > div { transform: translateX(-50%) scale(1.05); }
.pd-title { margin: 12px 0 8px; font: 900 32px/1 var(--pd-display); letter-spacing: -.8px; text-transform: lowercase; }
.pd-tease { margin: 0; color: var(--pd-muted); }

/* 文章內頁 */
.pd-article { background: var(--pd-cream); color: var(--pd-prose); font: 20px/29px var(--pd-text); padding: 48px 16px 128px; }
.pd-prose { max-width: 650px; margin: 0 auto; }
.pd-article h1 { font: 500 48px/1.45 var(--pd-text); margin: 0 0 8px; }
.pd-article h2 { font: 400 32px/1.2 var(--pd-text); letter-spacing: .03em; text-transform: uppercase; margin: 80px 0 20px; }
.pd-article h3 { font: 400 28px/1.2 var(--pd-text); margin: 0 0 8px; }
.pd-article a { color: inherit; text-decoration: underline 2px; }
.pd-note { font: 14px/1.45 var(--pd-sans); margin: 16px 0 40px; }
.pd-legend { display: inline-flex; gap: 16px; padding: 8px; border: 1px solid #dedede; border-radius: 4px;
  font: 600 13px var(--pd-mono); letter-spacing: .02em; text-transform: uppercase; }
.pd-hl { padding: 0 .35em; background: linear-gradient(transparent 35%, var(--pd-hl, var(--pd-orange)) 35% 90%, transparent 90%); }

/* scrollytelling：sticky 舞台＋步驟 */
.pd-chart { max-width: 980px; margin: 0 auto; }
.pd-stage { position: sticky; top: 80px; height: 520px; display: flex; align-items: flex-end; gap: 6px; }
.pd-bar { flex: 1; background: var(--pd-sand); transition: height .5s ease-in, background .5s; }
.pd-steps { margin-top: -520px; position: relative; pointer-events: none; }
.pd-step { height: 70vh; display: flex; align-items: center; }
.pd-step p { max-width: 300px; margin: 0; padding: 12px; background: var(--pd-cream); pointer-events: auto; }
@media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
</style>
</head>
<body>
<div class="pd-wrap"><ul class="pd-grid">
  <li class="pd-story" style="--bg:#f693ff"><a href="#article">
    <div class="pd-info"><span class="pd-id">#224</span><span>Oct 2026</span></div>
    <div class="pd-shot"><div>圖表截圖放這裡</div></div>
    <h3 class="pd-title">english vocab lists</h3><p class="pd-tease">How the words we teach changed.</p></a></li>
  <li class="pd-story" style="--bg:#fbcd51"><a href="#article">
    <div class="pd-info"><span class="pd-id">#223</span><span>Aug 2026</span></div>
    <div class="pd-shot"><div>圖表截圖放這裡</div></div>
    <h3 class="pd-title">mowing experiment</h3><p class="pd-tease">Why some people mow a lawn better.</p></a></li>
</ul></div>

<article id="article" class="pd-article">
  <div class="pd-prose">
    <h1>From Goat to Despite</h1>
    <p>By <a href="#">作者名</a></p>
    <h2>The Expanding World</h2>
    <h3>新詞表更偏抽象概念</h3>
    <p>Each band is one semantic category. <span class="pd-hl">被移除的詞</span> 與
       <span class="pd-hl" style="--pd-hl:var(--pd-pink)">新增的詞</span> 以螢光筆標出。</p>
    <div class="pd-legend"><span>A Added</span><span>A Removed</span></div>
    <p class="pd-note">Data source: 資料來源寫在圖下方，14px。</p>
  </div>
  <div class="pd-chart">
    <div class="pd-stage" id="stage">
      <div class="pd-bar" style="height:30%"></div><div class="pd-bar" style="height:55%"></div>
      <div class="pd-bar" style="height:80%"></div><div class="pd-bar" style="height:45%"></div>
      <div class="pd-bar" style="height:65%"></div>
    </div>
    <div class="pd-steps">
      <div class="pd-step" data-hl="2"><p>第一步：最高的那條是整體最大類別。</p></div>
      <div class="pd-step" data-hl="0"><p>第二步：最低的那條掉得最多。</p></div>
    </div>
  </div>
</article>
<script>
const bars = document.querySelectorAll('.pd-bar');
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  bars.forEach((b, i) => b.style.background = i == e.target.dataset.hl ? 'var(--pd-orange)' : 'var(--pd-sand)');
}), { rootMargin: '-45% 0px -45% 0px' });
document.querySelectorAll('.pd-step').forEach(s => io.observe(s));
</script>
</body>
</html>
```

> 注意：`.pd-steps` 用負 margin 疊在 sticky 舞台上，舞台高度與負 margin 數值要一致（原站為 800px，此處 520px）。

## 7. 文案語氣

- 標題是**短句小寫、好奇心導向的主題詞**：「life after death?」「mowing experiment」「english vocab lists」，
  不用句號、不寫行銷口號；有些用提問。
- 說明（tease）一句話交代「這篇在問什麼」，口語、具體、帶一點人味：
  「A room of thousands of humans wrestling with what comes after it all.」
- 品牌副標像一句承諾：數位出版物，「explains ideas debated in culture with visual essays」。
- 文章內頁小標用名詞片語（The Expanding World、Harder to Picture）；圖表標題用**完整結論句**
  （「The New List Devotes More Space to Abstract Concepts」），讀者掃標題就知道結論。
- 圖註腳一律「Data source:」開頭；數字與百分比直接寫在圖上。
- 繁中套用建議：標題短句不加句號，圖表標題寫成結論句，說明一句話不超過 30 字。

## 8. 抽取來源與日期

- 2026-10-08，`https://pudding.cool/`（英文站，未做繁中導向）首頁，與內頁
  `https://pudding.cool/2026/07/essential-words/`（《How the Words We Teach English Language Learners Changed》），
  內建瀏覽器 1280×800，computedStyle 與 `:root` CSS 變數／規則文字實測。另短暫看了 `/2026/10/lifeafter/`
  （深色沉浸式單篇，僅取其色票作為「單篇可自訂肌理」佐證）。
- 實測範圍：首頁標題／卡片／篩選列／搜尋框／側選單、內頁字級階層與寬度變數、sticky 結構、圖例與註腳、
  hover 過渡規則。**未實測**：各篇圖表的 SVG 軸線與刻度細節（SVG text 未成功取到）、行動版斷點的實際外觀、
  暗色模式實際畫面、聲音／影片類型卡片。
- **Gooper、Atlas Grotesk、Atlas Typewriter、Tiempos 與 The Pudding 的 logo、手繪貼紙圖示、各篇插畫與截圖**
  皆為品牌或作者資產，不得取用；本檔只提供結構與數值。
