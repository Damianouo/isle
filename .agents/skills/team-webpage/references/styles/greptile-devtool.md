# greptile-devtool｜Greptile 開發者工具風規格

## 1. 設計哲學（做決定時的最高指導）

- **工程感即質感**：整頁像一張工程圖紙，淺灰底鋪點陣格紋、內容區用 1px 髮絲線
  框出欄位，零圓角、零陰影、零漸層，精準方正。
- **三種字體三種聲音**：展示體（Anybody，粗壯寬體）喊賣點、內文體（DM Sans）說明、
  等寬體（Space Mono）當系統標籤，等寬體是「工程師認同感」的關鍵。
- **終端機語彙當裝飾**：`[ AGENT ]` 方括號標籤、`STEP 01` 編號、diff 的 `+/-` 行號、
  stars／forks 數據，把開發者日常符號變成視覺元素。
- **螢光色只給行動**：高彩度的螢光綠只出現在主要 CTA 與公告列，
  其他一律低彩度灰紫，想按的地方自然發光。
- **明暗分章**：淺灰主調中插入深紫夜色滿版區塊（配粉紅標題），
  節奏感類似 Apple 的黑白交錯，但色溫更冷更技術。

## 2. 色彩系統（實測值）

| 用途 | 色值 | 說明 |
|------|------|------|
| 頁面底 | `#e9e9e9` | 淺灰主底，上鋪點陣格紋 |
| 面板灰 | `#eeeeee` | 卡片／欄位底，常用 50% 透明度疊在主底上 |
| 髮絲線 | `#d6d6d6` | 1px 實線框、欄位分隔線 |
| 墨色 | `#3d3b4f` | 帶紫的深灰，標題字＋深色區塊底，是全站的「黑」 |
| 內文黑 | `#2a2a2a` | 內文字 |
| 螢光綠 | `#28e99f` | 主要 CTA、公告列，唯一的「快按我」色 |
| 粉紅 | `#ffcffe` | 深色區塊上的標題字、次要按鈕底 |
| 萊姆黃 | `#ecffa3` | 深色區塊上的點綴字 |
| 薄荷綠 | `#c5ffd6` | 深色區塊上的點綴字 |
| 淺字 | `#eeeeee` | 深色區塊上的內文 |

**用色鐵律**：淺色區只有灰階＋墨紫，唯一彩色是螢光綠 CTA；
粉紅、萊姆、薄荷只准出現在深紫底上（夜色區的霓虹感）。
兩區的彩色不互相越界。

## 3. 字體系統（實測階層，全部是 Google Fonts 免替代）

```css
--gt-font-display: "Anybody", "Noto Sans TC", sans-serif;  /* 展示體，粗壯寬體 */
--gt-font-body: "DM Sans", "Noto Sans TC", sans-serif;     /* 內文體 */
--gt-font-mono: "Space Mono", monospace;                    /* 標籤／終端機語彙 */
```

| 層級 | 實測尺寸 | 字體／字重 | 特徵 |
|------|---------|-----------|------|
| Hero 主標 | 72px / 行高 1.0 | Anybody 800 | 字距 -2.5%，斷行斷在語意處，句尾帶句號 |
| 區塊標題 | 36px / 40px | Anybody 600 | 字距 -4%，深色區上用粉紅 |
| 引言／中標 | 30px / 36px | Anybody 600 | 客戶證言直接當標題級呈現 |
| 內文 | 16px / 24px | DM Sans 400 | |
| 按鈕字 | 14px | Anybody 400 | |
| 等寬標籤 | 14px | Space Mono 400 | `[ AGENT ]`、連結、公告列 |
| 等寬小徽章 | 9px | Space Mono 400 | 全大寫（PUBLIC BETA） |

**階層鐵律**：賣點全用 Anybody 粗體＋負字距；任何「系統感」的小字
（分類標籤、狀態、步驟號、eyebrow）一律 Space Mono，
中文情境可保留英文標籤或用等寬中文（思源等寬黑體）。

## 4. 版面與間距

- **內容容器**：主欄約 `1280px`（寬區塊 1550px），左右兩條 1px 髮絲線
  縱貫全頁，內容像放在圖紙欄位裡。
- **點陣格紋底**：淺灰底上鋪細點陣（radial-gradient 做點、間距約 24px），
  技術圖紙質感的來源。
- **零圓角**：按鈕、卡片、圖框全部直角；按鈕用 clip-path 做斜切角
  （左右兩端各削一刀的六角形），是全站唯一的「造型」。
- **無陰影**：層次靠 1px 框線與底色深淺，不用光影。
- **公告列**：頂部滿版螢光綠細列（等寬字＋底線連結），SaaS 常見的 announcement bar。
- **深色滿版區**：`#3d3b4f` 整段插入，內部同樣用髮絲線分欄。

## 5. 元件規格（實測）

### 切角按鈕（主要 CTA）
```
螢光綠 #28e99f 底、黑字、14px Anybody、padding 10px 26px、
無圓角，clip-path 左右斜切角；
深色版：#3d3b4f 底＋淺灰字；粉紅版：#ffcffe 底＋墨色字
```

### 等寬標籤（eyebrow）
```
Space Mono 14px，格式「[ 標籤文字 ]」方括號含空格，
放在區塊標題上方；小徽章版 9px 全大寫
```

### 等寬底線連結
```
Space Mono 14px、墨色、底線、尾接「→」箭頭
```

### 步驟編號區
```
STEP 01／02／03 等寬字開頭，接 DM Sans 標題與說明，
每步一個 1px 框直角卡片
```

### 數據徽章
```
數字大（Anybody 粗體）＋單位小（Space Mono），如 8.6k Stars、1.3k Forks
```

