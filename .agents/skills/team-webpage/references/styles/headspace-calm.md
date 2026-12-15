# headspace-calm｜Headspace 療癒柔和風規格

## 1. 設計哲學

- **溫柔但不幼稚**：圓角極大（卡片 24px、按鈕 32px 膠囊），但配色克制，
  底色是帶粉的暖米白而非純灰，整體像「被包住」的感覺。
- **炭黑加品牌藍是行動線**：主要 CTA 用品牌藍 `#0061ef`，次要 CTA 用暖炭黑 `#2d2c2b`，
  兩種都是白字膠囊；除此之外幾乎沒有第三種按鈕色。
- **色塊換場取代分隔線**：白底主流程中，整段插入亮黃 `#ffce00`（近 970px 高）與品牌藍圓角大區塊，
  節奏靠底色，不靠細線。
- **插畫與手機畫面講故事**：文字量少，一張卡片放標題、一顆按鈕、一幅手機 mockup 或插畫；
  品牌橘色圓點（`#ff7300`）是辨識符號。
- **安靜的標題**：標題 700 粗但字距收緊（-3% 左右），行高貼近字級，看起來緊實不喧鬧。
- **零裝飾陰影**：全站幾乎沒有柔和投影，只有按鈕底部 2px 的淡色厚度與少數浮動元素的輕陰影。

## 2. 色彩系統（實測值）

| 用途 | 色值 | 說明 |
|------|------|------|
| 品牌藍（主 CTA） | `#0061ef` | 主按鈕底、連結、整段藍色區塊底 |
| 暖炭黑 | `#2d2c2b` | 標題色、次要 CTA 底、頁面深色元素 |
| 暖米白（卡片／章節底） | `#f9f4f2` | 卡片、標籤晶片、淡章節底（全站最大面積的非白底色） |
| 亮黃章節底 | `#ffce00` | 整段章節換場（桌面約 970px 高）、手機畫面插畫 |
| 品牌橘 | `#ff7300` | logo 圓點（由縮圖取樣，非 CSS 值） |
| 公告粉 | `#ffa1cc` | 頁首上方公告條（由縮圖取樣，高 58px） |
| 內文灰 | `#4b4c4d` | body 預設文字，頁面上最多的字色 |
| 導覽深褐灰 | `#44423f` | 導覽項目、次要按鈕字 |
| 文章深黑 | `#141313` | 內頁 H1 |
| 白 | `#ffffff` | 頁首底、主底、按鈕字 |
| 按鈕厚度 | `rgba(65,61,69,.2)` | 主按鈕底部 `0 2px 0` 陰影 |

**用色鐵律**：彩色只准出現在三種地方：整段章節底（黃、藍）、品牌橘圓點、公告條粉；
文字永遠是炭黑、深灰、白三種；卡片底只用暖米白或白。

## 3. 字體系統（實測階層）

原站字體為專有字型 Headspace Apercu（含 Apercu Pro Mono），不可取用，複用時以開源近似：

```css
--hs-font: "Figtree", "DM Sans", "Noto Sans TC", system-ui, sans-serif; /* Apercu 替代：幾何無襯線 */
```

| 層級 | 實測尺寸／行高 | 字重 | 字距 | 色 | 用法 |
|------|---------------|------|------|----|------|
| 大 CTA 標題 | 72px／72px | 700 | -2.16px | 白 | 頁尾藍區「Get your headspace」 |
| 區段大標 H2 | 56px／56～61.6px | 700 | -1.68px | `#2d2c2b` | 「Explore our library」 |
| 區段標題 H2 | 40px／44～48px | 700 | -1.2px | `#2d2c2b` 或白 | 首頁多數章節 |
| 內頁 H1 | 40px／48px | 700 | -2px | `#141313` | 文章頁標題 |
| 內頁 H2 | 32px／38.4px | 700 | -0.96px | `#4b4c4d` | 文章章節 |
| 內頁 H3 | 23.4px／30px | 700 | normal | `#2d2c2b` | 文章小節 |
| 卡片標題 | 24px／28.8px | 700 | -0.72px | `#2d2c2b` | 置中兩行 |
| 頁尾欄標 H4 | 24px／32px | 700 | -0.6px | `#4b4c4d` | 頁尾連結群組 |
| 導覽／內文 | 16px | 400 | normal | `#44423f` | 導覽列、一般段落 |
| 文章內文 | 18px／26px | 500 | normal | `#2d2c2b` | 長文段落 |
| 晶片與按鈕字 | 14～18px | 700 | normal | 見下節 | 晶片 18px，按鈕 14～16px |

重點：全站字重只用 400／500／700；標題字距一律 -3% 左右（-0.03em）。
繁中使用時請把標題行高放寬到 1.25 以上，字距改 -0.01em，避免中文字擠在一起。

## 4. 版面與間距

- **頁首**：高 80px、白底、無陰影無邊線；左側 logo（橘圓點）＋導覽（16px），右側登入／Help／藍色膠囊 CTA。
  內頁頁首改為漢堡選單＋橫式 logo，右側只留 4 個文字連結＋CTA。
