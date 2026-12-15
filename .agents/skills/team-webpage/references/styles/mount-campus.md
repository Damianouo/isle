# mount-campus｜mount inc. 日系作品展示底座風規格

## 0. 先講清楚這個風格是什麼（重要）

- 收錄時的預設印象是「文具插畫風，白底、手繪物件散落、柔和色」。**實測後修正**：mount.jp 的介面本身
  **沒有任何插畫或柔和色**，是極度克制的白底黑字介面；文具插畫（KOKUYO Campus 筆記本、手繪角色圖）
  是「客戶作品」，被裝在作品磚裡展示。
- 所以本風格學的是「**介面如何退到最後，讓插畫與照片當主角**」：UI 只用黑、近黑、淺灰、白，
  色彩全由作品圖提供。想做「手繪物件散落」的療癒感，請把插畫放進本風格的磚與留白裡，不要把插畫畫進介面。
- 取樣頁：首頁 `/`、關於 `/about/`、作品列表 `/projects/`（首位專案為 KOKUYO Campus）。

## 1. 設計哲學

- **介面是畫框，作品是畫**：UI 零彩色、零漸層、零大陰影（浮動卡除外），任何視覺重量都留給圖。
- **線條取代方塊**：區塊靠 1px 水平線（黑線與 `#dfdfdf` 淺灰線兩種）分隔，不用卡片底色、不用粗框。
- **小而精的互動零件**：方形線框箭頭鈕、點線選單鈕、黑底「＋」篩選鈕、白底小標籤，都是同一套「小圓角方形」語彙（圓角 3.6 到 5.3px）。
- **疏朗的日文排版**：內文字距 0.08em、行高 2、粗體標題字距歸零；標題與說明分左右兩端，中間大量留白。
- **一個比例系統**：全站長度單位是「設計 px」，1280 視窗下 1 設計 px = 0.8889px（`html{font-size:0.888889px}` 搭配 rem），
  所有尺寸隨視窗等比縮放。
- **hover 只做一件事**：變淡到 50% 不透明度，或底色換成 `#f7f7f7`。

## 2. 色彩系統（實測值）

| 用途 | 色值 | 說明 |
|------|------|------|
| 標題黑 | `#000000` | `--headingColor`；標題、logo、1px 黑分隔線、黑底鈕 |
| 內文近黑 | `#1a1a1a` | `--textColor`；body 文字（頁面上最多的字色） |
| 背景白 | `#ffffff` | `--bgColor`；全站底色，也是標籤與按鈕底 |
| 淺灰線 | `#dfdfdf` | `--borderColor`；列表分隔線、箭頭鈕外框、圖片佔位底、圖片 1px 框 |
| hover 底 | `#f7f7f7` | `--hoverBgColor`；按鈕 hover 底色 |
| 影片黑底 | `#212121` | 全螢幕影片播放層底色 |
| 次要文字 | `rgba(26,26,26,.5)` | 標籤、案例副標、類別字（50% 不透明度） |
| 浮動卡底 | `rgba(247,247,247,.8)` | 半透明霧白，搭配 `0 0 13.33px rgba(0,0,0,.3)` 陰影 |

深色主題變數樣式表中有定義（`#2a2a2a` 底、`#dcdcdc` 字、`#404040` 線、`#323232` hover），**本次未實際渲染觀察**，視為〔未實測〕。

**用色鐵律**：UI 只准用上表的黑白灰；不加品牌色、不加強調色。要有顏色就放圖（插畫底可以是粉、藍、黃，但圖外一律黑白灰）。

## 3. 字體系統（實測階層）

原站字體堆疊（computedStyle）：

```
正文: tkgd, HelveticaNowText-Regular, TsukuGoPr5-D, sans-serif
粗體: tkgd, HelveticaNowText-Medium, TsukuGoPro-B, sans-serif
```

`tkgd` 只涵蓋 U+0020（空白字元微調用）；西文是 Helvetica Now Text，日文是 TsukuGo（Fontworks 系統字型）。
皆為授權字型，**不可取用**。開源替代（本地開發請改成 Google Fonts 載入）：

```css
--mc-font: "Inter", "Noto Sans TC", "Noto Sans JP", "Hiragino Sans", "Yu Gothic", sans-serif;
```

繁中複用建議：西文 Inter（取代 Helvetica Now），中文 Noto Sans TC，字重只用 400 與 600；
有日文字時補 Noto Sans JP。標題不要上 Noto Serif TC，這個風格全站無襯線。

