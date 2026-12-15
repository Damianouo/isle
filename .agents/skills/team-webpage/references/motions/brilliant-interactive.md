# motions/brilliant-interactive｜Brilliant 動態效果庫

> 可與任何配色風格混搭。全部零依賴原生 CSS/JS，顏色用 CSS 變數。
> 標注：〔實測〕＝原站 computedStyle 抽到的 transition 參數；〔神似〕＝依該站「互動圖解」語彙重現的等效做法。
> 本次只抽取靜態樣式與 transition 參數，沒有逐一錄影，凡不是 transition 數值的行為一律屬〔神似〕。

## 效果一覽

| 效果 | 一句話 | 適合場景 |
|------|--------|---------|
| 膠囊標籤切換 | 選中項黑底白字，0.2s 顏色過渡〔實測參數〕 | 分類切換、篩選 |
| 圓鈕淡色過渡 | 圖示鈕 hover 時背景與色彩淡入〔實測參數〕 | 工具列、箭頭 |
| 互動圖卡拖動 | 拖動圓點，圖表數值即時跟著變〔神似〕 | 首屏主視覺 |
| 游標示意 | 黑色游標往返拖動示範可互動〔神似〕 | 引導使用者操作 |
| 緩進場 | 區塊進視窗時輕微上滑淡入〔神似〕 | 特色卡、數據 |
| 數字滾動 | 大數字進視窗後計數到目標值〔神似〕 | 100,000+ 類數據 |

## 1. 膠囊標籤切換〔實測參數〕

原站：`transition: background-color .2s ease-out, color .2s ease-out`，選中黑底白字，未選白底黑 .4 字。

```css
.pill { padding: 12px 16px; border: 0; border-radius: 9999px; background: #fff; color: var(--br-ink-40, rgba(0,0,0,.4));
  font: 500 16px/1 sans-serif; cursor: pointer; transition: background-color .2s ease-out, color .2s ease-out; }
.pill:hover { color: var(--br-ink, #000); }
.pill.on { background: var(--br-ink, #000); color: #fff; }
```
```js
document.querySelectorAll('.pill').forEach(b => b.onclick = () => {
  document.querySelectorAll('.pill').forEach(x => x.classList.toggle('on', x === b));
});
```

## 2. 圓鈕淡色過渡〔實測參數〕

原站：40×40 圓鈕，`transition: background-color .2s, color .2s, opacity .2s`，靜態色黑 .3。

```css
.icon-btn { width: 40px; height: 40px; border: 0; border-radius: 9999px; background: transparent;
  color: rgba(0,0,0,.3); transition: background-color .2s, color .2s, opacity .2s; }
.icon-btn:hover { background: rgba(0,0,0,.05); color: var(--br-ink, #000); }
```

## 3. 互動圖卡拖動〔神似〕

拖動滑桿，即時更新圖表（此處用長條高度示意），傳達「動手才學得會」。

```html
<div class="panel"><div class="bar" id="bar"></div><input type="range" id="rng" min="0" max="70" value="10"><output id="out">10</output></div>
```
```css
.panel { background: #fff; border-radius: 40px; padding: 24px; width: 320px; }
.bar { height: 160px; display: flex; align-items: flex-end; background: linear-gradient(#0000 0 0); }
.bar::after { content: ""; width: 100%; height: calc(var(--v, 10) * 1%); background: #b9c7ff; border-radius: 8px;
  transition: height .25s ease-out; }
input[type=range] { width: 100%; accent-color: var(--br-blue, #456dff); }
```
```js
rng.oninput = () => { bar.style.setProperty('--v', rng.value); out.value = rng.value; };
```

## 4. 游標示意〔神似〕

```css
.cursor { position: absolute; width: 28px; height: 28px; animation: br-drag 3.2s ease-in-out infinite; }
@keyframes br-drag { 0%, 15% { transform: translate(0, 0); } 60%, 100% { transform: translate(60px, -90px); } }
@media (prefers-reduced-motion: reduce) { .cursor { animation: none; } }
```

## 5. 緩進場〔神似〕

```css
.br-reveal { opacity: 0; transform: translateY(16px); }
.br-reveal.in { opacity: 1; transform: none; transition: opacity .5s ease-out, transform .5s ease-out; }
```
```js
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .2 });
document.querySelectorAll('.br-reveal').forEach(el => io.observe(el));
```

## 6. 數字滾動〔神似〕

```html
<h3 data-count="100000">0</h3>
```
```js
const cio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; cio.unobserve(e.target);
  const to = +e.target.dataset.count, t0 = performance.now();
  const tick = t => { const p = Math.min((t - t0) / 1200, 1);
    e.target.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))).toLocaleString() + '+';
    if (p < 1) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}), { threshold: .5 });
document.querySelectorAll('[data-count]').forEach(el => cio.observe(el));
```
