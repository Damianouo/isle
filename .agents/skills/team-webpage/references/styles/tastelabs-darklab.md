# tastelabs-darklab｜Taste Labs 暗色研究室風規格

## 1. 設計哲學（做決定時的最高指導）

- **不喊，用說的**：全站沒有巨型字。標題、宣言、內文重點全部同一個字級
  （28.8px、細體 400），像研究報告的行文，自信到不需要放大音量。
- **層次靠雙色調，不靠字級**：招牌手法是「同級雙色調」，一句話的前半段
  用暗灰、後半段關鍵詞用米白（或反過來），視線自然落在亮的地方。
  這取代了傳統的大標＋副標結構。
- **等寬字是分類系統**：導覽、章節標籤、職稱分類、編號全用等寬字
  （Azeret Mono／Semimono），像檔案櫃的標籤紙，理性冷靜。
- **明暗反轉分章**：炭黑主調中插入整段米白反轉區（黑字），
  節奏同 Apple 的明暗交錯，但兩邊都極簡安靜。
- **內容自己發光**：介面全是無彩色，讓作品圖卡、產品截圖（hero 的
  扇形卡片輪播）成為唯一鮮豔的東西。

## 2. 色彩系統（實測值）

| 用途 | 色值 | 說明 |
|------|------|------|
| 炭黑底 | `#1e1e1e` | 主底色，不是純黑 |
| 面板黑 | `#272726`／`#212121` | 卡片、輸入區的微差深色 |
| 米白 | `#f5f7f2` | 主文字色；反轉區的底色 |
| 暗灰 | `#8b8b8b` | 雙色調的「暗」半句、次要文字、等寬標籤 |
| 灰棕 | `#747370` | 更弱的編號、註腳 |
| 髮絲線 | `rgba(245,247,242,0.25)` | 分隔線、表單框線 |
| 原生連結藍 | `#0000ee` | 反轉區（米白底）上的連結，瀏覽器預設藍 |
| 綠點綴 | `#0ba954` | 極稀有，狀態點 |
| 橘點綴 | `#ff4c24` | 極稀有，強調點 |

**用色鐵律**：介面零彩色，只有炭黑、米白、暗灰三階；
彩色只允許兩處：內容圖卡本身、反轉區的原生藍連結。
綠與橘只當米粒大的狀態點，永遠不放大。

## 3. 字體系統（實測階層）

原站主字型 Matter 為商業授權（Displaay），複用時以開源近似：

```css
--tl-font-main: "Inter", "Instrument Sans", "Noto Sans TC", sans-serif; /* Matter 替代 */
--tl-font-mono: "Azeret Mono", "Space Mono", monospace; /* 原站就是 Azeret，Google Fonts 免替代 */
```

| 層級 | 實測尺寸 | 字重 | 特徵 |
|------|---------|------|------|
| 標題／宣言（唯一大字級） | 28.8px / 33px | 400 | 字距 -0.5px，h1 h2 h3 與重點段落全部同級 |
| 內文 | 14px / 20px | 400 | |
| 等寬標籤（導覽） | 13px | 400 | Azeret Semimono，字距 -0.1px |
| 等寬分類標籤 | 14.4px | 400 | 暗灰 #8b8b8b（Technical staff 這類） |
| 等寬編號 | 依場合縮放 | 400 | 04 這類序號，灰棕色 |

**階層鐵律**：只有兩個字級世界（28.8px 的「說話層」與 13~14px 的「標籤層」），
中間不設過渡字級。重點靠雙色調：
`<span class="dim">前半句鋪陳</span> 後半句關鍵詞`，dim 是暗灰、其餘米白。
標題永遠細體 400，加粗是禁手。

## 4. 版面與間距

- **12 欄格線**：`display: grid`、12 欄、gap 32px（導覽列 16px），
  容器 max-width 1440px，文字常只佔 6~8 欄，右側留白。
- **明暗反轉章節**：炭黑區與米白區整段輪替，各自內部零裝飾。
- **髮絲線**：分隔用 1px `rgba(245,247,242,0.25)`，表單上下框線也是它。
- **零圓角零陰影**：圖片直角、卡片直角、無光影
  （唯一例外：導覽的描邊膠囊按鈕）。
- **Hero 卡片扇形輪播**：暗底中央一排內容圖卡呈扇形展開輪播，
  是全頁唯一的彩色與動態焦點；標題反而放在畫面下緣，小小的。
- **導覽列**：透明底、左側等寬字連結、中央 logo、右側描邊膠囊按鈕。

## 5. 元件規格（實測）

### 雙色調宣言（招牌）
```
28.8px／400／字距 -0.5px，一句話拆兩色：
鋪陳半句 #8b8b8b、關鍵半句 #f5f7f2（反轉區則是 #8b8b8b 對 #1e1e1e）
```

### 等寬標籤
```
Azeret Mono／Semimono 13~14.4px，暗灰，
用途：導覽連結、章節 eyebrow、人員分類、序號
```

### 描邊膠囊按鈕（唯一按鈕造型）
```
透明底、1px 米白描邊、膠囊圓角、米白字 13~14px，
hover 反轉為米白底炭黑字
```

