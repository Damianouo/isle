# motions/toyota-film｜豐田影視委員會 動態效果庫

> 可與任何配色風格混搭。全部零依賴原生 CSS/JS，顏色用 CSS 變數（預設值對應該站青 `#64f3f4`、黑 `#000`）。
> 標注：〔實測〕＝讀到原站 computedStyle 的 transition 宣告、class 結構或實際截圖觀察；〔神似〕＝依該站語彙重現的等效做法。
> **本次未錄影逐幀比對**：時間曲線與持續時間為實測的 transition 宣告；各 `js-*` 觸發時機、視差幅度屬〔神似〕。
> 站上無 WebGL，動態皆為 CSS clip-path、transform 與 JS 視差。首頁開場的取景框＋青色大三角形為截圖實見。

## 效果一覽

| 效果 | 一句話 | 適合場景 |
|------|--------|---------|
| 字幕條展開 | 黑底白字塊由左向右用 clip-path 展開〔實測宣告〕 | 首屏標語、活動標題 |
| 青線延伸 | 1px 青線從 31px 拉長到整寬〔實測宣告〕 | 列表項目、導覽、新聞列 |
| 遮片填色鈕 | 黑色遮片由左展開蓋過青底〔實測偽元素〕 | 送出鈕、整列大按鈕 |
| 照片裁切顯影 | 照片由 clip-path 慢慢露出〔實測宣告〕 | 首屏拼貼照片 |
| 視差浮動 | 照片依 data-speed 比捲動慢或快〔結構實測，幅度神似〕 | 拼貼圖、重疊圖 |
| 頁首滑出滑入 | 向下捲收起、向上捲回來〔實測宣告，觸發神似〕 | 固定頁首 |
| 觀景窗開場 | 角框與十字先出現，再被內容取代〔截圖實見，細節神似〕 | 首頁載入 |

## 1. 字幕條展開（kvCatch／kvLead）

實測宣告：`.kvCatch { clip-path: inset(0 100% 0 0); transition: clip-path .5s cubic-bezier(.86,0,.07,1) }`，
`.kvLead` 相同但 `transition-delay: .2s`。每一行是獨立元素，一行一行錯開。

```css
.tf-sub { display: block; width: fit-content; background: var(--tf-black, #000); color: var(--tf-white, #fff);
  padding: 3px 4px; margin: 0 0 6px; clip-path: inset(0 100% 0 0);
  transition: clip-path .5s cubic-bezier(.86, 0, .07, 1); transition-delay: calc(var(--i, 0) * .12s); }
.tf-sub.in { clip-path: inset(0 0 0 0); }
@media (prefers-reduced-motion: reduce) { .tf-sub { clip-path: none; transition: none; } }
```
```js
document.querySelectorAll('.tf-sub').forEach((el, i) => el.style.setProperty('--i', i));
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .3 });
document.querySelectorAll('.tf-sub').forEach(el => io.observe(el));
```

## 2. 青線延伸（linkItem）

實測：`::after` 為 `position:absolute`、高 1px、寬 31px、青色，`transition: transform .7s, inline-size .7s`。
hover 終態未錄，下方 hover 拉長為〔神似〕。

```css
.tf-line { position: relative; display: block; padding: 28px 0; color: inherit; text-decoration: none; }
.tf-line::after { content: ""; position: absolute; left: 0; bottom: -1px; width: 31px; height: 1px;
  background: var(--tf-cyan, #64f3f4); transition: width .7s cubic-bezier(.165, .84, .44, 1); }
.tf-line:hover::after { width: 100%; }
```

## 3. 遮片填色鈕

實測：`.submit` 青底，`::before` 為黑色、寬 0、高滿、`transition: .3s`。展開終態〔神似〕。

