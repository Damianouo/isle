# keishicho-recruit｜令和8年度警視庁採用サイト風規格

## 1. 設計哲學

- **公信力靠秩序，年輕感靠粉彩**：整站是嚴謹的資訊架構（頁籤、表格、深青綠大標題條），
  只在首屏用粉彩漸層、錯位疊放的人物照與手寫感大標語放軟，讓政府機關不顯冷硬。
- **一個主色撐全站**：深青綠 `#009191` 同時是按鈕、頁籤、表頭、導覽選中、章節底；
  其餘彩色只出現在「分類小標籤」與整段章節底，且都是低飽和色。
- **用整段底色換章，不靠分隔線**：首頁由上到下依序是粉彩首屏、奶油黃（關鍵字入口）、深海軍藍（公告）、
  奶油黃（簡介）、淡天藍（職種）、鼠尾草綠（訪談）、蜜桃（特集）。每個色段就是一個資訊群組。
- **資訊分三層**：第一層是膠囊導覽與頁籤（去哪裡）；第二層是帶彩色小角標的圖片卡片（有什麼）；
  第三層才是段落與表格（細節）。每層的視覺重量刻意不同，讀者不會被淹沒。
- **字小、字距寬、行高鬆**：內文只有 13px 上下，靠 0.1em 字距與 1.8 行高保持可讀，
  標題才拉到 22～44px，且字距更寬（0.2～0.25em），形成日系公文式的呼吸感。
- **所有尺寸跟著視窗寬度流動**：字級與間距大量使用 `clamp(下限, vw, 上限)`，版面是流體的而非固定斷點。

## 2. 色彩系統（實測值）

| 用途 | 色值 | 說明 |
|------|------|------|
| 主色 深青綠 | `#009191` | 按鈕、頁籤選中、表頭、導覽選中膠囊、內頁大色塊、卡片框 |
| 公告區 深海軍藍 | `#0e3e79` | 首頁公告整段底，白字 |
| 奶油黃 | `#fffde3` | 首頁關鍵字區、簡介區、頁尾底 |
| 淡天藍 | `#eaf4fc` | 職種區與內頁 body 底、內頁頁首底 |
| 鼠尾草綠 | `#e5edd5` | 訪談區整段底 |
| 蜜桃 | `#ffdcc8` | 特集區整段底 |
| 內文黑 | `#000000` | 段落、標題（頁面最多的字色） |
| 卡片標題灰 | `#363636` | 導覽、卡片 h3、框線 |
| 白 | `#ffffff` | 卡片底、頁籤未選、標題條 |
| 新著黃 | `#ffee00`（推測值，由截圖目視） | 「NEW」小徽章，唯一的高彩度點綴，未用 computedStyle 逐項確認 |

分類角標色（實測，`.label.tag1~tag10`）：`#a3914b` 土黃、`#82aabe` 灰藍、`#a3d24b` 黃綠、`#3b9f49` 綠、
`#d0914b` 橘褐、`#c266a4` 莓紅、`#c5564b` 磚紅、`#16709f` 藍、`#85918f` 灰綠、`#009191` 主色。

首屏粉彩漸層**不是 CSS 漸層**：`.top-mainvisual` 的背景是一張 webp 圖（`top-mv-bg.webp`，粉紅、淡黃、青藍、薰衣草）；
兩塊錯位色塊（`.top-mv-deco`）也是圖片。複用時用 CSS 多層 `radial-gradient` 重建（見第 6 章），不可取用原圖。

**用色鐵律**：主色只用深青綠；章節底色只能從上表五個淡色與深海軍藍中挑；
彩色只給「分類角標」，且一定配白字；文字永遠是黑或 `#363636`，不用彩色字（除了表格內的主色連結）。

## 3. 字體系統（實測階層）

原站網頁字型為 Google Fonts 的 **Noto Sans JP**（內文與標題），頁籤用 Noto Serif JP，
首屏大標語是一張圖片（明朝體風格手寫字，不可取用）。Noto 為開源，可直接使用。

```css
--ks-font: "Noto Sans JP", "Noto Sans TC", "Hiragino Sans", "Yu Gothic", sans-serif;
--ks-serif: "Noto Serif JP", "Noto Serif TC", serif;   /* 頁籤與首屏標語替代 */
```

日文排版特徵（實測）：`font-feature-settings: "palt"`（比例字距，日文標點與假名收緊）、
`letter-spacing: 0.1em` 為全站預設、`-webkit-font-smoothing: antialiased`、body `line-height: 1.8`。
**繁中複用建議**：字體改 Noto Sans TC 400／500／700（日文原站用到 600，Noto Sans TC 無 600 可用 500 或 700 取代）；
`palt` 對繁中無效可保留不影響；字距 0.1em 對繁中偏鬆但仍好看，內文可降到 0.06em；
大標語與卡片標題可改 Noto Serif TC 700 增加公文莊重感。

