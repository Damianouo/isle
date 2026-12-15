# junyi-academy｜均一教育平台 清爽公益教育風規格

## 1. 設計哲學

- **免費、可信、不花俏**：非營利教育站，視覺上拒絕遊戲化與促銷感，靠乾淨白底、
  單一天藍、大字級說清楚，讓家長與老師一眼放心。
- **一個藍就夠**：品牌藍 `#4990e2` 同時是 CTA 按鈕面、標籤底（80% 透明）、頁尾連結橫幅；
  其餘全是灰階文字。首頁刻意不用第二個主色，橘色只出現在「開學」這類時令導覽鈕。
- **真人照片當主角**：首屏左側放學生舉手的大幅人物照，疊柔焦的藍圓、橘三角、綠三角色塊，
  文字置右，標題 48px 粗體；內頁則回歸純功能的藍白介面。
- **繁中友善**：字級比西文站大一級（內文 18px 起、副標 21px），行高寬鬆，字距固定 0.5px，
  標題不加字距。這是在地繁中站最值得複用的部分。
- **小圓角、無陰影**：圓角 4px（卡片、按鈕、標籤）為主，8px 給時令鈕；陰影只有一個
  `0 0 10px rgba(0,0,0,.2)`，層次靠留白與灰字，不靠立體。
- **兩層架構**：行銷首頁（Webflow 製，白底、卡片、大標）與學習應用（React＋MUI，淡藍底 `#f3f8ff`、
  清單式導覽）視覺語彙相通：同一藍、同一字體、同一小圓角。

## 2. 色彩系統（實測值）

| 用途 | 色值 | 說明 |
|------|------|------|
| 品牌藍（主色） | `#4990e2` | CTA 按鈕面（460×54）、頁尾橫幅連結、品牌識別 |
| 標籤藍 | `rgba(73,144,226,.8)` | 首屏 `#個人化學習` 標籤底，字色 `#eeeeee`，18px，圓角 4px |
| 連結藍（MUI） | `#2a79d6` | 「立即支持」外框鈕字與 1px 半透明框（50%） |
| 資訊橫幅底 | `#e5f6fd` | 頂部公告條（高 48px），字色深青 `#014361` |
| 內文深灰 | `#333333` | 標題與卡片標題；首頁字數最多的字色 |
| 次要灰 | `#818181` | 卡片說明、副標、下拉選單項 |
| 應用導覽灰 | `rgba(0,0,0,.54)` | 內頁導覽按鈕（科目、年級、搜尋） |
| 時令橘 | `#c05612` | 「開學」導覽鈕底與框，白字，圓角 8px |
| 頁尾灰底 | `#f6f6f6` | 頁尾整塊（高約 391px） |
| 圖片佔位暖灰 | `#f5f4f0` | 新聞卡片縮圖底 |
| 應用頁淡藍底 | `#f3f8ff` | 知識樹內頁大面積底色 |
| 應用強調藍 | `#3891f8`／`#52a2ff`／`#d9e8ff` | 內頁選取、連結、清單選中底（`#d9e8ff`） |
| 白 | `#ffffff` | 首頁主底 |

**用色鐵律**：主流程只有白、灰、一個藍；橘色限單一時令標籤；不用漸層（背景柔光色塊由圖片提供）。

## 3. 字體系統（實測階層）

實測 `font-family`：首頁標題與內文為 `"Noto Sans TC", sans-serif`，應用頁為
`"Noto Sans TC", PingFang, "Microsoft JhengHei", Arial, sans-serif`。
Noto Sans TC 為 Google 開源字型，**可直接複用，不需替代**。logo 與插畫不可取用。

```css
--jy-font: "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", system-ui, sans-serif;
```

