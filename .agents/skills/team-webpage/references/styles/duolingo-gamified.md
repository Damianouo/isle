# duolingo-gamified｜Duolingo 教育遊戲化風規格

## 1. 設計哲學

- **學習要像玩遊戲**：介面語彙來自遊戲 UI，按鈕有「厚度」可以按下去，
  不是扁平的色塊。這是整站最重要的辨識特徵。
- **一個綠色就夠**：品牌綠 `#58cc02` 同時是 CTA、標題色、頁尾底色，
  其餘只有灰階文字、一個藍色（次要按鈕文字）、淺藍與深靛藍兩種章節底。
- **吉祥物是主角**：大面積留白，畫面中央放一隻圓潤角色（貓頭鷹）與插畫，
  文字量極少，一屏只講一件事。
- **友善、不嚇人**：圓角 12px 起跳、圓體字、粗但不尖，零細線條、零漸層。
- **整段換色換章**：白底主流程之間插入整段淺藍（`#ddf4ff`）與深靛藍（`#100f3e`）章節，
  節奏由底色帶，不靠分隔線。

## 2. 色彩系統（實測值）

| 用途 | 色值 | 說明 |
|------|------|------|
| 品牌綠（主色） | `#58cc02` | CTA 按鈕面、H2 標題色、頁尾底、強調 |
| 綠色按鈕厚度 | `#58a700` | 按鈕底部 4px 實色陰影 |
| 淺綠 | `#a5ed6e`／`#d7ffb8` | 插畫與徽章高光、手機框邊 |
| 標題深灰 | `#4b4b4b` | H1 與主要標題 |
| 內文灰 | `#3c3c3c` | body 預設文字（頁面上最多的字色） |
| 次要文字灰 | `#777777` | 段落、導覽項目 |
| 淡灰 | `#afafaf` | 語言切換等低優先文字 |
| 按鈕框灰 | `#e5e5e5` | 次要（白）按鈕的框與厚度 |
| 天空藍 | `#1cb0f6` | 次要按鈕文字、連結、資訊色 |
| 淺藍章節底 | `#ddf4ff` | 整段章節底色 |
| 深靛藍章節底 | `#100f3e` | 深色章節（桌面版內容區 ≈900px 高） |
| 深海軍藍標題 | `#042c60` | 深色圖片區上的 H1（64px） |
| 白 | `#ffffff` | 主底、按鈕字 |

**用色鐵律**：除了綠與一個藍，不加第三個彩色；標題色用綠（章節標題）或深灰（首屏標題），
文字背景只能是白、淺藍、深靛藍、綠四種。

## 3. 字體系統（實測階層）

原站字體為自家專有字型（duolingo-sans 內文、feather 標題），不可取用，複用時以開源近似：

```css
--dl-font-display: "Nunito", "Baloo 2", "Noto Sans TC", sans-serif; /* feather 替代：圓體粗標題 */
--dl-font-body: "Nunito", "Noto Sans TC", sans-serif;               /* duolingo-sans 替代 */
```

| 層級 | 實測尺寸 | 字重 | 色 | 用法 |
|------|---------|------|----|------|
| Hero H1（大） | 64px | 700 | `#042c60` 或綠 | 區段大標、頁尾 CTA 標題 |
| 章節 H2 | 48px | 700 | `#58cc02` | 每段標題，全站一致用綠 |
| 首屏 H1 | 32px | 700 | `#4b4b4b` | 首屏標語（置中、兩行） |
| 內文 p | 17px / 24px | 500 | `#777777` | 說明段落 |
| 導覽列項目 | 17px | 500 | `#777777` | 語言列表 |
| 按鈕字 | 15px | 700 | 白或藍 | 全大寫，字距 0.8px |
| 低優先標籤 | 15px | 700 | `#afafaf` | 大寫、字距 0.8px |

重點：標題行高為 normal，繁中使用時建議給 1.25 以避免擁擠；全站字重只用 500／700 兩檔。

## 4. 版面與間距

- 首屏：左圖右文，兩欄對半，垂直置中；右欄寬 ≈330～480px，按鈕寬 330px。
- 內容容器窄（≈1000px 內），章節之間用整段背景換色相接，段落高度大（1500～3500px 常見）。
- 頁首極簡：左 logo、右語言選單，白底無陰影無邊線，高 ≈72px。
- 首屏底部橫排「語言／課程」捲動列：每項 icon＋名稱，17px／700 灰字，上下以淡灰線框起來。
- 頁尾：整塊品牌綠（≈770px 高），上方有 70px 綠色橫條過渡。

