# dokomi｜DoKomi 日系插畫活動展覽風規格

## 1. 設計哲學

- **照片是主角，插畫是外框**：首屏把會場人潮照片塞進巨大的手繪粗體字母形狀裡（字母 D、O、K、O、M 本身就是照片的遮罩），
  再散上寶藍與格紋的插畫字母。照片與插畫不分層，而是「插畫決定照片的輪廓」。
- **一個天空藍打底**：整站基底是 `#6bb3ea` 天空藍，內容區換成白底，之間用波浪曲線切換，不用直線分隔。
- **每個活動一個色塊**：節目卡片的底色從紅、黃、紫、粉、青輪替，照片在方塊裡被切成圓、水滴、花瓣、閃電等形狀，
  色彩資訊靠卡片底色，而不是靠文字顏色。
- **文字永遠黑或白**：1964 個元素裡文字色只有純黑與純白，沒有灰字；層級全靠字級與字重。
- **圓潤但帶一個稜角**：按鈕與標籤是膠囊，但左下角留成直角（像對話框的尾巴），這是最容易辨識的小語彙。
- **資訊分層清楚**：首屏只放 logo 與一句「ありがとうをつたえます」圓形貼紙；次層是主題、搜尋、嘉賓、賽事、報名入口，
  每段一個大標（英文 Topics、Guest 做 64 級，日文節名放 20 級）。

## 2. 色彩系統（實測值）

| 用途 | 色值 | 說明 |
|------|------|------|
| 天空藍（主底） | `#6bb3ea` | 首頁背景 `pBackground__base`、內頁頁首、卡片色之一 |
| 寶藍 | `#2c46db` | 語言切換膠囊、主題圓點、首屏插畫字母 |
| 草莓紅 | `#ff3b5b` | 閉幕圓形貼紙、卡片遮罩色、選單排程條 |
| 粉紅 | `#ff97a5` | 清單 hover 遮罩、卡片色 |
| 亮黃 | `#ffce51` | 卡片色（內頁實測） |
| 藍紫 | `#7b7bff` | 卡片色（內頁實測） |
| 青綠 | `#24b8a4` | 卡片色（內頁實測） |
| 選單淡藍 | `#85c0ee` | 全螢幕選單面板底（圓角 16px 設計值） |
| 霧灰 | `#ededed` | 「一起享受」「聯絡」兩個段落底 |
| 中灰 | `#8d8d8d` | 重設按鈕 |
| 黑 | `#000000` | 全站文字、主按鈕、標籤底 |
| 白 | `#ffffff` | 內容區底、黑底上的字 |

**用色鐵律**：文字只黑或白；彩色只出現在底面、卡片遮罩、插畫與貼紙；同一屏最多出現 3 個彩色底。

## 3. 字體系統（實測階層）

日文站，字體堆疊實測為 `"Be Vietnam Pro", "Zen Kaku Gothic Antique", sans-serif`；
貼紙與日期用 `"Cherry Bomb One", system-ui`（圓胖手寫感）。logo 與 hero 巨字是圖像，不是字體。

**尺寸是等比縮放**：實測在 1270px 寬時所有字級、圓角、間距都是「設計稿值 × 0.8467」，
即設計稿以 1500px 寬為準，用 vw 或 calc 換算。下表寫「設計稿值（1500 基準）」，換算到畫面請乘以 `視窗寬 / 1500`。

| 層級 | 設計稿值 | 字重 | 用法 |
|------|---------|------|------|
| 區段大標（英文） | 64px | 700 | Topics、Guest，單字大標 |
| 區段大標（日文） | 50px | 700 | 「今年も開催！」「プログラムを探す」 |
| 內頁頁題 | 64px | 700 | 「プログラム」；旁邊再接上標 2026 |
| 次標題 H3 | 32px／24px | 700 | 主題大項／一般項，行高 1.4 |
| 卡片標題 | 22px | 700 | 節目卡片 H2 |
| 導覽項目 | 18px | 600 | 頁首選單（內文字 18px 是 600） |
| 內文 | 17～18px | 400 | 行高約 1.7（24.5／17） |
| 卡片摘要 | 14px | 500 | 節目卡片描述 |
| 標籤字 | 14px | 600 | 內頁分類 hashtag；首頁黑膠囊內 18px／600 |
| 麵包屑 | 12px | 400 | Home / 節目一覽 |
| 貼紙 | 21px（Cherry Bomb One） | 400 | 傾斜貼紙文字，行高約 1.1 |

**繁中複用建議**：Zen Kaku Gothic Antique 換 `"Noto Sans TC"`（同為無襯線，字重 500／700 兩檔），
拉丁字保留 Be Vietnam Pro；貼紙與日期的 Cherry Bomb One 對中文無字形，中文貼紙退到 `"Noto Sans TC"` 900，
或改用 `"Zen Maru Gothic"` 的圓體氛圍。繁中行高建議 1.7，標題 1.2。專有 logo 字樣與手繪字母不可取用。

## 4. 版面與間距

