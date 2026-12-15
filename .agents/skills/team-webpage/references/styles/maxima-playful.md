# maxima-playful｜Maxima Therapy 童趣糖果風規格

## 1. 設計哲學（做決定時的最高指導）

- **顏色就是分區**：整頁由一塊塊滿版純色 section 疊起來（黃、淺綠、粉紅、米色輪替），
  沒有留白緩衝區，換色即換章節，像翻繪本。
- **巨型圓體大寫字是主視覺**：標題不是排版元素，是插畫本身，
  大到一屏只裝得下幾個字（hero 約 14rem），行高壓到 0.8 讓字疊得緊。
- **手作感與不完美**：白色卡片帶 1~3 度微旋轉、貼紙式 SVG 插畫散落（實測全頁 77 個 SVG）、
  單字拆成一個個字母做動畫（t-a-l-k、p-l-a-y），刻意不對齊工整。
- **嚴肅內容用溫暖包裝**：本體是身心障礙療育機構，靠高彩度與圓角消解距離感，
  但內文依然清楚專業，玩心只放在視覺層。
- **等比縮放**：全站尺寸用 rem，html 字級綁定視窗寬（100vw ÷ 108），
  螢幕多寬版面就等比放多大，不做傳統斷點重排（手機另有直式版）。

## 2. 色彩系統（實測值）

| 用途 | 色值 | 說明 |
|------|------|------|
| 基底米色 | `#f3efe0` | 靜態內容區的底色，取代白色當「休息色」 |
| 亮黃 | `#fdcb40` | 滿版 section 底色之一，也當強調文字色 |
| 淺綠 | `#a7eb98` | 滿版 section 底色之一 |
| 粉紅 | `#f780d4` | 滿版 section 底色之一，footer 也是它 |
| 正綠 | `#00b351` | 品牌主色，hero 巨型標題、色塊卡片 |
| 橘紅 | `#fd4401` | 高頻強調色，選單巨型字、標語、色塊 |
| 寶藍 | `#2668fd` | 點綴色塊 |
| 奶油黃 | `#fff2b7` | 深色或彩色底上的標題字色 |
| 淺紫粉 | `#f5cbff` | 稀有點綴 |
| 文字黑 | `#000000` | 內文主色，直接用純黑 |
| 文字白 | `#ffffff` | 彩色底上的內文 |

**用色鐵律**：跟 Apple 相反，這套風格「底色可以狂、文字要收」。
底色隨便換糖果色，但同一屏的文字只用黑、白、奶油黃、橘紅四種之內；
彩色文字只給巨型標題用，內文永遠黑或白。

## 3. 字體系統（實測階層）

原站用兩套商業字型，複用時以開源字型近似：

| 角色 | 原站字型 | 開源替代（英文） | 開源替代（繁中） |
|------|---------|----------------|----------------|
| 展示體（巨型標題） | Robuck Rounded | Fredoka、Baloo 2、Titan One | 粉圓體 jf open 粉圓（Huninn）、源泉圓體 Heavy |
| 內文體（圓角無襯線） | ABC Diatype Rounded Plus | Nunito、Quicksand | 粉圓體、源泉圓體 Regular |

```css
--maxima-font-display: "Fredoka", "Huninn", "GenSenRounded TW", sans-serif;
--maxima-font-body: "Nunito", "Huninn", "GenSenRounded TW", sans-serif;
```

| 層級 | 實測尺寸（1280 視窗） | rem | 字重 | 特徵 |
|------|---------------------|-----|------|------|
| Hero 巨型標題 | 166px / 行高 0.8 | 14rem | 400 | 展示體、全大寫、常配彩色 |
| 區塊大標／選單項 | 48px / 行高 0.8 | 4rem | 400 | 展示體、全大寫 |
| 中標題（h2/h4） | 26px / 行高 1.05 | 2.2rem | 700 | 內文體、字距 -0.02em |
| 內文 | 14.8px / 行高 1.2 | 1.25rem | 500 | 內文體，字重偏中 |
| 導覽列小字 | 11.8px | 1rem | 400~500 | 小而低調，跟巨型字形成反差 |

