# sethlukin-brutalist｜Seth Lukin 瑞士粗獷風規格

## 1. 設計哲學（做決定時的最高指導）

- **字就是版面**：巨型大寫無襯線字直接塞滿螢幕寬（人名 hero 約 200px、
  收尾 CTA 約 170~200px），字是圖也是結構，不需要裝飾圖形。
- **黑白硬切**：整頁只有純黑與純白兩種底，大面積對切或整屏輪替，
  零圓角、零陰影、零漸層，所有邊緣都是硬的。
- **刻意的「沒設計」**：小字連結用瀏覽器預設樣貌（12px 系統無襯線＋
  原生超連結藍 #0000ee＋底線），跟巨型精排標題形成反差，這是風格核心不是偷懶。
- **角落錨定**：資訊釘在畫面四角（左上 email、右上 LinkedIn、左下身分、
  右下技能清單），中間留給巨型字與作品。
- **一點點活的東西**：即時時鐘、頁碼計數、canvas 互動元件，
  在極簡框架裡放少量會動的細節。

## 2. 色彩系統（實測值）

| 用途 | 色值 | 說明 |
|------|------|------|
| 純白 | `#ffffff` | 亮區底色 |
| 純黑 | `#000000` | 暗區底色（hero、收尾 CTA 都是大面積黑） |
| 黑字 | `#000000` | 白底上的文字，直接純黑 |
| 白字 | `#ffffff` | 黑底上的文字 |
| 原生連結藍 | `#0000ee` | 唯一彩色，就是瀏覽器預設超連結藍，用在小字連結 |
| 淺灰 | `#eeeeee` | 稀有的中間調，分隔或底紋 |

**用色鐵律**：只有黑、白、原生藍三色。藍色只給小字連結用，
永遠不放大、不做按鈕底色；想強調就把字放大或反轉黑白，不加顏色。

## 3. 字體系統（實測階層）

原站用商業字型 PP Neue Montreal（Bold／TT Bold），複用時以開源近似：

```css
--sl-font-display: "Archivo", "Inter Tight", "Noto Sans TC", sans-serif; /* 字重 700~800 */
--sl-font-plain: sans-serif; /* 小字連結刻意用系統預設，不指定字型 */
```

| 層級 | 實測尺寸 | 字重 | 特徵 |
|------|---------|------|------|
| Hero 巨型名字 | 約 200px（滿版寬） | 700 | 全大寫、字距 -0.02em、行高 0.8 |
| 收尾 CTA 大字 | 168~202px | 400~700 | 全大寫、白字在黑底 |
| 區塊標題 | 75px | 700 | 全大寫、行高 0.8 |
| 清單項（技能列） | 30px | 700 | 全大寫、行高 1.0、逐行排 |
| 中標 | 24~28px | 700 | 全大寫、字距 -0.2px |
| 動態小字（時鐘、頁碼） | 18px | 700 | 大寫、白字 |
| 小字連結 | 12px | 400 | 系統 sans-serif、原生藍、常帶底線 |

**階層鐵律**：展示字全大寫＋負字距（-0.02em）＋行高 0.8；
偶爾在大寫字裡故意混小寫字母（原站的「PRojECT」）製造刻意的不完美。
巨型字和 12px 小字之間幾乎沒有中間層，反差就是層次。

## 4. 版面與間距

- **滿版對切**：黑與白區塊大面積輪替（原站黑塊高達整屏甚至數屏），
  區塊之間直接相接，沒有過渡。
- **角落錨定格線**：資訊放四角，用 flex 的 space-between 兩層夾出來，
  中央留白給巨型字。
- **內容容器**：作品區約 `1200px`，巨型字破格到 100vw。
- **零圓角零陰影**：全站 border-radius 0、box-shadow none，圖片也是直角。
- **圖片**：直角、無框、常做 hover 位移或 canvas 互動（WebGL），
  尺寸不統一、刻意參差。
- **載入閘門**：進站先播全黑 LOADING 過場再進 hero（複用時可選）。

## 5. 元件規格（實測）

### 巨型字 hero
```
黑底、白色巨型人名／標語塞滿寬（clamp 控制），全大寫、字距 -0.02em、行高 0.8，
四角各釘一條小資訊（12~18px）
```

### 小字連結（原生風）
```
12px、系統 sans-serif、#0000ee、text-decoration: underline（或 hover 才加），
全大寫或原樣皆可，不加 padding 不做按鈕
```

