# motions/gunze-130th｜郡是 130 週年 動態效果庫

> 可與任何配色風格混搭。全部零依賴原生 CSS/JS，顏色用 CSS 變數。
> 標注：〔實測〕＝由原站樣式表規則直接讀到的數值；〔神似〕＝原站有此效果但參數為推測重現；
> 沒有實際觀察到的一律不收。本次未錄影比對，沒有實測的捲動連動（藍圓展開、逐字入場時序）只給〔神似〕。
> 原站無 canvas 與 WebGL，也未載入 GSAP 等動畫庫。

## 效果一覽

| 效果 | 一句話 | 適合場景 |
|------|--------|---------|
| 頁首跑馬燈 | 整條文字無限向左滑 40 秒一輪〔實測〕 | 公告列、區段分隔大字 |
| 環形文字旋轉 | 超大圓環文字 100 秒轉一圈，奇偶反向〔實測〕 | 首屏背景裝飾 |
| 膠囊按鈕按壓 | hover 縮小、微轉、下沉〔實測〕 | 主要 CTA |
| 插畫部位擺動 | 臉與手各自小幅往返，像呼吸〔神似，keyframes 為實測〕 | 吉祥物與插畫 |
| 輪播卡片扇形 | 中間正、兩側傾斜下沉〔實測〕 | 影片、作品輪播 |
| 逐字入場 | 標語每字依序彈入〔神似〕 | 首屏標語 |
| 藍圓展開 | 藍圓隨捲動放大吞掉畫面〔神似，僅實測 sticky 與圓形〕 | 章節轉場 |

## 1. 頁首跑馬燈〔實測〕

原站規則：`animation: txt_marquee calc(var(--marquee-duration) * 1s) linear infinite`，
`@keyframes` 由 `translate(0)` 到 `translate(-50%)`，容器 `width:max-content`，預設 40 秒，頁尾英文字用 60 秒。
內容要複製成兩份，才能無縫。

```css
.gz-marquee { overflow: hidden; --marquee-duration: 40; }
.gz-marquee > div { display: flex; width: max-content; white-space: nowrap; will-change: transform;
  animation: gz-marquee calc(var(--marquee-duration) * 1s) linear infinite; }
@keyframes gz-marquee { to { transform: translateX(-50%); } }
@media (prefers-reduced-motion: reduce) { .gz-marquee > div { animation: none; } }
```

## 2. 環形文字旋轉〔實測〕

原站規則：環形文字容器寬 91.75em、`top:-17.6875em; left:50%; translate:-50%`，
`animation: rotation 100s linear infinite`，第偶數個 `animation-direction: reverse`；
`@keyframes rotation` 為 0 到 360 度。

```css
.gz-ring { position: absolute; left: 50%; top: -17.7em; width: 91.75em; translate: -50% 0; z-index: 0;
  animation: gz-rot 100s linear infinite; }
.gz-ring:nth-of-type(2n) { animation-direction: reverse; }
@keyframes gz-rot { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) { .gz-ring { animation: none; } }
```

## 3. 膠囊按鈕按壓〔實測〕

原站規則：`transition: transform .2s cubic-bezier(.165,.84,.44,1)`，
hover 與 focus-visible 時 `transform: scale(.95) rotate(-1deg) translateY(3px) translateZ(-15px)`，
只在 `@media (any-hover: hover)` 啟用；內部箭頭播 `moveAndFadeHover`：
0% 原位 → 40% 往右上 `translate(32%,-32%)` 透明度 .3 → 45% 飛出透明 → 46% 瞬移到左下 → 100% 回原位。

```css
@media (any-hover: hover) {
  .gz-pill { transition: transform .2s cubic-bezier(.165, .84, .44, 1); }
  .gz-pill:is(:hover, :focus-visible) { transform: scale(.95) rotate(-1deg) translateY(3px); }
  .gz-pill:is(:hover, :focus-visible) .arrow { animation: gz-arrow .2s cubic-bezier(.165,.84,.44,1) alternate forwards; }
}
@keyframes gz-arrow {
  0% { translate: 0; opacity: 1; } 40% { translate: 32% -32%; opacity: .3; }
  45% { translate: 40% -40%; opacity: 0; } 46% { translate: -40% 40%; opacity: 0; }
  100% { translate: 0; opacity: 1; }
}
```