| 層級 | 實測尺寸／行高 | 字重 | 字距 | 色 | 用法 |
|------|---------------|------|------|----|------|
| 首屏 H1 | 48px / 60px（1.25） | 700 | normal | `#333` | 兩行大標，如「讓每位學習者，都擁有…」 |
| 章節 H2 | 36px / 40px（1.11） | 500 | normal | `#333` | 「最新消息」「多元學習內容」 |
| 卡片 H3 | 24px / 30px（1.25） | 700 | normal | `#333` | 卡片標題、統計數字（41,000+） |
| 特色 H3 | 24px / 32px（1.33） | 500 | 0.5px | `#333` | 「多元數位學習內容」 |
| 副標 | 21px / 32px（1.52） | 300 | 0.5px | `#818181` | 區塊說明段落 |
| 卡片說明 | 18px / 28px（1.56） | 400 | 0.5px | `#818181` | 卡片內文，繁中易讀的主力字級 |
| 標籤 | 18px / 20px | 400 | normal | `#eee` | 首屏井字標籤 |
| 按鈕字 | 14px（CTA）／15px（導覽） | 400 | normal | 白 | 一般 UI |
| 應用導覽 | 15px / 22.5px | 400 | normal | `rgba(0,0,0,.54)` | 科目、年級 |
| 應用側欄項 | 20px / 24px | 400（選中 700） | normal | `#444` | 知識樹科目清單，高 40px |

### 繁中排版重點（本站收錄核心）

1. **標題行高 1.25、副標行高約 1.5、卡片說明 1.56**：中文方塊字沒有上下伸部，
   行高比西文再鬆一點才不擠；標題不要超過 1.3，否則兩行大標會散。
2. **內文字距 0.5px**：副標與卡片說明統一加 0.5px，讓中文密度更透氣；標題與按鈕不加。
3. **字級偏大**：內文 18px、副標 21px，比多數西文站內文 16px 大一級，手機也維持可讀。
4. **字重只用 300／400／500／700**：副標用 300 細體保持輕盈，標題用 700；
   Noto Sans TC 需載入對應字重，否則會被瀏覽器合成。
5. **中英混排**：「AI」「41,000+」直接與中文並排，不另設字體；數字用同一字體粗體。
6. **標點**：全形逗號、頓號，標題中間用全形逗號斷行，不用破折號。
7. **字體回退順序**：Noto Sans TC → PingFang（macOS）→ Microsoft JhengHei（Windows）→ sans-serif；
   應用頁明確列出系統字，確保 Noto 載入前不跳版。

## 4. 版面與間距

- 首屏：左圖右文，圖佔約 55% 寬、文字欄約 513px 寬，垂直置中；H1 下接副標，再接三枚標籤。
- 頂部：48px 淡藍公告條（資訊圖示＋一行字＋小外框鈕）；其下 60px 白色導覽列，
  左 logo、中間「科目／年級／開學／搜尋」，右側「登入 | 註冊」，導覽下緣有細微陰影。
- 內容容器：卡片區約 1000～1100px 內（實測 `max-width: 940px` 用於文字區塊，其餘 100%）。
- 卡片列：4 張橫排，每張 280×約 454px（`padding: 20px 15px`），圖 250×250 正方，
  標題在圖下 20px，說明再下 10px。
- 章節標題置中；段落間靠大留白（章節高 1700px 左右），不用分隔線。
- CTA：置中寬按鈕 460×54，章節結尾各一顆。
- 頁尾：整塊 `#f6f6f6`、約 391px 高，上方一條 820×108 的藍底圓角 8px 橫幅連結。
- 內頁（知識樹）：左側 280px 寬清單導覽，項目高 40px、圓角 5px、padding `8px 12px`，
  選中項底 `#d9e8ff` 並加粗；內容區底 `#f3f8ff`。

## 5. 元件規格

### 主 CTA 按鈕（藍底）〔實測〕

`background #4990e2`、白字 14px、`padding: 16px`、寬 460 高 54、圓角 4px、無框無陰影，
`transition: all`。偽元素 `::before`／`::after` 皆無（`content: none`），純色塊。

### 外框小按鈕（MUI Outlined）〔實測〕

透明底、字色 `#2a79d6`、`border: 1px solid rgba(42,121,214,.5)`、圓角 4px、
`padding: 4px 10px`、12px／500，高 32px。transition 為 MUI 標準
`background-color .25s cubic-bezier(.4,0,.2,1)`。

### 時令導覽鈕（橘）〔實測〕

`#c05612` 底與 3px 同色框、白字 15px、圓角 8px、padding 10px，圖示（電視）加文字。

