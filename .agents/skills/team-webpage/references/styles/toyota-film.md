# toyota-film｜豐田影視委員會 日系活潑大字風規格

## 1. 設計哲學

- **像在看攝影機取景框**：整站是一個「電影現場」隱喻。四個角框、中心十字、右上 REC 紅點，
  兩側有一條 1px 淡灰直線貫穿整頁（內容邊界線），頁面像是被框住的畫面。
- **一個青色就夠**：螢光青 `#64f3f4` 是全站唯一彩色，只出現在三種地方：斜切大色帶、
  小標籤底（`title--bg`）、細底線與按鈕 hover 填色。其餘全是黑、白、灰與深海軍藍。
- **字比圖大聲**：英文標題用極粗無襯線，首屏 120px 三行堆疊（TOYOTA／FILM／COMMISSION）
  切出版面主角；日文用 800 字重的黑底白字小塊，像字幕條一塊一塊貼上去。
- **拼貼不對齊**：照片大小不一、錯位散落（有 249×134、橫幅、直幅），帶視差浮動，
  不加框、不加圓角、不加陰影，靠留白與色帶統整。
- **平、直角、細線**：沒有圓角（只有圓形圖示鈕與膠囊篩選鈕），沒有 box-shadow，
  層次靠整段換底色（淺灰、灰藍、深海軍藍）與 1px 青線，不靠陰影。

## 2. 色彩系統（實測值）

| 用途 | 色值 | 說明 |
|------|------|------|
| 螢光青（唯一彩色） | `#64f3f4` | 斜切色帶、標籤底、細線、按鈕 hover 填色、submit 鈕底 |
| 墨黑 | `#000000` | 全站主字色、標題、黑底白字塊底（`kvCatch`）、實心圓鈕 |
| 頁面底灰 | `#f3f5f5` | body 底色，header 為其 90% 透明 |
| 區塊灰藍 | `#e0e6e7` | 目標分流區塊（`targetSec`）、搜尋盒底 |
| 深海軍藍 | `#020b39` | 成果區塊（`resultSec`）整段深色底；`--clr-navy` 為 `#010639` |
| 次要灰 | `#8a8a8a` | 英文小標、日期、年份（`--clr-darkgray`） |
| 邊線淡灰 | `#dedede` | 圓形圖示鈕外框、篩選鈕底（字 `#787878`） |
| 白 | `#ffffff` | 黑底區塊上的字、日文標籤塊底（`kvLead`） |

站上另有 REC 紅點與觀景窗十字為紅色，屬裝飾細節〔目視，未取 computedStyle〕。
**實測結論：整站無黃色**。若要做「青黃撞色」變體，黃色屬使用者追加，不是原站色票。

**用色鐵律**：只有一個彩色（青）；文字只有黑、白、灰三種；大面積換底只用灰、灰藍、深海軍藍；
青色永遠是「小而亮」的點綴或整條斜帶，不拿來當大段文字色（黑字壓青底對比才夠）。

## 3. 字體系統（實測階層）

原站日文用系統字體堆疊（Hiragino 優先，無自載日文網頁字型）；英文用 Google Fonts 的 Manrope（開源，可直接用）。

```css
--tf-font-ja: "ヒラギノ角ゴシック", "Hiragino Kaku Gothic ProN", "Noto Sans JP", "Noto Sans", Meiryo, sans-serif;
--tf-font-en: "Manrope", sans-serif;
/* 繁中複用 */
--tf-font-tc: "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif;
```

