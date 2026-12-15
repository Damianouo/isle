# meikei-school｜茗溪學園（Meikei High School）學校官網風規格

> 校名備註：站上實際校名是「茗溪学園中学校高等学校」，英文 Meikei High School；本風格 id 取 meikei-school。
> 設計精選站 MUUUUU.ORG 2026/3/26 收錄，製作 Re:design。

## 1. 設計哲學

- **一個海軍藍撐起整站**：`#00175c` 同時是導覽字、標題、按鈕面、CTA 區底色與整段深色章節底；
  其餘只有一個天空藍 `#6194d3` 做細節（細左線、分類字、懸停圓、頁尾條）與三種淡藍底。
  不加第三個彩色，連連結都走海軍藍加底線。
- **一個站服務兩種人**：頂部兩排導覽，上排小字放「MEIKEI TIMES／在校生・保護者の方へ／卒業生の方へ／採用情報／お問い合わせ」，
  下排大字放主導覽（ホーム、ニュース、學園紹介、特色、國際教育、學園寮、進路情報、入試案內、アクセス）；
  右上角永遠有一顆「資料ダウンロード」海軍藍實心按鈕。招生是主動線，在校生入口退到小字，但永遠看得到。
- **標語當主視覺**：首屏白底，中央一塊有機圓角（blob）裁切的校舍照片，右側日文直書標語兩行，
  下緣橫跨整個版心的超大英文標語 MAKING THE DIFFERENCE.（粗細字重混用）。文字就是插畫。
- **世界地圖點陣**：白底之上鋪淺藍點陣世界地圖（canvas），深色 CTA 區再用一次，貫穿「國際教育」的主題；開場畫面是日本列島點陣。
- **每個章節只做一件事**：首屏、Pick up News 輪播、入試案內（左說明右最新通知）、活動日程、特色四班（深色章節）、
  新聞、MEIKEI TIMES 媒體、頁尾雙欄 CTA。章節以整段換底色（白、淺藍、海軍藍、半透明海軍藍蓋照片）相接，不靠分隔線。
- **安靜的圓角**：全站圓角只有 0.6rem（約 6px），按鈕與圖片同一值；圓形只出現在箭頭圓點與 hover 圓。零陰影。

## 2. 色彩系統（實測值）

| 用途 | 色值 | 說明 |
|------|------|------|
| 海軍藍（主色） | `#00175c` | 導覽字、H1 到 H3、按鈕面、CTA 區底、深色章節底、表格表頭列 |
| 天空藍 | `#6194d3` | 小標籤、H3 左線 4px、分類字、頁尾「サイトマップ」條底、按鈕 hover 圓 |
| 淡天空藍 | `#b0d1f5` | 深色底上的 hashtag 連結 |
| 灰藍字 | `#5887b0` | 分類篩選項文字 |
| 本文黑 | `#1c1c1c` | body 預設文字 |
| 淡藍底 A | `#eef4fb` | 麵包屑條、提示框、CTA 上方橫幅區、表格交錯列 |
| 淡藍底 B | `#f2f8ff` | 活動日程章節底 |
| 淡藍底 C | `#dfe9f5` | 日程卡片底 |
| 表格框線 | `#d1dce8` | 表格列底線 1px |
| 深章節卡片 | `#12286a` | 海軍藍章節上的卡片（取樣自截圖，約等於白 7% 疊海軍藍） |
| 開場底色 | `#d1dff1` | splash 日本地圖畫面底色 |
| 白 | `#ffffff` | 主底、深色上的字、箭頭圓點 |

**用色鐵律**：彩色只有海軍藍與天空藍兩個；深色章節上字一律白，次要資訊用 `#b0d1f5`；
照片上蓋 `rgba(0,23,92,.7)` 的海軍藍半透明層（MEIKEI TIMES 章節實測）再放白字。

## 3. 字體系統（實測階層）

原站日文字體堆疊：`YakuHanJP, "Noto Sans JP", sans-serif`（YakuHanJP 是開源的「半形標點」字型，
把日文括號與句讀擠成半寬，解決標點留白過大）。英文標題 `Manrope`（400 到 700 混用）、
媒體區大標 `"Playfair Display"` 700、`"Josefin Sans"` 站上有載入但本次未見明顯使用。這些皆為開源字型可直接用。

