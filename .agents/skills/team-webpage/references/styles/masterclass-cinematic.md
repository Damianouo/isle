# masterclass-cinematic｜MasterClass 電影感暗色風規格

## 1. 設計哲學

- **內容就是畫面**：整站是純黑劇院，所有光源來自講師海報與影片靜幀；介面本身退到最後，
  只剩白字、一個紅色按鈕、幾塊深灰面板。
- **標題像電影字卡**：窄體大寫（Söhne Schmal）疊成兩行，第一行 52px 白字、第二行 96px 莓紅，
  用字級與色彩的雙重落差做出「片名」感，不靠裝飾。
- **一個紅就夠**：莓紅 `#e32652` 是唯一 CTA 色；檸檬黃 `#dcff00` 只給「Try Certificates」這類
  次要新品入口，整頁最多出現一兩處。
- **海報牆在動**：首屏右側是多欄直式海報（172×250），奇偶欄以 60 秒線性無限循環對向捲動，
  左側用黑色漸層遮罩蓋住，讓文字浮在海報牆上。
- **章節換氣用襯線**：偶爾切入米白底（`#fffef2`）搭「Ivar Display Condensed」襯線窄體，
  語氣從「娛樂」轉為「經典與權威」。

## 2. 色彩系統（實測值）

| 用途 | 色值 | 說明 |
|------|------|------|
| 全站底（主） | `#000000` | body 與 header 底 |
| 頂部公告條 | `#0d0d0e` | header 上方 40px 細條、分類 tab 底 |
| 首屏酒紅黑 | `#14020a` | Hero 區段底（688px 高），上接黑色漸層 |
| 品牌莓紅（主色） | `#e32652` | CTA 按鈕面、Hero 大標第二行 |
| 檸檬黃 | `#dcff00` | 次要入口膠囊（字黑），極稀有 |
| 暖金 | `#eed37f` | 星等與榮譽小圖示 |
| 米白 | `#fffef2` | 「經典」章節底與襯線標題色 |
| 次要按鈕面 | `#43454c` | 「Learn More」類按鈕 |
| 導覽按鈕面 | `#222326` | Browse 類按鈕 |
| 面板深灰 | `#191c21` | 分類列表列、浮層（可帶 0.95 透明度） |
| 線條灰藍 | `#272c33` | 以 inset box-shadow 畫的 1px 邊框 |
| 中灰藍 | `#596170`／`#949aa4`／`#9ea0a9` | 圖示、次要文字、描邊 |
| 內文白 | `#ffffff`／`rgba(255,255,255,.7)` | 主文字／說明文字 |

**用色鐵律**：介面只有黑、灰、白加一個莓紅；彩色一律來自海報圖片。暗灰階面板只有 5 階
（`#0d0d0e`、`#191c21`、`#222326`、`#272c33`、`#43454c`），不另增。

## 3. 字體系統（實測階層）

原站為 Söhne 家族（商業字型）與 Ivar Display Condensed（商業字型），皆不可取用，複用時以開源近似：

```css
--mc-font-display: "Barlow Condensed", "Oswald", "Arial Narrow", Impact, sans-serif; /* Söhne Schmal 替代，窄體大寫 */
--mc-font-body: "Inter", "Noto Sans TC", Helvetica, Arial, sans-serif;               /* Söhne 替代 */
--mc-font-serif: "Libre Caslon Condensed", "Cormorant Garamond", "Noto Serif TC", serif; /* Ivar Display Condensed 替代 */
```

