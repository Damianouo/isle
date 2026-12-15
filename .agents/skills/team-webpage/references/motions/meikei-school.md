# motions/meikei-school｜茗溪學園動態效果庫

> 可與任何配色風格混搭。全部零依賴原生 CSS/JS，顏色用 CSS 變數（預設值為本風格色票，換風格時改變數即可）。
> 標注：〔實測〕＝原站實際量到的結構、起始狀態或數值；〔神似〕＝沒有直接觀察到完整過程，依實測到的起訖狀態重現的等效做法。
> 原站動態由 JS 補間驅動（頁面有 canvas 世界地圖、webm 背景影片、Swiper 輪播），本次沒有錄影逐格比對，
> 因此「過程曲線與時長」凡未直接量到者一律標〔神似〕。已量到的只有：按鈕 hover 的圓形與箭頭終點、
> 樣式表中的 transition 宣告（`opacity .333s`、`color .25s`，緩動 `cubic-bezier(.3,.015,.12,1)`）、
> 以及各元素的初始 transform 與 clip-path 值。

## 效果一覽

| 效果 | 一句話 | 適合場景 |
|------|--------|---------|
| 圓形撐滿按鈕 | hover 時淺藍圓從游標處長大蓋滿按鈕，箭頭換色滑位〔實測終點，過程神似〕 | 所有主要 CTA |
| 箭頭滑移 | 圓點內兩份箭頭，一份滑出一份從左滑入〔實測位移量〕 | 連結、按鈕尾端 |
| 逐字淡入直書標語 | 直書標語每個字帶位移、縮放、透明度依序出現〔實測起始狀態，節奏神似〕 | 首屏標語 |
| 標題遮罩上滑 | 標題以 clip-path 由下往上揭開〔實測初始 clip-path，過程神似〕 | H2、章節標題 |
| 卡片 inset 揭開 | 卡片與圖片以 `clip-path: inset(+圓角)` 由內縮狀態展開〔實測初始值，過程神似〕 | 特色卡片、圖片 |
| 黏頭首屏 | 首屏 sticky，外層加高度讓捲動驅動內容換場〔實測結構〕 | 首屏轉場 |
| 主題色圓點畫布 | canvas 點陣世界地圖背景〔實測存在，繪製方式神似〕 | 國際教育、地圖背景 |
| hashtag 橫向跑馬燈 | 一排標籤持續向左平移〔觀察到橫向截斷與重複排列，速度神似〕 | 媒體區標籤列 |

## 1. 圓形撐滿按鈕

原站結構〔實測〕：按鈕 `overflow:hidden`，內有兩個絕對定位圓形 span，`.circle02` 是面（海軍藍，214px 圓），
`.circle01` 是 hover 圓（天空藍），初始 `translate(-50%,-50%) scale(0)`。
CDP 模擬滑鼠進入後 150ms 時 `scale(0.757)`，1.35 秒時已為 `scale(1)`（覆蓋整顆）；
箭頭圓內箭頭色由海軍藍變天空藍。

```css
.mk-btn { position: relative; overflow: hidden; isolation: isolate; display: inline-flex; align-items: center; gap: 2.4rem;
  padding: 0 2.4rem; height: 5.4rem; border-radius: .6rem; background: var(--mk-navy, #00175c); color: #fff; text-decoration: none; font-weight: 700; }
.mk-btn::before { content: ""; position: absolute; z-index: -1; left: var(--x, 0); top: var(--y, 50%);
  width: 120%; aspect-ratio: 1; border-radius: 50%; background: var(--mk-sky, #6194d3);
  transform: translate(-50%, -50%) scale(0); transition: transform .6s cubic-bezier(.3, .015, .12, 1); }
.mk-btn:hover::before { transform: translate(-50%, -50%) scale(1.6); }
```
```js
// 讓圓從游標進入處長出來（原站圓的起點即游標位置，神似）
document.querySelectorAll('.mk-btn').forEach(b => b.addEventListener('pointerenter', e => {
  const r = b.getBoundingClientRect();
  b.style.setProperty('--x', (e.clientX - r.left) + 'px');
  b.style.setProperty('--y', (e.clientY - r.top) + 'px');
}));
```

## 2. 箭頭滑移

原站：圓點內放兩份相同 svg 箭頭；靜止時第一份在原位、第二份在左側 18.7px 外；hover 時第一份滑到右側（實測 15.6 到 20.6px），
第二份滑入原位（實測 -5.0px 收斂到 0）。

```css
.mk-arrow { position: relative; display: grid; place-items: center; width: 1.9rem; height: 1.9rem; overflow: hidden;
  border-radius: 50%; background: #fff; color: var(--mk-navy, #00175c); transition: color .25s cubic-bezier(.3, .015, .12, 1); }
.mk-arrow i { grid-area: 1 / 1; font-style: normal; font-size: 1.1rem; transition: transform .45s cubic-bezier(.3, .015, .12, 1); }
.mk-arrow i + i { transform: translateX(-1.9rem); }
.mk-btn:hover .mk-arrow { color: var(--mk-sky, #6194d3); }
.mk-btn:hover .mk-arrow i:first-child { transform: translateX(1.9rem); }
.mk-btn:hover .mk-arrow i + i { transform: none; }
/* 結構：<span class="mk-arrow"><i>→</i><i>→</i></span> */
```

## 3. 逐字淡入直書標語

原站：標語 `writing-mode: vertical-rl`，每個字獨立 span；DOM 實測到載入中途某字的狀態是
`translate3d(0.57px, 0.87px, 0) scale(.937)` 加 `opacity .79`，下一字 `scale(.886) opacity .62`，再下一字 `scale(.819) opacity .3`，
即越後面的字越小越淡，整體呈從上往下的波形展開。以下用 CSS 延遲重現〔過程神似〕。

