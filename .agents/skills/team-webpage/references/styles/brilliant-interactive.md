# brilliant-interactive｜Brilliant 互動學習暖調風規格

## 1. 設計哲學

- **聰明但不嚇人**：主題是數學與程式，介面卻走「雜誌編輯」路線。大尺寸襯線標題帶出知性感，
  暖灰底與大量留白讓畫面安靜，把視覺焦點留給「可互動的示意圖」。
- **互動圖解是主角**：首屏右半放一張白色大圓角卡片（圖表、滑動、游標示意），
  文案只負責一句主張加一行副標，不用吉祥物與裝飾插畫。
- **黑白為體，一抹綠為用**：文字純黑與黑色透明度階（0.6／0.4／0.3），只有主 CTA 用螢光綠 `#29cc57`；
  其餘彩色只出現在粉彩區塊底與資料圖表裡。
- **全膠囊語彙**：按鈕、分類標籤、導覽列、頭像全是 `border-radius: 9999px`；
  卡片與區塊用 20～44px 大圓角。幾乎沒有尖角，也沒有硬陰影或描邊重量。
- **扁平加輕陰影**：陰影只有 `0 4px 7px rgba(0,0,0,.05)` 這類幾乎看不見的等級，
  不做 3D 厚度，不做漸層（僅首屏背景有極淡的斜線格紋與白色暈光）。

## 2. 色彩系統（實測值）

| 用途 | 色值 | 說明 |
|------|------|------|
| 主 CTA 綠 | `#29cc57` | 首屏「I'm a learner」按鈕底，白字 |
| 深一階綠 | `#15b441` | 小徽章（12px 圓角）、完成狀態 |
| 暖灰米白（頁面底） | `#f5f3f1` | 首屏與整段強調區塊底，品牌最大特徵 |
| 純白 | `#ffffff` | 導覽列、卡片、互動圖卡、多數區段底 |
| 蜜桃 | `#ffede0` | 特色卡 A 底（20px 圓角，440×307） |
| 鼠尾草綠 | `#e7eee2` | 特色卡 B 底 |
| 冰藍 | `#f0f8fa` | 小面積提示底 |
| 極淡綠 | `#f9fffa` | 內頁區塊底（/courses/） |
| 淺灰 | `#f8f8f8` | 內頁課程區塊底（1024×334） |
| 純黑 | `#000000` | 標題、內文、導覽字、深色區塊底 |
| 文字階 | `rgba(0,0,0,.6)`／`.4`／`.3` | 副標、次要按鈕字、停用或圖示 |
| 邊框淡灰 | `#e5e5e5` | 內頁大量使用的分隔線與框（出現 72 次） |
| 資料圖藍 | `#456dff`／`#3860be` | 圖表點與選取狀態 |
| 深藍灰 | `#364153`／`#27455c` | 圖表與深色輔助字 |

**用色鐵律**：整頁彩色只允許一個綠（CTA）；粉彩色只當「區塊底」，不拿來當字色或按鈕色；
文字不用灰色色票，一律用黑色加透明度，讓它自動適應各種粉彩底。

## 3. 字體系統（實測階層）

原站兩套專有字型：CoFo Robert（襯線，標題）與 CoFo Brilliant（無襯線，內文與 UI），不可取用，
複用時以開源近似：

```css
--br-serif: "Source Serif 4", "Fraunces", "Noto Serif TC", Georgia, serif;   /* CoFo Robert 替代 */
--br-sans:  "DM Sans", "Inter", "Noto Sans TC", Arial, sans-serif;          /* CoFo Brilliant 替代 */
```

| 層級 | 實測尺寸 | 字重／字距 | 字體 | 用法 |
|------|---------|-----------|------|------|
| 首屏 H1／大區段 H2 | 60px／行高 66px | 500／`-1.2px` | 襯線 | 首屏標語、「Meet Koji…」 |
| 次區段 H2 | 36px／行高 39.6px | 500／`-0.36px` | 襯線 | 「Effective and trusted」 |
| 特色 H3 | 30px／行高 37.5px | 400／`-0.3px` | 無襯線 | 賣點標題、數據數字 |
| 內頁 H2 | 30px | 700 | 無襯線 | 「Learning Paths」 |
| 卡片 H3 | 20px | 700 | 無襯線 | 課程名 |
| 小 H3 | 16px／24px | 400 | 無襯線 | 功能小標 |
| 副標 p | 20px／30px | 400／黑 .4 | 無襯線 | 首屏說明 |
| 內文 | 16px | 400／黑 .6 | 無襯線 | 一般段落 |
| 大按鈕字 | 18px | 500 | 無襯線 | 首屏 CTA |
| 一般按鈕字 | 16px | 500 | 無襯線 | 導覽、標籤 |
| 徽章 | 12px | 500 | 無襯線 | 綠色小標籤 |

