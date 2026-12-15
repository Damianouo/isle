# motions/archidomo｜Archidomo 動態效果庫

> 可與任何配色風格混搭。全部零依賴原生 CSS/JS，顏色用 CSS 變數。
> 標注：〔實測〕＝2026-10-08 從 archidomo.fr 的 CSS 規則原文或 DOM 直接讀到的數值；〔神似〕＝沒有實際觀察到，依該站語彙推測的等效做法。
> 本次是靜態抽取（computedStyle 與 CSS 規則原文），**沒有錄影比對**，所以只有 hover 類效果的數值是實測，捲動與輪播類一律〔神似〕。
> 站上確認事項：`<html class="lenis">`（用 Lenis 平滑捲動）、文字被拆成 `lines／words／chars` 節點、沒有 `<canvas>`、沒有 WebGL。
> 共用緩動（實測自 `:root`）：`--power3-out: cubic-bezier(.165,.84,.44,1)`、`--power2-out: cubic-bezier(.215,.61,.355,1)`、
> `--power1-in-out: cubic-bezier(.455,.03,.515,.955)`。

## 效果一覽

| 效果 | 一句話 | 適合場景 |
|------|--------|---------|
| 按鈕黑底上刷 | 框線按鈕，hover 黑底由下往上填滿、字轉白〔實測〕 | 所有 CTA |
| 清單列黑底刷 | 專案列 hover 時整列由下往上刷黑〔實測〕 | 作品、案例、文章列表 |
| 導覽十字換位 | `+` 變黑方塊、標籤右移 1rem〔實測結構〕 | 頂部導覽 |
| 底線展開 | 1px 底線由左展開〔實測〕 | 次要連結、下拉子項 |
| 下拉裁切展開 | `clip-path` 由上往下揭開，子項逐個上浮〔實測〕 | 社群、語言選單 |
| 淡出降透明 | 頁尾連結 hover 降到 .5〔實測〕 | 頁尾、低優先連結 |
| 逐行遮罩上浮 | 標題逐行由遮罩下升起〔神似〕 | 區段大標、引言 |
| 平滑捲動 | 捲動帶慣性〔站上確認用 Lenis，參數神似〕 | 整頁 |
| 首屏淡入淡出輪播 | 滿版照片疊放輪播＋輕微視差〔神似〕 | 首屏 |
| 細圓線飄移 | 大圓線稿隨捲動緩動〔神似〕 | 章節背景 |

## 1. 按鈕黑底上刷〔實測〕

```css
.ad-btn { position: relative; display: inline-flex; align-items: center; height: 6rem; padding: 1rem;
  border: 1px solid var(--ad-ink, #0b080d); color: var(--ad-ink, #0b080d); overflow: hidden; isolation: isolate;
  font: 400 1.4rem/1 var(--ad-mono, monospace); text-transform: uppercase; text-decoration: none; }
.ad-btn::before { content: ""; position: absolute; inset: 0; z-index: -1; background: var(--ad-ink, #0b080d);
  transform: translateY(100%); transition: transform .4s cubic-bezier(.165, .84, .44, 1); }
.ad-btn:hover::before { transform: translateY(0); }
.ad-btn:hover { color: #fff; }
@media (hover: none) { .ad-btn::before { display: none; } }
```

## 2. 清單列黑底刷〔實測〕

進入 .4s、離開 .5s；原點在底部，所以是由下往上刷滿，離開時往下收。

```css
.ad-row { position: relative; display: block; overflow: hidden; z-index: 2; padding: 2rem 0;
  color: inherit; transition: color .3s cubic-bezier(.165, .84, .44, 1); }
.ad-row::before { content: ""; position: absolute; inset: 0; z-index: -1; background: #000;
  transform: scaleY(0); transform-origin: 50% 100%; transition: transform .5s cubic-bezier(.165, .84, .44, 1); }
.ad-row:hover { color: #fff; }
.ad-row:hover::before { transform: scaleY(1); transition-duration: .4s; }
```

## 3. 導覽十字換位〔實測結構，視覺為神似〕

站上是兩層 SVG 圖示加黑色方塊 `::before` 做斜向滑入；此處用單一偽元素等效重現。

```css
.ad-nav a { display: flex; align-items: center; gap: 1rem; }
.ad-nav a::before { content: "+"; width: 1.5rem; text-align: center; transition: transform .3s cubic-bezier(.165, .84, .44, 1); }
.ad-nav a span { transition: transform .5s cubic-bezier(.165, .84, .44, 1); }
.ad-nav a:hover span, .ad-nav a[aria-current] span { transform: translateX(1rem); }
.ad-nav a:hover::before, .ad-nav a[aria-current]::before { transform: rotate(45deg); }
```

## 4. 底線展開〔實測〕

