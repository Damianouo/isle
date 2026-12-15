# khan-academy｜Khan Academy 公益教育友善風規格

## 1. 設計哲學

- **免費、可靠、不花俏**：整站像一本乾淨的課本，白底、深墨藍黑字、一個靛紫色行動色，
  沒有遊戲化的厚度按鈕也沒有漸層，信任感來自克制。
- **一個紫就夠**：行動色只有 `#5753fa`（Sign up、Give now、連結、箭頭）；
  其餘是灰階文字、淺藍章節底與黑色頁尾。彩色只出現在插畫與「成果卡」上。
- **身分分流入口**：首屏右欄直接問「你是學生、家長還是老師」，三張橫向卡片，
  一眼選路，不要把使用者丟進功能列表。
- **幾何角色插畫**：用純色幾何（六邊形吉祥物帶眼睛、五邊形、方塊、四角星、小火箭）
  搭一道淡灰斜坡階梯，暗示「一步步往上學」。不寫實、不卡通過頭。
- **新舊兩代並存**：2026 首頁是新版（Plus Jakarta Sans＋靛紫 #5753fa）；
  課程、單元等內頁仍是舊版 Wonder Blocks（Lato＋藍 #1865f2＋深海軍藍 #0b2149）。
  做新頁以新版為準，做課程目錄樣式可參考舊版的單元清單結構（見第 4、5 章）。

## 2. 色彩系統（實測值）

### 新版（首頁）

| 用途 | 色值 | 說明 |
|------|------|------|
| 品牌靛紫（行動色） | `#5753fa` | 主按鈕底、卡片箭頭與連結、同色作黑色章節上的按鈕 |
| 深靛紫 | `#363498` | 連結 hover／深層強調、插畫六邊形的暗部（實測見於文字色） |
| 墨黑（主字色） | `#151521` | H1／H2／H3、內文（頁面最多的字色） |
| 次要文字灰 | `#4a4c53` | 卡片副標、統計說明、膠囊標籤字 |
| 分隔框灰 | `#cbcbcd` | 卡片、膠囊、導覽列底線 1px 框 |
| 淺灰帶 | `#f6f6f6` | 統計數字橫帶底 |
| 淺藍章節底 | `#ebf1fd` | 整段章節（教師工具）、次要按鈕底、搜尋框底 |
| 次要按鈕框 | `#bfcaff` | 淺藍按鈕與搜尋框的 1px 框 |
| 成果卡三色 | `#fcc539`／`#72bb82`／`#f97b4f` | 黃、綠、橘大圓角卡（字用墨黑），僅此處用暖色 |
| 天空藍 | `#a9dafd` | 插畫與章節點綴 |
| 黑 | `#000000` | 公益募款段與頁尾整段黑底，字白 |

### 舊版（內頁 /math/algebra，供課程目錄參考）

| 用途 | 色值 |
|------|------|
| 行動藍 | `#1865f2`（Sign up 按鈕、身分切換按鈕字） |
| 標題墨 | `#21242c`（H1，內文） |
| 次要灰 | `#5f6167`（單元標題）、`#909296`（框） |
| 深海軍藍 | `#0b2149`（頁首／橫幅底） |
| 淺藍底 | `#edf3fe`（課程標籤塊，字 `#1b50b3`） |
| 卡片框 | `#dbdcdd`／`#cbcbcd` |

**用色鐵律**：行動色只用一個（紫或藍，不混用）；暖色三色只准出現在「成果／故事」卡；
章節底只有白、`#f6f6f6`、`#ebf1fd`、黑四種；文字背景對比一律高（AA 以上）。

## 3. 字體系統（實測階層）

原站用 Plus Jakarta Sans（Google Fonts，OFL 開源）作主字型，donate 段落標題用 Source Serif Pro，
舊版內頁用 Lato；皆開源可直接用，**不需替代**。專有的只有 logo、吉祥物與插畫。繁中補 Noto Sans TC。

```css
--kh-font: "Plus Jakarta Sans", "Noto Sans TC", "Noto Sans", sans-serif;
--kh-serif: "Source Serif 4", "Noto Serif TC", serif; /* 公益募款段標題 */
--kh-font-legacy: "Lato", "Noto Sans TC", Helvetica, sans-serif; /* 舊版內頁 */
```