重點：大標題一律負字距（約 -2%），這是「編輯感」的來源；標題與內文換字體家族而非只換字重。
繁中使用時，負字距請縮小為 `-0.02em` 內並把行高放寬到 1.3。

## 4. 版面與間距

- 導覽列：**浮動白色膠囊**，距頁面邊緣約 56px、高 58px、圓角 9999px，左 logo 右「Sign in」，
  非貼頂滿版；「Sign in」本身是 2px 淡黑描邊的膠囊（84×40，padding 8px 14px）。
- 首屏：左文右圖兩欄，標題在左、互動圖卡在右（約 440×600 白底大圓角）；
  首屏容器高約 870px，內距 48px 18px。
- 內容容器：約 1009px 寬置中（`max-width` 未寫死，靠區段 padding）；內頁課程區塊 1024px。
- 區段節奏：白底段與 `#f5f3f1` 暖灰段交替；區段上下內距 64～80px，左右 32px；
  暖灰段可帶 44px 或 24px 大圓角（像一塊浮起的板子）。
- 特色卡：三張一排，各 440×307、圓角 20px、無框無影，靠底色（蜜桃／鼠尾草／暖灰）區分。
- 全頁高約 8164px，節奏為「首屏 → 數據（Fully accredited／100,000+／10 million+）→ 產品功能 → 信任背書」。

## 5. 元件規格

### 主按鈕（綠膠囊）〔實測〕

背景 `#29cc57`、白字 18px／500、padding `12px 20px`、圓角 9999px、寬 342×高 56（首屏）、
`box-shadow: 0 4px 7px rgba(0,0,0,.05)`、`transition: all`。**無偽元素**（::before／::after 皆 none），
就是純扁平膠囊。內頁小尺寸版：102×48、16px 字、2px 透明邊。

### 次要按鈕（白膠囊）〔實測〕

背景白、字 `rgba(0,0,0,.4)`、同尺寸與同陰影；與主按鈕並排，靠「綠實心 vs 白底灰字」分主次。

### 描邊按鈕〔實測〕

`Sign in`：透明底、黑字 16px／500、`2px solid rgba(0,0,0,.1)`、圓角 54px。

### 分類切換標籤（Math／CS／Science）〔實測〕

膠囊、高 44px、padding `12px 16px`、16px／500；選中為**黑底白字**，未選為白底、字 `rgba(0,0,0,.4)`；
`transition: background-color .2s ease-out, color .2s ease-out`。

### 圖示圓鈕〔實測〕

40×40 圓形、透明底、圖示色 `rgba(0,0,0,.3)`，過渡 `background-color/color/opacity .2s`。

### 互動圖卡

白底、圓角約 40px、置於暖灰底上，內含簡潔圖表（黑細線、藍色資料點 `#456dff`、虛線輔助線、淡藍填色）
與一個黑色游標箭頭，表示「可以拖動」。圖內字體為無襯線小字（約 12～14px／500）。

### 卡片（內頁課程列）〔實測〕

內頁課程以 `H3 20px／700`＋`p 16px 黑 .6` 直接排在白底上，卡片本身無底色無框；
分隔用 `#e5e5e5` 細線。粉彩特色卡（首頁）圓角 20px、無陰影、無框。

### 陰影

僅兩級：`0 4px 7px rgba(0,0,0,.05)`（按鈕）、`0 0 15px rgba(0,0,0,.1)`（懸浮層，頁面出現 20 次）。

## 6. 可複用 CSS 起手式

