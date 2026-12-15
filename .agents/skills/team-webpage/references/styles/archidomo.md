# archidomo｜Archidomo 建築高質感形象站規格

> **語系**：原站為法文（`lang="fr-fr"`，另有英文版 `/en/`）。複用到繁中時看第 3 章末的〈繁中改造〉，
> 尤其「大寫字距」在中文沒有對應，必須改用字距加粗細對比來重建。

## 1. 設計哲學

- **攝影是主角，介面退後**：首屏就是 100% 寬的建築照，文字只有一段 24px 短句；整站沒有陰影、
  沒有圓角，所有「質感」都來自照片、留白與字體對比。
- **一個超大 wordmark 當門面**：頁首 `ARCHIDOMO` 是一個 SVG（viewBox 1880×159，實際 1253×106px），
  字母間距被撐到佔滿整列，每頁頂端都出現，首頁白字、內頁黑字。這是「超寬字距大寫」的唯一來源，
  **內文標題並沒有用大寫字距**（實測各文字層 letter-spacing 皆為 normal）。
- **三種字體分工清楚**：Canela Light 襯線做大標與引言（情感），Maison Neue 無襯線做導覽與內文（資訊），
  Maison Neue Mono 大寫做標籤與按鈕（技術感）。
- **色彩克制到近乎單色**：墨黑 `#0b080d`、白、暖米 `#f7f1e9`、灰褐 `#bcb5a3`，章節以底色換場，不畫分隔框。
- **十字與細線是唯一的裝飾語彙**：導覽前的 `+`、頁尾大十字、1px 細分隔線、一個極細的大圓線稿。

## 2. 色彩系統（實測值）

| 用途 | 色值 | 說明 |
|------|------|------|
| 墨黑（文字／主色） | `#0b080d` | `--color-black`，html 文字色，頁面上最多的字色 |
| UI 黑 | `#111111` | `--color-black-ui`，導覽、頁尾、內頁 wordmark |
| 白 | `#ffffff` | `--color-primary` 頁面底、首頁覆在照片上的字色 |
| 暖米 | `#f7f1e9` | `--color-beige`，團隊章節底（/agence/ 實測） |
| 灰褐 | `#bcb5a3` | `--color-beige-light`／`--color-brown`，靈感章節底與頁尾底 |
| 細線 | `rgba(17,17,17,.2)` | 導覽下方分隔線，1px（opacity .2 實測） |
| hover 黑 | `#000000` | 清單 hover 刷底；按鈕刷底用 `#0b080d` |

**用色鐵律**：沒有任何強調色；強調只靠「黑白反轉」（hover 時黑底白字）與字體切換。
首頁照片上疊暗色遮罩（畫面實際偏暗），**遮罩具體不透明度未實測**，複用時自行調 `rgba(0,0,0,.25~.4)`。

## 3. 字體系統（實測階層）

站上字型皆為付費專有字型，不可取用：**Maison Neue／Maison Neue Mono、Canela**。開源替代如下，起手式已採用：

```css
--ad-sans:  "Figtree", "Noto Sans TC", sans-serif;           /* Maison Neue；亦可 Inter、Hanken Grotesk */
--ad-mono:  "DM Mono", "Noto Sans TC", monospace;            /* Maison Neue Mono；亦可 JetBrains Mono */
--ad-serif: "Cormorant Garamond", "Noto Serif TC", serif;    /* Canela Light；亦可 Newsreader 300 */
```

**流體 rem（關鍵）**：站上 `html{font-size}` 隨視窗縮放，1920 設計稿 1rem=10px，1280 實測 `6.667px`
（約 `0.5208vw`），直式（portrait）另換成 `1000/390 vw`。下表給 1280 實測 px 與 rem（1rem=6.667px）。