## 5. 元件規格

### 主按鈕（綠，3D 厚度）〔實測〕

實作是「a 本體透明＋`::before` 偽元素上色」：偽元素鋪滿本體，面 `#58cc02`、
`box-shadow: 0 4px 0 #58a700`，圓角 12px；本體高 50px、`border-bottom: 4px transparent` 給厚度留位。
文字 15px／700／大寫／字距 0.8px／白色。

### 次要按鈕（白框，3D）〔實測〕

偽元素向外擴 2px（`inset: -2px`），面白、框 `2px solid #e5e5e5`、
`box-shadow: 0 2px 0 #e5e5e5`，圓角 12px；文字藍 `#1cb0f6`。

### 按下效果〔神似〕

按下時把偽元素下移（`translateY(4px)`）並把 box-shadow 縮為 0，視覺上被「壓平」。

### 語言／課程列

小圖示（約 36px 圓角方形或旗幟）＋名稱，一排橫向可滑動，兩端有 `‹ ›` 箭頭。

### 卡片

首頁抽取時未見傳統卡片；內容以「大插畫＋標題＋段落」直接置於章節底色上，不加框與陰影。
需要卡片時沿用按鈕語彙：白底、`2px solid #e5e5e5`、圓角 16px、底部 `0 4px 0 #e5e5e5` 厚度。

## 6. 可複用 CSS 起手式

```css
:root {
  --dl-green: #58cc02; --dl-green-dark: #58a700;
  --dl-blue: #1cb0f6;  --dl-sky: #ddf4ff;  --dl-night: #100f3e;
  --dl-ink: #4b4b4b;   --dl-text: #3c3c3c; --dl-muted: #777; --dl-line: #e5e5e5;
}
body { margin: 0; background: #fff; color: var(--dl-text);
  font: 500 17px/1.5 "Nunito", "Noto Sans TC", sans-serif; }
h1, h2 { font-weight: 700; line-height: 1.25; margin: 0 0 .5em; }
h1 { font-size: 32px; color: var(--dl-ink); }
h2 { font-size: 48px; color: var(--dl-green); }

.dl-btn { position: relative; display: block; width: 100%; max-width: 330px; height: 50px;
  border: 0; border-bottom: 4px solid transparent; background: none; cursor: pointer;
  font: 700 15px/46px "Nunito", sans-serif; letter-spacing: .8px; text-transform: uppercase;
  text-align: center; text-decoration: none; color: #fff; }
.dl-btn::before { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: 12px;
  background: var(--dl-green); box-shadow: 0 4px 0 var(--dl-green-dark); transition: transform .08s, box-shadow .08s; }
.dl-btn:active::before { transform: translateY(4px); box-shadow: 0 0 0 var(--dl-green-dark); }
.dl-btn.secondary { color: var(--dl-blue); }
.dl-btn.secondary::before { inset: -2px; background: #fff; border: 2px solid var(--dl-line);
  box-shadow: 0 2px 0 var(--dl-line); }
.dl-btn.secondary:active::before { transform: translateY(2px); box-shadow: none; }
.dl-sky { background: var(--dl-sky); } .dl-night { background: var(--dl-night); color: #fff; }
```

> 注意：`::before` 用 `z-index:-1` 時，按鈕需 `isolation: isolate` 或父層建立堆疊情境，否則會被頁面底色蓋住。

## 7. 文案語氣

- 口語、短句、帶感嘆與玩笑：「學會、玩會，還免費！」「開開心心學語言」。
- 動詞開頭的行動按鈕：「開始」「已有帳戶」，只有兩個選項，不給第三條路。
- 用數字與研究佐證可信度（「研究證明有效」），但一句帶過，不寫長篇。

## 8. 抽取來源與日期

- 2026-10-08，`https://www.duolingo.com/`（瀏覽器地區導向簡中站），1280×800，內建瀏覽器 computedStyle。
- 實測範圍：首頁首屏與全頁章節底色、標題字級、按鈕與其偽元素；**未抽取內頁**，卡片、表單、學習流程畫面規格未收。
- 字體 duolingo-sans／feather、吉祥物、插畫、logo 皆為品牌識別資產，不得取用。