```css
:root {
  --br-green: #29cc57; --br-green-dark: #15b441;
  --br-bg: #f5f3f1; --br-peach: #ffede0; --br-sage: #e7eee2; --br-ice: #f0f8fa;
  --br-blue: #456dff; --br-line: #e5e5e5;
  --br-ink: #000; --br-ink-60: rgba(0,0,0,.6); --br-ink-40: rgba(0,0,0,.4);
  --br-serif: "Source Serif 4", "Fraunces", "Noto Serif TC", Georgia, serif;
  --br-sans: "DM Sans", "Inter", "Noto Sans TC", Arial, sans-serif;
}
* { box-sizing: border-box; }
body { margin: 0; background: #fff; color: var(--br-ink);
  font: 400 16px/1.5 var(--br-sans); }
h1, h2 { font-family: var(--br-serif); font-weight: 500; margin: 0 0 .4em; }
h1 { font-size: 60px; line-height: 1.1; letter-spacing: -.02em; }
h2 { font-size: 36px; line-height: 1.1; letter-spacing: -.01em; }
h3 { font: 400 30px/1.25 var(--br-sans); letter-spacing: -.01em; margin: 0 0 .4em; }
.lead { font-size: 20px; line-height: 1.5; color: var(--br-ink-40); max-width: 30em; }

.br-nav { display: flex; align-items: center; justify-content: space-between; height: 58px;
  margin: 24px 56px; padding: 0 12px 0 28px; background: #fff; border-radius: 9999px;
  border: 1px solid rgba(0,0,0,.06); font-weight: 500; }
.br-btn { display: inline-flex; align-items: center; justify-content: center; min-width: 200px; height: 56px;
  padding: 12px 20px; border: 0; border-radius: 9999px; cursor: pointer; text-decoration: none;
  font: 500 18px/1 var(--br-sans); background: var(--br-green); color: #fff;
  box-shadow: 0 4px 7px rgba(0,0,0,.05); transition: all .2s ease-out; }
.br-btn:hover { background: var(--br-green-dark); }
.br-btn.ghost { background: #fff; color: var(--br-ink-40); }
.br-btn.ghost:hover { color: var(--br-ink); }
.br-btn.line { height: 40px; min-width: 0; padding: 8px 14px; font-size: 16px; background: transparent;
  color: var(--br-ink); border: 2px solid rgba(0,0,0,.1); box-shadow: none; }

.br-pill { display: inline-block; padding: 12px 16px; border-radius: 9999px; border: 0; cursor: pointer;
  font: 500 16px/1 var(--br-sans); background: #fff; color: var(--br-ink-40);
  transition: background-color .2s ease-out, color .2s ease-out; }
.br-pill.on { background: #000; color: #fff; }

.br-hero { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: center;
  max-width: 1080px; margin: 0 auto; padding: 48px 32px 80px; }
.br-stage { background: var(--br-bg); }
.br-panel { background: #fff; border-radius: 40px; padding: 32px; min-height: 480px;
  box-shadow: 0 4px 14px rgba(0,0,0,.05); }
.br-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; max-width: 1080px; margin: 0 auto; padding: 0 32px; }
.br-card { border-radius: 20px; padding: 28px; min-height: 307px; }
.br-card.peach { background: var(--br-peach); } .br-card.sage { background: var(--br-sage); }
.br-card.warm { background: var(--br-bg); }
@media (max-width: 800px) { .br-hero, .br-cards { grid-template-columns: 1fr; } h1 { font-size: 40px; } .br-nav { margin: 12px; } }
```

## 7. 文案語氣

- 一句話承諾，主詞是「你的」：「Your personal tutor for math and coding」。標題不含驚嘆號。
- 副標用可信度背書而非形容詞：「Built by top learning experts from MIT and Harvard」。
- 賣點小標用「對比句」：「A visual, interactive tutor, not a cheat」「Adapts to exactly where you are」。
- 數字直接放大當標題（100,000+、10 million+），一行只說一個量。
- 按鈕分角色而不是分動作：「I'm a learner」「I'm a parent or teacher」，讓使用者先認出自己。
- 繁中改寫建議：標語 12 字內、副標一句、賣點用「不是…而是…」句型。

## 8. 抽取來源與日期

- 2026-10-08，`https://brilliant.org/`（首頁，英文站，`lang=en`，未導向繁中）與 `https://brilliant.org/courses/`（內頁），
  1280×800，內建瀏覽器 computedStyle；首頁縮圖由 headless Edge 同尺寸截取。
- 實測範圍：首頁標題階層、按鈕（含 ::before／::after 檢查，皆為 none）、粉彩區塊底色、導覽列、
  分類標籤、卡片圓角、陰影；內頁標題與色票。
- **未實測／推測**：圖卡圓角約 40px 為目視估計；hover 狀態色（深綠 `#15b441`）取自內頁徽章色，
  非按鈕 hover 實測；暖灰段圓角 24／44px 為偵測值但套用位置依版面推定；footer 未取得。
- 字體 CoFo Robert／CoFo Brilliant、logo、吉祥物 Koji、插畫與互動圖卡內容皆為品牌識別資產，不得取用。
