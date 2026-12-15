# motions/greptile-devtool｜Greptile 動態效果庫

> 可與任何配色風格混搭。全部零依賴原生 CSS/JS，直接貼用。
> 標注：〔實測〕＝原站觀察到的行為；〔神似〕＝依該站語彙重現的等效做法。

## 效果一覽

| 效果 | 一句話 | 適合場景 |
|------|--------|---------|
| hover 反白 | 按鈕滑過時底色文字直接對調，不漸變曖昧〔實測〕 | 按鈕、連結 |
| 打字機標籤 | 等寬字一字一字打出來，帶游標閃爍〔神似〕 | eyebrow、公告列 |
| 數字滾動 | 統計數字從 0 滾到目標值〔神似〕 | 數據區、社會證明 |
| logo 跑馬燈 | 客戶 logo 列無限橫向滾動〔神似〕 | 信任區塊 |

## 1. hover 反白（instant invert）

```css
.btn-invert { transition: background 0.12s ease, color 0.12s ease; }
/* 例：綠底黑字 → 黑底綠字 */
.btn-invert:hover { background: #000 !important; color: #28e99f !important; }
/* 框線卡片 hover 加深邊框 */
.card-hover { transition: border-color 0.15s; }
.card-hover:hover { border-color: #3d3b4f; }
```

## 2. 打字機標籤（等寬字＋游標）

```css
.type-label { font-family: "Space Mono", monospace; }
.type-label::after { content: "▌"; animation: gt-blink 1s step-end infinite; }
@keyframes gt-blink { 50% { opacity: 0; } }
```
```js
function typeIn(el, text, speed = 45) {
  el.textContent = ""; let i = 0;
  const t = setInterval(() => {
    el.textContent = text.slice(0, ++i);
    if (i >= text.length) clearInterval(t);
  }, speed);
}
// 進視窗才開始打
const tio = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { typeIn(e.target, e.target.dataset.text); tio.unobserve(e.target); }
}), { threshold: 0.5 });
document.querySelectorAll('.type-label[data-text]').forEach(el => tio.observe(el));
```
```html
<span class="type-label" data-text="[ AGENT ]"></span>
```

## 3. 數字滾動（count up）

```js
function countUp(el, target, dur = 1200) {
  const t0 = performance.now();
  (function step(t) {
    const p = Math.min((t - t0) / dur, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString();
    if (p < 1) requestAnimationFrame(step);
  })(t0);
}
const cio = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { countUp(e.target, +e.target.dataset.count); cio.unobserve(e.target); }
}), { threshold: 0.6 });
document.querySelectorAll('[data-count]').forEach(el => cio.observe(el));
```
```html
<span class="stat" data-count="9000">0</span>
```

## 4. logo 跑馬燈（無限滾動）

```css
.marquee { overflow: hidden; }
.marquee-track {
  display: flex; gap: 56px; width: max-content;
  animation: gt-scroll 28s linear infinite;
}
.marquee:hover .marquee-track { animation-play-state: paused; }
@keyframes gt-scroll { to { transform: translateX(-50%); } }
```
```html
<!-- 內容複製兩份接在一起，捲到一半剛好無縫 -->
<div class="marquee"><div class="marquee-track">
  <span>LOGO A</span><span>LOGO B</span><span>LOGO C</span>
  <span>LOGO A</span><span>LOGO B</span><span>LOGO C</span>
</div></div>
```

## 節奏參數（工程手感的關鍵）

- 過場短促（0.12~0.15s）甚至瞬切，像終端機的反應速度
- 動態都是「功能性」的（打字、計數、滾動），不做裝飾性飄浮
- 等寬字元素的動態永遠一格一格走（step），不用平滑補間
