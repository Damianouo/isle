# gunze-130th｜郡是 130 週年特輯 日系活潑大字風規格

## 1. 設計哲學

- **一句話做成海報**：首屏只有一句「読めない、GUNZE。」，用 124px 級的超粗體藍字橫跨整屏，
  品牌名還把 GUNZE 的字母鏡像翻轉成「ГУНЗЕ」，故意讓人讀不出來，標語就是設計本身。
- **電光藍是唯一主角**：`#1100ff` 同時是字色、按鈕、跑馬燈底、章節圓形底；
  其餘只在「事業介紹」那一段才放出紫、青、紅、橘四個飽和色，整段換底。
- **波普插畫是內容本體**：扁平、厚塗、帶顆粒感的人物與物件（拿書的人、織品、醫材、建築）
  圍成圓環，零照片；插畫由部位拆層（身體、臉、手、物件），讓手與臉能獨立動。
- **文字也是動的**：環形文字緩慢旋轉、頁首跑馬燈、字母逐字入場。畫面幾乎沒有靜止的大塊。
- **周年的語氣是玩，不是莊重**：同一品牌的內頁（グンゼのあゆみ）是米黃與明朝體的沉穩風，
  特輯站刻意反過來做，可見「周年企劃頁」與「企業官網」是兩套語彙。

## 2. 色彩系統（實測值）

| 用途 | 色值 | 說明 |
|------|------|------|
| 電光藍（主色） | `#1100ff` | 變數 `--blue-color`；標題、數字、按鈕、跑馬燈、MENU 鈕、圓形底 |
| 次藍 | `#0040ff` | 變數 `--blue-color02`；跑馬燈外框 3px |
| 紫 | `#6155f5` | 事業區塊 01 底色，白底小標籤的字色 |
| 青 | `#00c8b3` | 事業區塊 02 底色 |
| 紅粉 | `#ff2d55` | 事業區塊 03 底色；環形文字也有紅 |
| 橘 | `#ff9500` | 事業區塊 04 底色；環形文字也有橘 |
| 黑 | `#000000` | 內文、品牌標題（混合模式 difference 之下） |
| 白 | `#ffffff` | 主底、深色塊上的字、白色標籤 |
| 遮罩黑 | `rgba(0,0,0,.6)`／`.3` | 影片縮圖與彈窗的暗化層 |

**用色鐵律**：白底只配藍與黑；一旦進入內容分區，整段底色改成單一飽和色、字全白，
區塊內的小標籤反過來用白底、該區塊色當字色。不用漸層，不用陰影。

## 3. 字體系統（實測）

原站載入的全是 Google Fonts（OFL 開源），可直接取用。但日文專用字形在繁中內容上會缺字，需配 Noto TC 備援。

```css
--gz-font-display: "Dela Gothic One", "Noto Sans TC", sans-serif; /* 大標、按鈕字、導覽 */
--gz-font-num:     "Modak", "Dela Gothic One", system-ui, sans-serif; /* 英文大字與編號 */
--gz-font-body:    "Noto Sans TC", "Noto Sans JP", sans-serif;     /* 內文，原站 YakuHanJP + Noto Sans JP 700 */
--gz-font-serif:   "Noto Serif TC", "Shippori Antique B1", serif;  /* 長段落引言，原站 Shippori Antique B1 */
```

| 層級 | 實測尺寸（視窗 1265px） | 字體／字重 | 色 | 用法 |
|------|------------------------|-----------|----|------|
| 首屏標語 | 124.4px | Dela Gothic One 400 | `#1100ff` | 「読めない、」每字逐字入場 |
| 大型英文／數字 | 216 到 234px | Modak 400 | 藍或白 | 區段背景大字（"M"、"F"） |
| 區塊編號 | 108px | Modak | 白 | 事業 01 到 04 |
| 區段標題 | 43.2px | Dela Gothic One | 黑或藍 | 「130周年記念動画」 |
| 區塊標題 | 41.4px | Dela Gothic One | 白 | 事業名稱 |
| 按鈕大字 | 27px | Dela Gothic One | 藍 | special contents |
| 引言段落 | 27px／行高 47.25px | Shippori Antique B1 | 白 | 白話引言，行高 1.75 |
| 內文 | 14.4 到 16.2px | YakuHanJP／Noto Sans JP 700 | 黑 | 全站內文都是 700 |
| 跑馬燈大字 | 36px | Modak | 白 | 「Functional Solutions」循環 |
| 跑馬燈新聞 | 10.8px | Noto Sans JP 700 | 白 | 頁首公告 |