| 層級 | 1280 實測 | rem | 字體／字重 | 用法 |
|------|----------|-----|-----------|------|
| 內頁大標 H1（如「Agence」） | 85.33px／lh 85.33 | 12.8rem | Canela 300 | 內頁標題、首頁「Notre agence」引言 |
| 區段標題 | 64px／lh 64～76.8 | 9.6rem | Canela 300 | 「Villa Elektra」「Inspiration」 |
| 引言 | 26.67px／lh 33.3 | 4rem | Canela 300 | /agence/ 側欄一段話（行高 1.25） |
| 大段內文 | 24px／lh 28.8 | 3.6rem | Maison Neue 400 | 首屏短句、/agence/ 說明（行高 1.2） |
| 頁尾導覽 | 21.33px／lh 25.6 | 3.2rem | Maison Neue 400 | 頁尾四個主連結 |
| 導覽 | 16px／lh 16 | 2.4rem | Maison Neue 500 | 頂部導覽、語言切換 |
| 次要文字 | 13.33px／lh 16 | 2rem | Maison Neue 500／400 | 團隊人名、頁尾欄標 |
| 清單項名 | 16px／lh 19.2 | 2.4rem | Canela 300 | 專案列表 |
| Mono 標籤 | 10.67px／lh 12.8 | 1.6rem | Maison Neue Mono 400 大寫 | 面積、地點、說明小字 |
| 按鈕字 | 9.33px | 1.4rem | Maison Neue Mono 400 大寫 | 「VOIR LE PROJET」 |
| 版權列 | 8px／lh 9.6 | 1.2rem | Maison Neue Mono 400 大寫 | 頁尾最底 |

重點：**字重只用 300（Canela）、400、500**；行高 1.0～1.25；標題從不加粗。

### 繁中改造（必讀）

- 中文沒有大小寫，也沒有靠字距撐開仍成立的字形結構；「超寬字距」**只適合 2～6 個字的品牌名或拉丁字母**。
  建議：wordmark 保留拉丁字母（或品牌英文名），用 SVG `textLength` 撐滿整列；中文標題改成
  「Noto Serif TC 字重 300 配大字級」加 `letter-spacing: .04em`，靠細襯線與留白製造高級感。
- Mono 大寫小標在中文要改為 `font-size: 1.2~1.3rem; letter-spacing: .15em; font-weight: 400`，
  拉丁數字單位（m²、年份）仍用 Mono，中文走 Noto Sans TC，不要 `text-transform: uppercase`。
- 中文行高放寬到 1.35～1.5（原站 1.0～1.25 是為拉丁字母設計，中文會擠）。
- Noto Serif TC 最輕只到 200，建議 300 起跳以免螢幕上過細；Canela 的細髮絲高對比在中文無對應。

## 4. 版面與間距

- **容器**：沒有 max-width，整站左右各 `2rem`（1280 實測 13.33px）貼邊，內容寬 1253px；欄位以 rem 絕對值定位。
- **頁首**：wordmark 在最上，其下 `padding-top:2rem`＋1px 細線，導覽兩組：左 `Agence／Réalisations／Immersion／Contact`
  （組內 gap `12rem`），右 `News／Réseaux／FR`。每項前一個 `+`（1.5rem 方框內）。捲動後導覽變 fixed（padding 2rem），細線淡出。
- **首屏**：照片滿版（高 704，整個首屏 800），左下短句 `bottom:15.3rem; left:2.1rem; max-width:34.9rem`；
  右下疊一張 409×230 的預覽縮圖（可點，切換輪播），圖貼右緣、下緣出血。
- **章節節奏**（首頁實測，y 為 1280 寬）：Hero 0～800 → Agency 白底 800～2651（pt 145／pb 173）→
  Projects 白底 2651～4233（pt 103／pb 119）→ 滿版媒體 720 高 → Vision 白底 → Inspiration 灰褐底 6413～8850 → 頁尾灰褐。
  章節間距極大（上 100～200px、下 120～170px），大量留白。
- **圖片**：一律 `object-fit:cover`、直角、無陰影；直幅約 0.7 比（198×282、409×587），橫幅 16:9（409×230、442×248），
  同一版面混用大小不一的圖，錯落、不對齊（/agence/ 一排三張高度不同）。