**階層鐵律**：展示體永遠全大寫＋行高 0.8＋字重 400（圓體本身夠粗，不再加粗）；
內文體負責所有敘述層，靠 700／500 兩檔字重分層。標題與內文的字級差要誇張（10 倍以上）。

## 4. 版面與間距

- **等比縮放基準**：`html { font-size: calc(100vw / 108); }`，
  全部尺寸寫 rem（原站連寬高都用 rem，如卡片 `79.4rem × 49.3rem`），
  視窗縮放時整個版面等比縮，設計稿等於 1920px 畫布上 1rem ≈ 17.8px。
- **滿版色塊 section**：每個 section 寬 100vw、高至少一屏（常見 100dvh 到數屏），
  無圓角、無邊距，顏色直接相接。
- **固定導覽列**：高度約 43px（3.6rem），透明底浮在色塊上，
  左 logo 右選單，選單展開後是整屏的巨型字清單（展示體 4rem 橘紅大寫）。
- **層疊與釘住**：section 用 z-index 疊層與 sticky 釘住做滾動說故事
  （實測 sticky ×2、fixed ×4），上層色塊蓋過下層產生「捲軸翻頁」感。
- **卡片**：白底、圓角 `1.5625rem`（約 18.5px）到 `2.1875rem`（約 26px），
  無陰影（扁平），常帶 1~3 度 rotate 製造貼紙感。
- **無陰影原則**：整站幾乎不用 box-shadow，層次靠顏色對比與旋轉角度，不靠光影。

## 5. 元件規格（實測）

### 膠囊按鈕（CTA）
```
圓角 37px（等比：3.125rem）、padding 0 1.75rem、高約 3.4rem、
字體＝內文體 1.25rem 字重 500、
深色底上：黑底白字或透明底白字白框；淺色底上：黑底白字
文字極短：Get started、Contact（中文對應：開始了解、聯絡我們）
```

### 巨型字選單（全屏 overlay）
```
展開後整屏列出選單項：展示體 4rem 全大寫橘紅 #fd4401，
每項旁邊掛一張小預覽圖（約 14rem 寬），hover 時微旋轉
```

### 微旋轉白卡片
```
白底 #fff、圓角 2.1875rem、無陰影、transform: rotate(1~3deg)、
內距 3.125rem，疊在糖果色滿版底上
```

### 彩色服務卡片
```
純色底（正綠 #00b351、橘紅 #fd4401 等）、圓角 1.5625rem、
標題用奶油黃 #fff2b7 展示體大寫、內文白字
```

### 字母動畫
```
關鍵單字拆成單字母 span（t/a/l/k），各自做進場彈跳或滾動視差，
複用時可用 CSS animation-delay 逐字錯開
```

## 6. 可直接複用的 CSS 起手式