| 層級 | 實測尺寸 | 字重 | 其他 | 用法 |
|------|---------|------|------|------|
| 首屏巨字 `kvName` | 120px／行高 120px | 800 | 全大寫，字距 1.2px（第三行 6px） | TOYOTA／FILM／COMMISSION |
| 內頁頁標題 `pageTitle` | 96.6px／行高 96.6px | 800 | 字距 4.83px（約 0.05em） | 內頁 H1，英文大字 |
| 首屏日文標語 `kvCatch` | 40px／行高 40px | 800 | 白字、黑底塊、內距 3.2px | 「映像を通して…」 |
| 數字統計 `.number` | 46.95px | 800 | 字距 -2.35px（約 -0.05em） | 搜尋結果總數 |
| 區塊標題 `sectionTitle` | 23.5px／行高 41.2px | 700 | 黑字，下配英文副標 | NEWS、DEAR 等 |
| 內頁小標 `title--02` | 23.6px | 700 | 青底、左右內距 3px | 內頁區塊小標 |
| 選單日文 `menu__textJa` | 19.2px／行高 32.7px | 700 | | 分流入口 |
| 首屏日文小標 `kvLead` | 17.8px | 800 | 白底、1px 黑框、內距 1.8px | 「とよた／フィルム／コミッション」 |
| 內文 body | 15.7px／行高 34.5px（約 2.2） | 400 | 字距 normal，`--ls-base` 為 .03em | 說明段落 |
| 卡片標題 | 15.7px／行高 26.7px | 700 | | 作品名 |
| 英文小標 `textEn` | 12.7px／行高 22.2px | 600 | Manrope、字距 0.63px、`#8a8a8a` | SHOOTING 等 |
| 標籤 `title--bg` | 11.8px 或 15.7px | 600 或 700 | 青底、黑字 | 「映像制作者の皆様」 |
| 日期／年份 | 11.8px | 400 | `#8a8a8a` | 2026.09.28、2026年撮影 |

字級是 `clamp()` 流體：`--fs-sm` 1.2~1.4rem、`--fs-md` 1.4~1.6rem、`--fs-h-xl` 2.4~5rem（html 根字級 10px），
以上為 1280 視窗（內容寬 1265）下實測值。字重只用 400／600／700／800 四檔，標題一律 800。

**日文排版特徵**：內文行高約 2.2 非常鬆；標題單行小塊逐行斷開（每行各自一塊黑底），
不整段框住；英文與日文並排時英文用 Manrope 大寫＋寬字距，日文用 700／800。

**繁中複用建議**：內文 `Noto Sans TC` 400，標籤與標題 `Noto Sans TC` 700／900；
英文大標仍用 Manrope 800。繁中沒有 800 字重時用 900 代替。行高 2.0 即可（繁中字面較滿，不必 2.2）。
**不要**把黑底白字塊做成整段，一行一塊，每塊 `display:block; width:fit-content`，
這是辨識度來源。

## 4. 版面與間距

- 容器：`--cnt-w: 90.97%`，內容實測寬 1150px（兩側各 57.4px，即 `--sideSpace` clamp 1.5rem 到 6.5rem）。
- 垂直節奏：`--verticalSpace` clamp 4.5rem 到 9rem；區塊上下內距實測 94.7px（NEWS）到 134.8px（成果區、頁尾）。
- 首屏全高（約 865px）：照片散落＋斜切青色帶＋左下巨字，無傳統「圖左文右」。
- 頁首：固定、高 84px、底 `rgba(243,245,245,.9)`、左內距 36px，捲動時可滑出（`transform` 與 `opacity` 0.5s）。
- 兩欄分流區：左右各半（633px），一邊文字（內距 92px 57px）一邊整面圖，底 `#e0e6e7`。
- 作品網格：3 欄（每格 383×357），無間隙（gap 0），格內距 27.7px，圖 327×217（約 3:2），
  圖下接日期／分類／標題三行。
- 內頁：`pageHero` 高 425px，H1 96.6px 疊兩行（`textAnime` 逐行出現），下方搜尋盒（灰藍底）、結果數、網格。
- 區塊排序：首屏 → NEWS（左圖右列表）→ 特色大圖區 → 兩個目標分流區（灰藍）→ 成果（深海軍藍）→ 頁尾。

## 5. 元件規格

### 黑底白字標語塊 `kvCatch`〔實測〕
`display:block`、黑底、白字、40px／800、內距 3.2px、無圓角；每行一個獨立塊，
進場用 `clip-path: inset(0 100% 0 0)` 展開，`transition: clip-path .5s cubic-bezier(.86,0,.07,1)`。

### 白底細框日文小標 `kvLead`〔實測〕
白底、1px 黑框、17.8px／800、內距 1.8px，同樣一行一塊，延遲 0.2s 進場。

### 青底標籤 `title--bg`／`workCategory`〔實測〕
青底 `#64f3f4`、黑字、無圓角、無框；小號 11.8px／600，大號 15.7px／700；
高度貼著字（line-height 等於 font-size，下內距 1px）。作品分類標籤 11.6px／600。