### 大寫底線連結（黑底用）
```
18px、展示體、白字、全大寫、underline，用在黑底 CTA 區（EMAIL／LINKEDIN）
```

### 技能清單
```
30px 全大寫逐行排，行高 1.0，黑字白底，一行一項不加符號
```

### 動態細節
```
即時時鐘（HH:MM AM 格式，JS setInterval 每秒更新）、
頁碼計數（01/02）、canvas 互動區塊
```

## 6. 可直接複用的 CSS 起手式

```css
:root {
  --sl-black: #000;
  --sl-white: #fff;
  --sl-blue: #0000ee;
  --sl-gray: #eee;
  --sl-font-display: "Archivo", "Inter Tight", "Noto Sans TC", sans-serif;
}

body {
  margin: 0;
  font-family: sans-serif; /* 內文刻意用系統預設 */
  font-size: 12px;
  color: var(--sl-black);
  background: var(--sl-white);
}

/* 滿版黑區／白區，硬切無過渡 */
.block { min-height: 100vh; position: relative; padding: 20px; }
.block-dark { background: var(--sl-black); color: var(--sl-white); }

/* 巨型展示字：塞滿寬、大寫、負字距、行高 0.8 */
.display {
  font-family: var(--sl-font-display);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: -0.02em;
  line-height: 0.8;
  font-size: clamp(64px, 15.5vw, 210px);
  margin: 0;
}
.display-md { font-size: clamp(40px, 6vw, 76px); }

/* 角落錨定：兩層 space-between 夾出四角 */
.corners {
  position: absolute; inset: 20px;
  display: flex; flex-direction: column; justify-content: space-between;
  pointer-events: none;
}
.corners > div { display: flex; justify-content: space-between; }
.corners a, .corners span { pointer-events: auto; }

/* 原生風小字連結：唯一彩色 */
.link-raw {
  font-family: sans-serif; font-size: 12px;
  color: var(--sl-blue); text-decoration: underline;
}

/* 黑底大寫底線連結 */
.link-loud {
  font-family: var(--sl-font-display); font-weight: 700;
  font-size: 18px; text-transform: uppercase;
  color: var(--sl-white); text-decoration: underline;
}

/* 技能清單：一行一項，30px 大寫 */
.list-loud {
  list-style: none; margin: 0; padding: 0;
  font-family: var(--sl-font-display); font-weight: 700;
  font-size: 30px; text-transform: uppercase; line-height: 1.15;
  letter-spacing: -0.01em;
}

/* 圖片：直角無框，hover 輕微位移 */
.work-img { display: block; border-radius: 0; transition: transform 0.3s; }
.work-img:hover { transform: translateY(-6px); }

/* 即時時鐘（搭配 JS） */
.clock { font-family: var(--sl-font-display); font-weight: 700; font-size: 18px; text-transform: uppercase; }
```

```js
// 即時時鐘
setInterval(() => {
  const d = new Date();
  let h = d.getHours(); const ampm = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12;
  document.querySelector('.clock').textContent =
    `${String(h).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')} ${ampm}`;
}, 1000);
```

## 7. 文案語氣

- 極少字，全部名詞化：身分（DIGITAL PRODUCT DESIGNER BASED IN NEW YORK CITY）、
  技能清單（UX / UI、WEB DESIGN、MOTION DESIGN 一行一項）、聯絡方式。
- 唯一的句子是收尾 CTA：LET'S BUILD TOGETHER。
- 連結文字直接放裸資訊（HELLO@SETHLUKIN.COM、LINKEDIN.COM/IN/SETHLUKIN），
  不寫「聯絡我」這種轉述。
- 中文對應時保持同樣密度：職稱、技能名詞、裸聯絡資訊，避免形容詞。

## 8. 抽取來源與日期

- 來源頁面：`https://sethlukin.com/`（首頁，Framer 建站）
- 抽取方式：瀏覽器 javascript_tool 讀 getComputedStyle 實際渲染值（三輪），
  縮圖為 headless Edge 實拍 hero
- 抽取日期：2026-07-17
- 備註：原站字型 PP Neue Montreal 為商業授權（Pangram Pangram），不得取用字型檔，
  複用一律走第 3 節開源替代；此站有 LOADING 載入閘門，
  headless 截圖需 `--virtual-time-budget` 快轉才拍得到 hero
- 若距今超過一年且用於正式專案，建議重抽一次更新數值
