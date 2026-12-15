# kahoot-quiz｜Kahoot! 互動測驗遊戲風規格

## 1. 設計哲學

- **答題四色就是品牌**：紅、藍、黃、綠四個純色塊，源自遊戲中的四個答案按鈕，
  在導覽列膠囊、卡片裡的示意畫面、按鈕變體反覆出現。看到四色就知道是 Kahoot。
- **紫色當底氣**：導覽列、CTA、價格標籤、頁首橫幅全部壓在品牌紫 `#46178f` 與更深的 `#25076b` 之間，
  讓高飽和的四色有一個穩重的背景可以跳出來。
- **兩層頂端結構**：最上面是浮起來的深紫圓角 Go 導覽列（產品入口），下面才是白底的一般網站導覽列（內容入口）。
  一層是玩，一層是正經事。
- **大圓角卡片當舞台**：方案卡片 24px 圓角、1px 白框、柔陰影，卡片內放「真實產品畫面」當主視覺，
  不用抽象插畫，讓使用者看見題目與四色選項長什麼樣子。
- **字重靠粗**：Montserrat 700／800 的粗標題，內文 400，整站沒有細體；標題中夾一個漸層字（橘到紫）做重點。
- **按鈕是方的小的**：主 CTA 只有 4px 圓角、12px 小字，與大圓角卡片形成反差，這是實測得到的有趣不一致，複用時保留。

## 2. 色彩系統（實測值）

| 用途 | 色值 | 說明 |
|------|------|------|
| 品牌紫（主色） | `#46178f` | 紫色按鈕面、Go 導覽列漸層終點、卡片標籤 |
| 深紫 | `#25076b` | Go 導覽列漸層起點、促銷小字 |
| 紫色按鈕 hover | `#301063` | 按鈕變暗 |
| 行動綠（主 CTA） | `#26890c` | 「免費註冊」「開始使用」，同時是答題綠 |
| 綠 hover | `#195a08` | CTA 按下變暗；`.btn--conversion` 另用 `#106b02` |
| 答題紅 | `#e21b3c` | 紅按鈕、答案紅塊（hover `#b41630`） |
| 答題藍 | `#1368ce` | 答案藍塊、Go 膠囊藍終點 |
| 答題黃 | `#d89e00` | 答案黃塊（由渲染畫面取樣）；按鈕黃是 `#ffdd33` |
| 資訊藍（導覽高亮） | `#0057ff` | 「新消息」標籤、藍框按鈕（hover `#0046cc`） |
| 青綠 | `#0aa3a3` | `.btn--teal`，次要變體（hover `#077373`） |
| 文字主色 | `#333333` | body、標題、淺底按鈕字（全站最多的字色） |
| 次要文字 | `#6e6e6e`／`#696969` | 低優先說明 |
| 淺青促銷字 | `#64e5ff` | 藍色卡片上的優惠字 |
| 頁尾底 | `#333333` | 頁尾整塊深灰，字白 |
| 白 | `#ffffff` | 主底、卡片框 |

**Go 導覽列五顆膠囊**（`linear-gradient(90deg, 起, 終)`，皆 1px 半透明白框、圓角 8px）：

| 膠囊 | 漸層起 → 終 |
|------|------------|
| 綠（探索） | `#106b03` → `#26890c` |
| 黃（學習） | `#947100` → `#b78d00` |
| 藍（簡報） | `#0542b9` → `#1368ce` |
| 紅（排列） | `#af001e` → `#e21b3c` |
| 紫（加入） | `#46178f` → `#5e17c1` |

導覽列本體：`linear-gradient(to right, #25076b, #46178f)`。

**用色鐵律**：四答題色只用在「選項、膠囊、按鈕變體」這種有互動意義的地方，不拿來當背景大面積鋪色；
大面積只用白、紫、深灰。

## 3. 字體系統（實測階層）

站上實際載入的是 Montserrat（Google Fonts 開源字型，可直接使用，不需替代）。
Logo 的手寫圓體字是品牌識別資產，不可取用。繁中後援用 Noto Sans TC。

```css
--kh-font: "Montserrat", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif;
```