| 層級 | 實測尺寸（1280 寬） | 字重 | 字距 | 規則 |
|------|-------------------|------|------|------|
| 內頁大標 h1 .jp | 44.4px | 600 | 0.25em | `clamp(3.56rem, 3.47vw, 6.67rem)` 白條底 |
| 首頁區塊標題 h3 | 35.6px / 32px | 500 | 0.15em | 黑字，段落大標 |
| 區塊標題 h4（白字） | 30.2px | 600 | 0.2em | 壓在照片上 |
| 章節 h2 | 28.4px（2.22vw） | 500 | 0.2em | 兩側各一條 1px 橫線 |
| 內頁區段標題 | 22.3px | 700 | 0.1em | 青綠、膠囊框 |
| 首頁導語 | 26.6px | 600 | 0.1em | 「あなたの一歩が」兩行 |
| 內文 body | 13.3px（1.04vw） | 400 | 0.1em | 行高 1.8，下限 13px |
| 導覽項 | 13.3px | 600 | 0.1em | 膠囊 hover／選中 |
| 卡片 h3 | 14px | 600 | 0.1em | 置中，色 `#363636` |
| 角標 label | 11.5px | 600 | 0.1em | 白字，行高 1 |
| 英文小標 | 13px | 600 | 0.1em | `Occupation`、`Interview` 之類 |

## 4. 版面與間距

- **左右留白 10vw**（1280 時為 128px），內容容器實測寬 1024px，頁籤與卡片格都落在這條欄線上。
- **首屏**（高 704px）：頁首固定高 77px；兩張 512×351 照片錯位疊放（左上、右下各偏移約 180px），
  後面各墊一塊粉彩色塊；標語圖壓在左下，與照片重疊；右上角圓形「特別影片」旋轉徽章。
- **關鍵字區**：用 `margin-top: -12vh` 往上插進首屏，頁籤列正好蓋在漸層與奶油黃的交界。
- **卡片格**：4 欄等寬，`gap: 2vw`（約 25.6px），圖片區高 `11vw`（約 141px）、`object-fit: cover`，無圓角無陰影。
- **公告區**：左右對半，右欄左側 1px 白線，欄內左右各 7% 內距。
- **內頁**：頁首與 body 同為淡天藍；頁面標題是「白色橫條」從左緣延伸到內容區；
  區段標題用青綠粗框膠囊；資料型內容整段鋪深青綠底、內距 `2vw 10vw`。
- **右側浮動功能列**：固定在視窗右側，寬約 65px、全圓角（約 32px）、白底，垂直排列三個直書功能（下載、報名、SNS），
  外加一個 51px 方形漢堡鈕（圓角 0.5em，4vw×4vw）。
- **頁首**：固定、高 77px、左右內距 38px；底色隨章節變化（首屏半透明，內頁 `#eaf4fc`），
  內頁加 `box-shadow: 0 1px 20px rgba(0,0,0,.2)`。

## 5. 元件規格

### 膠囊按鈕 `a.link_btn`〔實測〕

`border-radius: 100em`、`border: 2px solid`（顏色隨 currentColor）、內距 `0.6em 3em 0.6em 2em`、
字 13.3px／600／字距 0.15em、`transition: .4s`。右側一個旋轉 -45 度的 V 形箭頭（`::after`，
`0.75em` 方塊只留右下兩邊 2px 邊線）。hover 底色轉白。實心版（`.green`）底與框 `#009191`、字白。
首頁公告下方兩顆為白框透明底、全寬各半。

### 導覽膠囊〔實測〕

頁首導覽項 `padding: 4px 13px`、圓角全圓、字 13.3px／600、`#363636`；
選中項（內頁「職種紹介」）底 `#009191`、字白。

### 頁籤（關鍵字入口）〔實測〕

七個按鈕等分（`14.2857%`），`gap: 1em`；每顆高 `5.5em`、白底、字青綠、上圓角 `2rem`、只有上與左右 2px 白框；
整排下緣一條 `3px solid #009191` 基準線；選中項反白：底 `#009191`、字白。
頁籤面板內是 4 欄卡片格。

### 圖片卡片與分類角標〔實測〕

圖片左上角貼一個角標：`border-radius: 0 0 1rem 0`（只有右下圓角）、內距 0.5em、字 11.5px／600／白，
底色依類別取 tag1～tag10。標題在圖下置中。影片卡中央疊 4vw 播放圖示。

### 區段標題〔實測〕