| 層級 | 實測尺寸 | 字重 | 其他 | 用法 |
|------|---------|------|------|------|
| Hero 大標第二行 | 96px / 87.4px | 500 | 窄體、大寫、莓紅、ls 0.48px | 「BE YOUR BEST」 |
| Hero 大標第一行 | 52px / 47.3px | 500 | 窄體、大寫、白 | 「LEARN FROM THE BEST」 |
| 分類頁 Hero | 96px / 81.6px | 500 | 窄體、大寫、ls 0.96px | 內頁頁首大標 |
| 窄體章節標 | 64px / 57.6px | 500 | 窄體、大寫、ls -0.64px | 「LEVEL UP YOUR TEAM」 |
| 襯線經典標 | 64px / 70.4px | 400 | 米白 `#fffef2`、ls 0.32px | 「The Fastest Way...」 |
| H2 章節 | 48px / 60px | 600 | ls 1.44px（0.03em） | 主要區段標題 |
| H2 次級 | 32px / 40px | 600 | ls 0.96px | 常見問題等 |
| 副標 | 28px / 35px | 600 | ls 0.84px | Hero 下方副標 |
| 小節標 | 24px / 30px | 600 | ls 0.72px | 「81 Instructors」 |
| 內文 | 16px / 24px | 400 | ls 0.32px（0.02em） | body 預設，白或 70% 白 |
| 按鈕／標籤 | 16px | 600 | ls 0.16px | 首字大寫 capitalize，不全大寫 |
| 導覽小字 | 12px / 17.4px | 600 | ls 0.24px | 頂部公告條連結 |
| 徽章（New） | 12px | 600 | 黑字白底、圓角 20px | 海報左上角 |

重點：除窄體標題外，字距全站是「字級 × 0.02～0.03em」的小幅放寬；字重只用 400／500／600，
沒有 700 以上。繁中使用時窄體標題需改用 Noto Sans TC 700 並關掉大寫，字距收回 0。

## 4. 版面與間距

- **容器**：`max-width: 1264px`、左右 padding 32px，置中（實測多個區段皆為此值）。
- **頁首兩層**：頂部公告條高 40px（`#0d0d0e`，12px 小字連結），其下主導覽高 64px（`#000`），
  logo 左、Browse 按鈕與 Get 按鈕右，無陰影無底線。
- **Hero**：高 688px，底 `#14020a`；背景是 4～6 欄海報牆（每格 172×250、無圓角），
  再覆 `linear-gradient(0deg, #14020a 0, rgba(20,2,10,.98) 42%, rgba(20,2,10,.82) 60%, rgba(20,2,10,.35) 80%, rgba(20,2,10,.45))`，
  左側另加 `linear-gradient(to left, #000 12%, rgba(0,0,0,.9) 20%, transparent 45%)` 的橫向遮罩。
- **章節節奏**：全頁高約 8100px，區段高 440～960px 不等，皆為純黑底（透明），
  靠大標與海報橫列換氣，不用分隔線。
- **課程海報列**：橫向捲動，海報 240×427（約 9:16 直式）、圓角 8px、無邊框無陰影、
  海報下方接講師名與課程簡介（白字 16px）。
- **分類列表**：3 欄方塊列，每格 384×64、底 `#191c21`、圓角 8px、padding 12px。

## 5. 元件規格

### 主 CTA 按鈕（莓紅）〔實測〕

高 44px、padding `12px 24px`、圓角 8px、底 `#e32652`、字 16px／600／白、ls 0.16px、
**無邊框無陰影**。`transition: background .25s, box-shadow .25s`；
檢查 `::before`／`::after` 皆為 `content: none`，沒有偽元素裝飾。hover 變色值未逐一實測。

### 次要按鈕〔實測〕

同尺寸同圓角；「Learn More」底 `#43454c`，Browse 底 `#222326`，文字白。
高 44px，padding 20px（Browse）或 24px（Learn More）。

### 檸檬黃入口膠囊〔實測〕

底 `#dcff00`、字黑、padding `8px 20px`、圓角 8px、字 16px／600。全頁僅一處（Try Certificates）。

### 分類 Tab〔實測〕

底 `#0d0d0e`、padding `12px 16px`、圓角 8px、高 48px、字 16px／600；
選取態以 inset box-shadow 畫 2px 灰描邊（`inset 0 0 0 2px #43454c`），未選為 `inset 0 0 0 1px #272c33`。

### 課程卡（海報）〔實測〕

直式海報 240×427、圓角 8px、無陰影；左上角「New」徽章（白底黑字、12px／600、圓角 20px）；
下方為講師名與一行簡介，無卡片底色。

### 浮層與列表列〔實測〕