```css
.ad-ul { position: relative; text-decoration: none; }
.ad-ul::before { content: ""; position: absolute; left: 0; bottom: 0; width: 100%; height: 1px; background: currentColor;
  transform: scaleX(0); transform-origin: 0 0; transition: transform .5s cubic-bezier(.165, .84, .44, 1); }
.ad-ul:hover::before { transform: scaleX(1); }
```

## 5. 下拉裁切展開〔實測〕

```css
.ad-drop { position: absolute; top: 100%; left: 0; padding-top: 1.5rem; pointer-events: none;
  clip-path: inset(0 0 100%); transition: clip-path .4s cubic-bezier(.215, .61, .355, 1); }
.ad-drop.open { clip-path: inset(0); pointer-events: auto; }
.ad-drop a { display: block; opacity: 0; transform: translateY(2rem); }
.ad-drop.open a { opacity: 1; transform: none;
  transition: opacity .3s cubic-bezier(.215, .61, .355, 1) calc(var(--i, 0) * .1s + .1s),
              transform .7s cubic-bezier(.165, .84, .44, 1) calc(var(--i, 0) * .1s + .1s); }
```
```html
<div class="ad-drop" id="m"><a style="--i:0" href="#">Instagram</a><a style="--i:1" href="#">LinkedIn</a></div>
<script>document.addEventListener('click', e => { if (e.target.closest('[data-toggle=m]')) document.getElementById('m').classList.toggle('open'); });</script>
```

## 6. 淡出降透明〔實測〕

```css
.ad-fade { transition: opacity .5s cubic-bezier(.165, .84, .44, 1); }
.ad-fade:hover { opacity: .5; }
```

## 7. 逐行遮罩上浮〔神似〕

站上標題被拆成 `lines／words／chars` 節點（實測 DOM），動畫參數未觀察，以下為常見等效做法：每行外包 `overflow:hidden`，內層由 100% 升起。

```css
.ad-line { display: block; overflow: hidden; }
.ad-line > span { display: block; transform: translateY(105%); transition: transform 1s cubic-bezier(.165, .84, .44, 1) calc(var(--i, 0) * .08s); }
.ad-reveal.in .ad-line > span { transform: none; }
@media (prefers-reduced-motion: reduce) { .ad-line > span { transform: none; transition: none; } }
```
```js
// 把 .ad-reveal 內的文字依 <br> 或手動 <span class=ad-line> 切行；進視窗加 .in
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .3 });
document.querySelectorAll('.ad-reveal').forEach(el => {
  el.querySelectorAll('.ad-line > span').forEach((s, i) => s.style.setProperty('--i', i));
  io.observe(el);
});
```

## 8. 平滑捲動〔站上用 Lenis 為實測；以下為零依賴的神似版〕

不引入函式庫，只做「滾輪慣性」的簡化版；觸控裝置維持原生捲動。

```js
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce), (hover: none)').matches) return;
  let target = scrollY, cur = scrollY, raf = 0;
  const loop = () => { cur += (target - cur) * .1; scrollTo(0, cur);
    raf = Math.abs(target - cur) > .5 ? requestAnimationFrame(loop) : 0; };
  addEventListener('wheel', e => { e.preventDefault();
    target = Math.max(0, Math.min(document.documentElement.scrollHeight - innerHeight, target + e.deltaY));
    if (!raf) { cur = scrollY; raf = requestAnimationFrame(loop); } }, { passive: false });
  addEventListener('scroll', () => { if (!raf) { target = cur = scrollY; } });
})();
```

## 9. 首屏淡入淡出輪播〔神似〕

實測到 7 張首屏圖疊放在 `SliceHomeHero-slide`，圖片 y 偏移 -70／-67px（疑似視差），切換方式未觀察。

```css
.ad-slides { position: relative; height: 70vh; overflow: hidden; background: #111; }
.ad-slides > div { position: absolute; inset: -4% 0; background: center / cover var(--bg); opacity: 0;
  transform: scale(1.06); transition: opacity 1.2s ease, transform 6s linear; }
.ad-slides > div.on { opacity: 1; transform: scale(1); }
```
```js
const slides = [...document.querySelectorAll('.ad-slides > div')]; let n = 0;
slides[0].classList.add('on');
setInterval(() => { slides[n].classList.remove('on'); n = (n + 1) % slides.length; slides[n].classList.add('on'); }, 5000);
```

## 10. 細圓線飄移〔神似〕

站上 Agency／Vision 章節有 654px 的細線圓（SVG viewBox 981），是否隨捲動移動未觀察。

```html
<svg class="ad-circle" viewBox="0 0 981 981"><circle cx="490.5" cy="490.5" r="490" fill="none" stroke="var(--ad-line, rgba(17,17,17,.2))"/></svg>
```
```css
.ad-circle { position: absolute; width: 654px; height: 654px; right: -10%; top: 0; pointer-events: none;
  transform: translateY(calc(var(--p, 0) * -80px)); }
```
```js
addEventListener('scroll', () => document.documentElement.style.setProperty('--p', (scrollY / innerHeight).toFixed(3)), { passive: true });
```