- **專案清單**：每列 `padding: 2rem 0`，內容 `padding:0 1rem; gap:2rem`，列間 1px 黑線，列高約 46px（實測）。
- **頁尾**：`padding-top:20rem; padding-bottom:9rem`（landscape），再放一次全寬 wordmark，下方三欄 grid
  `45.6rem 61.3rem 1fr; gap:2rem`；主導覽左側有 2.6rem 大十字。
- **幾何裝飾**：Agency／Vision 章節各有一個 654px 的圓（SVG viewBox 981，細線稿），與內容重疊。

## 5. 元件規格

### 按鈕（直角框線，hover 刷黑）〔CSS 規則實測〕

`1px solid #0b080d`、**無圓角**、高 `6rem`（40px）、padding `1rem`（6.67px）、背景透明；字 Mono 1.4rem 大寫。
`::before` 鋪滿（`inset:0`）、背景 `#0b080d`、初始 `translateY(100%)`；hover 時 `translateY(0)`，
`transition: transform .4s cubic-bezier(.165,.84,.44,1)`，文字轉白。右側 icon 方塊 hover 時往右上飛出
（`translateY(-150%) translate(150%)`）並由 clone 補位。另有 `--fill` 變體：黑底白字、高 5rem、字改回 Maison Neue 1.8rem 不大寫。

### 專案清單列（hover 黑底刷上）〔CSS 規則實測〕

`::before` 黑底 `scaleY(0)`、`transform-origin:50% 100%`；hover → `scaleY(1)`（.4s，離開 .5s，皆 power3-out），
字色同時轉白（`transition: color .3s`）。右端箭頭 hover 時先飛出、再由內補入（`transition-delay .15s／.3s`）。

### 導覽項目〔CSS 規則實測〕

`+` 圖示方塊（1.5rem）內有兩層：預設細十字；hover 或當前頁時黑色方塊由左下滑入、十字縮小消失、白色小符號彈入，
標籤同時右移 `1rem`（`.5s power3-out`）。社群下拉用 `clip-path: inset(0 0 100%)→inset(0)`（.4s power2-out）展開，
子項由下方 `translateY(2rem)` 逐個上浮（延遲 `i×.1s`），hover 有 1px 底線 `scaleX(0→1)`。

### 頁尾連結〔CSS 規則實測〕

hover 只降透明度到 `.5`（`.5s power3-out`），不變色不加底線。

### 卡片

站上沒有卡片容器：圖＋名稱＋Mono 資訊直接放在白底上，無框、無陰影、無圓角。需要卡片時沿用「直角＋1px 黑線」。

## 6. 可複用 CSS 起手式

已用 headless Edge 實際渲染（1920×1000，landscape）驗證可直接貼進 html 執行；wordmark 以 SVG `textLength`
撐滿整列（不必猜 letter-spacing）。示範用的假品牌「ATELIER NOMA」與假文案請自行替換，hero 以漸層代替照片。

```html
<!-- 骨架：header(wordmark+nav) → .ad-hero → .ad-statement → .ad-beige 章節含 .ad-list 與 .ad-btn → .ad-footer -->
<header class="ad-wrap">
  <svg class="ad-wordmark" viewBox="0 0 1253 112" role="img" aria-label="ATELIER NOMA">
    <text x="0" y="106" textLength="1253" lengthAdjust="spacing">ATELIER NOMA</text>
  </svg>
  <nav class="ad-nav"><div class="ad-nav-group"><a href="#"><span>Agence</span></a><!-- 其餘導覽項同結構 --></div></nav>
</header>
```

