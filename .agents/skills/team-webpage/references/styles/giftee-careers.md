# giftee-careers｜Giftee 採用網站 日系編輯縱書風規格

> 先講一個重要的實測發現：**這個站沒有用 CSS `writing-mode`**。12 支 CSS 檔、12 個頁面全掃過，零筆。
> 首屏直排標語是「每個字一個 `<span>`、整欄 `display:block` 垂直堆疊、欄與欄用 `flex-direction: row-reverse` 由右排到左」做出來的假直排，
> 這是為了逐字動畫與逐字微調位置。全站只有這一組直排，其餘正文、標題、卡片全是橫排。
> 第 6 章給兩種繁中複用做法：真直排（推薦）與逐字動畫版（混合做法，已實際渲染驗證）。

## 1. 設計哲學

- **一句話的縱書，其餘橫排**：整站只在首屏放一組超大直排標語（「ギフトはもっと探求できる。」兩直欄），
  讓它像日本書籍封面或和紙海報；往下立刻回到橫排，閱讀成本不高。直排是「招牌」，不是「版型」。
- **暖調而不甜**：底色是 `#f5f5f5` 偏中性的米灰，暖感全靠一顆橘粉大圓、暖褐黑文字（`#341103`，不是純黑）
  與唯一的點綴色珊瑚橘 `#e76746`。沒有第三個彩色。
- **有顆粒的柔光**：背景是 WebGL（three.js）畫的柔邊大圓加噪點（noiseIntensity 0.04），帶滑鼠與捲動視差，
  像宣紙上暈開的橘。內容區塊用 40% 白半透明加背景模糊浮在上面。
- **圓角克制、線條極細**：卡片圓角 10px，框只有 1px、20% 透明度的暖褐；不加陰影，用「透明度」做層次。
- **人的臉與物的光**：圖像是照片（員工肖像、辦公室、橘色霓虹 logo 招牌），裁成膠囊（stadium）與正圓，
  沒有向量插畫。〔注意：原需求提到「柔和插畫」，首頁與內頁實測未見插畫，是柔焦照片加漸層。〕
- **可關閉動態**：左下固定「動きを停止」按鈕，可停掉全站動畫，是這站對無障礙的明確表態。

## 2. 色彩系統（實測值）

| 用途 | 色值 | 說明 |
|------|------|------|
| 暖褐黑（主字／深按鈕） | `#341103` | CSS 變數 `--color-sepia`；body 文字、標題、主按鈕底 |
| 珊瑚橘（唯一強調） | `#e76746` | `--color-coral-web`；箭頭、連結圖示、「探求」二字最終色 |
| 柔珊瑚（hover 光暈） | `#f08b71` | `--color-graph-primary`；按鈕 hover 時長出的光暈 |
| 頁面底 | `#f5f5f5` | `--color-back`；body 與無色段落 |
| 白 | `#ffffff` | 頁尾底、FAQ 分類標籤底、按鈕字 |
| 半透明白 | `rgba(255,255,255,.4)` | `--color-white-40`；毛玻璃卡片與段落底，配 backdrop-filter |
| 淡褐線 | `rgba(52,17,3,.2)` | `--color-sepia-20`；卡片框、標籤框、次要按鈕框 |
| 灰（輔助文字） | `#757575`／`#766c69` | `--color-slate-web`／`--color-sepia-web` |
| 首屏橘粉大圓 | 約 `#ffd9b3` | 〔截圖取樣，有顆粒，非原始碼值〕邊緣漸淡到 `#fdf5ef`、外圍 `#f7f3f1` |
| 噪點板色 | `#341103` → `#e76746` | 「探求」二字的 canvas 噪點由暖褐跑到珊瑚，1800ms |

**用色鐵律**：文字只有暖褐黑一色；強調只有珊瑚橘一色；其餘全靠透明度。不要出現冷色、不要用純黑 `#000`。