- **公告條**：頁首上方高 58px 粉紅 `#ffa1cc`，置中一行底線連結。
- **容器**：外層 `max-width: 1440px`；首頁卡片距視窗左右 24px，頁首內距 `24px 32px`。
  文章頁正文欄約 780px 寬置中，上方以 1px 淡灰線與頁首分開。
- **首屏**：置中大標題（40px）下方放並排兩張暖米白大卡（約 845px 與 365px 寬，高 430px），
  每卡內：置中標題＋膠囊按鈕＋手機畫面插畫。
- **內容磚**：橫向可滑動列，單磚 318×434px、圓角 16px，圖片鋪滿、文字疊在上方。
- **藍色大區塊**：寬 1169px、高 597px、圓角 16px，白字 40px 標題。
- **黃色章節**：整行滿版（高 967px），內放大標題與插畫。
- **頁尾**：高約 544px，白底，4 至 5 欄連結群組，欄標 24px／700。

## 5. 元件規格

### 主按鈕（品牌藍膠囊）〔實測〕

背景 `#0061ef`，文字白 700；高 48px，圓角 32px，內距 `14.3px 24px`，
邊框 `2px solid transparent`，字級頁首 14px、內文區 16px；
`box-shadow: 0 2px 0 rgba(65,61,69,.2)`（細微厚度）。
`transition` 只動 color 與 background-color，時長 0.15s，
曲線 `cubic-bezier(0.32, 0.94, 0.6, 1)`。本站按鈕未使用 `::before`／`::after`（偽元素 content 皆為 none）。

### 次要按鈕（炭黑膠囊）〔實測〕

背景 `#2d2c2b`，文字白 700，14px，內距 `14px 20px`，圓角 32px，高 48px，無陰影；
用在卡片內的「Try for $0」「Check your coverage」。

### 淡色膠囊按鈕〔實測〕

背景 `#f9f4f2`，文字 `#44423f`，16px／700，邊框 `2px solid #fff`，內距 `13.2px 24px`，圓角 32px；
與藍色同尺寸的次要版本（如 Request a demo）。

### 分類晶片（Tab chip）〔實測〕

高 44px，圓角 24px，內距 `0 24px`，文字 18px／700，
選中態底 `#2d2c2b` 白字，未選底 `#f9f4f2` 深字；transition 0.3s。

### 卡片〔實測〕

- 大卡：底 `#f9f4f2`，圓角 24px，無邊框無陰影，內距約 `28px 22px 0`，內容置中。
- 小卡（尺寸 280×213）：同底同圓角，圖在上、文字在下。
- 內容磚：圓角 16px，透明底，圖片滿版。
- 需要浮起時才用 `0 1px 8px rgba(20,19,19,.2)`（全站出現 5 次的唯一柔和陰影）。

### 連結〔實測〕

品牌藍 `#0061ef`、底線、700 或 400；導覽連結無底線、`#44423f`。

### FAQ 手風琴〔實測結構〕

原生 `<details>／<summary>`，無背景、無圓角、無邊框；標題 40px 的區段標題＋清單。

## 6. 可複用 CSS 起手式

