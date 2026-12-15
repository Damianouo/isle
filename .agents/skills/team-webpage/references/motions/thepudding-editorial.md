# motions/thepudding-editorial｜The Pudding 動態效果庫

> 可與任何配色風格混搭。全部零依賴原生 CSS/JS，顏色用 CSS 變數。
> 標注：〔實測〕＝從原站 CSS 規則文字或 computedStyle 讀到的結構與數值；〔神似〕＝沒有實際觀察到動態、
> 依其語彙重現的等效做法。本次只讀取樣式規則與 DOM 結構（含 sticky 定位），沒有逐段錄影比對，
> 所以所有「節奏感」類描述皆屬〔神似〕，數值類（時間、角度、位移）才是〔實測〕。

## 效果一覽

| 效果 | 一句話 | 適合場景 |
|------|--------|---------|
| 卡片 hover 抬標題＋放大截圖 | 編號列上抬 4px、截圖放大 1.05〔實測〕 | 文章目錄、作品牆 |
| 貼紙傾斜 hover | 圖示與 logo 平時微傾，hover 轉向並放大 1.05〔實測〕 | 導覽、篩選列、頁尾圖示 |
| 箭頭滑移連結 | hover 連結時後面箭頭左移 2px、變色〔實測〕 | 「更多」連結 |
| sticky 圖表＋步驟文字 | 圖固定、文字滑過去，進入視窗中線時切換圖狀態〔實測結構，切換邏輯神似〕 | 資料敘事長文 |
| 背景文字牆 | 開場頁用詞庫鋪滿背景，文字緩動〔實測存在，動法神似〕 | 文章開場、主題暗示 |
| 強調帶漸變切換 | 圖表高亮色隨步驟改變，過渡 .5s〔神似，過渡時長取站內 slow 變數〕 | 圖表高亮 |

站內時間變數〔實測〕：`--transition-fast .1s`、`--transition-medium .2s`、`--transition-slow .5s`、
`--transition-ease: ease-in`；傾斜幅度 `--left-tilt -2deg`、`--right-tilt 2deg`、雙倍 `±4deg`；
通用互動過渡 `.25s`（`calc(var(--1s) * .25)`）。`prefers-reduced-motion` 時時間單位被縮到 1ms〔站內有此變數，
推測用於降動態，未逐條驗證〕。

## 1. 卡片 hover：抬標題、放大截圖〔實測數值〕

原站規則：`.story:hover .info { transform: translateY(-4px) }`；
`.story:hover .screenshot img { transform: translate(-50%) scale(1.05) }`；兩者過渡 `.25s`。

```css
.card .info { transition: transform .25s; }
.card .shot { position: relative; overflow: hidden; background: var(--card-bg, #ddd); aspect-ratio: 1; }
.card .shot > img { position: absolute; left: 50%; bottom: 0; width: calc(100% - 32px);
  transform: translateX(-50%) scale(1); transition: transform .25s; }
.card:hover .info { transform: translateY(-4px); }
.card:hover .shot > img { transform: translateX(-50%) scale(1.05); }
@media (prefers-reduced-motion: reduce) { .card .info, .card .shot > img { transition: none; } }
```

## 2. 貼紙傾斜 hover〔實測數值〕

原站：列表 li hover `rotate(2deg) scale(1.05)`（第 1 個為 `rotate(0)`、第 3 個為 `rotate(4deg)`）；
logo 平時 `rotate(-4deg)`、hover `rotate(-2deg) scale(1.05)`；篩選圖示平時 `rotate(2deg)`、
hover `rotate(-4deg) scale(1.05)`（偶數個 `-6deg`）。過渡一律 `.25s`。

```css
.sticker { transform: rotate(var(--rest, 2deg)); transition: transform .25s; display: inline-block; }
.sticker:hover { transform: rotate(var(--hover, -4deg)) scale(1.05); }
.sticker.logo { --rest: -4deg; --hover: -2deg; }
@media (prefers-reduced-motion: reduce) { .sticker { transition: none; } }
```