## 3. 字體系統（實測階層）

原站字體為 Morisawa Fonts 授權字型（`MFW-PGothicMB101Pr6N` 新ゴ 系列內文、`MFW-MiGoMB1Std-DeBold` ミゴ 標題），
加 Google Fonts 的 Geist（拉丁字母）。皆不可取用。日文字體堆疊實測如下：

```css
/* 內文 */ "MFW-PGothicMB101Pr6N-Regular", "Noto Sans JP", "Segoe UI", "Hiragino Sans", "ヒラギノ角ゴ ProN", "Hiragino Kaku Gothic ProN", メイリオ, Meiryo, "MS Pゴシック", sans-serif
/* 標題 */ "Geist", "MFW-MiGoMB1Std-DeBold", "Noto Sans JP", "Segoe UI", "Hiragino Sans", ... , sans-serif
```

繁中複用的開源替代：標題與內文用 **Noto Sans TC**（標題 700，內文 400），想要更文藝可把直排大標換 **Noto Serif TC** 700；拉丁字母可配 Geist。

| 層級 | 實測尺寸／行高 | 字重 | 字距 | 用法 |
|------|---------------|------|------|------|
| 直排大標語 | 88px／88px（= 視窗高 11vh，landscape） | 400（字型本身是 DeBold 粗體面） | 1.35px | 首屏兩直欄，逐字 span |
| 首頁 H2（區塊） | 37.9px／56.9px | 600 | 1.52px | 「ギフティについて」等 |
| 內頁 H1 | 38.5px／57.8px | 600 | 1.54px | 職種名稱 |
| 內頁 H2 | 34.5px／53.5px | 600 | 1.38px | 區塊標題 |
| 首頁 H3、lead 句 | 30.8px／47.8px | 600 | 1.23px | 「つくりたいのは…」引導句 |
| FAQ H3 | 23.4px／37.4px | 600 | 0.94px | 分類標籤 |
| 卡片標題 | 19.6px／33.3px | 600 | 0.78px | 職種卡 |
| 內文 p | 15.86px／30.13px（行高 1.9） | 400 | 1.35px（約 .085em） | 全站說明文 |
| 作者署名 | 13.86px／25.6px | 400 | 1.35px | CTO 訊息落款 |
| 導覽／按鈕字 | 13px／20px | 400～500 | 1.35px | Geist 加日文黑體 |
| 標籤晶片 | 10px／10px | 400 | 1.35px | 職種小標籤 |

重點：字級是**流體縮放**（站內以 `--px = 1px × max(1, 視窗寬/1440)` 換算，視窗 ≤1440 時 1px = 1px，超過才等比放大），
H2 在 26～40px、內文 15～16px 之間夾擠。行距寬（內文 1.9、標題 1.5）、字距寬（約 .04 到 .085em），是整站「呼吸感」的來源。

## 4. 版面與間距

- 側邊留白 37px（`--gap`，20～40px 流體）；首頁內容寬 ≈1191px（視窗 1265 扣兩側）；內頁主欄 988px。
- 12 到 14 欄格線：首屏標語 `grid-column: 8/14`，內頁分欄用 `split-14`。
- 頁首：透明、無底無陰影，高 76px（上內距 37px）；左 logo，**導覽直列固定在左側**（5 項，13px，行距 35px 左右），
  右上兩顆按鈕（募集職種、新卒採用）垂直堆疊。
- 首屏：整個 `Firstview` 高 1135px，內含 sticky 的標語舞台（高 = 視窗高 767px，`top:0`），直排字 sticky 住，內文從下方捲入。
- 區塊節奏（首頁實測）：790／855／3015（sticky 長區）／1212／911px；上下內距 114px（首個區塊 182px）。
- 區塊底色：透明（露出 WebGL 背景）、`#f5f5f5` 實底、`rgba(255,255,255,.4)`＋`blur(60px)` 毛玻璃帶，三種交替。
- 圖片：矩形 577×385 圓角 10px；膠囊 245×151（radius 極大值）；正圓 222×222；視差圖片 `js-ParallaxImage`。
- 頁尾：白底、高 563px，導覽字 16px／500。