| 層級 | 實測尺寸／行高 | 字重 | 色 | 用法 |
|------|---------------|------|----|------|
| Hero H1 | 42px／46.2px | 700 | `#151521` | 首屏標語，其中「real results.」用斜體 |
| 章節 H2（大） | 24px／32px | 700 | `#151521` | 「Stories from our community.」「FAQ」 |
| 章節 H2（中） | 20px／28px | 700 | `#151521`（黑底段為白） | 「Proof of our impact」 |
| 章節 H2／H3（小） | 18px／24px | 700 | `#151521` | 「Get started」「Explore our courses」「FAQ 問題」 |
| 統計數字 | 24px | 700 | `#151521` | 「180M+」置中，下方 16px／600 灰說明 |
| 內文 p | 16px／24px | 500 | `#151521` | 首屏說明段落 |
| 卡片標題 | 16px／24px | 600 | `#151521` | 身分卡 Student／Family／Teacher |
| 卡片副標 | 14px／18px | 500 | `#4a4c53` | 一句話說明 |
| 導覽項目 | 16px | 700 | `#151521` | Explore、Donate、Log in |
| 按鈕字 | 14px／19.6px | 400（原站） | 白 | 見下，建議 600 更穩 |
| 大引言（黑底） | 32px／48px | 400 | 白 | 「Every $1 = 100 minutes of learning.」用襯線 |
| 舊版 H1 | 36px／40px | 700 | `#21242c` | 課程頁標題（Lato） |
| 舊版單元 H2/H3 | 16px／20px | 700 | `#5f6167` | 單元與課程名稱 |

重點：全站最大標題只有 42px，層次靠字重 700／600／500 與墨黑／灰兩色，不靠巨型字。
標題行高約 1.1，內文 1.5。

## 4. 版面與間距

- 頁首：高 60px，白底，下緣 1px `#cbcbcd`；中央放 logo，左側 Explore＋搜尋框（寬 200、高 40），右側 Donate、Log in、Sign up 紫按鈕。
- 內容容器：導覽 max-width 1200px；章節左右 padding 64px、上下 88px（首屏上 88、下 0），
  內層容器寬約 1120px，不設 max-width 時隨螢幕。
- 首屏：左欄標語＋說明＋插畫，右欄「Get started」三張身分卡（每張寬 536、高 95、間距 16px）。
- 統計帶：`#f6f6f6` 底、高 136px、padding 40px 64px，四欄置中。
- 內頁（舊版）：左欄內容 860px、單元標題區 padding 24px 48px 8px；
  單元清單卡寬約 342px（三欄），課程列大卡寬 764px。
- 整頁節奏：白 → 淺灰帶 → 白 → 白 → 淺藍 → 白 → 白 → 黑，段高 300 到 1200px，章節之間靠底色換場，不畫分隔線。

## 5. 元件規格

### 主按鈕（靛紫）〔實測〕

背景 `#5753fa`、字白、高 40px、padding `0 16px`、圓角 8px、無框無陰影，
`transition: border-radius .1s ease-in-out`（hover 時圓角會變，實際目標值未量測，起手式取 12px〔神似〕）。
偽元素 `::before`／`::after` 無內容，沒有 3D 厚度，是平面按鈕。

### 次要按鈕（淺藍）〔實測〕

背景 `#ebf1fd`、字 `#5753fa`、`1px solid #bfcaff`、圓角 8px、高 40px、padding `0 16px`。

### 搜尋框〔實測〕

寬 200、高 40，底 `#ebf1fd`、`1px solid #bfcaff`，左側放放大鏡圖示。

### 身分卡（Student／Family／Teacher）〔實測〕

白底、`1px solid #cbcbcd`、圓角 8px、`box-shadow: 0 2px 2px rgba(37,35,104,.2)`、padding 12px、
標題 16px／600＋副標 14px／500 灰，右側 `›` 箭頭用 `#5753fa`，`transition: all`。

### 膠囊標籤（課程分類）〔實測〕

透明底、`1px solid #cbcbcd`、圓角 100px、padding `16px 20px`、字 16px／600 `#4a4c53`，
寬依文字而定（208 到 488px），高 66px，自動換行排列。

### 成果卡（三色）〔實測〕

寬 349、高 400，圓角 16px，padding `36px 32px`，底色黃 `#fcc539`／綠 `#72bb82`／橘 `#f97b4f`，
內放 14px／700 小標、18px／700 引言（blockquote），字墨黑。

