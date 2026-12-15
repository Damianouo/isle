# apple-style｜Apple 官網風格規格

## 1. 設計哲學（做決定時的最高指導）

- **產品是主角，介面要消失**：頁面上最大的視覺元素永遠是產品圖或大標語，
  裝飾性元素（分隔線、外框、icon 堆疊）幾乎不存在。
- **用留白分區，不用線條分區**：區塊之間靠大量垂直留白與底色深淺切換，
  看不到 border 或 hr。
- **一屏一訊息**：每個 section 只講一件事，一個標題、一句副標、一到兩顆按鈕，
  資訊密度寧低勿高。
- **置中對稱**：行銷區塊的標題、副標、按鈕全部水平置中。
- **明暗節奏**：淺色區（白或 #f5f5f7）與全黑區交錯出現，製造翻頁感。

## 2. 色彩系統（實測值）

| 用途 | 色值 | 說明 |
|------|------|------|
| 主文字 | `#1d1d1f` | 近黑但不是純黑，全站標題與內文主色 |
| 次要文字 | `#6e6e73` | 說明文字、eyebrow 小標、註腳 |
| 頁面底色（淺灰） | `#f5f5f7` | 商店頁與多數列表頁的整頁背景 |
| 區塊底色（白） | `#ffffff` | 首頁行銷區、卡片底色 |
| 區塊底色（黑） | `#000000` | 深色行銷 tile，白字反白呈現 |
| 主要按鈕藍 | `#0071e3` | 唯一的高飽和色，只給 CTA 用 |
| 按鈕 hover 藍 | `#0077ed` | 主要按鈕滑過時微亮 |
| 文字連結藍 | `#0066cc` | 內文連結與次要按鈕邊框 |
| 卡片陰影 | `rgba(0,0,0,0.08)` | 搭配 `2px 4px 12px` 極淡陰影 |

**用色鐵律**：整頁只允許一個彩色（藍），其餘全是黑白灰階。
促銷或強調想用第二個顏色時，寧可放大字級或改用黑底區塊，也不加新色。

## 3. 字體系統（實測階層）

字體堆疊（Apple 用自家 SF Pro，複用時以系統字體近似）：

```css
font-family: -apple-system, BlinkMacSystemFont, "SF Pro TC", "SF Pro Text",
             "PingFang TC", "Noto Sans TC", "Helvetica Neue", Helvetica, Arial, sans-serif;
```

| 層級 | 字級／行高 | 字重 | 用途 |
|------|-----------|------|------|
| 巨型標題 | 80px / 87px | 600 | 頁面主標（如商店頁的「商店」） |
| 區塊大標 | 56px / 60px | 600 | 首頁每個行銷區的產品名 |
| 中標題 | 40px / 44px | 600 | 次級行銷區、tile 標題 |
| 副標語 | 28px / 35px | 400 | 大標下的一句話賣點 |
| 小副標 | 21px / 29px | 400 | 較小行銷區的賣點句 |
| 內文 | 17px / 25px | 400 | 全站基準字級（body 就是 17px） |
| 小字 | 14px / 20px | 400 | 卡片說明、輔助連結 |
| Eyebrow／註腳 | 12px / 16px | 400~600 | 區塊上方的小分類字（灰色 #6e6e73） |

**階層鐵律**：標題一律 600（semibold），不用 700 以上；內文與副標一律 400，
靠字級差距拉層次，不靠加粗。副標語跟主標同色（#1d1d1f），不刻意變灰。

## 4. 版面與間距

- **內容容器**：主要內容區 max-width 約 `980px~1024px` 水平置中
  （實測 globalnav content 為 1024px），滿版大圖可破格到 100vw。
- **導覽列**：高度固定 `44px`，半透明毛玻璃
  （`background: rgba(251,251,253,0.8)` ＋ `backdrop-filter: blur(20px)`），
  字級 12px，項目間距大，置頂 sticky。
- **區塊間距**：section 之間留 `12px` 的底色縫（露出頁面底色），
  section 內部上下 padding 約 `80px~120px`，寧大勿小。
- **雙欄 tile**：首頁常見左右各半的兩張 tile 併排（各 50% 減縫隙），
  手機版直接堆疊成一欄。
- **圓角**：卡片 `18px`，按鈕用膠囊值（`980px`），圖片容器 `18px~28px`。
- **無邊框原則**：全站幾乎不出現 1px 實線邊框（唯一例外是次要按鈕的描邊）。

## 5. 元件規格（實測）

### 主要按鈕（膠囊 CTA）
```
背景 #0071e3、文字 #fff、圓角 980px、padding 11px 21px、
字級 17px、字重 400、hover 變 #0077ed
小尺寸版：padding 8px 15px、字級 14px
```

### 次要按鈕（描邊膠囊）
```
背景透明、文字與邊框 #0066cc（1px solid）、圓角 980px、padding 11px 21px、
hover 時背景填 #0066cc、文字變白
```