### 反轉區連結
```
米白底區的連結用原生藍 #0000ee 純文字，不加底線不做按鈕，
清單型連結（職缺列表）直接一行資訊一個連結
```

### 清單列
```
職缺／項目用「標題＋地點＋型態」一行排開，行間髮絲線分隔
```

## 6. 可直接複用的 CSS 起手式

```css
:root {
  --tl-bg: #1e1e1e;
  --tl-panel: #272726;
  --tl-cream: #f5f7f2;
  --tl-dim: #8b8b8b;
  --tl-faint: #747370;
  --tl-hairline: rgba(245, 247, 242, 0.25);
  --tl-blue: #0000ee;
  --tl-font-main: "Inter", "Instrument Sans", "Noto Sans TC", sans-serif;
  --tl-font-mono: "Azeret Mono", monospace;
}

body {
  margin: 0;
  font-family: var(--tl-font-main);
  font-size: 14px; line-height: 1.45;
  background: var(--tl-bg); color: var(--tl-cream);
  -webkit-font-smoothing: antialiased;
}

/* 12 欄格線容器 */
.grid-12 {
  display: grid; grid-template-columns: repeat(12, 1fr); gap: 32px;
  max-width: 1440px; margin: 0 auto; padding: 0 40px;
}
.col-8 { grid-column: span 8; }

/* 說話層：全站唯一的大字級，細體 */
.voice {
  font-size: 28.8px; font-weight: 400;
  line-height: 1.15; letter-spacing: -0.5px;
  margin: 0;
}
/* 雙色調：鋪陳半句變暗 */
.voice .dim { color: var(--tl-dim); }

/* 等寬標籤層 */
.label {
  font-family: var(--tl-font-mono);
  font-size: 13px; letter-spacing: -0.1px;
  color: var(--tl-dim);
}

/* 描邊膠囊按鈕（唯一按鈕造型） */
.btn {
  display: inline-block; padding: 9px 20px;
  border: 1px solid var(--tl-cream); border-radius: 99px;
  background: transparent; color: var(--tl-cream);
  font-family: var(--tl-font-main); font-size: 13px;
  text-decoration: none; transition: all 0.2s;
}
.btn:hover { background: var(--tl-cream); color: var(--tl-bg); }

/* 章節：炭黑與米白反轉輪替 */
.section { padding: 100px 0; }
.section-invert { background: var(--tl-cream); color: var(--tl-bg); }
.section-invert .voice .dim { color: var(--tl-dim); }
.section-invert a { color: var(--tl-blue); text-decoration: none; }

/* 髮絲線清單列 */
.row {
  display: flex; justify-content: space-between; align-items: center;
  padding: 16px 0; border-bottom: 1px solid var(--tl-hairline);
}
.section-invert .row { border-color: rgba(30, 30, 30, 0.2); }

/* 導覽列 */
.nav {
  display: grid; grid-template-columns: 1fr auto 1fr; align-items: center;
  gap: 16px; padding: 20px 40px;
}
.nav .links { display: flex; gap: 28px; }
.nav .links a { font-family: var(--tl-font-mono); font-size: 13px; color: var(--tl-cream); text-decoration: none; }
.nav .logo { font-weight: 700; letter-spacing: 0.3em; }
.nav .cta { justify-self: end; }
```

```html
<!-- 雙色調宣言用法 -->
<h2 class="voice"><span class="dim">AI 讓生成變得容易，</span>難的是知道什麼才是好。</h2>
<!-- Google Fonts（Azeret Mono 免替代；Matter 用 Inter 近似） -->
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Azeret+Mono:wght@400&family=Noto+Sans+TC:wght@400;500&display=swap" rel="stylesheet">
```

## 7. 文案語氣

- 宣言式短句，研究報告的口吻，不用驚嘆號不用形容詞堆疊
  （原站例：AI has made it easy to generate anything. The challenge is
  knowing what's good.）。
- 雙色調把一句話的「鋪陳」與「重點」拆開，寫作時要刻意寫成
  「前半鋪陳＋後半重點」的句構。
- 分類、職稱、章節名全用名詞短語（Mission、Technical staff、Research）。
- 按鈕與連結字極短：Join our team、Get in touch；
  中文對應「加入我們」「聯絡我們」。

## 8. 抽取來源與日期

- 來源頁面：`https://tastelabs.com/`（首頁，Webflow 建站）
- 抽取方式：瀏覽器 javascript_tool 讀 getComputedStyle（兩輪）＋
  headless Edge 縮圖目視校正（hero 扇形輪播、描邊膠囊按鈕、雙色調標題是目視確認的）
- 抽取日期：2026-07-17
- 備註：主字型 Matter 為商業授權（Displaay Type Foundry），複用走 Inter 近似；
  Azeret Mono 是 Google Fonts 可直接用。此站 headless 截圖需
  `--virtual-time-budget=12000` 快轉（有進場動畫），單用 --timeout 產不出檔案
- 若距今超過一年且用於正式專案，建議重抽一次更新數值