| 層級 | 實測尺寸 | 字重 | 色 | 用法 |
|------|---------|------|----|------|
| 首頁 H1 | 38.4px | 800 | `#333` | 首屏標語，置中；重點詞用橘到紫漸層字 |
| 內頁 Hero H2 | 42px／行高 58.8px | 600 | 白 | 紫紅橫幅上的標題 |
| 區段 H2 | 32px／行高 41.6px | 700 | `#333` 或白 | 每段大標 |
| 次級 H2 | 36px 或 24px | 700 | `#333` | 功能說明段落標題 |
| H3（用例卡） | 22px | 700 | 白或 `#333` | 卡片標題 |
| 副標 p | 19px／行高 28.5px | 400 | `#333` | 首屏副標 |
| 內文 p | 16px／行高 24px | 400 | 白或 `#333` | 一般段落 |
| 卡片標題 | 14px | 700 | `#333` | 方案卡片說明首句 |
| 卡片內文 | 14px／行高 19.6px | 400 | `#333` | 方案說明 |
| 卡片標籤 | 13px | 500 | 白 | 右上角「適合個人…」角標 |
| 按鈕／導覽字 | 12px | 600／700 | 白或 `#333` | 小而粗，不轉大寫 |

重點：本頁 body 沒設行高（`normal`），繁中請自行給 1.5；字重階只有 400／500／600／700／800。

## 4. 版面與間距

- 內容容器 `.inner`：`max-width: 1400px`；窄版 `.inner--narrow`：`max-width: 1200px`。
- 首頁方案區：三欄 grid，gap 16px，卡片實測 407×478px，左右各留約 6px。
- 頂部兩層：Go 導覽列外框高 72px（內距 `6px 14px`），內部深紫條高 60px、圓角 16px、
  陰影 `0 4px 8px rgba(0,0,0,.2)`；其下一般導覽列高 54px，白底無陰影。
- 區段節奏：同一頁中白底區段與「整段背景圖／漸層」區段交錯（紅色漸層、淺色漸層、紫紅橫幅），
  區段高度 260～1500px 不等，靠底圖換章而不是分隔線。
- 內頁（/schools/）：頂部是 241px 高的紫紅漸層橫幅，白字置中，其後白底卡片列。
- 頁尾：深灰 `#333` 整塊，內距 `58px 18px`，連結白字 14px／400。

## 5. 元件規格

### 主按鈕（綠，`.btn`）〔實測〕

背景 `#26890c`、白字 12px／600、圓角 4px、無框無陰影、內距 `12px 24px`（小型 `6px 10px`、Go 條上 `8px 14px`），
高 38～40px。`transition: background-color .2s, color .2s, border-color .2s, box-shadow .2s`。
hover 變 `#195a08`。**偽元素檢查：`::before`、`::after` 皆為 none**，即純扁平按鈕，沒有 3D 厚度偽元素。

### 變體按鈕〔實測〕

- 紫：`.btn--purple` 面 `#46178f`，hover `#301063`，用於內頁主要 CTA。
- 藍／紅／黃／青：`#0057ff`／`#e21b3c`／`#ffdd33`（黃色按鈕字改 `#333`）／`#0aa3a3`，各自 hover 變暗一階。
- 外框：`.btn--outline` 透明底、`1px solid #333`、字 `#333`，內距 `10px 22px`，hover 反轉為 `#333` 底白字。
- 白底：`.btn--white` 面白字 `#333`，hover `#dadada`，放在深色橫幅上。
- 文字連結鈕：`.btn--trans` 透明底、框透明，hover 才顯現 1px 框。

### 按下效果〔實測規則，未見實例〕

樣式表有 `.btn--conversion:hover/:active { background-color: #106b02; box-shadow: 0 0; top: .25rem }`，
代表轉換用按鈕有「往下 4px 壓平」的 3D 設計，但首頁與 /schools/ 都沒有實際使用這個 class，複用時當作選配。

### Go 導覽列與膠囊〔實測〕

深紫漸層條內放：logo、五顆彩色膠囊（各 120×40px、圓角 8px、1px `rgba(255,255,255,.2)` 框、字 12px／700 白）、
搜尋框（280×38px、白底、`1px solid #ccc`、圓角 4px）、綠色註冊鈕。
膠囊 transition 為 `border-color .2s, filter .2s`，hover 以 filter 調亮度。

### 方案卡片（`.card`）〔實測〕