### 文字連結
```
顏色 #0066cc、不帶底線、尾端接右箭頭符號（>）、hover 才出現底線
```

### 產品卡片
```
底色 #fff、圓角 18px、陰影 2px 4px 12px rgba(0,0,0,0.08)、
內距約 24px~32px、常以「水平滑動卡片列」呈現（overflow-x 捲動、隱藏卷軸）
```

### 深色行銷 tile
```
背景 #000、標題白字、副標 #86868b 灰、按鈕照常用藍色膠囊
```

## 6. 可直接複用的 CSS 起手式

```css
:root {
  --apple-text: #1d1d1f;
  --apple-text-secondary: #6e6e73;
  --apple-bg-page: #f5f5f7;
  --apple-bg-white: #ffffff;
  --apple-bg-dark: #000000;
  --apple-blue: #0071e3;
  --apple-blue-hover: #0077ed;
  --apple-link: #0066cc;
  --apple-radius-card: 18px;
  --apple-shadow-card: 2px 4px 12px rgba(0, 0, 0, 0.08);
  --apple-font: -apple-system, BlinkMacSystemFont, "SF Pro TC", "SF Pro Text",
    "PingFang TC", "Noto Sans TC", "Helvetica Neue", Helvetica, Arial, sans-serif;
}

body {
  margin: 0;
  font-family: var(--apple-font);
  font-size: 17px;
  line-height: 1.47;
  color: var(--apple-text);
  background: var(--apple-bg-page);
  -webkit-font-smoothing: antialiased;
}

/* 毛玻璃導覽列 */
.nav {
  position: sticky; top: 0; z-index: 100;
  height: 44px;
  display: flex; align-items: center; justify-content: center; gap: 36px;
  background: rgba(251, 251, 253, 0.8);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  font-size: 12px;
}
.nav a { color: rgba(0, 0, 0, 0.8); text-decoration: none; }

/* 行銷 section：一屏一訊息，全置中 */
.hero {
  background: var(--apple-bg-white);
  text-align: center;
  padding: 100px 24px 120px;
  margin-bottom: 12px; /* 區塊縫，露出頁面底色 */
}
.hero .eyebrow { font-size: 12px; color: var(--apple-text-secondary); margin: 0 0 8px; }
.hero h2 { font-size: 56px; line-height: 1.07; font-weight: 600; margin: 0 0 8px; }
.hero .subhead { font-size: 28px; line-height: 1.25; font-weight: 400; margin: 0 0 24px; }
.hero.dark { background: var(--apple-bg-dark); color: #fff; }
.hero.dark .subhead { color: #86868b; }

/* 膠囊按鈕 */
.btn {
  display: inline-block;
  padding: 11px 21px;
  border-radius: 980px;
  font-size: 17px;
  text-decoration: none;
  transition: background 0.2s;
}
.btn-primary { background: var(--apple-blue); color: #fff; border: 1px solid transparent; }
.btn-primary:hover { background: var(--apple-blue-hover); }
.btn-secondary { background: transparent; color: var(--apple-link); border: 1px solid var(--apple-link); }
.btn-secondary:hover { background: var(--apple-link); color: #fff; }

/* 文字連結（尾端箭頭） */
.link { color: var(--apple-link); text-decoration: none; }
.link:hover { text-decoration: underline; }
.link::after { content: " \203A"; }

/* 產品卡片與水平滑動列 */
.card {
  background: var(--apple-bg-white);
  border-radius: var(--apple-radius-card);
  box-shadow: var(--apple-shadow-card);
  padding: 28px;
}
.card-shelf {
  display: flex; gap: 20px;
  overflow-x: auto;
  padding: 8px 24px 24px;
  scrollbar-width: none;
}
.card-shelf::-webkit-scrollbar { display: none; }
.card-shelf .card { flex: 0 0 260px; }

/* 內容容器 */
.container { max-width: 1024px; margin: 0 auto; padding: 0 24px; }

@media (max-width: 734px) {
  .hero h2 { font-size: 40px; }
  .hero .subhead { font-size: 21px; }
}
```

## 7. 文案語氣

- 標題短促有力，常是一句口號加句號收尾（例：「大專生活，一把罩。」），
  句號跟著標題同字級呈現，是視覺的一部分。
- 副標只講一個賣點，一句話講完（例：「現在超強驅動來自 M5。」）。
- 按鈕文字極短：「選購」「進一步了解」「購買」，兩到五個字。
- 不用驚嘆號堆疊、不用折扣紅字轟炸，促銷訊息也維持同一套排版。

## 8. 抽取來源與日期

- 來源頁面：`https://www.apple.com/tw/`（首頁）、`https://www.apple.com/tw/store`（商店頁）
- 抽取方式：瀏覽器 javascript_tool 讀 getComputedStyle 實際渲染值
- 抽取日期：2026-07-17
- 若距今超過一年且用於正式專案，建議重抽一次更新數值