- 章節 `h2.section-title`：flex 置中，`::before`／`::after` 各為 `flex:1` 的 1px 橫線，字距 0.2em。
- 內頁 `.type-section-title`：白底、`5px solid #009191`、`border-radius: 30px`、字 22px／700／青綠、置中。
- 頁面標題 `h1.page-title.bg-white`：白底橫條，上方擺英文小標（`Occupation`），條內才是 44px 日文標題。

### 表格 `table.table-std`〔實測〕

外框 1px 青綠，表頭底青綠字白、儲存格白底黑字，內框 1px 青綠，儲存格內距 `1em 0.5em`，
列頭欄字青綠 500；斜線表頭用 `linear-gradient(to left bottom, ... 50% ...)` 畫對角線；直書列頭用 `writing-mode: vertical-rl`。

### 公告列〔實測〕

日期 13px／500 白字，「NEW」為黃底小圓角徽章，標題為白色底線連結（`text-decoration: underline`），條目間距 `1em`。

### 卡片 hover

全站連結 `a:hover { opacity: .7; transition: .2s ease-in-out }`〔實測規則〕，不位移不加陰影。

## 6. 可複用 CSS 起手式

可直接貼進 html 執行；首屏用多層 radial-gradient 重建粉彩，示意圖片以純色區塊代替（請換成自己的照片）。

```css
:root {
  --ks-teal: #009191; --ks-navy: #0e3e79; --ks-cream: #fffde3; --ks-sky: #eaf4fc;
  --ks-sage: #e5edd5; --ks-peach: #ffdcc8; --ks-ink: #000; --ks-gray: #363636;
  --ks-gutter: 10vw;
  --ks-font: "Noto Sans JP", "Noto Sans TC", "Hiragino Sans", "Yu Gothic", sans-serif;
}
* { box-sizing: border-box; }
body { margin: 0; color: var(--ks-ink); background: #fff; font-family: var(--ks-font);
  font-size: clamp(13px, 1.04vw, 20px); line-height: 1.8; letter-spacing: .1em;
  font-feature-settings: "palt"; -webkit-font-smoothing: antialiased; }
a { color: inherit; } a:hover { opacity: .7; transition: .2s ease-in-out; }

.ks-header { position: fixed; inset: 0 0 auto; height: 77px; padding: 0 38px; z-index: 20;
  display: flex; align-items: center; justify-content: space-between; background: rgba(255,255,255,.35); }
.ks-nav a { display: inline-block; padding: 4px 13px; border-radius: 99em; font-weight: 600;
  color: var(--ks-gray); text-decoration: none; }
.ks-nav a.on { background: var(--ks-teal); color: #fff; }

.ks-mv { position: relative; height: 704px; padding: 0 var(--ks-gutter);
  background:
    radial-gradient(40% 50% at 8% 78%, #c9b8ee 0, transparent 70%),
    radial-gradient(35% 40% at 52% 32%, #f6a1c6 0, transparent 70%),
    radial-gradient(30% 35% at 74% 30%, #fbe58f 0, transparent 70%),
    radial-gradient(45% 45% at 40% 85%, #55bfe0 0, transparent 70%),
    radial-gradient(40% 40% at 95% 85%, #9fd3b5 0, transparent 70%), #e8dfe8; }
.ks-photo { position: absolute; width: 40%; aspect-ratio: 512/351; background: #9fb6c8; }
.ks-photo.a { left: calc(10vw - 2%); top: 77px; } .ks-photo.b { right: 10vw; bottom: 96px; background: #b7a99a; }
.ks-mv h1 { position: absolute; left: 10vw; bottom: 15vh; margin: 0; z-index: 3;
  font: 700 clamp(40px, 5vw, 72px)/1.2 "Noto Serif JP","Noto Serif TC",serif; color: #fff; letter-spacing: .06em; }

.ks-tabs { margin: -12vh var(--ks-gutter) 0; padding: 0; list-style: none; position: relative; z-index: 4;
  display: flex; gap: 1em; border-bottom: 3px solid var(--ks-teal); font-size: clamp(14px, .97vw, 19px); }
.ks-tabs li { flex: 1 1 0; }
.ks-tabs button { width: 100%; height: 5.5em; font: inherit; font-weight: 600; letter-spacing: inherit; cursor: pointer;
  background: #fff; color: var(--ks-teal); border: 2px solid #fff; border-bottom: 0; border-radius: 2rem 2rem 0 0; }
.ks-tabs .on button { background: var(--ks-teal); color: #fff; }

.ks-sect { padding: 3vmax var(--ks-gutter); }
.ks-cream { background: var(--ks-cream); } .ks-navy { background: var(--ks-navy); color: #fff; }
.ks-sky { background: var(--ks-sky); } .ks-sage { background: var(--ks-sage); } .ks-peach { background: var(--ks-peach); }
.ks-h2 { display: flex; align-items: end; gap: .25em; margin: 0 0 1em; text-align: center;
  font-size: clamp(23px, 2.22vw, 43px); font-weight: 500; letter-spacing: .2em; line-height: 1.4; }
.ks-h2::before, .ks-h2::after { content: ""; flex: 1; height: 1px; background: currentColor; }

.ks-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2vw; list-style: none; padding: 0; margin: 2vw 0 0; }
.ks-card { position: relative; text-decoration: none; }
.ks-card .img { height: 11vw; min-height: 120px; background: #b9c7cf; position: relative; }
.ks-label { position: absolute; left: 0; top: 0; padding: .5em; font-size: clamp(11px, .9vw, 17px); font-weight: 600; line-height: 1;
  color: #fff; background: #82aabe; border-radius: 0 0 1rem 0; }
.ks-card h3 { margin: .25em 0 0; text-align: center; font-size: clamp(14px, .97vw, 19px); font-weight: 600; line-height: 1.4; color: var(--ks-gray); }

.ks-btn { position: relative; display: inline-flex; align-items: center; padding: .6em 3em .6em 2em; border: 2px solid currentColor;
  border-radius: 100em; font-weight: 600; letter-spacing: .15em; line-height: 1.4; text-decoration: none; transition: .4s; }
.ks-btn::after { content: ""; position: absolute; top: 37%; right: 1.5em; width: .75em; height: .75em;
  border-right: 2px solid; border-bottom: 2px solid; transform: rotate(-45deg); }
.ks-btn:hover { background: #fff; color: var(--ks-teal); opacity: 1; }
.ks-btn.solid { background: var(--ks-teal); border-color: var(--ks-teal); color: #fff; }

.ks-pill-title { text-align: center; font-size: clamp(18px, 1.74vw, 33px); font-weight: 700; color: var(--ks-teal);
  background: #fff; border: 5px solid var(--ks-teal); border-radius: 30px; padding: .17em 0; margin: 0 0 1em; }
.ks-table { border-collapse: collapse; width: 100%; border-top: 1px solid var(--ks-teal); border-left: 1px solid var(--ks-teal); }
.ks-table th, .ks-table td { padding: 1em .5em; background: #fff; border-right: 1px solid var(--ks-teal); border-bottom: 1px solid var(--ks-teal); }
.ks-table thead th { background: var(--ks-teal); color: #fff; border-right-color: #fff; }
@media (max-width: 760px) { .ks-grid { grid-template-columns: repeat(2, 1fr); } .ks-tabs { flex-wrap: wrap; } .ks-tabs li { flex-basis: 30%; } }
```