```css
--mk-font-jp: "YakuHanJP", "Noto Sans JP", sans-serif;   /* 繁中改用下行 */
--mk-font-tc: "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif;
--mk-font-en: "Manrope", sans-serif;                      /* 大字英文標語與日期 */
--mk-font-serif: "Playfair Display", "Noto Serif TC", serif; /* 媒體區巨型標題 */
```

| 層級 | 實測尺寸（1280 視窗） | rem | 字重 | 行高 | 字距 | 用法 |
|------|---------------------|-----|------|------|------|------|
| 英文大標語 | 整寬 SVG（viewBox 1205×82，寬 1171px） | 約 120rem 寬 | 粗細混用 | | | MAKING THE DIFFERENCE.，色 `#00175c` |
| 媒體區巨型標題 | 121.6px | 12.5rem | 700 Playfair | 86.6px | 0.01em | MEIKEI TIMES，白 |
| 英文章節標題 | 46.7px | 4.8rem | 600 或 700 Manrope | 34.1px | -0.02 到 -0.05em | 2026 EVENT SCHEDULE、Admissions、Request |
| 首屏英文小標 | 38.9px | 4rem | 700 加 200 混排 | 28.2px | -0.03em | Pick up News（Pick up 粗，News 細） |
| H1（內頁） | 38.9px | 4rem | 700 | 48.7px（1.25） | 0.01em | 頁面標題，海軍藍 |
| H2 | 31.1px | 3.2rem | 700 | 46.7px（1.5） | 0 | 內文章節 |
| H3 | 23.4px | 2.4rem | 700 | 35.0px（1.5） | 0 | 左側 4px `#6194d3` 線，padding-left 2.4rem |
| 直書標語 | 27.2px | 2.8rem | 700 | | 0.02em | `writing-mode: vertical-rl`，海軍藍 |
| 卡片標題 | 17.5px | 1.8rem | 700 | 26.3px | 0 | 海軍藍，兩行截斷 |
| 內文 p／td | 15.6px | 1.6rem | 400 | 27.2px（1.75） | 0 | `#1c1c1c` |
| 主導覽、按鈕字 | 15.6px | 1.6rem | 700 | | 0 | 海軍藍或白 |
| 副導覽 | 11.7px | 1.2rem | 700 | | 0 | 海軍藍 |
| 標籤／分類 | 11.7px | 1.2rem | 400 | 14px | 0 | `#6194d3` |
| 日期數字 | 17.5px | 1.8rem | 600 Manrope | | 0 | 月.日 大，年份 1.2rem 字距 0.2em 在下方 |

**rem 系統（本站最特別的地方）**：整站尺寸用 rem，而 `html` 字級隨視窗寬等比縮放，
樣式表實測：`html{font-size:min(clamp(.625rem,.3542rem + .3333vw,.6875rem),.769231vw)}`，
≥1600px 改 `min(.6875vw,12.5px)`，≤1024px 改 `2.5641vw`（手機以 390px 寬為 10px 基準）。
也就是設計稿以 1300px 寬、1rem＝10px 為基準，整頁像一張等比縮放的海報。
body：`font-size:1rem`（此處 1rem 是上述縮放值，所以實測 9.73px，本文再用 1.6rem 才到 15.6px），
`line-height:1.75; letter-spacing:0; word-break:normal; line-break:strict`。

## 4. 版面與間距

- 版心：內容容器約 110.8rem（1078px），頁首左右 padding 4.8rem（46.7px），頁面其餘區塊與頁首對齊。
- 內頁：左欄正文窄（約 61.9rem，619px），右欄 aside 約 25rem（254px）放同分類導覽，欄間 1px 淡線，aside 為 sticky 側欄（實測導覽跟隨）。
- 章節上下留白：常用 16rem（155.7px）、8rem（77.8px）、24rem（233.5px）三檔，章節高度 700 到 6000px。
- 頁首：高 11.5rem（112px），左 logo、右兩排導覽加實心 CTA；捲動後縮成「左 logo、右『メニュー』海軍藍按鈕」的浮動頁首，白底或透明。
- 麵包屑：整條 `#eef4fb` 圓角底，文字 1.3rem 天空藍，當前頁底線。
- 頁尾：海軍藍雙欄 CTA（Admissions｜Request，中間 1px 淡線，欄寬各半，高 63.8rem），下接天空藍「サイトマップをみる」條，再接白底頁尾資訊。
- 字體排印規則：標題與正文都不加大字距；日文行高 1.75；標題行高 1.25 到 1.5；`line-break: strict` 禁則處理。