```css
.mk-vcopy { writing-mode: vertical-rl; }
.mk-vcopy span { display: inline-block; opacity: 0; transform: translate3d(0, 1rem, 0) scale(.85);
  animation: mk-char .9s cubic-bezier(.3, .015, .12, 1) forwards; animation-delay: calc(var(--i) * 90ms + 400ms); }
@keyframes mk-char { to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .mk-vcopy span { animation: none; opacity: 1; transform: none; } }
```
```js
document.querySelectorAll('.mk-vcopy').forEach(p => {
  let i = 0;
  p.innerHTML = [...p.textContent].map(c => c === '\n' ? '<br>' : `<span style="--i:${i++}">${c}</span>`).join('');
});
```

## 4. 標題遮罩上滑

原站 H2 實測帶 `clip-path: inset(0 0 -33%)`（下方多留 33% 避免截掉字尾下降部），入場前會把內容壓出遮罩外，
捲入畫面後滑入〔進場過程神似〕。

```css
.mk-reveal { clip-path: inset(0 0 -33%); overflow: visible; }
.mk-reveal > span { display: inline-block; transform: translateY(110%); transition: transform .8s cubic-bezier(.3, .015, .12, 1); }
.mk-reveal.in > span { transform: none; }
/* 外層用 overflow:hidden 的父元素包住，或沿用 clip-path 讓位移超出時被裁掉 */
```
```js
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .3 });
document.querySelectorAll('.mk-reveal').forEach(el => io.observe(el));
```

## 5. 卡片 inset 揭開

原站特色卡片 `.feature-box` 初始 `clip-path: inset(1.5% round .6rem)`，卡片內圖片 `inset(2.5% round .6rem)`，
並帶 `data-toggle-class="once"`（進入視窗只觸發一次）。結束狀態應為 `inset(0 round .6rem)`〔終點與過程神似〕。

```css
.mk-clip { clip-path: inset(1.5% round .6rem); transition: clip-path .9s cubic-bezier(.3, .015, .12, 1); }
.mk-clip .ph { clip-path: inset(2.5% round .6rem); transition: clip-path 1.1s cubic-bezier(.3, .015, .12, 1); }
.mk-clip.in, .mk-clip.in .ph { clip-path: inset(0 round .6rem); }
```
（觸發的 IntersectionObserver 同上一節，`once` 行為即 `unobserve`。）

## 6. 黏頭首屏

原站結構〔實測〕：`.t-sticky-area` 高 1600px，內含兩個 400px 的 space 空白層與一個 `position:sticky` 的 800px `.t-hero`；
使用者往下捲的 1600px 距離內，首屏停在原地，內容（blob 照片放大成全螢幕影片、白底變深色）依捲動比例換場。
換場動畫本身未量到，以下只重現結構與捲動進度變數〔換場神似〕。

```css
.mk-sticky-area { height: 200vh; position: relative; }
.mk-sticky-area .stage { position: sticky; top: 0; height: 100vh; overflow: hidden; }
.mk-sticky-area .stage .bg { opacity: calc(var(--p, 0)); transform: scale(calc(1 + var(--p, 0) * .08)); }
```
```js
const area = document.querySelector('.mk-sticky-area');
addEventListener('scroll', () => {
  const r = area.getBoundingClientRect();
  const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
  area.style.setProperty('--p', p.toFixed(3));
}, { passive: true });
```

## 7. 點陣世界地圖畫布

原站〔實測〕：首屏有一個 1280×800 的 `<canvas>`（`.t-bg__world`）畫淺藍點陣世界地圖，開場畫面是日本列島點陣；
地圖本體的點位資料與動畫沒有解析。以下用程式化的隨機點陣示意，非真實地圖〔神似〕。

```js
const cv = document.querySelector('canvas.mk-dots'), ctx = cv.getContext('2d');
const css = getComputedStyle(document.documentElement);
function draw() {
  cv.width = cv.clientWidth; cv.height = cv.clientHeight; ctx.fillStyle = css.getPropertyValue('--mk-ice').trim() || '#b0d1f5';
  for (let y = 6; y < cv.height; y += 10) for (let x = 6; x < cv.width; x += 10) {
    const n = Math.sin(x * .013) + Math.cos(y * .017); // 以雜訊決定「陸地」，換成遮罩圖即可得真實地圖
    if (n > .3) { ctx.beginPath(); ctx.arc(x, y, 2, 0, 6.28); ctx.fill(); }
  }
}
draw(); addEventListener('resize', draw);
```

## 8. hashtag 橫向跑馬燈

原站媒體區：一排 `#思考力 #吹奏樂部…` 標籤，上下各一條 1px 淡線，左右被視窗裁切，標籤持續向左移動〔移動速度與是否循環為神似〕。

```css
.mk-marquee { overflow: hidden; border-block: 1px solid color-mix(in srgb, currentColor 40%, transparent); }
.mk-marquee > div { display: flex; gap: 2.4rem; width: max-content; padding: 1.2rem 0; animation: mk-slide 40s linear infinite; }
.mk-marquee a { color: var(--mk-ice, #b0d1f5); text-decoration: none; white-space: nowrap; }
@keyframes mk-slide { to { transform: translateX(-50%); } }
@media (prefers-reduced-motion: reduce) { .mk-marquee > div { animation: none; } }
/* 內容需複製一份接在後面，translateX(-50%) 才會無縫 */
```