| 層級 | 設計 px → 實測 px（1280 寬） | 字重 | 行高 | 字距 | 用法 |
|------|-----------------------------|------|------|------|------|
| 大標 | 43 → 38.22px | 600 | 48.9px | 0 | 關於頁大標「かんがえる、つくる、つづける」 |
| 區段標題 | 28 → 24.89px | 600 | 31.1px | 0 | 頁面標題 |
| 標題 | 23 → 20.44px | 600 | 26.7px | 0 | 導覽列標題、播放鈕文字 |
| 長內文 | 23 → 20.44px | 400 | 35.6px | 1.63px（約 .08em） | 關於頁宣言段落 |
| 標籤／列表 | 18 → 16px | 600 | 22.2px | 0 | 表頭、案例標題、「一覽を見る」 |
| 一般內文 | 15 → 13.33px | 400 | 26.7px（行高 2） | 1.07px（.08em） | 簡介、案例副標 |
| 小粗體 | 15 → 13.33px | 600 | 17.8px | 0 | 新聞標題（附底線）、導覽說明 |
| 日期 | 15 → 13.33px | 400 | 26.7px | 0.8px | 新聞日期 |
| 註腳 | 12 → 10.67px | 400／600 | 17.8px | 0.85px | 類別標籤、獎項小字 |

重點：**粗體一律字距歸零、細體一律 .08em**；中日文行高偏大（內文 2.0，大段落約 1.74）；
標題與內文的字級差距不大（最大才 38px），層級靠字重與位置，不靠尺寸。

## 4. 版面與間距

- 邊距：左右 62.22px（70 設計 px），欄距 39.1px（44 設計 px）；全寬流動，**沒有 max-width 容器**（實測 section 皆 1280 寬）。
- 頁首：高 119px；左 logo（文字字標，寬 144px），右「點線選單鈕」160×27px；白底無陰影無邊線，不黏頂。
- 首屏：左緣對齊邊距、**右側出血到視窗邊**的影片區（1218×685），左下一塊白底浮標「全てを再生する ▸ 2019 - 2025」。
  影片內容會輪播不同專案（兩次載入看到 AYANA 與 KUBOTA FUTURE CUBE）。
- 導覽列區：2 欄網格，每格上緣 1px 黑線、高 165px，左標題右說明（右對齊）、下方方形箭頭鈕。
- 新聞列：標題列＋三列「日期｜標題」，列高 44px、上緣 1px `#dfdfdf` 線，日期欄寬約 200px。
- 作品列表：3 欄網格（欄寬 359.1px，欄距 39.1px，列距 40.9px）；第一張可跨 2 欄（比例 852:901），其餘 404:390。
- 頁尾：整幅出血的照片（1280×1024），下方 logo 左、導覽雙欄中、SNS 線框列右。
- 手機（<768px）：邊距 30 設計 px、單位改以 390 寬換算（樣式表斷點 767px）。

## 5. 元件規格

### 點線選單鈕〔實測〕

`.headnaviTogglemenuButton`：160×27px，上下各 2 設計 px 黑線；`::before` 是 100% 寬、高 2 設計 px 的
`radial-gradient` 圓點列（點半徑 1 設計 px，間距 8 設計 px，起點偏移 -2 設計 px）。hover 時圓點變 50% 透明。

### 方形線框箭頭鈕〔實測〕

大 40×40px（45 設計 px）、小 27×27px（30 設計 px 以下）；`border: 1px solid #dfdfdf`、圓角 5.33px（小的 3.56px）、
`overflow:hidden`、底透明。hover：底色 `#f7f7f7`，內部 SVG 箭頭向右滑出（見 motions）。

### 黑底篩選鈕〔實測〕

黑底（`#000`）方鈕，圓角 5.33px，中間白色「＋」；與「絞り込む」文字並排於表頭右側。表頭是「文字＋1px 黑底線」。

### 作品磚〔實測〕

縮圖容器 `cPicture`／`cVideo`：圓角 5.33px、`overflow:hidden`、`1px` 淺灰框、佔位底 `#dfdfdf`。
右下角絕對定位「類別標籤」：白底、圓角 3.56px、內距 8.9px、字 10.67px、`rgba(26,26,26,.5)`，距右 13.3px。
下方一列：標題（16px／600，單行省略）＋副標（13.33px，50% 透明）＋右側方形箭頭鈕。hover：標題淡到 .5。

### 浮動諮詢卡〔實測〕

固定在視窗右側：外層內距 4.44px、圓角 5.33px、底 `rgba(247,247,247,.8)`、`box-shadow: 0 0 13.33px rgba(0,0,0,.3)`；
內層為高 69 到 78px 的白色按鈕，字 600／13.33px，「相談・お問い合わせ」。這是全站唯一的大陰影。