## 5. 元件規格

### 主按鈕（海軍藍實心，圓點箭頭）〔實測〕

`a.m-button-link`：`position:relative; overflow:hidden; border-radius:.6rem; padding:0 2.4rem; display:flex`，
高約 5.5rem（54px），寬 195px（雙欄網格，列距 .8rem 左右）。
**按鈕面不是 background**，而是內部兩個絕對定位的圓形 span：`.circle02` 海軍藍 214px 圓（面），
`.circle01` 天空藍圓（初始 `scale(0)`）。文字 `z-index:2`，白，1.6rem／700。
右側 `.arrow`：1.9rem（18.5px）白色圓點，內含海軍藍箭頭 svg（兩份箭頭疊放用於換位動畫）。

### 按鈕 hover〔實測〕

滑鼠進入時 `.circle01` 由 `scale(0.757)` 在 150ms 時已半開，最終 `scale(1)` 撐滿整顆按鈕（天空藍面）；
箭頭圓內的箭頭色從 `#00175c` 變 `#6194d3`；兩份箭頭 svg 位移（一份滑出、一份從左滑入，約 18.7px）。
結束時間介於 0.15 到 1.35 秒之間（JS 驅動，未量到精確時長，樣式表過渡 `color .25s cubic-bezier(.3,.015,.12,1)`）。

### 頁首 CTA「資料ダウンロード」〔實測〕

同上結構：圓角 .6rem、高約 2.9rem（29px）、寬 14.6rem、白字 1.6rem／700，右側下載圖示。

### 次要按鈕（白底）〔實測〕

CTA 區用：白底圓角 .6rem，文字海軍藍 700，右側圓點箭頭；同樣 hover 圓動畫。

### 最新通知列表〔實測〕

每列：左側日期（月.日 1.8rem／600 Manrope，下方年份 1.2rem 字距 .2em），右側標題 1.8rem／700 海軍藍加分類標籤 1.2rem 天空藍；
列間 1px `#d1dce8` 線，列高約 90px；右下「一覽」連結：海軍藍粗字加底線，後接 3rem 海軍藍圓點箭頭。
左側章節標題 H3 用「4px 天空藍左線＋padding-left」。

### 卡片（Pick up News 輪播）〔實測〕

圖 436×244（16:9），圓角 .6rem，下接 1.6rem／700 白字標題（深色照片底上）；Swiper 輪播，卡片大小 436px 左右，
上方小圓點分頁（目前頁為一條短線）與左右箭頭。

### 特色班級卡片（深色章節）〔實測〕

海軍藍章節底，內含兩欄 `feature-box`：左方形圖 428×428、圓角 .6rem，右側 H3（白 2.4rem）與說明（白 1.6rem／行高 1.75）加「詳しくはこちら」粗體加底線與白圓點箭頭；
卡片底 `#12286a`、圓角 .6rem、padding 約 5rem；奇偶列左右交換（is-layout-reverse）。

### 表格〔實測〕

`border-collapse:collapse`，td 底線 `1px #d1dce8`，td 內距 .8rem；表頭或強調格底 `#00175c` 白字；交錯底 `#eef4fb`；
入試日程表以「出願／受験／合格」三色階段欄呈現流程。

### 麵包屑與側欄導覽〔實測〕

麵包屑如上；側欄項目前綴小圓點（目前頁為實心天空藍點，其他為空心點），目前頁字色海軍藍，其餘天空藍灰。

## 6. 可複用 CSS 起手式

下列已以 headless Edge 實際渲染驗證（Google Fonts 連網載入 Noto Sans TC 與 Manrope）。

