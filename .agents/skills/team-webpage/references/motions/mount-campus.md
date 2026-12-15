# motions/mount-campus｜mount inc. 動態效果庫

> 可與任何配色風格混搭。全部零依賴原生 CSS/JS，顏色用 CSS 變數。
> 標注：〔實測〕＝從 mount.jp 樣式表（common.css、projects.css）或 computedStyle 直接讀到的數值；
> 〔神似〕＝沒有實際觀察到、依該站「克制、只變淡、只位移」的語彙重現的等效做法。
> 本次沒有錄影逐幀比對，JS 驅動的時序（箭頭迴圈的切換時機、頁首進場、影片輪播間隔）一律屬〔神似〕；
> 站上未發現 WebGL。首頁頁首帶有 `_anim _prepared _standby` 狀態類別，確認存在進場動畫，但內容未觀察。

## 效果一覽

| 效果 | 一句話 | 適合場景 |
|------|--------|---------|
| hover 變淡 | 連結、標題、導覽 hover 時不透明度降到 50%〔實測規則，時長神似〕 | 所有連結與卡片標題 |
| 方形箭頭滑出再滑回 | 箭頭右滑出框，再從左側滑回原位〔實測 CSS 數值，觸發時序神似〕 | 導覽卡、作品磚、「一覽」連結 |
| 點線選單鈕變淡 | 圓點列 hover 時降到 50%〔實測〕 | 頁首選單鈕 |
| hover 換底 | 方形鈕 hover 底色換成 `#f7f7f7`〔實測規則〕 | 箭頭鈕、篩選鈕 |
| 浮動卡高度展開 | 浮動諮詢卡以高度過渡展開收合〔實測 transition 宣告，行為神似〕 | 右側固定 CTA |
| 捲動顯現 | 區塊進視窗時淡入上移一點點〔神似〕 | 各章節、作品磚 |
| 影片海報輪播 | 首屏影片區定時交叉淡化換下一張〔神似〕 | 作品首屏 |

## 1. hover 變淡

實測規則：JS 在元素加上 `_hover` 類別後，連結為 `opacity:.5`，文字色為 `rgb(from currentColor r g b / .5)`，
作品磚標題為 `opacity:.5`。基礎狀態的 transition 為預設（無時長），以下時長 .15s 為〔神似〕。

```css
a { transition: opacity .15s; }
a:hover { opacity: .5; }
.mc-tile:hover h3 { opacity: .5; }       /* 作品磚只淡標題，圖不動 */
@media (hover: none) { a:hover { opacity: 1; } }
```

## 2. 方形箭頭滑出再滑回

實測 CSS：框 `overflow:hidden`；`_move` 狀態 SVG 位移 `translate3d(70%,0,0)`，
過渡 `.15s cubic-bezier(.1, 0, 1, .5)`；外連結（`target=_blank`）位移 100%；
`_loop` 狀態瞬間跳到 `-60%`（無過渡）；`_loopend` 以 `.75s cubic-bezier(0, .5, .5, 1)` 回到 `-1%`。
三個狀態的切換由 JS 驅動，下方 JS 的切換時機為〔神似〕。

```css
.mc-arrow { overflow: hidden; }
.mc-arrow svg { transition: none; }
.mc-arrow._move svg { transition: transform .15s cubic-bezier(.1, 0, 1, .5); transform: translate3d(70%, 0, 0); }
.mc-arrow._loop svg { transition: none; transform: translate3d(-60%, 0, 0); }
.mc-arrow._loopend svg { transition: transform .75s cubic-bezier(0, .5, .5, 1); transform: translate3d(-1%, 0, 0); }
@media (prefers-reduced-motion: reduce) { .mc-arrow svg { transition: none !important; transform: none !important; } }
```
```js
document.querySelectorAll('a:has(.mc-arrow)').forEach(a => {
  const box = a.querySelector('.mc-arrow'); let busy = false;
  a.addEventListener('mouseenter', () => {
    if (busy) return; busy = true;
    box.classList.add('_move');
    setTimeout(() => {                       // 箭頭滑出後，瞬間移到左側
      box.classList.remove('_move'); box.classList.add('_loop');
      requestAnimationFrame(() => requestAnimationFrame(() => {
        box.classList.remove('_loop'); box.classList.add('_loopend');   // 再滑回
        setTimeout(() => { box.classList.remove('_loopend'); busy = false; }, 750);
      }));
    }, 150);
  });
});
```

## 3. 點線選單鈕變淡

實測：`::before` 的圓點色在 `_hover` 時由 `#000` 改為 50% 透明。起手式的 `.mc-menu:hover::before{opacity:.5}` 即等效。

```css
.mc-menu::before { transition: opacity .15s; }       /* 時長〔神似〕 */
.mc-menu:hover::before { opacity: .5; }
```

## 4. hover 換底

```css
.mc-arrow { transition: background-color .15s; }     /* 時長〔神似〕 */
a:hover > .mc-arrow { background: var(--mc-hover-bg, #f7f7f7); }   /* 底色〔實測〕 */
```

## 5. 浮動卡高度展開

實測：`.contextmenuContent` 宣告 `transition: height .3s ease-in-out`，並有 `contextmenuShown`／`contextmenuHidden` 兩組 keyframes
（只確認名稱，內容未讀）。以下是等效重現，展開條件〔神似〕。

```css
.mc-float { overflow: hidden; height: 78px; transition: height .3s ease-in-out; }
.mc-float.open { height: 156px; }
```
```js
document.querySelector('.mc-float')?.addEventListener('click', e => e.currentTarget.classList.toggle('open'));
```

## 6. 捲動顯現〔神似〕

```css
.mc-reveal { opacity: 0; translate: 0 calc(20 * var(--u, 1px)); }
.mc-reveal.in { opacity: 1; translate: 0 0; transition: opacity .6s ease-out, translate .8s cubic-bezier(0, .5, 0, 1); }
@media (prefers-reduced-motion: reduce) { .mc-reveal { opacity: 1; translate: none; } }
```
```js
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .15 });
document.querySelectorAll('.mc-reveal').forEach(el => io.observe(el));
```

過渡曲線 `cubic-bezier(0, .5, 0, 1)` 取自樣式表中的 `transform .4s` 宣告〔實測曲線，用途神似〕。

## 7. 影片海報輪播〔神似〕

首屏兩次載入分別看到不同專案影片（AYANA、KUBOTA FUTURE CUBE），輪播存在；間隔與轉場未觀察。

```css
.mc-hero { position: relative; aspect-ratio: 1218 / 685; background: #212121; overflow: hidden; border-radius: 0; }
.mc-hero > * { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transition: opacity 1s ease; }
.mc-hero > .on { opacity: 1; }
```
```js
const slides = [...document.querySelectorAll('.mc-hero > *')]; let i = 0;
if (slides.length > 1 && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  slides[0].classList.add('on');
  setInterval(() => { slides[i].classList.remove('on'); i = (i + 1) % slides.length; slides[i].classList.add('on'); }, 6000);
} else if (slides[0]) slides[0].classList.add('on');
```