重點：全站 `html` 基準字級實測 14.4px（視窗 1265px 時），元件尺寸用 `calc(設計稿px * 1em/16)`，
等於整頁隨視窗等比縮放；首屏字級是 `min(1.11111vw, 1.2em)` 乘上設計稿值。內文全站只有 700 一檔粗。

**繁中複用**：Dela Gothic One 與 Modak 沒有完整漢字（實渲染時漢字會混入備援字，字形粗細不齊，
本次已在 headless Edge 驗證）。繁中大標題建議兩條路擇一：
一、拉丁字與數字用 Dela／Modak，中文改 `Noto Sans TC` 900，整行統一粗度；
二、整行用 `Noto Sans TC` 900 加 `letter-spacing:-.02em`。引言段落用 `Noto Serif TC` 600。
日文全形標點的擠壓靠 YakuHanJP；繁中不需要，標點直接用即可。

## 4. 版面與間距

- 內容寬：`--section-width: 1320`、`--section-narrow-width: 1200`（設計稿 1440 基準），
  實作為 `calc(值/1440*100vw)`，窄版為 `width:90%`。實測內容欄 1054px（視窗 1265px 時）。
- 斷點只有一個：`max-width: 800px`，之下改單欄、按鈕寬 100%、字級改為手機稿值。
- 首屏：視窗 800px 高內，標語垂直置中偏上，插畫以絕對定位圍成圓，底部有半圓藍形（內含眨眼的眼睛）。
- 全頁高 19834px，約 25 屏；章節序：首屏、訊息（藍圓展開）、影片（旋轉卡片輪播）、社長訪談、
  事業四色塊（每塊高 711px）、歷史、未來。
- 區塊垂直留白很大（`padding-top` 207px、264.6px 這種量級），一屏講一件事。
- 頁首：沒有傳統導覽列。左上 logo，右上藍色圓角方塊 MENU（展開成 17.5em 寬、圓角 2.5em 的浮層），
  中上有 `mix-blend-mode: difference` 的固定標題（白字，疊在任何底色上都自動反相）。

## 5. 元件規格

### 白底藍框膠囊按鈕〔實測〕

本體：寬 492px、高 126px、`border-radius: 100vmax`、白底、字藍（Dela Gothic One 27px）、`overflow:hidden`。
`::before`：`inset:0`、`border: 5px solid #1100ff`、同圓角、`pointer-events:none`（框用偽元素畫）。
`::after`：`inset:0`、底色 `#1100ff`，靜止時不可見，推測 hover 時從下方填滿並把字翻白〔推測，hover 未實際觸發驗證〕。

### 實心藍膠囊按鈕 `.c-btn`〔實測〕

預設 360×80（設計稿），實例 324×72；底 `#1100ff`、字白、`padding-left` 18px、箭頭 `rotate:-45deg`、`overflow:hidden`。
hover（`any-hover:hover`）：`transform: scale(.95) rotate(-1deg) translateY(3px) translateZ(-15px)`，
過渡 `.2s cubic-bezier(.165,.84,.44,1)`；箭頭播 `moveAndFadeHover`（往右上飛出再從左下滑回）。

### MENU 鈕與選單浮層〔實測〕

MENU 為藍色圓角方塊，白字大寫。浮層 `position:fixed; top:3.5em; right:1.39vw; width:17.5em; border-radius:2.5em`，
項目 18px（設計稿）、行距 1.3、項目間距 .875em，Dela Gothic One 白字。

### 事業色塊與白標籤〔實測〕

整段滿版底色（紫、青、紅、橘各一），標籤 `background:#fff; border-radius:5.4px`，字色同該區塊色，
另有透明底白字的圓角連結（`border-radius:1265px`）。

### 圓形輪播控制〔實測〕

箭頭鈕 5em 圓、`border:4px solid #1100ff`、無底；頁碼 2.25em Modak 藍；進度條寬 10em、高 3px。
卡片 `border-radius:1.25em`，前後兩張旋轉 ±5deg、再外一張 ±10deg 並下沉 25%，過渡 `transform .3s cubic-bezier(.39,.575,.565,1)`。

### 頁首跑馬燈〔實測〕

`position:absolute; top:0`、底 `#1100ff`、字白、`padding:.875em 0`、`::before` 畫 3px `#0040ff` 內框。