```css
.tf-fill { position: relative; overflow: hidden; isolation: isolate; border: 0; padding: 28px 0; width: 100%;
  background: var(--tf-cyan, #64f3f4); color: var(--tf-black, #000); font-weight: 700; cursor: pointer;
  transition: color .3s cubic-bezier(.165, .84, .44, 1); }
.tf-fill::before { content: ""; position: absolute; inset: 0 auto 0 0; width: 0; z-index: -1;
  background: var(--tf-black, #000); transition: width .3s cubic-bezier(.165, .84, .44, 1); }
.tf-fill:hover { color: var(--tf-white, #fff); } .tf-fill:hover::before { width: 100%; }
```

## 4. 照片裁切顯影

實測宣告：`.kvImg-01 { transition: clip-path 2.6s cubic-bezier(.05,.71,.12,.99); overflow:hidden }`，
曲線是「極快起跑、長尾收斂」。起始裁切方向〔神似〕，下面用由上往下。

```css
.tf-reveal { clip-path: inset(0 0 100% 0); transition: clip-path 2.6s cubic-bezier(.05, .71, .12, .99); }
.tf-reveal.in { clip-path: inset(0 0 0 0); }
@media (prefers-reduced-motion: reduce) { .tf-reveal { clip-path: none; transition: none; } }
```
觸發沿用第 1 節的 IntersectionObserver，把 `.tf-sub` 換成 `.tf-reveal`。

## 5. 視差浮動（js-floatImg）〔結構實測，幅度神似〕

原站 HTML：`class="js-floatImg" data-speed="0.1"`（主圖）與 `0.2`（疊圖）。以下用 data-speed 乘以捲動量做 translateY，
正負方向與緩動為推測。

```js
const floats = [...document.querySelectorAll('[data-speed]')];
let ticking = false;
function update() {
  const vh = innerHeight;
  floats.forEach(el => {
    const r = el.parentElement.getBoundingClientRect();
    const d = (r.top + r.height / 2 - vh / 2) * parseFloat(el.dataset.speed);
    el.style.transform = `translate3d(0, ${d.toFixed(1)}px, 0)`;
  });
  ticking = false;
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
update();
```
```css
@media (prefers-reduced-motion: reduce) { [data-speed] { transform: none !important; } }
```

## 6. 頁首滑出滑入

實測：`.header { position: fixed; transition: transform .5s, opacity .5s }`，截圖時頁首位於 `translateY(-84px)`（收起）。
何時收起（向下捲）與何時回來（向上捲）為〔神似〕。

```css
.tf-head { position: fixed; inset: 0 0 auto 0; height: 84px; background: rgb(243 245 245 / .9);
  transition: transform .5s, opacity .5s; }
.tf-head.hide { transform: translateY(-100%); opacity: 0; }
```
```js
let last = scrollY;
addEventListener('scroll', () => {
  const y = scrollY, head = document.querySelector('.tf-head');
  head.classList.toggle('hide', y > last && y > 120); last = y;
}, { passive: true });
```

## 7. 觀景窗開場〔截圖實見，時序神似〕

實見：開場畫面是淺灰底、四角 L 型黑線、中心紅十字、右上「● REC」，一個大型青色斜三角形佔據畫面，
約 10 秒內被首屏內容取代（headless 截圖在 25 秒虛擬時間下仍停在開場，改用真實時間 12 秒等待才看到首屏）。
以下為等效重現：

```css
.tf-finder { position: fixed; inset: 0; z-index: 50; background: var(--tf-bg, #f3f5f5);
  display: grid; place-items: center; transition: opacity .6s .8s, visibility 0s 1.4s; }
.tf-finder.done { opacity: 0; visibility: hidden; }
.tf-finder::before { content: "+"; font: 300 56px/1 sans-serif; color: #d00; }
.tf-finder .rec { position: absolute; top: 24px; right: 24px; font: 600 14px/1 var(--tf-en, sans-serif); }
.tf-finder .rec::before { content: ""; display: inline-block; width: 6px; height: 6px; margin-right: 6px;
  border-radius: 50%; background: #d00; animation: tf-blink 1s steps(2) infinite; }
@keyframes tf-blink { 50% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .tf-finder { display: none; } }
```
```js
addEventListener('load', () => setTimeout(() => document.querySelector('.tf-finder')?.classList.add('done'), 1200));
```