### 舊版內頁元件〔實測〕

- 按鈕圓角 4px（新版是 8px）；身分切換按鈕白底、`1px solid #909296`、字 `#1865f2`、高 56px。
- 課程卡白底、`1px solid #dbdcdd`、圓角 8px、無陰影，padding `16px 16px 10px`。
- 單元清單連結 14px、色 `#21242c`、無底線；頁面底 `rgba(33,36,44,.02)`。

### FAQ 手風琴〔實測結構〕

問題是 18px／700 的 `button`，透明底、無框，展開以 `aria-expanded` 切換。

## 6. 可複用 CSS 起手式

可直接貼進單一 html 執行（需連網載入 Google Fonts，離線時退回系統字體）：

```html
<!doctype html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Khan 風起手式</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Noto+Sans+TC:wght@400;500;700&display=swap">
<style>
:root {
  --kh-purple: #5753fa; --kh-purple-dark: #363498; --kh-ink: #151521; --kh-gray: #4a4c53;
  --kh-line: #cbcbcd; --kh-band: #f6f6f6; --kh-sky: #ebf1fd; --kh-sky-line: #bfcaff;
  --kh-yellow: #fcc539; --kh-green: #72bb82; --kh-orange: #f97b4f; --kh-black: #000;
}
* { box-sizing: border-box; }
body { margin: 0; background: #fff; color: var(--kh-ink);
  font: 500 16px/1.5 "Plus Jakarta Sans", "Noto Sans TC", "Noto Sans", sans-serif; }
h1, h2, h3 { margin: 0 0 .5em; font-weight: 700; line-height: 1.15; }
h1 { font-size: 42px; } h2 { font-size: 24px; } h3 { font-size: 18px; line-height: 1.35; }
h1 em { font-style: italic; }
.kh-nav { height: 60px; display: flex; align-items: center; justify-content: space-between;
  padding: 0 64px; border-bottom: 1px solid var(--kh-line); background: #fff; }
.kh-nav a { color: var(--kh-ink); font-weight: 700; text-decoration: none; margin-left: 24px; }
.kh-section { padding: 88px 64px; } .kh-wrap { max-width: 1120px; margin: 0 auto; }
.kh-sky { background: var(--kh-sky); } .kh-band { background: var(--kh-band); } .kh-black { background: var(--kh-black); color: #fff; }

.kh-btn { display: inline-flex; align-items: center; height: 40px; padding: 0 16px; border: 0;
  border-radius: 8px; background: var(--kh-purple); color: #fff; font: 600 14px "Plus Jakarta Sans", "Noto Sans TC", sans-serif;
  text-decoration: none; cursor: pointer; transition: border-radius .1s ease-in-out, background .15s; }
.kh-btn:hover { border-radius: 12px; background: var(--kh-purple-dark); }
.kh-btn.soft { background: var(--kh-sky); color: var(--kh-purple); border: 1px solid var(--kh-sky-line); }
.kh-btn:focus-visible { outline: 3px solid var(--kh-purple); outline-offset: 2px; }

.kh-role { display: flex; align-items: center; justify-content: space-between; gap: 12px;
  padding: 12px; margin-bottom: 16px; background: #fff; border: 1px solid var(--kh-line); border-radius: 8px;
  box-shadow: 0 2px 2px rgba(37, 35, 104, .2); color: inherit; text-decoration: none; transition: box-shadow .15s, border-color .15s; }
.kh-role b { display: block; font-weight: 600; } .kh-role small { color: var(--kh-gray); font-size: 14px; }
.kh-role::after { content: "\203A"; color: var(--kh-purple); font-size: 24px; }
.kh-role:hover { border-color: var(--kh-purple); box-shadow: 0 4px 8px rgba(37, 35, 104, .2); }

.kh-pill { display: inline-block; padding: 16px 20px; border: 1px solid var(--kh-line); border-radius: 100px;
  color: var(--kh-gray); font-weight: 600; text-decoration: none; margin: 0 8px 8px 0; }
.kh-pill:hover { border-color: var(--kh-purple); color: var(--kh-purple); }
.kh-stats { display: flex; justify-content: space-around; text-align: center; }
.kh-stats b { display: block; font-size: 24px; } .kh-stats span { color: var(--kh-gray); font-weight: 600; }
.kh-story { padding: 36px 32px; border-radius: 16px; min-height: 400px; color: var(--kh-ink); }
.kh-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px; }
@media (max-width: 720px) { .kh-section { padding: 48px 16px; } .kh-nav { padding: 0 16px; } h1 { font-size: 32px; } }
</style>
</head>
<body>
<nav class="kh-nav"><strong>學習平台</strong><span><a href="#">探索</a><a href="#">登入</a><a class="kh-btn" href="#">免費註冊</a></span></nav>
<section class="kh-section"><div class="kh-wrap kh-grid">
  <div><h1>把學習目標變成<em>真正的成果。</em></h1><p>為學校與家庭打造的免費課程，陪每位學生跟上、跟緊或超前。</p></div>
  <div><h3>開始使用</h3>
    <a class="kh-role" href="#"><span><b>學生</b><small>自己學習</small></span></a>
    <a class="kh-role" href="#"><span><b>家長</b><small>陪孩子一起學</small></span></a>
    <a class="kh-role" href="#"><span><b>老師</b><small>管理班級</small></span></a></div>
</div></section>
<section class="kh-section kh-band"><div class="kh-stats"><div><b>180M+</b><span>註冊使用者</span></div><div><b>免費</b><span>學生與教師</span></div></div></section>
<section class="kh-section kh-sky"><div class="kh-wrap"><h2>老師工具</h2><a class="kh-btn" href="#">教師免費註冊</a> <a class="kh-btn soft" href="#">看看工具</a></div></section>
<section class="kh-section"><div class="kh-wrap"><h2>探索課程</h2><a class="kh-pill" href="#">數學：國小到國中</a><a class="kh-pill" href="#">數學：高中</a><a class="kh-pill" href="#">科學</a></div></section>
<section class="kh-section"><div class="kh-wrap kh-grid">
  <div class="kh-story" style="background:var(--kh-yellow)"><h3>家長的故事</h3></div>
  <div class="kh-story" style="background:var(--kh-green)"><h3>老師的故事</h3></div>
  <div class="kh-story" style="background:var(--kh-orange)"><h3>學生的故事</h3></div></div></section>
<footer class="kh-section kh-black"><div class="kh-wrap"><h2>為學習而生，不為營利。</h2><a class="kh-btn" href="#">捐款支持</a></div></footer>
</body>
</html>
```