## 5. 元件規格

### 主按鈕（暖褐實心）〔實測，含偽元素〕

本體透明 160×38.5px、左右內距 20px、`display:flex; justify-content:space-between`，
`::before` 鋪滿本體上色（`#341103`、圓角 10px）；右側 20px 箭頭 SVG 填珊瑚橘 `#e76746`。
內部另有 `<span class="hover">`（圓角 10px、overflow 隱藏）裝一個 133×133 的圓，是 hover 光暈。
- 平常：光暈圓 `filter: blur(20px)`，圓內的 `::before`（色 `#f08b71`、`border-radius:50%`）`opacity:0; transform: scale(.3)`。
- hover：本體 `::before`（暖褐底）`opacity:0; transform: scale(.9)`，過場 0.7s；光暈圓 blur 解除、scale 到 1、opacity 1，過場 0.6s；
  文字色由白轉暖褐，過場 0.4s、延遲 0.1s。緩動主要是 `cubic-bezier(.19,1,.22,1)`（expo out）。
- 外連時箭頭旋轉 -45°（`[target=_blank]`）。

### 次要按鈕（外框）〔實測〕

同結構，`::before` 只剩 1px `rgba(52,17,3,.2)` 框、無底色；文字暖褐；hover 時同樣長出珊瑚光暈。

### 毛玻璃卡片〔實測〕

`rgba(255,255,255,.4)` 底、`backdrop-filter: blur(20px)`、圓角 10px、無框無陰影；
左側放膠囊或圓形照片（245×151／222×222），右側放標題與箭頭（577×188）。

### 外框卡片（職種卡）〔實測〕

372×355px，`1px solid rgba(52,17,3,.2)`、圓角 10px、透明底；標題 19.6px／600，右側珊瑚箭頭，
下接說明與一排標籤。標籤：高 30px、圓角 5px、1px 淡褐框、字 10px。

### 連結與 hover 下劃線〔實測〕

`[data-hover-global]`：`text-underline-offset:3px; text-decoration: underline 1px transparent`，
hover 時顏色變 `#341103`；出現 0.2s、消失 0.6s（`cubic-bezier(.19,1,.22,1)`）。

### 「動きを停止」按鈕〔實測〕

固定左下，130×40px，12px 字，1px 淡褐框，圓角 10px，右側 19px 暫停圖示；
`html.-reduced-motion` 類別存在於 CSS（逐字動畫直接顯示最終狀態、隱藏噪點板），按鈕與此類別的連動屬〔推測〕。

## 6. 可複用 CSS 起手式（已用 headless Edge 1280×800 渲染驗證）

做法 A 是「真直排」，推薦；做法 B 要逐字進場動畫時用，兩者都已渲染驗證（B 為混合做法，見下方說明）。
下方整份可直接存成 .html 開啟。