### 日期＋標題列表〔實測〕

三欄式：日期（灰、字距 .8px）、標題（粗、附 underline），整列上緣 1px 淺灰線；下方右對齊「一覧を見る」＋小箭頭鈕。

### 圈選強調〔觀察到、未量測〕

頁尾 CTA 句子「課題の解決」外圍有一圈橢圓細線框（疑似 SVG 手繪描邊）。樣式表中未找到對應 border，
**屬〔未實測〕**；複用時用 `border:1px solid; border-radius:999px; padding:0 .3em` 神似即可。

## 6. 可複用 CSS 起手式

整頁貼進 `.html` 即可執行（已用 headless Edge 1280 寬實際渲染驗證）。單位 `--u` 取代原站的 rem 縮放。

```html
<!doctype html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>mount 風格起手式</title>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;600&family=Inter:wght@400;600&display=swap" rel="stylesheet">
<style>
:root {
  --mc-heading: #000; --mc-text: #1a1a1a; --mc-bg: #fff;
  --mc-line: #dfdfdf; --mc-hover-bg: #f7f7f7; --mc-img-bg: #dfdfdf;
  --u: calc(100vw / 1440);          /* 原站 1 設計 px 在 1280 寬時 = 0.8889px */
  --edge: calc(70 * var(--u)); --gap: calc(44 * var(--u));
}
@media (max-width: 767px) { :root { --u: calc(100vw / 390); --edge: calc(30 * var(--u)); --gap: calc(30 * var(--u)); } }
* { box-sizing: border-box; }
body { margin: 0; background: var(--mc-bg); color: var(--mc-text);
  font: 400 calc(15 * var(--u)) / 2 "Inter", "Noto Sans TC", "Hiragino Sans", "Yu Gothic", sans-serif;
  letter-spacing: .08em; }
a { color: inherit; text-decoration: none; transition: opacity .15s; }
a:hover { opacity: .5; }
.mc-wrap { padding: 0 var(--edge); }
.mc-h-lg { font-size: calc(43 * var(--u)); line-height: calc(48 * var(--u)); font-weight: 600; letter-spacing: 0; color: var(--mc-heading); margin: 0; }
.mc-h { font-size: calc(23 * var(--u)); line-height: calc(30 * var(--u)); font-weight: 600; letter-spacing: 0; color: var(--mc-heading); margin: 0; }
.mc-label { font-size: calc(18 * var(--u)); line-height: calc(25 * var(--u)); font-weight: 600; letter-spacing: 0; }
.mc-cap { font-size: calc(12 * var(--u)); line-height: calc(20 * var(--u)); letter-spacing: .08em; color: rgba(26,26,26,.5); }
/* 頁首：文字 logo 左、點線選單鈕右 */
.mc-head { display: flex; justify-content: space-between; align-items: center; height: calc(134 * var(--u)); }
.mc-logo { font: 600 calc(48 * var(--u)) / 1 "Inter", sans-serif; letter-spacing: -.02em; color: #000; }
.mc-menu { position: relative; width: calc(180 * var(--u)); height: calc(30 * var(--u)); border: 0;
  border-top: calc(2 * var(--u)) solid #000; border-bottom: calc(2 * var(--u)) solid #000; background: none; cursor: pointer; }
.mc-menu::before { content: ""; position: absolute; left: 0; top: 50%; translate: 0 -50%; width: 100%; height: calc(2 * var(--u));
  background: radial-gradient(circle at center, #000 calc(1 * var(--u)), transparent calc(1 * var(--u))) -2px 0 / calc(8 * var(--u)) calc(2 * var(--u)); }
.mc-menu:hover::before { opacity: .5; }
/* 線條列表：上黑線分隔，左標題右說明，下方方形箭頭鈕 */
.mc-rows { display: grid; grid-template-columns: 1fr 1fr; column-gap: var(--gap); }
.mc-row { display: flex; flex-direction: column; justify-content: space-between; min-height: calc(185 * var(--u));
  padding: calc(30 * var(--u)) 0; border-top: 1px solid #000; }
.mc-row .top { display: flex; justify-content: space-between; gap: 1em; }
.mc-row .top small { font-size: calc(12 * var(--u)); line-height: 1.5; font-weight: 600; letter-spacing: 0; text-align: right; }
/* 方形箭頭鈕 */
.mc-arrow { display: inline-flex; align-items: center; justify-content: center; overflow: hidden;
  width: calc(45 * var(--u)); height: calc(45 * var(--u)); border: 1px solid var(--mc-line); border-radius: calc(6 * var(--u)); background: #fff; }
.mc-arrow svg { width: 40%; transition: transform .15s cubic-bezier(.1, 0, 1, .5); }
a:hover > .mc-arrow { background: var(--mc-hover-bg); }
a:hover .mc-arrow svg { transform: translateX(70%); }
/* 日期＋標題列表 */
.mc-list { list-style: none; margin: 0; padding: 0; }
.mc-list li { display: grid; grid-template-columns: calc(200 * var(--u)) 1fr; padding: calc(17 * var(--u)) 0; border-top: 1px solid var(--mc-line); }
.mc-list time { color: rgba(26,26,26,.55); }
.mc-list a { font-weight: 600; letter-spacing: 0; text-decoration: underline; text-underline-offset: .2em; }
/* 作品磚：404:390，圖是主角，標籤白底小圓角貼右下 */
.mc-grid { display: grid; grid-template-columns: repeat(3, 1fr); column-gap: var(--gap); row-gap: calc(46 * var(--u)); }
.mc-tile { position: relative; display: grid; grid-template-columns: 1fr calc(45 * var(--u)); gap: calc(15 * var(--u)); align-content: start; }
.mc-tile.large { grid-column: span 2; }
.mc-fig { grid-column: 1 / -1; position: relative; aspect-ratio: 404 / 390; background: var(--mc-img-bg); border: 1px solid var(--mc-line); border-radius: calc(6 * var(--u)); overflow: hidden; }
.mc-tile.large .mc-fig { aspect-ratio: 852 / 901; }
.mc-fig i { position: absolute; inset: 0; display: block; }
.mc-fig b { position: absolute; right: calc(15 * var(--u)); bottom: calc(15 * var(--u)); padding: calc(10 * var(--u)); background: #fff;
  border-radius: calc(4 * var(--u)); font: 400 calc(12 * var(--u)) / 1 "Noto Sans TC", sans-serif; color: rgba(26,26,26,.5); letter-spacing: .08em; }
.mc-tile h3 { margin: 0; font-size: calc(18 * var(--u)); line-height: calc(25 * var(--u)); font-weight: 600; letter-spacing: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.mc-tile p { margin: 0; color: rgba(26,26,26,.5); font-size: calc(15 * var(--u)); line-height: calc(26 * var(--u)); }
.mc-tile:hover h3 { opacity: .5; }
@media (max-width: 767px) { .mc-grid, .mc-rows { grid-template-columns: 1fr; } .mc-tile.large { grid-column: auto; } .mc-tile.large .mc-fig { aspect-ratio: 404 / 390; } }
/* 浮動諮詢卡：半透明霧白＋大模糊陰影 */
.mc-float { position: fixed; right: var(--edge); bottom: calc(60 * var(--u)); padding: calc(5 * var(--u)); border-radius: calc(6 * var(--u));
  background: rgba(247,247,247,.8); box-shadow: 0 0 calc(15 * var(--u)) rgba(0,0,0,.3); -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px); }
.mc-float a { display: flex; align-items: center; height: calc(78 * var(--u)); padding: 0 calc(30 * var(--u)); font-weight: 600; letter-spacing: 0; font-size: calc(15 * var(--u)); background: #fff; border-radius: calc(4 * var(--u)); white-space: nowrap; }
/* 篩選：黑底方鈕＋細底線表頭 */
.mc-bar { display: flex; justify-content: space-between; align-items: center; padding: calc(27 * var(--u)) 0 calc(12 * var(--u)); border-bottom: 1px solid #000; margin-bottom: calc(100 * var(--u)); }
.mc-btn-dark { display: inline-flex; align-items: center; justify-content: center; width: calc(45 * var(--u)); height: calc(45 * var(--u)); border: 0; border-radius: calc(6 * var(--u)); background: #000; color: #fff; font-size: calc(24 * var(--u)); cursor: pointer; }
</style>
</head>
<body>
<div class="mc-wrap">
  <header class="mc-head"><a class="mc-logo" href="#">mount</a><button class="mc-menu" aria-label="選單"></button></header>
  <h1 class="mc-h-lg" style="margin:calc(60*var(--u)) 0 calc(40*var(--u))">想一想，做出來，<br>然後做下去。</h1>
  <div class="mc-rows">
    <a class="mc-row" href="#"><div class="top"><span class="mc-h">關於我們</span><small>我們看待工作<br>最在意的事</small></div><span class="mc-arrow"><svg viewBox="0 0 16 16" fill="none" stroke="#000" stroke-width="1.4"><path d="M2 8h12M9 3l5 5-5 5"/></svg></span></a>
    <a class="mc-row" href="#"><div class="top"><span class="mc-h">作品案例</span><small>我們認真面對<br>課題的全部工作</small></div><span class="mc-arrow"><svg viewBox="0 0 16 16" fill="none" stroke="#000" stroke-width="1.4"><path d="M2 8h12M9 3l5 5-5 5"/></svg></span></a>
  </div>
  <h2 class="mc-h" style="margin:calc(80*var(--u)) 0 calc(20*var(--u))">最新文章</h2>
  <ul class="mc-list">
    <li><time>2026.10.1</time><a href="#">形狀看不見的服務，要怎麼用網站表現</a></li>
    <li><time>2026.9.24</time><a href="#">我們為什麼而做：因為對事物有共鳴</a></li>
  </ul>
  <div class="mc-bar" style="margin-top:calc(80*var(--u))"><span class="mc-label">作品案例　139 件</span><span class="mc-label">篩選 <button class="mc-btn-dark" aria-label="篩選">+</button></span></div>
  <div class="mc-grid">
    <a class="mc-tile large" href="#"><div class="mc-fig"><i style="background:linear-gradient(135deg,#f0c9c5,#c9d8ea)"></i><b>案例研究</b></div><div><h3>KOKUYO｜品牌專案</h3><p>把「工作、生活、學習」的體驗細細描繪。</p></div><span class="mc-arrow"><svg viewBox="0 0 16 16" fill="none" stroke="#000" stroke-width="1.4"><path d="M2 8h12M9 3l5 5-5 5"/></svg></span></a>
    <a class="mc-tile" href="#"><div class="mc-fig"><i style="background:#ffe000"></i><b>案例研究</b></div><div><h3>投資入門專題站</h3><p>思考投資起步的體驗設計</p></div><span class="mc-arrow"><svg viewBox="0 0 16 16" fill="none" stroke="#000" stroke-width="1.4"><path d="M2 8h12M9 3l5 5-5 5"/></svg></span></a>
  </div>
  <div style="height:300px"></div>
</div>
<div class="mc-float"><a href="#">諮詢・聯絡我們</a></div>
</body>
</html>
```