## 3. 箭頭滑移連結〔實測數值〕

原站：`a:hover { color: var(--link-hover); text-decoration: 2px underline }`，
`a:hover + .arrow { left: -2px }`（箭頭預設 `left:-4px`、`top:4px`，過渡 .25s），箭頭描邊同步變色。

```css
.more { color: currentColor; text-decoration: none; }
.more:hover { color: var(--link-hover, #6d6d6d); text-decoration: 2px underline; }
.more + .arrow { position: relative; left: -4px; top: 4px; display: inline-block; width: 18px; height: 18px;
  transition: left .25s; }
.more:hover + .arrow { left: -2px; }
.more:hover + .arrow path { stroke: var(--link-hover, #6d6d6d); }
```

## 4. sticky 圖表＋步驟文字（scrollytelling）〔實測結構，切換邏輯神似〕

原站結構〔實測〕：舞台 `position: sticky; top: 80px; width: 980px; height: 800px`；
步驟容器 `margin-top: -800px`（疊在舞台上）；每步 `padding-bottom: 80px`；步驟之間有空白 spacer。
切換邏輯〔神似〕：用 IntersectionObserver 監看步驟，進入視窗中段時，把步驟的 `data-state` 寫到舞台。

```css
.stage { position: sticky; top: 80px; height: 520px; }
.steps { margin-top: -520px; position: relative; pointer-events: none; }
.step { min-height: 70vh; display: flex; align-items: center; }
.step > p { max-width: 300px; margin: 0; pointer-events: auto; background: var(--page-bg, #fffff1); padding: 12px; }
/* 舞台依 data-state 換狀態，顏色走變數 */
.stage[data-state="1"] .hl-a { fill: var(--accent-a, #ffaa4a); }
.stage[data-state="2"] .hl-b { fill: var(--accent-b, #f493ff); }
.stage .hl-a, .stage .hl-b { transition: fill .5s ease-in; }
```
```js
const stage = document.querySelector('.stage');
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) stage.dataset.state = e.target.dataset.state;
}), { rootMargin: '-45% 0px -45% 0px' }); // 只在步驟穿過視窗中線時觸發
document.querySelectorAll('.step').forEach(s => io.observe(s));
```

## 5. 背景文字牆〔實測存在，動法神似〕

原站內頁開場是一整面詞庫文字鋪滿（隨機位置、大小寫不一），中央疊一段說明，
並在 DOM 提供 `sr-only` 的替代說明（無障礙做法值得照抄）。動態細節未觀察，以下是神似版：
詞語淡入並緩慢漂移。

```css
.wordwall { position: sticky; top: 0; height: 100vh; overflow: hidden; font: 12px var(--mono, monospace);
  text-transform: uppercase; color: currentColor; }
.wordwall span { position: absolute; opacity: .25; animation: pd-drift 14s ease-in-out infinite alternate; }
@keyframes pd-drift { to { transform: translate(12px, -8px); opacity: .5; } }
@media (prefers-reduced-motion: reduce) { .wordwall span { animation: none; } }
```
```js
const words = 'ability absence accept account active add age agree'.split(' ');
const wall = document.querySelector('.wordwall');
words.forEach(w => { const s = document.createElement('span'); s.textContent = w;
  s.style.left = Math.random() * 90 + '%'; s.style.top = Math.random() * 90 + '%';
  s.style.animationDelay = -Math.random() * 14 + 's'; wall.appendChild(s); });
```

## 6. 強調帶漸變切換〔神似〕

資料帶從中性沙色換成強調色的過渡，沿用站內 slow 變數 `.5s ease-in`；顏色由變數注入以利混搭。

```css
.band { fill: var(--band, #d9d2b8); transition: fill .5s ease-in, opacity .5s ease-in; }
.band.on { fill: var(--accent, #ffaa4a); }
.stage.dim .band:not(.on) { opacity: .35; }
```