```html
<!doctype html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>giftee-careers starter</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700&family=Noto+Serif+TC:wght@600;700&display=swap" rel="stylesheet">
<style>
:root {
  --gf-ink: #341103;            /* 暖褐黑：全站文字、深色按鈕 */
  --gf-coral: #e76746;          /* 珊瑚橘：箭頭、強調字 */
  --gf-coral-soft: #f08b71;     /* hover 光暈 */
  --gf-back: #f5f5f5;
  --gf-peach: #ffd9b3;          /* 取樣自首屏大圓（有顆粒，近似值） */
  --gf-glass: rgba(255, 255, 255, .4);
  --gf-line: rgba(52, 17, 3, .2);
  --gf-ease: cubic-bezier(.19, 1, .22, 1);
  --gf-font: "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif;
  --gf-font-title: "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif; /* 想要文藝感可換 "Noto Serif TC" */
  --gf-vsize: clamp(2.25rem, 9vh, 5.5rem);   /* 直排大標字級 */
}
* { box-sizing: border-box; }
body { margin: 0; background: var(--gf-back); color: var(--gf-ink);
  font: 400 16px/1.9 var(--gf-font); letter-spacing: .085em; }
.gf-hero { position: relative; min-height: 100vh; overflow: hidden;
  background:
    radial-gradient(circle at 50% 62%, var(--gf-peach) 0 38%, rgba(255, 217, 179, 0) 62%),
    var(--gf-back); }
.gf-hero::after { content: ""; position: absolute; inset: 0; pointer-events: none; opacity: .35; mix-blend-mode: multiply;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .2  0 0 0 0 .07  0 0 0 0 .01  0 0 0 .5 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>"); }
.gf-hero > * { position: relative; z-index: 1; }

/* 做法 A：真正的 CSS 直排（推薦，語意正確、可選取、可搜尋） */
.gf-vtitle { writing-mode: vertical-rl; text-orientation: mixed; font-family: var(--gf-font-title);
  font-weight: 700; font-size: var(--gf-vsize); line-height: 1.25; letter-spacing: .08em; margin: 0;
  position: absolute; top: 5vh; right: 12vw; }
.gf-vtitle .em { color: var(--gf-coral); }
.gf-vtitle .num { text-combine-upright: all; }          /* 2 位數內的數字橫向併入單字寬 */
.gf-vtitle .col { display: block; white-space: nowrap; }   /* nowrap：避免被容器高度切成多餘直行 */
.gf-vtitle .col2 { padding-top: 3em; }                      /* 第二直行往下錯位；vertical-rl 的 block-start 是右側，所以要用實體方向 padding-top */

/* 做法 B：逐字 span 做進場動畫。每行仍用 writing-mode 直排，標點才會用直排字形；原站是整行 display:block 逐字堆疊（日文要手動校正小假名） */
.gf-vstack { display: flex; flex-direction: row-reverse; margin: 0; font: 700 var(--gf-vsize)/1.1 var(--gf-font-title); }
.gf-vstack .line { writing-mode: vertical-rl; padding: 0 5px; white-space: nowrap; }
.gf-vstack .line:last-child { padding-top: 3em; }
.gf-vstack .line > span { display: inline-block; opacity: 0; filter: blur(10px); transform: translateY(-20px); }
.gf-vstack.is-loaded .line > span { opacity: 1; filter: none; transform: none;
  transition: opacity 2.6s var(--gf-ease), filter 2.6s var(--gf-ease), transform 2.6s cubic-bezier(.075, .82, .165, 1);
  transition-delay: calc(var(--i) * 90ms); }

.gf-lead { position: absolute; left: 12vw; bottom: 14vh; width: min(34em, 40vw); }
.gf-lead h2 { font: 700 clamp(1.6rem, 2.4vw, 1.9rem)/1.55 var(--gf-font-title); margin: 0 0 1em; }

/* 按鈕：本體透明，::before 上色；hover 時底色縮小淡出，珊瑚光暈從游標處長出（光暈在 JS 或 .gf-btn:hover 內簡化） */
.gf-btn { position: relative; display: inline-flex; align-items: center; justify-content: space-between; gap: 1em;
  width: 160px; height: 40px; padding: 0 20px; border-radius: 10px; font-size: 13px; font-weight: 500;
  color: #fff; text-decoration: none; overflow: hidden; isolation: isolate;
  transition: color .4s cubic-bezier(.075, .82, .165, 1); }
.gf-btn::before { content: ""; position: absolute; inset: 0; z-index: -2; border-radius: 10px; background: var(--gf-ink);
  transition: opacity .7s var(--gf-ease), transform .7s var(--gf-ease); }
.gf-btn::after { content: ""; position: absolute; left: 50%; top: 50%; width: 140%; aspect-ratio: 1; z-index: -1; border-radius: 50%;
  background: var(--gf-coral-soft); opacity: 0; filter: blur(20px); transform: translate(-50%, -50%) scale(.3);
  transition: transform .6s var(--gf-ease), opacity .6s var(--gf-ease); }
.gf-btn:hover { color: var(--gf-ink); }
.gf-btn:hover::before { opacity: 0; transform: scale(.9); }
.gf-btn:hover::after { opacity: 1; filter: blur(0); transform: translate(-50%, -50%) scale(1); }
.gf-btn .arrow { width: 20px; height: 20px; fill: none; stroke: var(--gf-coral); stroke-width: 1.2; }
.gf-btn.outlined { color: var(--gf-ink); }
.gf-btn.outlined::before { background: transparent; border: 1px solid var(--gf-line); }

.gf-card { display: block; padding: 24px; border: 1px solid var(--gf-line); border-radius: 10px; color: inherit; text-decoration: none; }
.gf-card.glass { border: 0; background: var(--gf-glass); backdrop-filter: blur(20px); }
.gf-tag { display: inline-block; padding: 0 9px; border: 1px solid var(--gf-line); border-radius: 5px; font-size: 10px; line-height: 20px; }
.gf-pill { border-radius: 9999px; overflow: hidden; } /* 照片裁成膠囊或圓 */
@media (prefers-reduced-motion: reduce) { .gf-vstack .line > span { opacity: 1; filter: none; transform: none; transition: none; } }
</style>
</head>
<body>
<section class="gf-hero">
  <h1 class="gf-vtitle" aria-label="把禮物送得更遠，探索沒有盡頭。">
    <span class="col">把禮物送得更遠，</span><span class="col col2"><span class="em">探索</span>沒有盡頭。</span>
  </h1>
  <div class="gf-lead">
    <h2>想打造的，是「連結」之後的價值</h2>
    <p>送禮是人與人之間最根本的往來。我們相信這件事還有很大的想像空間。</p>
    <a class="gf-btn" href="#">募集職種 <svg class="arrow" viewBox="0 0 20 20"><path d="M2 10h15M12 5l5 5-5 5"/></svg></a>
    <a class="gf-btn outlined" href="#">新卒採用 <svg class="arrow" viewBox="0 0 20 20"><path d="M2 10h15M12 5l5 5-5 5"/></svg></a>
  </div>
</section>
<section style="padding:80px 40px;">
  <h2 class="gf-vstack" id="vs" style="display:inline-flex">
    <span class="line"><span style="--i:0">禮</span><span style="--i:1">物</span><span style="--i:2">更</span><span style="--i:3">遠</span><span style="--i:4">，</span></span>
    <span class="line"><span style="--i:5">探</span><span style="--i:6">索</span><span style="--i:7">吧</span><span style="--i:8">。</span></span>
  </h2>
  <a class="gf-card glass" href="#" style="max-width:360px;margin-left:40px">商務<br><span class="gf-tag">事業企劃</span> <span class="gf-tag">行銷</span></a>
</section>
<script>requestAnimationFrame(()=>requestAnimationFrame(()=>document.getElementById('vs').classList.add('is-loaded')));</script>
</body>
</html>
```