面板底 `#191c21`（浮層用 `rgba(25,28,33,.95)`），圓角 8px，邊框一律用 inset box-shadow，
不用 border。

## 6. 可複用 CSS 起手式

```html
<!doctype html>
<html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>MasterClass 電影感暗色起手式</title>
<style>
:root {
  --mc-black: #000; --mc-bar: #0d0d0e; --mc-wine: #14020a;
  --mc-red: #e32652; --mc-lime: #dcff00; --mc-gold: #eed37f; --mc-cream: #fffef2;
  --mc-panel: #191c21; --mc-btn: #222326; --mc-btn2: #43454c; --mc-line: #272c33;
  --mc-text: #fff; --mc-text-dim: rgba(255,255,255,.7);
  --mc-display: "Barlow Condensed","Oswald","Arial Narrow",Impact,"Noto Sans TC",sans-serif;
  --mc-body: "Inter","Noto Sans TC",Helvetica,Arial,sans-serif;
}
* { box-sizing: border-box; }
body { margin: 0; background: var(--mc-black); color: var(--mc-text);
  font: 400 16px/24px var(--mc-body); letter-spacing: .02em; }
.mc-wrap { max-width: 1264px; margin: 0 auto; padding: 0 32px; }
.mc-bar { background: var(--mc-bar); font-size: 12px; font-weight: 600; padding: 4px 0; }
.mc-nav { height: 64px; display: flex; align-items: center; justify-content: space-between; }
.mc-hero { position: relative; min-height: 600px; background: var(--mc-wine); overflow: hidden; }
.mc-hero::before { content: ""; position: absolute; inset: 0; z-index: 1; pointer-events: none;
  background: linear-gradient(to right, #000 8%, rgba(0,0,0,.9) 30%, transparent 65%),
              linear-gradient(0deg, var(--mc-wine) 0, rgba(20,2,10,.8) 30%, rgba(20,2,10,.2) 70%); }
.mc-hero .mc-wrap { position: relative; z-index: 2; padding-top: 120px; }
.mc-title { font-family: var(--mc-display); font-weight: 500; text-transform: uppercase; margin: 0; line-height: .9; }
.mc-title b { display: block; font-weight: 500; }
.mc-title .l1 { font-size: 52px; }
.mc-title .l2 { font-size: 96px; color: var(--mc-red); }
.mc-sub { max-width: 420px; color: var(--mc-text-dim); margin: 24px 0; }
.mc-btn { display: inline-flex; align-items: center; height: 44px; padding: 12px 24px; border: 0;
  border-radius: 8px; background: var(--mc-red); color: #fff; font: 600 16px/20px var(--mc-body);
  letter-spacing: .01em; cursor: pointer; text-decoration: none; transition: background .25s, box-shadow .25s; }
.mc-btn:hover { background: #c71f47; }
.mc-btn.dim { background: var(--mc-btn2); } .mc-btn.dim:hover { background: #55585f; }
.mc-pill { display: inline-block; padding: 8px 20px; border-radius: 8px; background: var(--mc-lime); color: #000; font-weight: 600; }
.mc-wall { position: absolute; right: -40px; top: 0; bottom: 0; display: flex; gap: 12px; }
.mc-col { width: 172px; display: flex; flex-direction: column; gap: 12px; animation: mc-up 60s linear infinite; }
.mc-col:nth-child(2n) { animation-name: mc-down; }
.mc-col i { display: block; height: 250px; background: linear-gradient(160deg, #3a1a2a, #8a2a4a); }
.mc-col:nth-child(3n) i { background: linear-gradient(160deg, #3a3020, #a08040); }
@keyframes mc-up { to { transform: translateY(-50%); } }
@keyframes mc-down { from { transform: translateY(-50%); } to { transform: translateY(0); } }
.mc-h2 { font: 600 48px/60px var(--mc-body); letter-spacing: .03em; margin: 64px 0 24px; }
.mc-poster { width: 240px; height: 427px; border-radius: 8px; background: linear-gradient(170deg, #222326, #43454c); position: relative; }
.mc-poster em { position: absolute; left: 8px; top: 8px; background: #fff; color: #000; font: 600 12px/1 var(--mc-body);
  padding: 5px 10px; border-radius: 20px; font-style: normal; }
.mc-row { display: flex; gap: 16px; overflow-x: auto; padding-bottom: 8px; }
.mc-tab { height: 48px; padding: 12px 16px; border: 0; border-radius: 8px; background: var(--mc-bar); color: #fff;
  font: 600 16px/20px var(--mc-body); box-shadow: inset 0 0 0 1px var(--mc-line); cursor: pointer; }
.mc-tab[aria-selected="true"] { box-shadow: inset 0 0 0 2px var(--mc-btn2); }
.mc-classic { background: var(--mc-cream); color: #211d0d; padding: 80px 0; margin-top: 80px; }
.mc-classic h2 { font: 400 64px/70px "Libre Caslon Condensed","Noto Serif TC",Georgia,serif; margin: 0; }
@media (prefers-reduced-motion: reduce) { .mc-col { animation: none; } }
</style></head><body>
<div class="mc-bar"><div class="mc-wrap">Certificates &nbsp; On Call &nbsp; Executive &nbsp; At Work</div></div>
<div class="mc-wrap mc-nav"><b>MASTER</b><a class="mc-btn" href="#">開始學習</a></div>
<section class="mc-hero">
  <div class="mc-wall"><div class="mc-col"><i></i><i></i><i></i><i></i></div><div class="mc-col"><i></i><i></i><i></i><i></i></div><div class="mc-col"><i></i><i></i><i></i><i></i></div></div>
  <div class="mc-wrap">
    <h1 class="mc-title"><b class="l1">向最好的人學習</b><b class="l2">成為更好的你</b></h1>
    <p class="mc-sub">不限次數觀看上千堂由各領域頂尖講師親授的短課程。</p>
    <a class="mc-btn" href="#">立即加入</a> <a class="mc-btn dim" href="#">了解更多</a>
  </div>
</section>
<div class="mc-wrap"><h2 class="mc-h2">本週熱門</h2>
  <div class="mc-row"><div class="mc-poster"><em>New</em></div><div class="mc-poster"></div><div class="mc-poster"></div><div class="mc-poster"></div><div class="mc-poster"></div></div>
  <p><span class="mc-pill">Try Certificates</span></p></div>
<section class="mc-classic"><div class="mc-wrap"><h2>職涯進階的最快路徑</h2></div></section>
</body></html>
```