- 版寬滿版，內容區左右留白約 48px（設計稿值）；首屏是整張視窗高度的照片拼貼。
- 頁首：左 logo＋「2026」手寫底線＋「@Düsseldorf」斜排，右側導覽、語言膠囊（寬 45、高 24 設計稿值、1px 黑框）、
  黑色圓角漢堡鈕（60×60，圓角約 16）。頁首不是 sticky，高約 70 到 100px。
- 節目清單：三欄等寬網格，卡片寬約 419px（設計稿值）、高約 536px，欄距約 24px、列距約 90px。
- 段落高度很大（首頁總高約 12400px），章節間靠色底、波浪或照片換場，不靠分隔線。
- 內頁頁首：天空藍底、巨大頁題左置、右側放「詳細検索」收合列與 hashtag 膠囊 3×2，底緣用波浪切入白底。
- 頁尾：版權列約 238px 高，白底。

## 5. 元件規格

### 黑色膠囊（hashtag 分類）〔實測〕

背景 `#000`，白字 18px／600（內頁清單版 16px），內距約 `8px 18px`，圓角 `440px 400px 400px 0px`（左下直角）；
文字前以 `::before` 加 `#`；`transition: border-radius .2s cubic-bezier(.215,.61,.355,1), background-color .2s`。
hover 目標狀態（直角變圓）屬〔神似〕，只實測到 transition 宣告。

### 入口連結列（BoxLink）〔實測〕

黑底、圓角 8px（設計稿值）、內距 `4px 30px`、高約 100px（設計稿值）、文字 20px／600 白，
右側白色圓形箭頭（直徑約 40px，內含箭頭圖）；`transition: color .2s`。
`is-hover-inner` 變體本體透明，以 `::before` 鋪黑色面板，hover 時面板改動（細節〔神似〕）。

### 主按鈕（搜尋／重設）〔實測〕

搜尋：黑底、白字 18px／700、圓角 16px、內距 `18px 10px`、寬約 195px；重設：同尺寸，底 `#8d8d8d`。
`transition: background-color .2s`。無陰影無邊框。

### 節目卡片〔實測〕

整張卡是一個連結：上方正方形色塊（圓角 8px，`overflow:hidden`、`clip-path: inset(0 round 8px)`），
色塊內是以 mask-image 切形的照片（圓、水滴、花瓣、閃電等），色塊底色由遮罩層 `cProgramItem__thumbnail_mask` 決定；
下方 22px／700 標題、14px／500 摘要、1px 黑框膠囊 hashtag（圓角全圓、字 11px）。卡片無陰影無框。
照片缺圖時以霧灰形狀加品牌輪廓佔位。

### 貼紙〔實測＋神似〕

實測 `transform: rotate(-15deg)`（matrix 0.9659, -0.2588）、文字 Cherry Bomb One、白字；
圓形閉幕貼紙為紅底（直徑約 424px 設計稿值）、頂端有吉祥物（杯子蛋糕）探頭。形狀細節屬〔神似〕。

### 全螢幕選單

漢堡鈕打開後出現淡藍 `#85c0ee` 圓角面板（約 1188×719），含紅色排程條。展開動畫未錄影，屬〔神似〕。

## 6. 可複用 CSS 起手式

已用 headless Edge 實際渲染驗證（天空藍頁頁首＋波浪＋三張色塊卡＋黑膠囊＋按鈕）。
字型以 Google Fonts 載入：Be Vietnam Pro、Zen Kaku Gothic Antique、Noto Sans TC、Cherry Bomb One。