### 深色夜色區
```
#3d3b4f 滿版，標題粉紅 #ffcffe（Anybody 600），
點綴字萊姆 #ecffa3 或薄荷 #c5ffd6，內文 #eee，按鈕照常
```

## 6. 可直接複用的 CSS 起手式

```css
:root {
  --gt-bg: #e9e9e9;
  --gt-panel: #eeeeee;
  --gt-line: #d6d6d6;
  --gt-ink: #3d3b4f;
  --gt-text: #2a2a2a;
  --gt-neon: #28e99f;
  --gt-pink: #ffcffe;
  --gt-lime: #ecffa3;
  --gt-mint: #c5ffd6;
  --gt-font-display: "Anybody", "Noto Sans TC", sans-serif;
  --gt-font-body: "DM Sans", "Noto Sans TC", sans-serif;
  --gt-font-mono: "Space Mono", monospace;
}

body {
  margin: 0;
  font-family: var(--gt-font-body);
  font-size: 16px; line-height: 1.5;
  color: var(--gt-text);
  /* 點陣格紋底 */
  background-color: var(--gt-bg);
  background-image: radial-gradient(rgba(61,59,79,0.14) 1px, transparent 1px);
  background-size: 24px 24px;
}

/* 圖紙欄位：兩側髮絲線縱貫 */
.sheet {
  max-width: 1280px; margin: 0 auto;
  border-left: 1px solid var(--gt-line);
  border-right: 1px solid var(--gt-line);
  padding: 0 48px;
}

/* 公告列 */
.announce {
  background: var(--gt-neon); color: #000;
  font-family: var(--gt-font-mono); font-size: 14px;
  text-align: center; padding: 8px 16px;
}
.announce a { color: #000; text-decoration: underline; }

/* 展示標題 */
h1.display {
  font-family: var(--gt-font-display);
  font-size: clamp(44px, 6vw, 72px); font-weight: 800;
  line-height: 1.0; letter-spacing: -0.025em;
  color: var(--gt-ink); margin: 0;
}
h2.display { font-family: var(--gt-font-display); font-size: 36px; font-weight: 600; letter-spacing: -0.04em; line-height: 1.1; color: var(--gt-ink); }

/* 等寬標籤與連結 */
.eyebrow { font-family: var(--gt-font-mono); font-size: 14px; color: var(--gt-ink); }
.eyebrow::before { content: "[ "; } .eyebrow::after { content: " ]"; }
.mono-link { font-family: var(--gt-font-mono); font-size: 14px; color: var(--gt-ink); text-decoration: underline; }
.mono-link::after { content: " \2192"; }
.badge { font-family: var(--gt-font-mono); font-size: 9px; text-transform: uppercase; border: 1px solid var(--gt-ink); padding: 2px 6px; }

/* 切角按鈕：clip-path 左右削角 */
.btn {
  display: inline-block; font-family: var(--gt-font-display);
  font-size: 14px; padding: 10px 26px; border: none; cursor: pointer;
  text-decoration: none; border-radius: 0;
  clip-path: polygon(10px 0, 100% 0, calc(100% - 10px) 100%, 0 100%);
}
.btn-neon { background: var(--gt-neon); color: #000; }
.btn-dark { background: var(--gt-ink); color: #eee; }
.btn-pink { background: var(--gt-pink); color: var(--gt-ink); }

/* 直角框卡片 */
.card {
  background: var(--gt-panel);
  border: 1px solid var(--gt-line);
  border-radius: 0; box-shadow: none;
  padding: 24px;
}

/* 步驟編號 */
.step-no { font-family: var(--gt-font-mono); font-size: 12px; letter-spacing: 0.1em; color: var(--gt-ink); }

/* 深色夜色區 */
.night {
  background: var(--gt-ink); color: #eee;
  padding: 80px 48px;
}
.night h2 { color: var(--gt-pink); }
.night .hl-lime { color: var(--gt-lime); }
.night .hl-mint { color: var(--gt-mint); }
```

```html
<!-- Google Fonts 載入（三套都是免費 Google Fonts） -->
<link href="https://fonts.googleapis.com/css2?family=Anybody:wght@400;600;800&family=DM+Sans:wght@400;500&family=Space+Mono&family=Noto+Sans+TC:wght@400;700;900&display=swap" rel="stylesheet">
```

## 7. 文案語氣

- 主標是產品定義句，短而斷然，句尾帶句號（The AI Code Reviewer.）。
- 副標一句話講清楚機制（AI agents that review and test pull requests
  with full context of the codebase.）。
- 區塊標題前必掛等寬 eyebrow 標籤（[ AGENT ]、[ PERSONALIZATION ]、HOW IT WORKS）。
- 流程用 STEP 01/02/03 拆解，每步「動詞開頭短標題＋一行說明」。
- 社會證明直接放數字與名字（OVER 9,000+ TEAMS、CTO @ Brex），
  客戶證言可以口語甚至帶髒字消音（doesn't annoy the s**t out of me），顯真實。
- 按鈕字短：Start now、Sign up、Learn more；中文對應「立即開始」「註冊」「了解更多」。

## 8. 抽取來源與日期

- 來源頁面：`https://www.greptile.com/`（首頁，Next.js 建站）
- 抽取方式：瀏覽器 javascript_tool 讀 getComputedStyle（兩輪）＋ get_page_text 文案
  ＋ headless Edge 縮圖目視校正（切角按鈕與點陣格紋是目視補抓的，
  computedStyle 只回報 radius 0 看不出 clip-path 造型）
- 抽取日期：2026-07-17
- 備註：三套字體（Anybody／DM Sans／Space Mono）皆為 Google Fonts，可直接取用免替代
- 若距今超過一年且用於正式專案，建議重抽一次更新數值
