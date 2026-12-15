# motions/headspace-calm｜Headspace 動態效果庫

> 可與任何配色風格混搭。全部零依賴原生 CSS/JS，顏色用 CSS 變數。
> 標注：〔實測〕＝從 computedStyle 取得的真實參數；〔神似〕＝依該站「平靜、緩慢」語彙重現的等效做法。
> 本次只做靜態抽取，未錄影觀察捲動與 hover 行為；除了下面標〔實測〕的 transition 參數，其餘皆為〔神似〕。
> 首屏標題有輪播切字（觀察到文字會換，如「all with Headspace」），但切換動畫細節未取得。

## 效果一覽

| 效果 | 一句話 | 適合場景 |
|------|--------|---------|
| 膠囊按鈕柔順換色 | 0.15s 專屬曲線只動底色與字色〔實測參數〕 | 所有 CTA |
| 晶片切換 | 0.3s 全屬性過渡〔實測參數〕 | 分類篩選 |
| 呼吸圓點 | 橘圓點緩慢放大縮小，像呼吸〔神似〕 | 首屏、載入中、冥想頁 |
| 慢速淡入上浮 | 區塊進視窗時 0.8s 淡入並上移〔神似〕 | 章節標題、卡片 |
| 標題輪播切字 | 首屏標題字詞定時換〔神似，站上有此行為但細節未測〕 | 首屏主標 |
| 卡片輕抬 | hover 時卡片微上移〔神似〕 | 內容磚 |

## 1. 膠囊按鈕柔順換色〔實測參數〕

見 SKILL.md 起手式的 `.hs-btn`。實測 transition：`color .15s` 與 `background-color .15s`，
曲線 `cubic-bezier(0.32, 0.94, 0.6, 1)`（起步快、尾段緩收，感覺溫柔）。
按鈕沒有位移或縮放，只換色。

```css
.hs-btn { transition: color .15s var(--hs-ease, cubic-bezier(.32,.94,.6,1)),
  background-color .15s var(--hs-ease, cubic-bezier(.32,.94,.6,1)); }
```

## 2. 晶片切換〔實測參數〕

實測晶片 `transition: 0.3s`（全屬性，預設 ease）。

```css
.hs-chip { background: var(--hs-cream, #f9f4f2); color: var(--hs-ink, #2d2c2b); transition: .3s; }
.hs-chip[aria-pressed="true"] { background: var(--hs-ink, #2d2c2b); color: #fff; }
```
```js
document.querySelectorAll('.hs-chip').forEach(c => c.addEventListener('click', () => {
  document.querySelectorAll('.hs-chip').forEach(x => x.setAttribute('aria-pressed', x === c));
}));
```

## 3. 呼吸圓點〔神似〕

```css
.hs-dot { width: 32px; height: 32px; border-radius: 50%; background: var(--hs-orange, #ff7300);
  animation: hs-breathe 6s ease-in-out infinite; }
@keyframes hs-breathe { 50% { transform: scale(1.18); opacity: .85; } }
@media (prefers-reduced-motion: reduce) { .hs-dot { animation: none; } }
```
節奏：6 秒一次（吸 3 秒、吐 3 秒），呼應冥想引導節拍。

## 4. 慢速淡入上浮〔神似〕

```css
.hs-reveal { opacity: 0; transform: translateY(20px); }
.hs-reveal.in { opacity: 1; transform: none;
  transition: opacity .8s ease-out, transform .8s cubic-bezier(.32, .94, .6, 1); }
@media (prefers-reduced-motion: reduce) { .hs-reveal { opacity: 1; transform: none; } }
```
```js
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .15 });
document.querySelectorAll('.hs-reveal').forEach(el => io.observe(el));
```

## 5. 標題輪播切字〔神似〕

```html
<h1>找到屬於你的<span id="hs-rot" style="display:inline-block;transition:opacity .4s,transform .4s">平靜</span></h1>
```
```js
const words = ['平靜', '好眠', '專注'], el = document.getElementById('hs-rot'); let i = 0;
setInterval(() => {
  el.style.opacity = 0; el.style.transform = 'translateY(8px)';
  setTimeout(() => { el.textContent = words[i = (i + 1) % words.length];
    el.style.opacity = 1; el.style.transform = 'none'; }, 400);
}, 3000);
```

## 6. 卡片輕抬〔神似〕

```css
.hs-card, .hs-tile { transition: transform .3s cubic-bezier(.32, .94, .6, 1); }
.hs-card:hover, .hs-tile:hover { transform: translateY(-4px); }
@media (prefers-reduced-motion: reduce) { .hs-card:hover, .hs-tile:hover { transform: none; } }
```