## 6. 可複用 CSS 起手式

已用 headless Edge 實際渲染驗證（跑馬燈、超粗大標、白框膠囊、實心膠囊、事業色塊皆正常）。

```html
<!doctype html>
<html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<link href="https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=Modak&family=Noto+Sans+TC:wght@500;900&family=Noto+Serif+TC:wght@600&display=swap" rel="stylesheet">
<style>
:root {
  --gz-blue: #1100ff; --gz-blue-2: #0040ff;
  --gz-violet: #6155f5; --gz-teal: #00c8b3; --gz-red: #ff2d55; --gz-orange: #ff9500;
  --gz-ink: #000; --gz-paper: #fff;
  --gz-ease: .2s cubic-bezier(.165, .84, .44, 1);
  --gz-font-display: "Dela Gothic One", "Noto Sans TC", sans-serif;
  --gz-font-num: "Modak", "Dela Gothic One", system-ui, sans-serif;
  --gz-font-body: "Noto Sans TC", "Noto Sans JP", sans-serif;
  --gz-font-serif: "Noto Serif TC", "Shippori Antique B1", serif;
}
* { box-sizing: border-box; }
body { margin: 0; background: var(--gz-paper); color: var(--gz-ink);
  font: 700 clamp(14px, 1.12vw, 18px)/1.75 var(--gz-font-body); }
.gz-marquee { background: var(--gz-blue); color: #fff; overflow: hidden; padding: .875em 0;
  border: 3px solid var(--gz-blue-2); font-size: 12px; white-space: nowrap; }
.gz-marquee > div { display: flex; width: max-content; animation: gz-marquee 40s linear infinite; }
.gz-marquee span { padding-right: 3em; }
@keyframes gz-marquee { to { transform: translateX(-50%); } }

.gz-hero { min-height: 520px; display: grid; place-items: center; text-align: center; padding: 4rem 1rem; }
.gz-hero h1 { margin: 0; font: 400 clamp(48px, 9.8vw, 124px)/1.1 var(--gz-font-display); color: var(--gz-blue); }
.gz-section { width: min(1200px, 92%); margin-inline: auto; padding: 4rem 0; }
.gz-num { font: 400 clamp(64px, 8.4vw, 108px)/1 var(--gz-font-num); }
.gz-title { font: 400 clamp(26px, 3.2vw, 41px)/1.3 var(--gz-font-display); }
.gz-lead { font: 600 clamp(18px, 2.1vw, 30px)/1.75 var(--gz-font-serif); max-width: 22em; }

.gz-btn { position: relative; display: inline-flex; align-items: center; justify-content: center;
  width: min(100%, 492px); height: 126px; border-radius: 100vmax; overflow: hidden; isolation: isolate;
  background: #fff; color: var(--gz-blue); text-decoration: none; font: 400 27px/1 var(--gz-font-display); }
.gz-btn::before { content: ""; position: absolute; inset: 0; z-index: 1; border: 5px solid var(--gz-blue);
  border-radius: inherit; pointer-events: none; }
.gz-btn::after { content: ""; position: absolute; inset: 0; z-index: -1; background: var(--gz-blue);
  transform: translateY(101%); transition: transform var(--gz-ease); }   /* 填色方向為〔神似〕 */
.gz-btn:hover { color: #fff; } .gz-btn:hover::after { transform: none; }

.gz-pill { display: inline-flex; align-items: center; justify-content: center; gap: 1em;
  width: 324px; height: 72px; padding-left: 18px; border-radius: 100vmax; overflow: hidden;
  background: var(--gz-blue); color: #fff; text-decoration: none; font-size: 18px;
  transition: transform var(--gz-ease); }
.gz-pill:hover { transform: scale(.95) rotate(-1deg) translateY(3px); }   /* 實測 hover 值 */

.gz-block { color: #fff; padding: 4rem 0; }
.gz-block.violet { background: var(--gz-violet); } .gz-block.teal { background: var(--gz-teal); }
.gz-block.red { background: var(--gz-red); } .gz-block.orange { background: var(--gz-orange); }
.gz-tags { display: flex; flex-wrap: wrap; gap: .6em; padding: 0; list-style: none; margin: 1.5em 0 0; }
.gz-tags a { display: block; background: #fff; color: var(--c, var(--gz-violet)); border-radius: 5.4px;
  padding: .7em 1.2em; text-decoration: none; }
.violet .gz-tags a { --c: var(--gz-violet); } .teal .gz-tags a { --c: var(--gz-teal); }
.red .gz-tags a { --c: var(--gz-red); } .orange .gz-tags a { --c: var(--gz-orange); }
@media (max-width: 800px) { .gz-btn { height: 70px; font-size: 18px; } }
</style></head><body>
<div class="gz-marquee"><div><span>2026.08.14 縱型短影片上線了。</span><span>2026.08.14 縱型短影片上線了。</span><span>2026.08.14 縱型短影片上線了。</span><span>2026.08.14 縱型短影片上線了。</span></div></div>
<section class="gz-hero"><h1>讀不懂，也很好。</h1></section>
<section class="gz-section">
  <div class="gz-num" style="color:var(--gz-blue)">130</div>
  <h2 class="gz-title">一百三十年，還在長新東西</h2>
  <p class="gz-lead">把周年寫成一場大聲公的派對，每一屏只講一件事。</p>
  <p><a class="gz-btn" href="#">special contents</a></p>
  <p><a class="gz-pill" href="#"><span>社長訪談</span><span>→</span></a></p>
</section>
<section class="gz-block violet"><div class="gz-section" style="padding:0"><div class="gz-num">01</div><h2 class="gz-title">機能解決方案事業</h2>
<ul class="gz-tags"><li><a href="#">事業一覽</a></li><li><a href="#">薄膜領域</a></li></ul></div></section>
<section class="gz-block teal"><div class="gz-section" style="padding:0"><div class="gz-num">02</div><h2 class="gz-title">醫療事業</h2></div></section>
<section class="gz-block red"><div class="gz-section" style="padding:0"><div class="gz-num">03</div><h2 class="gz-title">服飾事業</h2></div></section>
<section class="gz-block orange"><div class="gz-section" style="padding:0"><div class="gz-num">04</div><h2 class="gz-title">生活事業</h2></div></section>
</body></html>
```