### 繁體中文直排複用建議（本檔核心）

1. **只放招牌，不放正文**：直排留給首屏標語、章節大標、金句，單欄 6 到 9 字、至多 2 到 3 欄；正文與卡片仍橫排。
2. **優先用 `writing-mode: vertical-rl`**。直欄從右排到左（block 流向）；要做多欄，用 `display:block` 的 `.col` 分欄，比 `<br>` 可控。
3. **欄與欄錯位用實體方向 `padding-top`**。直排下 `padding-block-start` 指的是右側，會把整欄往右推而不是往下錯開（實測踩到）。
4. **加 `white-space: nowrap` 控制斷欄**。直排容器高度不夠時，瀏覽器會自行把一欄切成兩欄；要換欄請自己分 `.col`。
5. **標點**：用繁中全形標點，直排會自動換成直排字形。實測 Noto Sans TC、Noto Serif TC 的逗號與句號在直排時置中偏下，
   符合臺灣直排習慣；「」在直排會自動轉成 ﹁﹂ 形。**不要**手動用 `transform: rotate` 轉標點。
6. **數字**：兩位以內用 `text-combine-upright: all`（實測「26」併進一字寬，正常）；**四位數會被壓得很窄**（實測「2026」變成瘦長字），
   年份請改漢數字（二〇二六）、拆成「26 年」或不放進直排。英文單字保持預設 `text-orientation: mixed`（躺下），不建議放長英文。