### 主按鈕 `btn--primary`〔實測〕
由「文字區（高 57px）＋圓形圖示鈕（57×57，白底，1px `#dedede` 框，內距 2px）」並排；
圖示鈕內再放一顆 51×51 的黑色實心圓（`btnIcon__bg`，hover 過渡 0.3s）。
按鈕本體與其 `::before`／`::after` 皆無偽元素（實測為 none）；hover 效果推測是圓形填色變化〔神似〕。

### 次要按鈕 `btn--secondary`〔實測〕
寬 425px、高 57px、白字 15.7px／700，放在整面照片上（無底色，靠圖片襯底）。

### 搜尋送出鈕 `submit`〔實測〕
整列寬 1150×83、青底，內距 27.7px 垂直。`::before` 是黑色遮片：寬 0、高滿、`transition .3s`，
hover 時展開為黑底〔偽元素結構實測；hover 展開行為依其 width 過渡推定〕。

### 篩選鈕 `controlBtn`〔實測〕
膠囊（極大圓角）、底 `#dedede`、字 `#787878`、11.7px／600、白 1px 框、內距 2px 0 4px。

### 連結項目 `linkItem`／列表底線〔實測〕
`::before` 與 `::after` 各是 1px 高的青色線，寬約 33px 與 31px，`position:absolute`，
`transition: transform .7s, inline-size .7s`：hover 時線條拉長（滑出）。新聞列表底線同樣用 `::after`，
寬 27px、青色、高 1px。

### 卡片（作品）〔實測〕
無底、無框、無圓角、無陰影；圖片 `object-fit: contain`（作品多為 CM／MV 截圖）、圖片 transition 1s；
卡片本體 `transition .3s`。分類標籤（青底）、年份（灰）、標題（700）三行資訊。

### 觀景窗裝飾〔實測結構〕
HTML 為 `.finder` 內四個 `finder__frame`（角框）、`finder__center`（中心十字）、`sideLine`（兩側貫穿線）。
視覺：四角各一個 L 型黑線（約 38px 臂長），右上角「● REC」，中心紅色十字。

## 6. 可複用 CSS 起手式

```css
:root {
  --tf-cyan: #64f3f4; --tf-black: #000; --tf-bg: #f3f5f5; --tf-panel: #e0e6e7;
  --tf-navy: #020b39; --tf-gray: #8a8a8a; --tf-line: #dedede; --tf-white: #fff;
  --tf-ja: "Noto Sans TC", "Noto Sans JP", "Hiragino Kaku Gothic ProN", Meiryo, sans-serif;
  --tf-en: "Manrope", sans-serif;
  --tf-side: clamp(1.5rem, -.357rem + 4.762vw, 6.5rem);
  --tf-ease: cubic-bezier(.165, .84, .44, 1);
}
* { box-sizing: border-box; }
body { margin: 0; background: var(--tf-bg); color: var(--tf-black);
  font: 400 15.7px/2 var(--tf-ja); }
.tf-wrap { width: min(calc(100% - var(--tf-side) * 2), 1150px); margin-inline: auto; }

/* 首屏巨字與斜切色帶 */
.tf-hero { position: relative; min-height: 100vh; overflow: hidden; }
.tf-hero::before { content: ""; position: absolute; inset: 0; z-index: 0;
  background: var(--tf-cyan); clip-path: polygon(0 100%, 0 78%, 100% 0, 100% 14%, 34% 100%); }
.tf-hero > * { position: relative; z-index: 1; }
.tf-name { margin: 0; font: 800 clamp(56px, 9.4vw, 120px)/1 var(--tf-en);
  text-transform: uppercase; letter-spacing: .01em; }
/* 黑底白字塊與細框小標：一行一塊 */
.tf-catch { display: block; width: fit-content; margin: 0 0 6px; padding: 3px 4px;
  background: var(--tf-black); color: var(--tf-white); font: 800 clamp(22px, 3.1vw, 40px)/1.15 var(--tf-ja); }
.tf-lead { display: block; width: fit-content; margin: 0 0 4px; padding: 2px;
  background: var(--tf-white); border: 1px solid var(--tf-black); font: 800 17.8px/1 var(--tf-ja); }
/* 青底標籤 */
.tf-tag { display: inline-block; padding: 0 3px 1px; background: var(--tf-cyan); color: var(--tf-black);
  font: 600 11.8px/1.2 var(--tf-ja); }
/* 區塊底色 */
.tf-panel { background: var(--tf-panel); } .tf-navy { background: var(--tf-navy); color: var(--tf-white); }
/* 青線連結 */
.tf-link { position: relative; display: block; padding: 28px 0; color: inherit; text-decoration: none; }
.tf-link::after { content: ""; position: absolute; left: 0; bottom: -1px; width: 31px; height: 1px;
  background: var(--tf-cyan); transition: width .7s var(--tf-ease); }
.tf-link:hover::after { width: 100%; }
/* 送出鈕：黑色遮片由左展開 */
.tf-submit { position: relative; display: block; width: 100%; padding: 28px 0; border: 0; overflow: hidden;
  background: var(--tf-cyan); color: var(--tf-black); font: 700 15.7px/1.75 var(--tf-ja); cursor: pointer; isolation: isolate; }
.tf-submit::before { content: ""; position: absolute; inset: 0 auto 0 0; width: 0; z-index: -1;
  background: var(--tf-black); transition: width .3s var(--tf-ease); }
.tf-submit:hover { color: var(--tf-white); } .tf-submit:hover::before { width: 100%; }
/* 作品網格：3 欄無間隙 */
.tf-grid { display: grid; grid-template-columns: repeat(3, 1fr); }
.tf-card { padding: 28px; transition: background .3s; }
.tf-card img { display: block; width: 100%; aspect-ratio: 3 / 2; object-fit: cover; }
.tf-card .meta { margin-top: 24px; font-size: 11.8px; color: var(--tf-gray); }
@media (max-width: 760px) { .tf-grid { grid-template-columns: 1fr 1fr; } .tf-card { padding: 12px; } }
```