```css
:root {
  --ad-white: #fff; --ad-ink: #0b080d; --ad-ui: #111;
  --ad-beige: #f7f1e9; --ad-taupe: #bcb5a3; --ad-line: rgba(17, 17, 17, .2);
  --ad-sans: "Figtree", "Noto Sans TC", sans-serif;          /* Maison Neue 替代 */
  --ad-mono: "DM Mono", "Noto Sans TC", monospace;           /* Maison Neue Mono 替代 */
  --ad-serif: "Cormorant Garamond", "Noto Serif TC", serif;  /* Canela 替代 */
  --ad-out: cubic-bezier(.165, .84, .44, 1);                 /* power3-out */
  --ad-gutter: 2rem;
}
/* 流體 rem：1920 設計稿 1rem=10px；1280 實測 6.667px */
html { font-size: clamp(5px, .5208vw, 10px); background: var(--ad-white); color: var(--ad-ink);
  font-family: var(--ad-sans); line-height: 1.2; -webkit-font-smoothing: antialiased; }
@media (orientation: portrait) { html { font-size: 2.564vw; } }
body { margin: 0; }
.ad-wrap { padding: 0 var(--ad-gutter); }

/* 超寬字距 wordmark：用 SVG textLength 把字撐滿整列，不靠 letter-spacing 猜值 */
.ad-wordmark { display: block; width: 100%; height: auto; fill: currentColor; }
.ad-wordmark text { font: 500 140px/1 var(--ad-sans); }

/* 導覽：細線 + 十字標記，hover 時十字變實心方塊並右移標籤 */
.ad-nav { display: flex; justify-content: space-between; align-items: center;
  padding-top: 2rem; margin-top: 1.2rem; border-top: .1rem solid var(--ad-line); }
.ad-nav-group { display: flex; gap: 12rem; }
.ad-nav a { display: flex; align-items: center; gap: 1rem; color: inherit; text-decoration: none;
  font: 500 2.4rem/1 var(--ad-sans); }
.ad-nav a::before { content: "+"; width: 1.5rem; font: 400 1.6rem/1 var(--ad-sans);
  transition: transform .3s var(--ad-out); }
.ad-nav a span { transition: transform .5s var(--ad-out); }
.ad-nav a:hover span { transform: translateX(1rem); }
.ad-nav a:hover::before { transform: rotate(45deg); }

/* 滿版攝影區 + 左下短句 */
.ad-hero { position: relative; height: 62rem; margin-top: 3rem;
  background: linear-gradient(180deg, #5d6b82 0%, #2c3342 55%, #1b1f2a 100%); color: #fff; }
.ad-hero p { position: absolute; left: 2.1rem; bottom: 4rem; max-width: 34.9rem; margin: 0;
  font: 400 3.6rem/1.2 var(--ad-sans); }

/* 區段標題：Canela 風 Light，混合大小寫，不用大寫 */
.ad-statement { padding-block: 14rem 17rem; }
.ad-statement h2 { max-width: 112rem; margin: 0 0 4rem; font: 300 12.8rem/1 var(--ad-serif); }
.ad-h2 { font: 300 9.6rem/1.2 var(--ad-serif); margin: 0; }
.ad-lead { font: 400 3.6rem/1.2 var(--ad-sans); max-width: 70rem; }
.ad-mono { font: 400 1.6rem/1.2 var(--ad-mono); text-transform: uppercase; }
.ad-cross { display: inline-block; width: 2.6rem; height: 2.6rem; position: relative; }
.ad-cross::before, .ad-cross::after { content: ""; position: absolute; background: currentColor; }
.ad-cross::before { left: 50%; top: 0; bottom: 0; width: 1px; }
.ad-cross::after { top: 50%; left: 0; right: 0; height: 1px; }

/* 專案清單：整列 hover 時黑底由下往上刷滿，字轉白 */
.ad-list { margin: 8rem 0; }
.ad-row { position: relative; display: block; overflow: hidden; z-index: 2; padding: 2rem 0;
  color: inherit; text-decoration: none; transition: color .3s var(--ad-out); }
.ad-row::before { content: ""; position: absolute; inset: 0; z-index: -1; background: #000;
  transform: scaleY(0); transform-origin: 50% 100%; transition: transform .5s var(--ad-out); }
.ad-row:hover { color: #fff; }
.ad-row:hover::before { transform: scaleY(1); transition-duration: .4s; }
.ad-row-in { display: flex; align-items: center; gap: 2rem; padding: 0 1rem; }
.ad-row-title { flex: 1; font: 300 2.4rem/1.2 var(--ad-serif); }
.ad-row-sep { position: absolute; left: 0; right: 0; bottom: 0; height: 1px; background: var(--ad-ink); }

/* 按鈕：1px 黑框、直角、Mono 大寫；hover 時黑底由下往上填滿 */
.ad-btn { position: relative; display: inline-flex; align-items: center; height: 6rem; padding: 1rem;
  border: 1px solid var(--ad-ink); color: var(--ad-ink); text-decoration: none; overflow: hidden;
  font: 400 1.4rem/1 var(--ad-mono); text-transform: uppercase; isolation: isolate; }
.ad-btn::before { content: ""; position: absolute; inset: 0; z-index: -1; background: var(--ad-ink);
  transform: translateY(100%); transition: transform .4s var(--ad-out); }
.ad-btn:hover::before { transform: translateY(0); }
.ad-btn:hover { color: #fff; transition: color .2s .1s; }

/* 色塊章節 */
.ad-beige { background: var(--ad-beige); } .ad-taupe { background: var(--ad-taupe); }
.ad-section { padding: 13rem 0 15rem; }
.ad-footer { background: var(--ad-taupe); padding: 20rem 0 9rem; color: var(--ad-ui); }
```