> 注意：首屏「斜坡階梯＋六邊形吉祥物」是品牌插畫，不可取用；要類似氛圍請自繪純色幾何（多邊形、方塊、四角星）。

## 7. 文案語氣

以下為英文原站觀察，轉繁中時沿用句式。

- 溫暖、直白、使命導向：「Turn big learning goals into real results.」「Built for learning. Not for profit.」
- 用具體數字取信：「180M+ registered users」「63B+ minutes of learning」，數字大、說明小。
- 身分分流用「一句話情境」：「Student learning on my own」「Supporting my child's learning」「Educator with a classroom」，不寫功能。
- 募款文案以創辦人第一人稱引言收尾，短句換行；公益段落允許使用襯線字體增加人味。
- FAQ 用完整問句當標題（「Is Khan Academy really free?」），答案先答是或否。

## 8. 抽取來源與日期

- 2026-10-08，`https://www.khanacademy.org/`（首頁，英文版，lang=en，未導向繁中）與
  `https://www.khanacademy.org/math/algebra`（內頁，舊版 Wonder Blocks），1280×800，內建瀏覽器 computedStyle。
- 實測範圍：字體堆疊、字級階層、色票頻率統計、按鈕（含 `::before`／`::after`，皆無內容）、身分卡、膠囊、成果卡、章節底色與 padding、導覽列。
- **未實測／推測**：按鈕 hover 後的實際圓角與底色（只確認有 `border-radius .1s` 過渡，起手式的 12px 與 `#363498` hover 色為〔神似〕）；
  手機版斷點行為（起手式的 720px 斷點為推測）；FAQ 展開動畫；插畫細節。
- 縮圖說明：首頁載入時會出現募款全版彈窗與 Cookie 橫幅，縮圖取首屏下方英雄區（頁面 y≈775 起算）並還原彈窗遮罩的亮度，
  內容為真實頁面，不含頁首導覽。
- logo、吉祥物與全部插畫為品牌識別資產，不得取用；Plus Jakarta Sans、Source Serif、Lato 為開源字型可用。