### 卡片〔實測〕

白底、圓角 4px、無框無陰影，`padding: 20px 15px`；縮圖 250×250 圓角 4px，
標題 24px／700，說明 18px／灰。`transition: 0.3s, margin 0.3s`，
推測 hover 時以 margin 微位移上浮（hover 規則在 Webflow 互動內，未直接讀到，〔神似〕）。

### 標籤 chip〔實測〕

`rgba(73,144,226,.8)` 底、圓角 4px、上下 padding 8px、字 18px `#eee`，井字開頭（`#個人化學習`）。

### 頁籤（我是老師／學生／家長）〔實測〕

白底、字 16px `#222`、`padding: 20px 30px`、寬 134、高 70～80，
`transition: opacity .2s, transform .2s`，選中頁籤略高並帶 `#4990e2` 色。

### 公告條〔實測〕

`#e5f6fd` 底、高 48px、圓角 4px、字 14px 深青；左資訊圖示，右接外框小按鈕。

### 側欄清單項（應用頁）〔實測〕

20px／400，色 `#444`，圓角 5px，高 40px；選中粗體 700 加 `#d9e8ff` 底。

## 6. 可複用 CSS 起手式

```html
<!doctype html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>均一風起手式</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@300;400;500;700&display=swap" rel="stylesheet">
<style>
:root {
  --jy-blue: #4990e2; --jy-blue-soft: rgba(73,144,226,.8); --jy-link: #2a79d6;
  --jy-notice: #e5f6fd; --jy-notice-ink: #014361; --jy-app-bg: #f3f8ff; --jy-select: #d9e8ff;
  --jy-ink: #333; --jy-muted: #818181; --jy-foot: #f6f6f6; --jy-seasonal: #c05612;
  --jy-font: "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", system-ui, sans-serif;
}
* { box-sizing: border-box; }
body { margin: 0; background: #fff; color: var(--jy-ink); font: 400 16px/1.6 var(--jy-font); }
h1 { font-size: 48px; line-height: 1.25; font-weight: 700; margin: 0 0 16px; }
h2 { font-size: 36px; line-height: 1.11; font-weight: 500; margin: 0 0 24px; text-align: center; }
h3 { font-size: 24px; line-height: 1.25; font-weight: 700; margin: 20px 0 10px; }
.jy-lead { font-size: 21px; line-height: 1.52; font-weight: 300; letter-spacing: .5px; color: var(--jy-muted); }
.jy-text { font-size: 18px; line-height: 1.56; letter-spacing: .5px; color: var(--jy-muted); margin: 0; }

.jy-notice { display: flex; justify-content: center; align-items: center; gap: 16px; height: 48px;
  background: var(--jy-notice); color: var(--jy-notice-ink); font-size: 14px; }
.jy-nav { display: flex; align-items: center; gap: 28px; height: 60px; padding: 0 16px;
  background: #fff; box-shadow: 0 0 10px rgba(0,0,0,.2); }
.jy-nav a { color: rgba(0,0,0,.54); text-decoration: none; font-size: 15px; }
.jy-nav .seasonal { background: var(--jy-seasonal); color: #fff; border-radius: 8px; padding: 6px 14px; font-weight: 700; }

.jy-hero { display: grid; grid-template-columns: 1.1fr 1fr; align-items: center; min-height: 600px;
  background: radial-gradient(60% 60% at 30% 40%, #e8f2ff 0, #fff 70%); }
.jy-hero > div { padding: 0 40px; max-width: 560px; }
.jy-tags { display: flex; gap: 16px; margin-top: 20px; flex-wrap: wrap; }
.jy-tag { background: var(--jy-blue-soft); color: #eee; font-size: 18px; padding: 8px 12px; border-radius: 4px; }

.jy-cta { display: block; width: min(460px, 100%); margin: 40px auto; padding: 16px; text-align: center;
  background: var(--jy-blue); color: #fff; font-size: 14px; text-decoration: none; border-radius: 4px;
  transition: filter .2s; }
.jy-cta:hover { filter: brightness(.94); }
.jy-btn-outline { background: none; color: var(--jy-link); border: 1px solid rgba(42,121,214,.5);
  border-radius: 4px; padding: 4px 10px; font: 500 12px/22px var(--jy-font); cursor: pointer;
  transition: background-color .25s cubic-bezier(.4,0,.2,1); }
.jy-btn-outline:hover { background: rgba(42,121,214,.08); }

.jy-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 280px)); gap: 20px;
  justify-content: center; padding: 20px; }
.jy-card { display: block; padding: 20px 15px; background: #fff; border-radius: 4px; color: inherit;
  text-decoration: none; transition: transform .3s; }
.jy-card:hover { transform: translateY(-6px); }
.jy-card .thumb { width: 100%; aspect-ratio: 1; border-radius: 4px; background: #f5f4f0; object-fit: cover; }

.jy-side { width: 280px; background: var(--jy-app-bg); padding: 12px; }
.jy-side a { display: block; height: 40px; padding: 8px 12px; border-radius: 5px; color: #444;
  font-size: 20px; line-height: 24px; text-decoration: none; }
.jy-side a.on { background: var(--jy-select); font-weight: 700; }
.jy-foot { background: var(--jy-foot); padding: 48px 24px; color: var(--jy-muted); }
</style>
</head>
<body>
<div class="jy-notice">支持均一，讓孩子繼續擁有免費優質的學習資源 <button class="jy-btn-outline">立即支持</button></div>
<nav class="jy-nav"><strong>均一風</strong><a href="#">科目</a><a href="#">年級</a><a class="seasonal" href="#">開學</a><a href="#">搜尋</a></nav>
<section class="jy-hero">
  <div></div>
  <div>
    <h1>讓每位學習者，都擁有免費的 AI 學習家教</h1>
    <p class="jy-lead">科技不應加深學習落差，而能創造成長機會。為偏鄉到都市的每一位孩子，提供免費、優質且個人化的學習資源。</p>
    <div class="jy-tags"><span class="jy-tag">#個人化學習</span><span class="jy-tag">#教育平權</span></div>
  </div>
</section>
<h2>最新消息</h2>
<div class="jy-cards">
  <a class="jy-card" href="#"><div class="thumb"></div><h3>開學資源包</h3><p class="jy-text">講義全部免費下載，印了就能上課。</p></a>
  <a class="jy-card" href="#"><div class="thumb"></div><h3>影片體驗升級</h3><p class="jy-text">立即試用最新的影片觀看體驗。</p></a>
</div>
<a class="jy-cta" href="#">查看全站課程內容</a>
<div class="jy-foot">頁尾資訊</div>
</body>
</html>
```