`border-radius: 24px; border: 1px solid #fff; box-shadow: 0 10px 25px -5px rgba(9,9,11,.1)`；
背景是自家底圖加徑向漸層，不用純色。卡片內由上到下：右上角角標（`#26076c` 底、白字 13px、
圓角 `0 0 0 10px`、內距 8px）→ 產品 logo → 14px／700 一句話 → 14px 說明 → 價格 → 綠色「開始使用」＋文字連結「深入了解」→ 產品截圖。
卡片 transition：`transform .2s, box-shadow .2s`（hover 浮起，具體位移值未讀取）。

### 用例輪播卡（`.carousel-card`）

300×376px、圓角 8px，底色或漸層（藍 `#4c6ce1 → #93afed`、淡藍 `#d4eaf9`、灰 `#8b8989` 為底圖載入前色），
H3 22px／700 疊在上面。

### 搜尋與標籤

「新消息」藍標 `#0057ff`、圓角 4px、12px／700，右上帶紅色數字徽章；語系切換是外框膠囊〔目視，未量圓角值〕。

## 6. 可複用 CSS 起手式

```html
<!doctype html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Kahoot 風格起手式</title>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800&family=Noto+Sans+TC:wght@400;700&display=swap" rel="stylesheet">
<style>
:root {
  --kh-purple: #46178f; --kh-purple-deep: #25076b; --kh-purple-hover: #301063;
  --kh-green: #26890c;  --kh-green-hover: #195a08;
  --kh-red: #e21b3c;    --kh-blue: #1368ce;  --kh-yellow: #d89e00;
  --kh-info: #0057ff;   --kh-text: #333;     --kh-muted: #6e6e6e;
  --kh-font: "Montserrat", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif;
}
* { box-sizing: border-box; }
body { margin: 0; background: #fff; color: var(--kh-text); font: 400 16px/1.5 var(--kh-font); }
h1 { font-size: 38.4px; font-weight: 800; line-height: 1.3; margin: 0 0 .4em; text-align: center; }
h2 { font-size: 32px; font-weight: 700; line-height: 1.3; margin: 0 0 .5em; }
.kh-grad { background: linear-gradient(90deg, #ff7a00, var(--kh-purple)); -webkit-background-clip: text; background-clip: text; color: transparent; }
.kh-inner { max-width: 1400px; margin: 0 auto; padding: 0 16px; }

/* Go 導覽列 */
.kh-go { margin: 6px 14px; padding: 10px 14px; border-radius: 16px; display: flex; align-items: center; gap: 8px;
  background: linear-gradient(to right, var(--kh-purple-deep), var(--kh-purple)); box-shadow: 0 4px 8px rgba(0,0,0,.2); }
.kh-pill { flex: 0 0 120px; height: 40px; border-radius: 8px; border: 1px solid rgba(255,255,255,.2); color: #fff;
  font: 700 12px/38px var(--kh-font); text-align: center; text-decoration: none; transition: border-color .2s, filter .2s; }
.kh-pill:hover { filter: brightness(1.15); border-color: rgba(255,255,255,.6); }
.kh-pill.green  { background: linear-gradient(90deg, #106b03, #26890c); }
.kh-pill.yellow { background: linear-gradient(90deg, #947100, #b78d00); }
.kh-pill.blue   { background: linear-gradient(90deg, #0542b9, #1368ce); }
.kh-pill.red    { background: linear-gradient(90deg, #af001e, #e21b3c); }
.kh-pill.purple { background: linear-gradient(90deg, #46178f, #5e17c1); }

/* 按鈕 */
.kh-btn { display: inline-block; padding: 12px 24px; border: 1px solid transparent; border-radius: 4px; cursor: pointer;
  background: var(--kh-green); color: #fff; font: 600 12px/1.2 var(--kh-font); text-decoration: none;
  transition: background-color .2s, color .2s, border-color .2s, box-shadow .2s; }
.kh-btn:hover { background: var(--kh-green-hover); }
.kh-btn.purple { background: var(--kh-purple); } .kh-btn.purple:hover { background: var(--kh-purple-hover); }
.kh-btn.outline { background: transparent; color: var(--kh-text); border-color: var(--kh-text); padding: 10px 22px; }
.kh-btn.outline:hover { background: var(--kh-text); color: #fff; }

/* 方案卡片 */
.kh-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px; }
.kh-card { position: relative; overflow: hidden; border-radius: 24px; border: 1px solid #fff; padding: 56px 16px 16px; text-align: center;
  background: linear-gradient(160deg, #f4efff, #e6f4ee); box-shadow: 0 10px 25px -5px rgba(9,9,11,.1);
  transition: transform .2s, box-shadow .2s; }
.kh-card:hover { transform: translateY(-4px); box-shadow: 0 16px 30px -5px rgba(9,9,11,.18); }
.kh-tag { position: absolute; top: 0; right: 0; padding: 8px; background: #26076c; color: #fff; font: 500 13px/1.2 var(--kh-font); border-radius: 0 0 0 10px; }

/* 答題四色塊 */
.kh-answers { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 16px; }
.kh-answers > div { padding: 14px 12px; border-radius: 4px; color: #fff; font-weight: 700; text-align: left; }
.kh-answers .a { background: var(--kh-red); } .kh-answers .b { background: var(--kh-blue); }
.kh-answers .c { background: var(--kh-yellow); } .kh-answers .d { background: var(--kh-green); }
</style>
</head>
<body>
<nav class="kh-go">
  <a class="kh-pill green" href="#">探索</a><a class="kh-pill yellow" href="#">學習</a>
  <a class="kh-pill blue" href="#">簡報</a><a class="kh-pill red" href="#">排列</a><a class="kh-pill purple" href="#">加入</a>
</nav>
<main class="kh-inner">
  <h1>讓學習變得<span class="kh-grad">酷炫有趣</span>！</h1>
  <p style="text-align:center;font-size:19px;line-height:1.5">結合參與、學習和玩樂的絕佳平台</p>
  <section class="kh-cards">
    <article class="kh-card"><span class="kh-tag">適合個人、教師和學生</span>
      <h2 style="font-size:22px">Plus</h2><p>為教育工作者設計的萬用工具組</p>
      <a class="kh-btn" href="#">開始使用</a> <a class="kh-btn outline" href="#">深入了解</a>
      <div class="kh-answers"><div class="a">▲ 蘋果</div><div class="b">◆ 柳橙</div><div class="c">● 香蕉</div><div class="d">■ 葡萄</div></div>
    </article>
  </section>
</main>
</body>
</html>
```