```css
:root {
  --mx-beige: #f3efe0;
  --mx-yellow: #fdcb40;
  --mx-green-light: #a7eb98;
  --mx-pink: #f780d4;
  --mx-green: #00b351;
  --mx-orange: #fd4401;
  --mx-blue: #2668fd;
  --mx-cream: #fff2b7;
  --mx-font-display: "Fredoka", "Huninn", "GenSenRounded TW", sans-serif;
  --mx-font-body: "Nunito", "Huninn", "GenSenRounded TW", sans-serif;
}

/* 等比縮放基準：1920 畫布上 1rem ≈ 17.8px */
html { font-size: calc(100vw / 108); }
@media (max-width: 734px) { html { font-size: calc(100vw / 26); } }

body {
  margin: 0;
  font-family: var(--mx-font-body);
  font-size: 1.25rem;
  line-height: 1.2;
  font-weight: 500;
  color: #000;
  background: var(--mx-beige);
}

/* 滿版色塊 section：顏色直接相接，換色即換章節 */
.panel {
  min-height: 100dvh;
  padding: 6rem 4rem;
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  text-align: center;
}
.panel-yellow { background: var(--mx-yellow); }
.panel-green  { background: var(--mx-green-light); }
.panel-pink   { background: var(--mx-pink); }
.panel-beige  { background: var(--mx-beige); }

/* 巨型展示標題：全大寫、行高 0.8、彩色 */
.display {
  font-family: var(--mx-font-display);
  font-weight: 400;
  text-transform: uppercase;
  line-height: 0.8;
  margin: 0;
}
.display-hero { font-size: 14rem; color: var(--mx-green); }
.display-lg   { font-size: 4rem; color: var(--mx-orange); }
.display-cream { color: var(--mx-cream); }

/* 中標題與內文 */
h2.sub { font-family: var(--mx-font-body); font-size: 2.2rem; font-weight: 700; letter-spacing: -0.02em; line-height: 1.05; }

/* 膠囊按鈕 */
.btn {
  display: inline-flex; align-items: center;
  height: 3.4rem; padding: 0 1.75rem;
  border-radius: 3.125rem;
  font-family: var(--mx-font-body);
  font-size: 1.25rem; font-weight: 500;
  text-decoration: none;
  background: #000; color: #fff; border: none;
}
.btn-outline { background: transparent; color: #fff; border: 0.15rem solid #fff; }

/* 微旋轉貼紙卡片 */
.card {
  background: #fff;
  border-radius: 2.1875rem;
  padding: 3.125rem;
  transform: rotate(-2deg);
}
.card:nth-child(even) { transform: rotate(1.5deg); }

/* 彩色服務卡片 */
.card-color {
  border-radius: 1.5625rem;
  padding: 2.5rem;
  color: #fff;
}
.card-color h3 { font-family: var(--mx-font-display); text-transform: uppercase; line-height: 0.8; color: var(--mx-cream); font-size: 4rem; margin: 0 0 1rem; }

/* 逐字彈跳動畫 */
.letters span { display: inline-block; animation: pop 0.6s cubic-bezier(.3,1.6,.5,1) backwards; }
.letters span:nth-child(2) { animation-delay: 0.08s; }
.letters span:nth-child(3) { animation-delay: 0.16s; }
.letters span:nth-child(4) { animation-delay: 0.24s; }
@keyframes pop { from { transform: translateY(1.2em) scale(0.6); opacity: 0; } }

/* 固定透明導覽列 */
.nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 100;
  height: 3.6rem;
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 2rem;
  font-size: 1rem;
}
.nav a { color: #000; text-decoration: none; }
```

## 7. 文案語氣

- 信念句用全大寫展示體直接當視覺主角
  （原站例：WE BELIEVE INDEPENDENCE GROWS WHEN CHILDREN ARE SUPPORTED WITH CARE）。
- 語氣溫暖同理，先接住情緒再講流程
  （原站例：We understand this can be a big step, but we made the process as
  quick, easy, and stress-free as possible）。
- 流程用三步驟卡片講完，每步一個動詞開頭的短標題加兩行說明。
- 按鈕字兩三個字：Get started、Contact；中文對應「開始了解」「聯絡我們」。

## 8. 抽取來源與日期

- 來源頁面：`https://maximatherapy.com/`（首頁，含全頁滾動內容）
- 抽取方式：瀏覽器 javascript_tool 讀 getComputedStyle 實際渲染值（三輪：
  全域色彩字級、元件與色塊、CTA 與縮放機制），文案語氣取自 get_page_text
- 抽取日期：2026-07-17
- 備註：原站兩套字型（Robuck Rounded、ABC Diatype Rounded Plus）為商業授權字型，
  不得取用字型檔，複用一律走第 3 節的開源替代
- 若距今超過一年且用於正式專案，建議重抽一次更新數值