> 注意：窄體大寫標題用繁中時，`text-transform` 無效，字重建議改 700；海報牆的 `.mc-col` 需放足夠多格（內容至少兩倍高度）才不會在 -50% 處露底。

## 7. 文案語氣

- 英文原站：宣言式、命令句、短到像片名。「LEARN FROM THE BEST / BE YOUR BEST」「Start your journey today.」
- 以「人」為主角：用講師名字與頭銜當內容，而不是功能名稱。
- 價格資訊一句帶過、70% 白字，不刻意促銷：「Starting at $10.50/mo (billed annually).」
- 繁中改寫：用「向最好的人學習」「成為更好的你」這類兩句對仗，每句不超過 8 字。

## 8. 抽取來源與日期

- 2026-10-08，`https://www.masterclass.com/`（英文站，未導向繁中）與 `https://www.masterclass.com/categories/business-entrepreneurship`（分類內頁），
  內建瀏覽器 1280×800，computedStyle 實測。`/pricing` 為 404，未採用。
- 實測範圍：body／標題／按鈕／分類 tab／列表列／海報尺寸／陰影／漸層／過場與關鍵影格。
  **未實測**：hover 與 focus 的實際色值、行動版斷點、影片播放器與課程詳情頁、登入後介面。
- **縮圖為重建示意圖，非原站截圖**：原站對 headless Edge 觸發 Cloudflare 驗證，不繞過，
  縮圖以實測色票、字級與漸層在本機重建 Hero 構圖，不含原站 logo、講師照與插畫。
- Söhne、Söhne Schmal、Ivar Display Condensed、logo、講師照片、課程海報皆為品牌或第三方資產，不得取用。