> 注意：範例中的 Dela Gothic One 對漢字只有部分字形，繁中標題若要整行同粗，把 `--gz-font-display` 的第一順位換成 `"Noto Sans TC"` 並設 `font-weight:900`。

## 7. 文案語氣

- 標語是自嘲式的反話：「読めない、GUNZE。」（讀不懂，GUNZE），把「品牌名難讀」變成梗，再用內容解答。
- 區段標題短而直白：「130周年記念動画」「ほかの動画も見る」，英文區標用 Functional Solutions、What's 之類大字當裝飾。
- 引言用口語長句加引號強調關鍵詞：「いろんな“ここちよさ”を」，行距寬、一行一個意思。
- 按鈕文字多為英文小寫短詞（special contents、YouTube），日文只放在必要的說明按鈕。
- 繁中複用建議：標語找一個「被誤讀的品牌梗」，區標英文化，引言用雙引號強調一個詞。

## 8. 抽取來源與日期

- 2026-10-08，`https://www.gunze.co.jp/130th/`（首頁，視窗 1265px 實量）與
  `https://www.gunze.co.jp/special/history/`（內頁，僅作對照，實測為米黃、棕金、藏青、明朝體的另一套風格，
  色票 `#f3ece6`、`#a27f48`、`#004ea2`，字體 Shippori Mincho／EB Garamond，未收錄為本風格規格）。
- 實測：computedStyle（字級、色、圓角、偽元素）、樣式表規則（CSS 變數、hover、keyframes、斷點）。
  頁面無 canvas、無 GSAP／Three.js／Lenis（window 全域檢查皆空），動態為 CSS animation 搭自家 JS。
- 未實測或推測：藍圓展開（只量到 `position:sticky` 與圓形初始尺寸 348×247，放大係數由捲動 JS 控制，未取得）、
  實際入場節奏、白框按鈕 hover 填色方向、選單開合動畫、輪播切換行為。
- 縮圖為 headless Edge 1280×800 首屏實截，未被 cookie 或機器人驗證擋住。
- Logo（130th 標誌）、全部插畫、角色、影片縮圖屬品牌與製作團隊資產，不可取用；
  字體皆開源（Dela Gothic One、Modak、Shippori Antique B1、Noto Sans JP），可直接使用。
- 來源報導：日本設計精選站 MUUUUU.ORG（2026/3/15 收錄，製作 parks、COSYDESIGN 等）。