## 7. 文案語氣

- **平實、帶使命感**：「讓每位學習者，都擁有免費的 AI 學習家教」，用「讓…都…」句型強調教育平權。
- **短標題＋一句說明**：卡片標題 6～12 字（「會考必背 960 單字」），說明一句講完用途與對象。
- **數字佐證**：「41,000+」「108,000+」大字粗體呈現內容量，不加修飾語。
- **對象明確**：用「我是老師／我是學生／我是家長」三條分流，第一人稱按鈕。
- **鼓勵支持**：公告條與頁尾導向捐款，語氣溫和（「支持均一，讓孩子繼續擁有…」），不催促。

## 8. 抽取來源與日期

- 2026-10-08，`https://www.junyiacademy.org/`（台灣繁中站，未被導向其他語系），
  內建瀏覽器 1280×800，computedStyle；內頁取 `/root`（導向 `/topics/root` 知識樹）。
- 首頁為 Webflow 製作（`.cta-button`、`.content-card` 類名），知識樹內頁為 React＋MUI，兩者色值字體略有差異，上文已分欄註明。
- **未實測／推測**：卡片與按鈕的 hover 樣式（stylesheet 讀不到規則，僅看到 transition 屬性）；
  頁籤選中態細節；影片播放頁與題目練習頁；手機版斷點；頁尾內部欄位。標〔神似〕者為推測。
- logo「均一教育平台」、狐狸貓角色、首屏人物照與色塊插圖皆為品牌或第三方著作，不得取用；字型 Noto Sans TC 為開源，可用。