> 注意：`.ad-wrap` 只設左右 padding，章節若另寫 `padding` 簡寫會把它蓋掉，改用 `padding-block`。
> 直式／窄螢幕 `html` 字級換成 `2.564vw`（已在起手式的 portrait 媒體查詢）；手機版導覽站上為漢堡選單，本檔未抽取。

## 7. 文案語氣

- 法文，短、冷靜、第一人稱複數（agence）：「Notre agence d'architecture conçoit des résidences d'exception dans des lieux rares」。
- 名詞導向，少動詞：導覽只用單詞（Agence、Réalisations、Immersion、Contact）；按鈕「Voir le projet」「Découvrir」「Nos réalisations」。
- 專案以「名稱＋面積（m²）＋地點」三元組呈現，數字用 Mono 大寫：`800 M²`、`LAC D'ANNECY`。
- 繁中複用建議：句式「我們為稀有的場地設計住所。」；導覽用兩字詞（事務所、作品、沉浸、聯絡）；資訊列照「名稱／坪數／地點」。
  不用驚嘆號與行銷口吻。

## 8. 抽取來源與日期

- 2026-10-08，`https://www.archidomo.fr/`（首頁）與 `/agence/`（內頁），**headless Edge 1280×800 + CDP**
  取 computedStyle、`:root` CSS 變數，以及 `AppButton`、`SliceHomeProjects-listItem`、`AppHeader-nav` 等規則原文。
  色票、字級、按鈕與清單的 hover 數值皆為實測；整頁高 9463px（首頁）／7528px（內頁）。
- **為何未用共用內建瀏覽器**：本次執行時共用瀏覽器分頁已達上限、無法新開自己的分頁，依規則不借用他人分頁，改用獨立的 headless Edge；
  結果等效，但無法在共用瀏覽器內互動操作。
- cookie 橫幅（Axeptio）曾遮住首屏；縮圖是以 CDP 移除該圖層後截取（未點同意），`thumbnails/archidomo.png` 為真實首屏截圖，
  含站方攝影，僅作內部風格參考縮圖，不可再散布或商用。
- **推測／未實測**：首屏照片遮罩不透明度；輪播切換與視差的實際緩動與時序；捲動文字（lines／words／chars）進場動畫參數；
  圓形線稿是否隨捲動旋轉；手機版導覽與版面；表單與專案內頁；字型授權狀態。
- 字型 Maison Neue／Canela、logo、所有建築攝影皆為品牌或攝影師資產，不得取用；請用第 3 章的開源替代與自有圖片。