> 注意：`--u` 以 `100vw / 1440` 換算，會把捲軸寬算進去，差異小可忽略；
> 圖片請自備（作品磚內的 `<i>` 以色塊佔位，換成 `<img style="width:100%;height:100%;object-fit:cover">`）。

## 7. 文案語氣

- 日文原站語氣：平實、誠懇、短句斷行（「かんがえる、つくる、つづける、」），多用「私たち」自稱，避免行銷用語。
- 導覽卡是「名詞標題＋一句說明」，說明刻意斷成 2 到 3 行短行：「私たちが仕事と向き合ううえで／大切にしていること」。
- 案例標題格式：「客戶名｜專案名」；副標一句話講設計重點。
- 繁中複用建議：用「我們」自稱，句子短、少形容詞；標題用名詞，說明用一句話，必要時手動換行。
  不用驚嘆號與口號感，語氣像誠懇的自我介紹。

## 8. 抽取來源與日期

- 2026-10-08，`https://mount.jp/`、`/about/`、`/projects/`，1280×800，headless Edge（CDP）取 computedStyle，
  並讀取 `common.css`、`projects.css` 樣式表核對（CSS 變數、hover 規則、偽元素、transition）。
  內建瀏覽器分頁數已達上限無法新開，故改用 headless Edge 直接驅動，抽取方法等同。
- 來源收錄：日本設計精選站 MUUUUU.ORG，2026/3/25 收錄 mount inc.。
- **動態與 WebGL**：首頁影片輪播、頁首進場（`_anim _prepared _standby` 狀態類別）、捲動顯現等為
  JS 驅動，**只確認有這些狀態類別，未錄影逐幀比對**；hover 的 opacity 與箭頭位移為樣式表實測，
  JS 迴圈時序屬〔推測〕。未發現 WebGL。
- **未實測**：深色主題實際渲染、手機版實際渲染（僅讀樣式表斷點）、圈選強調的實作、頁首進場動畫、選單展開後畫面。
- 字體（Helvetica Now、TsukuGo）、logo、影片、照片、客戶插畫（KOKUYO Campus 等）皆為授權或客戶資產，不得取用。
  縮圖僅作風格參考，截自公開頁面，內含的客戶作品版權屬原權利人。