## 7. 文案語氣

- 首屏用「この世界を／守る側へ。」這種對句加英文副句（DEFEND THE FUTURE.），短、有使命感，不用感嘆號。
- 導語是兩行呼吸句：「あなたの一歩が、未来を守る力になる」，句讀處折行，後接一小段口語說明。
- 入口標籤只用「名詞＋の方へ」「〜を知る」的指示句，如「警察官を知る」「転職者の方へ」，讓不同身分的人一眼找到自己的路。
- 公告與資格資訊採公文體，保留日期、條件、截止時間，格式一致；情感性文字只放在照片與訪談區。
- 繁中改寫示意：「這個世界，由你來守護」「你的一步，是守護未來的力量」「給想轉職的你」「認識警察官」。

## 8. 抽取來源與日期

- 2026-10-08，`https://www.keishicho.metro.tokyo.lg.jp/saiyo/`（首頁）與 `/saiyo/type/community.html`（內頁），1280×800。
- 內建瀏覽器分頁已達上限無法新開，改用本機 headless Edge 透過 CDP 執行 computedStyle 與樣式表規則抽取，結果等價。
- 實測：字體堆疊、字級階層、色票（含 10 色角標）、頁籤／按鈕／卡片／表格／標題條的規則與數值、版面容器與間距、
  公告與章節底色、頁首陰影與選中狀態、動畫關鍵影格名稱與時序。
- 推測或未實測：NEW 徽章黃色（目視）；頁首隨章節變色的觸發機制（觀察到顏色變化，未讀腳本）；
  首屏照片輪播（slick）的間隔；手機版版面；右側浮動列的 hover 與展開選單內容。
- 縮圖為首頁首屏實拍（headless Edge 1280×800，輪播照片每次載入可能不同）。
- 品牌識別資產不得取用：警視庁徽章與 logo、所有人物照片、首屏背景與色塊圖、標語圖、播放徽章與圖示；
  Noto 系列字體為開源，可自由使用。本風格庫僅收錄版式與數值規則，內容請換成自己的素材。