> 注意：四色塊上的 `▲◆●■` 是遊戲答案的形狀記號，用 Unicode 字元即可，不必取用原站圖示。

## 7. 文案語氣

- 口語、有活力、帶感嘆：「讓學習變得酷炫有趣！」「結合參與、學習和玩樂的絕佳平台」。
- 數字壓陣建立信任：「全球數十億人喜愛」「超過一千萬名教育工作者」，一句話帶過。
- 按鈕只用兩種動詞：「開始使用」「深入了解」，成雙出現；轉換導向用「免費註冊」「免費開始體驗」。
- 促銷小字顯眼但克制：「在 10 月 12 日 之前可享 20% 優惠」，以小一號紫字或青字放在價格下方。
- 內頁標題直接講成果：「提前完成備課進度」「讓教室充滿互動樂趣」，不用抽象形容詞。

## 8. 抽取來源與日期

- 2026-10-08，`https://kahoot.com/`（瀏覽器地區導向 `/zh-TW/` 繁中站；部分方案卡片與 /schools/ 內頁內文仍為英文，未翻譯），1280×800，內建瀏覽器 computedStyle。
- 實測範圍：首頁首屏與全頁區段、標題字級、Go 導覽列與膠囊、方案卡片、按鈕與偽元素（`::before`／`::after` 為 none）、
  樣式表中的 `.btn` 變體與 hover 規則；內頁 `/zh-TW/schools/` 的標題、按鈕、容器寬、區段背景。
- 〔目視推測〕首頁 H1「酷炫有趣」的橘到紫漸層字，只從截圖判斷，未讀取其漸層色值，範例的 `#ff7a00 → #46178f` 為神似。
- 〔目視〕答題黃 `#d89e00` 取自渲染畫面像素；卡片內截圖是真實產品畫面，不屬於樣式規格。
- 期間為 Halloween 檔期，首頁中間卡片換成萬聖節底圖，屬促銷皮膚，非常態風格，複用時不要帶入。
- 站上有 OneTrust cookie 橫幅，已選擇「Reject all cookies」；縮圖是在拒絕後移除橫幅圖層重拍。
- 專有 logo（Kahoot! 手寫字樣）、吉祥物式插圖、產品截圖、背景底圖皆為品牌資產，不得取用。