```css
:root {
  --dk-sky: #6bb3ea;    --dk-royal: #2c46db; --dk-red: #ff3b5b;  --dk-pink: #ff97a5;
  --dk-yellow: #ffce51; --dk-violet: #7b7bff; --dk-teal: #24b8a4;
  --dk-ink: #000;       --dk-paper: #fff;    --dk-fog: #ededed;  --dk-mute: #8d8d8d; --dk-menu: #85c0ee;
  --dk-ease: cubic-bezier(.215, .61, .355, 1);
}
* { box-sizing: border-box; }
body { margin: 0; background: var(--dk-paper); color: var(--dk-ink);
  font: 500 15px/1.7 "Be Vietnam Pro", "Zen Kaku Gothic Antique", "Noto Sans TC", sans-serif; }
h1, h2, h3 { margin: 0; font-weight: 700; line-height: 1.2; }
.dk-hero { background: var(--dk-sky); padding: 28px 40px 40px; position: relative; }
.dk-hero h1 { font-size: 64px; padding-top: 80px; }
.dk-hero p { font-size: 14px; max-width: 28em; }
.dk-wave { display: block; width: 100%; height: 80px; margin-top: -1px; background: var(--dk-paper); }
.dk-wave svg { display: block; width: 100%; height: 100%; }
.dk-sticker { display: inline-block; transform: rotate(-15deg); padding: 18px 22px; border-radius: 48% 52% 46% 54%;
  background: var(--dk-royal); color: #fff; font: 400 21px/1.1 "Cherry Bomb One", "Noto Sans TC", system-ui, sans-serif; }
.dk-pill { display: inline-block; padding: 8px 18px; background: var(--dk-ink); color: #fff; text-decoration: none;
  font-weight: 600; font-size: 16px; border-radius: 999px 999px 999px 0;
  transition: border-radius .2s var(--dk-ease), background-color .2s var(--dk-ease); }
.dk-pill::before { content: "#"; margin-right: .1em; }
.dk-pill:hover { border-radius: 999px; background: var(--dk-royal); }
.dk-boxlink { display: flex; align-items: center; justify-content: space-between; gap: 24px; min-height: 100px;
  padding: 4px 30px; background: var(--dk-ink); color: #fff; border-radius: 8px; text-decoration: none;
  font-weight: 600; font-size: 20px; transition: color .2s var(--dk-ease); }
.dk-boxlink::after { content: "\2192"; display: grid; place-items: center; flex: none; width: 40px; height: 40px;
  border-radius: 50%; background: #fff; color: var(--dk-ink); font-size: 18px; }
.dk-btn { display: inline-block; border: 0; border-radius: 16px; padding: 18px 10px; min-width: 195px; cursor: pointer;
  background: var(--dk-ink); color: #fff; font: 700 18px/1.2 "Be Vietnam Pro", "Noto Sans TC", sans-serif; transition: background-color .2s var(--dk-ease); }
.dk-btn:hover { background: var(--dk-royal); }
.dk-btn.reset { background: var(--dk-mute); }
.dk-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 60px 24px; max-width: 1280px; margin: 0 auto; padding: 56px 40px; }
.dk-tile { color: inherit; text-decoration: none; display: block; }
.dk-tile__art { position: relative; aspect-ratio: 1; border-radius: 8px; overflow: hidden; background: var(--tile, var(--dk-red)); }
.dk-tile__photo { position: absolute; inset: 11%; background: var(--photo, linear-gradient(135deg, #f7d9c4, #b9d8f0));
  border-radius: 50%; transition: border-radius .5s var(--dk-ease); }
.dk-tile:hover .dk-tile__photo { border-radius: 50% 50% 50% 8%; }
.dk-tile h3 { font-size: 22px; margin: 18px 16px 6px; }
.dk-tile p { font-size: 14px; margin: 0 16px 10px; }
.dk-tags { display: flex; gap: 8px; padding: 0 16px; margin: 0; list-style: none; }
.dk-tags li { border: 1px solid var(--dk-ink); border-radius: 999px; padding: 0 8px; font-size: 11px; line-height: 1.6; }
.dk-fog { background: var(--dk-fog); padding: 56px 40px; }
```

```html
<header class="dk-hero"><span class="dk-sticker">新登場！</span><h1>節目一覽 2026</h1>
  <a class="dk-pill" href="#">購物</a></header>
<div class="dk-wave"><svg viewBox="0 0 1500 80" preserveAspectRatio="none">
  <path d="M0 0H1500V30C1250 80 1000 10 750 40S250 80 0 20Z" fill="#6bb3ea"/></svg></div>
<main class="dk-grid">
  <a class="dk-tile" href="#" style="--tile:var(--dk-red)">
    <div class="dk-tile__art"><div class="dk-tile__photo"></div></div>
    <h3>標題</h3><p>摘要</p><ul class="dk-tags"><li>#體驗</li></ul></a>
</main>
```

> 照片形狀：想做水滴、花瓣等不規則形，用 `mask-image: url(shape.svg)` 或 `clip-path: path()`；
> 範例只用 `border-radius` 做圓與水滴。照片請用自己授權的素材，不可取用原站活動照。

## 7. 文案語氣

- 活動官方但親切：「今年も開催！」「ありがとうをつたえます！」，句尾帶驚嘆號，段首直接報數字
  （「21万5千人の来場者」「750人以上のアーティスト」）。
- 資訊分層：標題（一個主題）→ 一句話亮點 → 分類 hashtag → 行動連結（「ゲスト一覧をみる」「出展者になる」）。
- 英文與日文並置：英文單字當區段大標（Topics、Guest），日文當說明，節奏像漫畫的標語。
- 繁中改寫建議：「今年也開展！」「謝謝大家一起來」，行動連結用動詞開頭：「看嘉賓名單」「我要擺攤」。

## 8. 抽取來源與日期

- 2026-10-08，`https://www.dokomi.de/ja`（首頁）與 `https://www.dokomi.de/ja/program`（節目一覽內頁），
  1280×800，內建瀏覽器 computedStyle；縮圖為 headless Edge 實截首頁。
- 站上有大量 WebGL 風格的捲動動畫與字母變形（首屏形狀、主題輪播 `pTheme__slide`、嘉賓漸層 `pGuest__gradation`）：
  只實測到靜態樣式與 `@keyframes`（loop-rotate、loop-x1、loop-x2、overlay-slidein），
  這些動畫的實際視覺是推測，已在 motions 檔標〔神似〕。
- 未實測：全螢幕選單展開、hover 狀態的視覺結果、手機版版面、內頁的活動詳細頁。
- 手繪 logo、字母造型、吉祥物、活動照片、插畫皆為品牌與攝影資產，不得取用。