```html
<!doctype html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@200;400;600;700&family=Noto+Sans+TC:wght@400;700&display=swap">
<style>
:root {
  --mk-navy: #00175c; --mk-sky: #6194d3; --mk-ice: #b0d1f5;
  --mk-pale: #eef4fb; --mk-pale2: #f2f8ff; --mk-line: #d1dce8; --mk-card: #12286a;
  --mk-ink: #1c1c1c; --mk-r: .6rem;
  --mk-ease: cubic-bezier(.3, .015, .12, 1);
}
html { font-size: min(clamp(.625rem, .3542rem + .3333vw, .6875rem), .769231vw); }
@media (min-width: 1600px) { html { font-size: min(.6875vw, 12.5px); } }
@media (max-width: 1024px) { html { font-size: 2.5641vw; } }
body { margin: 0; color: var(--mk-ink); background: #fff;
  font: 400 1.6rem/1.75 "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif;
  letter-spacing: 0; word-break: normal; line-break: strict; }
h1, h2, h3 { color: var(--mk-navy); font-weight: 700; margin: 0 0 1em; }
h1 { font-size: 4rem; line-height: 1.25; letter-spacing: .01em; }
h2 { font-size: 3.2rem; line-height: 1.5; }
h3 { font-size: 2.4rem; line-height: 1.5; border-left: 4px solid var(--mk-sky); padding-left: 2.4rem; }
.en { font-family: "Manrope", sans-serif; text-transform: uppercase; letter-spacing: -.02em; }
.en b { font-weight: 700; } .en span { font-weight: 200; }
a { color: var(--mk-navy); }

.mk-wrap { width: min(110.8rem, 100% - 9.6rem); margin-inline: auto; }
.mk-header { display: flex; justify-content: space-between; align-items: center; height: 11.5rem; padding: 0 4.8rem; }
.mk-nav { display: flex; gap: 2.4rem; font-weight: 700; color: var(--mk-navy); }

/* 首屏：blob 照片、直書標語、整行英文標語 */
.mk-hero { position: relative; height: 68rem; overflow: hidden; }
.mk-blob { position: absolute; left: 30%; top: 2rem; width: 45rem; height: 50rem;
  border-radius: 62% 38% 46% 54% / 38% 52% 48% 62%;
  background: linear-gradient(160deg, #cfe7f2 0%, #7fa8c4 60%, #1d3f6e 100%); }
.mk-vcopy { position: absolute; right: 12rem; top: 6rem; font-size: 2.8rem; font-weight: 700; color: var(--mk-navy);
  writing-mode: vertical-rl; letter-spacing: .02em; line-height: 1.6; }
.mk-big { position: absolute; left: 4.8rem; right: 4.8rem; bottom: 2rem; margin: 0;
  font-size: 9rem; line-height: 1; white-space: nowrap; color: var(--mk-navy); }

/* 圓形箭頭按鈕：面是圓、hover 圓撐滿 */
.mk-btn { position: relative; display: inline-flex; align-items: center; justify-content: space-between; gap: 2.4rem;
  min-width: 19.5rem; height: 5.4rem; padding: 0 2.4rem; overflow: hidden; border-radius: var(--mk-r);
  background: var(--mk-navy); color: #fff; font-weight: 700; text-decoration: none; isolation: isolate; }
.mk-btn::before { content: ""; position: absolute; left: 0; top: 50%; width: 120%; aspect-ratio: 1; z-index: -1;
  border-radius: 50%; background: var(--mk-sky); transform: translate(-50%, -50%) scale(0);
  transform-origin: 50% 50%; transition: transform .6s var(--mk-ease); }
.mk-btn:hover::before { transform: translate(-50%, -50%) scale(1.6); }
.mk-btn .dot { display: grid; place-items: center; width: 1.9rem; height: 1.9rem; border-radius: 50%;
  background: #fff; color: var(--mk-navy); font-size: 1.1rem; transition: color .25s var(--mk-ease); }
.mk-btn:hover .dot { color: var(--mk-sky); }

/* 通知列表 */
.mk-news { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--mk-line); }
.mk-news li { display: grid; grid-template-columns: 8rem 1fr; gap: 2rem; padding: 2rem 0; border-bottom: 1px solid var(--mk-line); }
.mk-date { font: 600 1.8rem/1.2 "Manrope", sans-serif; text-align: center; }
.mk-date small { display: block; font-size: 1.2rem; font-weight: 400; letter-spacing: .2em; }
.mk-news b { color: var(--mk-navy); }
.mk-tag { display: block; font-size: 1.2rem; color: var(--mk-sky); }

/* 深色章節與卡片 */
.mk-dark { background: var(--mk-navy); color: #fff; padding: 16rem 0; }
.mk-dark h3 { color: #fff; }
.mk-card { display: grid; grid-template-columns: 42.8rem 1fr; gap: 6rem; align-items: center;
  padding: 5rem; background: var(--mk-card); border-radius: var(--mk-r); }
.mk-card .ph { aspect-ratio: 1; border-radius: var(--mk-r); background: linear-gradient(135deg, #6194d3, #1d3f6e); }
.mk-pale { background: var(--mk-pale); padding: 8rem 0; }
</style>
</head>
<body>
<header class="mk-header"><strong class="en" style="color:var(--mk-navy)">Meikei School</strong>
  <nav class="mk-nav"><span>首頁</span><span>最新消息</span><span>學園介紹</span><span>入學資訊</span></nav></header>
<section class="mk-hero">
  <div class="mk-blob"></div>
  <p class="mk-vcopy">放眼世界為舞台，<br>描繪只屬於自己的故事。</p>
  <p class="mk-big en"><b>Making</b> <span>the difference.</span></p>
</section>
<section class="mk-wrap" style="padding:8rem 0">
  <h2>入學資訊</h2>
  <p style="margin:0 0 3.2rem">在這裡下載簡章、查看招生訊息與升學成果。</p>
  <a class="mk-btn" href="#"><span>國中入學資訊</span><i class="dot">→</i></a>
  <ul class="mk-news" style="margin-top:4.8rem">
    <li><div class="mk-date">10.6<small>2026</small></div><div><b>參加國際教育展的通知</b><span class="mk-tag">入學相關公告</span></div></li>
    <li><div class="mk-date">9.30<small>2026</small></div><div><b>校園迷你說明會的通知</b><span class="mk-tag">入學相關公告</span></div></li>
  </ul>
</section>
<section class="mk-dark"><div class="mk-wrap">
  <div class="mk-card"><div class="ph"></div><div><h3>國際班</h3><p>全程以英語學習主要科目，以國際標準培養面向世界的學生。</p></div></div>
</div></section>
</body></html>
```