```html
<!doctype html>
<html lang="zh-Hant"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;700&family=Noto+Sans+TC:wght@400;500;700&display=swap" rel="stylesheet">
<style>
:root {
  --hs-blue: #0061ef; --hs-ink: #2d2c2b; --hs-cream: #f9f4f2; --hs-yellow: #ffce00;
  --hs-orange: #ff7300; --hs-pink: #ffa1cc; --hs-text: #4b4c4d; --hs-nav: #44423f;
  --hs-ease: cubic-bezier(.32, .94, .6, 1);
  --hs-font: "Figtree", "DM Sans", "Noto Sans TC", system-ui, sans-serif;
}
* { box-sizing: border-box; }
body { margin: 0; background: #fff; color: var(--hs-text); font: 400 16px/1.6 var(--hs-font); }
.hs-notice { background: var(--hs-pink); text-align: center; padding: 18px 16px; }
.hs-notice a { color: var(--hs-ink); }
.hs-header { height: 80px; padding: 0 32px; display: flex; align-items: center; gap: 28px; background: #fff; }
.hs-dot { width: 32px; height: 32px; border-radius: 50%; background: var(--hs-orange); }
.hs-header nav { display: flex; gap: 24px; flex: 1; }
.hs-header nav a { color: var(--hs-nav); text-decoration: none; }
h1, h2, h3 { font-family: var(--hs-font); font-weight: 700; color: var(--hs-ink); margin: 0 0 .5em; }
h1, .hs-h2 { font-size: 40px; line-height: 1.25; letter-spacing: -.01em; }
.hs-h2-xl { font-size: 56px; line-height: 1.15; letter-spacing: -.01em; }

.hs-btn { display: inline-block; height: 48px; padding: 0 24px; line-height: 44px; border: 2px solid transparent;
  border-radius: 32px; font: 700 16px/44px var(--hs-font); text-decoration: none; cursor: pointer;
  color: #fff; background: var(--hs-blue); box-shadow: 0 2px 0 rgba(65, 61, 69, .2);
  transition: color .15s var(--hs-ease), background-color .15s var(--hs-ease), box-shadow .15s var(--hs-ease); }
.hs-btn:hover { background: #004fc4; }
.hs-btn.dark { background: var(--hs-ink); box-shadow: none; }
.hs-btn.dark:hover { background: #000; }
.hs-btn.soft { background: var(--hs-cream); color: var(--hs-nav); border-color: #fff; box-shadow: none; }

.hs-chip { height: 44px; padding: 0 24px; border: 0; border-radius: 24px; background: var(--hs-cream);
  color: var(--hs-ink); font: 700 18px var(--hs-font); cursor: pointer; transition: .3s; }
.hs-chip[aria-pressed="true"] { background: var(--hs-ink); color: #fff; }

.hs-wrap { max-width: 1440px; margin: 0 auto; padding: 0 24px; }
.hs-cards { display: grid; grid-template-columns: 2fr 1fr; gap: 24px; }
.hs-card { background: var(--hs-cream); border-radius: 24px; padding: 28px 22px 0; text-align: center; min-height: 430px; }
.hs-card h3 { font-size: 24px; line-height: 1.25; letter-spacing: -.01em; }
.hs-yellow { background: var(--hs-yellow); padding: 96px 24px; }
.hs-bluebox { background: var(--hs-blue); color: #fff; border-radius: 16px; padding: 64px; }
.hs-bluebox h2 { color: #fff; }
@media (max-width: 760px) { .hs-cards { grid-template-columns: 1fr; } h1, .hs-h2 { font-size: 32px; } .hs-header nav { display: none; } }
</style></head>
<body>
<div class="hs-notice"><a href="#">新系列上線：睡前放鬆 →</a></div>
<header class="hs-header"><span class="hs-dot"></span>
  <nav><a href="#">為你推薦</a><a href="#">冥想</a><a href="#">睡眠</a></nav>
  <a class="hs-btn" href="#">免費試用</a></header>
<main class="hs-wrap">
  <h1 style="text-align:center;margin:56px 0 32px">找到屬於你的平靜</h1>
  <div class="hs-cards">
    <section class="hs-card"><h3>專家帶領的冥想與工具</h3><a class="hs-btn dark" href="#">0 元開始</a></section>
    <section class="hs-card"><h3>可用保險的線上諮商</h3><a class="hs-btn dark" href="#">查詢給付</a></section>
  </div>
</main>
<section class="hs-yellow"><div class="hs-wrap"><h2 class="hs-h2-xl">探索內容庫</h2>
  <button class="hs-chip" aria-pressed="true">熱門</button> <button class="hs-chip" aria-pressed="false">睡眠</button></div></section>
<section class="hs-wrap" style="padding:48px 24px"><div class="hs-bluebox"><h2 class="hs-h2">數千家企業信賴</h2>
  <a class="hs-btn soft" href="#">了解更多</a></div></section>
</body></html>
```

> 注意：`.hs-btn:hover` 的深一階藍（`#004fc4`）與 `.hs-btn.dark:hover` 為〔神似〕，原站 hover 色未逐一實測，
> 實測到的只有 transition 曲線與時長。

## 7. 文案語氣

- 平靜、肯定、短句：「Stress less」「Sleep soundly」「Manage anxiety」，用動詞加感受的兩到三字組。
- 標題常用「你」的處境提問：「What kind of headspace are you in?」，先問再給入口。
- 專業背書放在副標：「expert-led」「accepts insurance」，一句帶過不堆資格。
- CTA 低壓力：「Try for free」「Try for $0」「Check your coverage」，不逼單、不用驚嘆號。
- 中文化建議：用「你」不用「您」，句尾不加驚嘆號，避免醫療療效斷言。

## 8. 抽取來源與日期

- 2026-10-08，`https://www.headspace.com/`（美國英文站，未被導向繁中；頁面 `lang="en"`）與內頁
  `https://www.headspace.com/meditation/meditation-for-beginners`，1280×800，內建瀏覽器 computedStyle。
- 實測範圍：首頁標題階層、按鈕（含 `::before`／`::after` 檢查，結果皆為 none）、晶片、卡片、章節底色與圓角、
  陰影統計；內頁 H1／H2／H3 與內文。公告粉 `#ffa1cc` 與橘 `#ff7300` 取自縮圖像素取樣，非 CSS 值。
- **未實測**：hover／focus 色、捲動動態、手機版斷點細節、表單、價格頁；公告條是否隨時間輪換。
- 縮圖為首頁抓圖，底部有 cookie 橫幅入鏡（可接受）；首屏標題當時正在輪播切字（顯示為「all with Headspace」）。
- 字體 Headspace Apercu、logo、插畫與角色皆為品牌識別資產，不得取用；本檔的橘圓點僅為抽象符號示意。