7. **逐字動畫（做法 B）**：每行仍保留 `writing-mode: vertical-rl`、字用 `display:inline-block`，標點才會取直排字形。
   原站的「整欄 block 堆疊」做法在日文要手動校正小假名（っ 上移 .21em 右移 .1em；。上移 .68em 右移 .65em），繁中沒有小假名，
   但標點仍要自己搬，所以不建議照抄。
8. **無障礙**：做法 A 文字可選取、可被讀屏器正常讀。原站做法是視覺層 `aria-hidden`、另放一個 `sr-only` 橫排整句；做法 B 同理，建議照辦。
9. **手機**：原站 portrait 仍保留直排，只把字級縮到 `min(6.004vh, 6rem)` 與 2.8125rem（原始碼實測）。
   自己做時請測 iOS Safari 的 `vh` 與地址列；若欄高不夠，退化成橫排大標。
10. **字體**：直排大標建議 Noto Sans TC 700（近原站黑體），想要書卷氣換 Noto Serif TC 700；字距加 .08em 左右，行（欄距）1.1 到 1.25。

## 7. 文案語氣

- 日文原文是**短句加留白式的提問**：「ギフトはもっと探求できる。」「つくりたいのは、“つながり”の先にある価値」。
  先拋一句宣言（直排大字），再用 1 到 3 句橫排小字解釋。
- 用詞柔而篤定，不喊口號：「體溫」「つながり（連結）」「問い（提問）」，避免行銷動詞堆疊。
- 繁中複用：宣言句 ≤16 字、帶句號收尾；說明段每段 2 到 3 句；按鈕只用名詞（「募集職種」「新卒採用」），不加「立即」「馬上」。

## 8. 抽取來源與日期

- 2026-10-08，`https://careers.giftee.co.jp/`（首頁）與 `/jobs/engineer/`（內頁），1280×800，內建瀏覽器 computedStyle、
  CSS 原始碼（Layout、index、Heading 等 12 支 CSS）與 JS 套件掃描。來源設計精選站：MUUUUU.ORG（2026/3/18 收錄），製作 Torque。
- 縮圖：headless Edge 1280×800 首頁，載入後約 25 秒虛擬時間，直排字已完成浮現。
- **實測**：全部色變數、字級階層、按鈕與卡片數值、按鈕 hover 的 CSS 規則（含偽元素）、直排標語的 DOM 結構與 CSS（逐字延遲 90ms、2.6s、blur 10px、translateY -20px）。
- **推測／未實測**：WebGL 背景的實際動態（僅讀到 uniform：circleEdge .6、noiseIntensity .04、noiseSize 1.3，滑鼠與捲動視差存在，未錄影比對）；
  橘粉大圓的色值（來自截圖取樣）；「動きを停止」與 `-reduced-motion` 的連動；其他內頁（about、culture、workstyle、faq）只讀 CSS 與標題，未逐頁抽 computedStyle。
- 字型（Morisawa）、logo、照片、橘色霓虹招牌皆為品牌識別資產，不得取用；本檔 CSS 的大圓、噪點為自製近似。