最小可跑範例（貼進 html 即可）：

```html
<section class="tf-hero"><div class="tf-wrap">
  <span class="tf-catch">在地影像專題</span><span class="tf-catch">一起拍出好畫面</span>
  <h1 class="tf-name">Film<br>Festival</h1>
  <span class="tf-tag">活動報名中</span>
  <button class="tf-submit">查看活動</button>
</div></section>
```

## 7. 文案語氣

- 日文官方語氣，短句斷行：「映像を通して／世界とつながる、／豐田市。」三行各成一塊，
  句號收尾，一行一個意象。
- 英文大標只放名詞（TOYOTA／FILM／COMMISSION、NEWS、SHOOTING），日文標籤補說明；
  雙語並置是常態（英文大字＋日文小標＋英文灰色副標）。
- 受眾分流入口直呼對象：「映像制作者の皆様」「市民の皆様」，用青底標籤標明。
- 繁中複用：標語可寫「用影像，跟世界連在一起。」每行 6 到 10 字斷行；標籤寫「給影像創作者」「給市民朋友」。
  英文大標保留，作為視覺主角。

## 8. 抽取來源與日期

- 2026-10-08，`https://toyota-film-commission.jp/`（首頁）與 `https://toyota-film-commission.jp/works/`（支援実績一覧，內頁），
  1280×800，內建瀏覽器 computedStyle，含按鈕與卡片的 `::before`／`::after`；站內 `:root` 變數表直接讀取（CSS 變數為實測）。
- 收錄脈絡：日本設計精選站 MUUUUU.ORG（2026/3/24 收錄，製作 Largic wave）。
- 縮圖：headless Edge 經 CDP 等待約 12 秒、開場取景動畫結束後的首屏畫面（開場前 25 秒虛擬時間截圖只會抓到取景框＋青色大三角形，故改用真實時間等待）。
- **實測**：色票、字級階層、容器寬度、元件尺寸、偽元素屬性、`transition` 宣告、`:root` 變數。
- **推測／未實測**：捲動視差速度（HTML 僅見 `js-floatImg data-speed` 0.1 與 0.2）、按鈕 hover 終態、
  各 `js-*Anime` 動畫的實際時序（只讀到 transition 宣告，未錄影）、觀景窗各元件精確位置與紅色色值、
  詳細頁（`/works/work…`）版面未收；站內無大量 WebGL，主要是 CSS clip-path 與 JS 視差。
- **不可取用**：logo、拍攝照片（豐田市街景、人物）、網站插圖皆為版權資產；Manrope 為 OFL 開源可用。