## 4. 插畫部位擺動〔神似〕

原站有 `anim_illust_face`（臉從 -8deg 轉回 0，1.5 到 2.5 秒、alternate、無限，緩動 ease-in-out-quart）
與手部 `rotate` 0 到變數角度再回 0（5 秒無限）。以下參數取自規則，緩動值以近似 quart 的貝茲曲線重現。

```css
.gz-face { transform-origin: center bottom; rotate: -5deg;
  animation: gz-face 2s cubic-bezier(.77, 0, .175, 1) infinite alternate; }
.gz-hand { --r: -25deg; transform-origin: right bottom;
  animation: gz-hand 5s cubic-bezier(.77, 0, .175, 1) infinite; }
@keyframes gz-face { from { rotate: -8deg; } to { rotate: 0deg; } }
@keyframes gz-hand { 50% { rotate: var(--r); } }
@media (prefers-reduced-motion: reduce) { .gz-face, .gz-hand { animation: none; } }
```

## 5. 輪播卡片扇形〔實測〕

原站規則：卡片圓角 1.25em，`transition: transform .3s cubic-bezier(.39,.575,.565,1)`；
active 為 `rotate(0)`，前後一張 `rotate(∓5deg) translate3d(0,2%,0)`，再外一張 `rotate(∓10deg) translate3d(0,25%,0)`
（手機版下沉改 10%）。切換由 Splide 套件控制，這裡只給狀態 class。

```css
.gz-card { border-radius: 1.25em; overflow: hidden; transition: transform .3s cubic-bezier(.39, .575, .565, 1); }
.gz-card.is-active { transform: rotate(0); }
.gz-card.is-prev  { transform: rotate(-5deg)  translate3d(0, 2%, 0); }
.gz-card.is-prev2 { transform: rotate(-10deg) translate3d(0, 25%, 0); }
.gz-card.is-next  { transform: rotate(5deg)   translate3d(0, 2%, 0); }
.gz-card.is-next2 { transform: rotate(10deg)  translate3d(0, 25%, 0); }
```

## 6. 逐字入場〔神似〕

原站標題被拆成每字一個 `span`（帶 `--ls-index` 序號變數）且初始 `opacity:0`，入場時序未量到。以下為依序號延遲的等效做法。

```html
<h1 class="gz-letters" id="t">讀不懂也很好</h1>
```
```css
.gz-letters span { display: inline-block; opacity: 0; transform: translateY(.6em) scale(.8);
  animation: gz-letter .6s cubic-bezier(.34, 1.56, .64, 1) forwards; animation-delay: calc(var(--i) * 60ms); }
@keyframes gz-letter { to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .gz-letters span { animation: none; opacity: 1; transform: none; } }
```
```js
const t = document.getElementById('t');
t.innerHTML = [...t.textContent].map((c, i) => `<span style="--i:${i}">${c}</span>`).join('');
```

## 7. 藍圓展開〔神似〕

僅實測到：圓形 `border-radius:50%`、`position:sticky`、置中於視窗、`transform-origin` 由變數決定。
放大倍率與捲動連動屬推測，以下用捲動進度驅動 scale 重現。

```css
.gz-circle-wrap { height: 300vh; }
.gz-circle { position: sticky; top: calc((100vh - 247px) / 2); width: 348px; height: 247px;
  margin-inline: auto; border-radius: 50%; background: var(--gz-blue, #1100ff);
  transform: scale(var(--s, 1)); }
```
```js
const wrap = document.querySelector('.gz-circle-wrap'), c = wrap.querySelector('.gz-circle');
addEventListener('scroll', () => {
  const r = wrap.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
  c.style.setProperty('--s', 1 + p * 9);
}, { passive: true });
```