> 注意：`.mk-btn::before` 用 `z-index:-1` 時必須同時設 `isolation:isolate`（已寫在 `.mk-btn`），否則圓會被頁面底色蓋住。
> 原站按鈕是用兩個 span 加 JS 補間，這裡改用單一偽元素加 CSS transition 做出等效外觀，屬〔神似〕簡化。

## 7. 文案語氣

- 日文版文案是「宣言式短句加句號」：「世界を舞台に、自分だけのストーリーを描く。」「進化し続ける、茗溪の教育プログラム。」
  兩行直書，每行約 6 到 14 字，結尾一定有句號。
- 英文標語用祈使句或名詞片語：MAKING THE DIFFERENCE.、Pick up News、Admissions、Request，英文放大、日文放小並排。
- 導覽與按鈕用名詞或動詞原形加簡短動作：「詳しくはこちら」「ダウンロードする」「入試案内」，不寫長句。
- 公告標題直述事實，帶日期，後接分類標籤：「『國際教育フェア東京2026秋』參加のお知らせ」。
- 繁中複用：標語用「放眼世界，描繪屬於自己的故事。」這類兩行直書；按鈕用「了解詳情」「下載簡章」；英文大標語保留英文。

## 8. 抽取來源與日期

- 2026-10-08，`https://meikei.ac.jp/`（首頁）與 `https://meikei.ac.jp/admissions/junior/`（內頁），1280×800，
  內建瀏覽器 computedStyle 加樣式表規則；hover 行為以 headless Edge 經 CDP 模擬滑鼠實測 `.circle01` 與箭頭變化。
- 縮圖：headless Edge（CDP）等候 15 秒讓開場畫面（日本列島點陣）結束後截首屏，為真實畫面。
- **實測**：全部色票、字級階層、rem 縮放公式、按鈕結構與 hover 結果、列表與表格、側欄、頁尾 CTA 版面、導覽架構、`line-break:strict`。
- **推測／未實測**：首屏 blob 的實作方式（原站首頁有 canvas 世界地圖與 webm 影片，blob 外形的遮罩來源未解析，CSS 的 border-radius blob 為〔神似〕）；
  捲動時 blob 放大成全螢幕影片、直書標語逐字淡入、數字滾動等動態只在截圖與 DOM 狀態觀察到結果，節奏為估計；
  首屏之下的半調網點漸層邊（深色章節與照片交界）只目視確認存在，未解析實作；手機版（≤1024px）版面除 rem 公式外未逐項抽取。
- 字體 YakuHanJP、Noto Sans JP、Manrope、Playfair Display 皆為開源可用；logo（家紋與 Meikei High School 字標）、校舍與學生照片、影片皆為學校識別資產，不得取用。
