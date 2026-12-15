# motions/giftee-careers｜Giftee 採用網站 動態效果庫

> 可與任何配色風格混搭。全部零依賴原生 CSS/JS，顏色用 CSS 變數。
> 標注：〔實測〕＝從原站 CSS 原始碼或 computedStyle 直接讀到的數值；〔神似〕＝沒有實際觀察到，依該站氣質重現的等效做法。
> 本次沒有錄影比對動態，所以「過場時間、延遲、緩動」是讀 CSS 原始碼得到的實測值，「看起來的感覺」與 WebGL 背景一律是〔神似〕或〔推測〕。
> 原站時間單位以 `--duration-base: 1s` 為基準，下列秒數皆已乘開。

## 效果一覽

| 效果 | 一句話 | 適合場景 |
|------|--------|---------|
| 逐字模糊浮現 | 直排標語每字由上方落下並從模糊變清晰，間隔 90ms〔實測〕 | 首屏標語、章節大標 |
| 重點字變色 | 兩個字由暖褐慢慢染成珊瑚橘〔實測時間，噪點板演算法為實測、移植為神似〕 | 標語裡的關鍵詞 |
| 段落模糊浮現 | 引導句與說明段依序從模糊淡入〔實測〕 | 標語下方的說明文 |
| 光暈按鈕 | hover 時底色縮小淡出、珊瑚光暈從按鈕中心長出〔實測〕 | 所有 CTA |
| 淡入下劃線 | hover 時 1px 底線從透明染成暖褐〔實測〕 | 文字連結、卡片標題 |
| sticky 標語舞台 | 標語釘在視窗，內文從下方捲入〔實測結構〕 | 首屏 |
| 停止動態開關 | 一鍵關閉全部動畫〔結構實測，連動為神似〕 | 無障礙 |
| 柔光跟隨滑鼠 | 橘粉大圓跟著游標慢慢飄〔神似〕 | 背景氛圍 |
| 圖片視差 | 圖片在框內隨捲動微移〔類別名實測，行為神似〕 | 照片區塊 |

## 1. 逐字模糊浮現〔實測〕

原站結構：`.text`（flex、`row-reverse`）裡有多個 `.line`，每行再有逐字 `<span data-index>`。
初始 `opacity:0; filter:blur(10px); transform:translateY(-20px)`；容器加上 `.is-loaded` 後，
透明度與模糊 2.6s、位移 2.6s，字與字延遲間隔 90ms（第 0 字 0s，第 12 字 1.08s）。
下面是繁中版（每行用 `writing-mode: vertical-rl`，標點才會取直排字形）。

```css
.reveal-v { display: flex; flex-direction: row-reverse; }
.reveal-v .line { writing-mode: vertical-rl; white-space: nowrap; padding: 0 5px; }
.reveal-v .line > span { display: inline-block; opacity: 0; filter: blur(10px); transform: translateY(-20px); }
.reveal-v.is-loaded .line > span {
  opacity: 1; filter: none; transform: none;
  transition: opacity 2.6s cubic-bezier(.19, 1, .22, 1), filter 2.6s cubic-bezier(.19, 1, .22, 1),
              transform 2.6s cubic-bezier(.075, .82, .165, 1);
  transition-delay: calc(var(--i) * 90ms);
}
@media (prefers-reduced-motion: reduce) {
  .reveal-v .line > span { opacity: 1; filter: none; transform: none; transition: none; }
}
```
```js
// 自動編號 --i（跨行連續），再於下一影格加 .is-loaded
document.querySelectorAll('.reveal-v').forEach(box => {
  let i = 0;
  box.querySelectorAll('.line > span').forEach(s => s.style.setProperty('--i', i++));
  requestAnimationFrame(() => requestAnimationFrame(() => box.classList.add('is-loaded')));
});
```
```html
<h2 class="reveal-v" aria-label="把禮物送得更遠，探索沒有盡頭。">
  <span class="line" aria-hidden="true"><span>把</span><span>禮</span><span>物</span><span>送</span><span>得</span><span>更</span><span>遠</span><span>，</span></span>
  <span class="line" aria-hidden="true"><span>探</span><span>索</span><span>沒</span><span>有</span><span>盡</span><span>頭</span><span>。</span></span>
</h2>
```

> 兩行合起來要讓第二行「往下錯位」時，給最後一行 `padding-top: 3em`（原站實測值），用實體方向，不要用 `padding-block-start`。

## 2. 重點字變色〔實測時間，移植為神似〕

原站「探求」兩字（index 7、8）在載入 1.6s 後，用 `animation: fadeoutTextColor 2.6s cubic-bezier(.19,1,.22,1) forwards`
從暖褐轉成珊瑚橘 `#e76746`；同時疊一塊 100×200 的 canvas 噪點板（由 `#341103` 跑到 `#e76746`，1800ms，
fBm 噪點加遮罩 SVG），透明度 0.3s 淡入、延遲 1.6s。下面只做「文字變色」那一半，噪點板略去。

```css
.reveal-v .hl { animation: gf-hl 2.6s cubic-bezier(.19, 1, .22, 1) 1.6s forwards; }
@keyframes gf-hl { to { color: var(--gf-coral, #e76746); } }
```

## 3. 段落模糊浮現〔實測〕

標語下方的引導句（lead）與說明段，進場從 `opacity:0; filter:blur(...)` 到清晰，時間 2.6s、`cubic-bezier(.19,1,.22,1)`；
延遲依序：lead 0.7s、說明第 1 段 1s、第 2 段 1.15s、第 3 段 1.3s。blur 起始半徑原始碼讀不到（推測 10px，與逐字一致）。

```css
.blur-in { opacity: 0; filter: blur(10px); }
.is-loaded .blur-in { opacity: 1; filter: none;
  transition: opacity 2.6s cubic-bezier(.19, 1, .22, 1) var(--d, 0s), filter 2.6s cubic-bezier(.19, 1, .22, 1) var(--d, 0s); }
```
```html
<p class="blur-in" style="--d:.7s">引導句</p>
<p class="blur-in" style="--d:1s">說明段一</p>
<p class="blur-in" style="--d:1.15s">說明段二</p>
```

## 4. 光暈按鈕〔實測〕

原站用三層：本體 `::before`（暖褐底）、`.hover span`（133px 圓，`blur(20px)`）、圓內 `::before`（珊瑚柔色）。
下面用單一元素的 `::before` 與 `::after` 重現同一個效果，數值照原站：底色 0.7s 縮到 .9 並淡出，光暈 0.6s 長到 1，文字 0.4s 變色。

```css
.glow-btn { position: relative; isolation: isolate; overflow: hidden; display: inline-flex; align-items: center;
  height: 40px; padding: 0 20px; border-radius: 10px; color: #fff; text-decoration: none;
  transition: color .4s cubic-bezier(.075, .82, .165, 1); }
.glow-btn::before { content: ""; position: absolute; inset: 0; z-index: -2; border-radius: inherit;
  background: var(--gf-ink, #341103); transition: opacity .7s cubic-bezier(.19, 1, .22, 1), transform .7s cubic-bezier(.19, 1, .22, 1); }
.glow-btn::after { content: ""; position: absolute; left: 50%; top: 50%; width: 140%; aspect-ratio: 1; z-index: -1;
  border-radius: 50%; background: var(--gf-coral-soft, #f08b71); opacity: 0; filter: blur(20px);
  transform: translate(-50%, -50%) scale(.3);
  transition: transform .6s cubic-bezier(.19, 1, .22, 1), opacity .6s cubic-bezier(.19, 1, .22, 1), filter .6s cubic-bezier(.19, 1, .22, 1); }
.glow-btn:hover { color: var(--gf-ink, #341103); transition-delay: .1s; }
.glow-btn:hover::before { opacity: 0; transform: scale(.9); }
.glow-btn:hover::after { opacity: 1; filter: blur(0); transform: translate(-50%, -50%) scale(1); }
```

## 5. 淡入下劃線〔實測〕

```css
.fade-underline { text-decoration: underline 1px transparent; text-underline-offset: 3px;
  transition: text-decoration-color .6s cubic-bezier(.19, 1, .22, 1); }
.fade-underline:hover { text-decoration-color: var(--gf-ink, #341103); transition-duration: .2s; }
```

## 6. sticky 標語舞台〔實測結構〕

原站 `.tagline` 高 1134px（視窗高 + 約 367px 的捲動距離），內層 `.tagline__sticky` 為 `position: sticky; top: 0; height: 100vh`，
所以直排標語釘住，後面的內文往上疊過來。

```css
.stage { position: relative; height: calc(100vh + 40vh); }
.stage__sticky { position: sticky; top: 0; height: 100vh; }
```

## 7. 停止動態開關〔結構實測，連動為神似〕

原站有 `html.-reduced-motion` 類別，CSS 讓逐字動畫直接顯示最終狀態；按鈕連動方式沒有點擊驗證，以下為推測做法。

```js
const root = document.documentElement;
const saved = (() => { try { return localStorage.getItem('gf-motion') } catch { return null } })();
const off = saved ? saved === 'off' : matchMedia('(prefers-reduced-motion: reduce)').matches;
root.classList.toggle('-reduced-motion', off);
document.querySelector('.motion-toggle')?.addEventListener('click', e => {
  const next = !root.classList.contains('-reduced-motion');
  root.classList.toggle('-reduced-motion', next);
  e.currentTarget.setAttribute('aria-pressed', String(next));
  try { localStorage.setItem('gf-motion', next ? 'off' : 'on') } catch {}
});
```
```css
.-reduced-motion *, .-reduced-motion *::before, .-reduced-motion *::after {
  animation: none !important; transition: none !important; }
.-reduced-motion .reveal-v .line > span, .-reduced-motion .blur-in { opacity: 1; filter: none; transform: none; }
```

## 8. 柔光跟隨滑鼠〔神似〕

原站背景是 three.js 的 WebGL（讀到 `mouseInfluence`、`rotationSpeed`、`u_scrollOffset` 等 uniform，確實有滑鼠與捲動影響），
實際位移幅度未量測。以下用純 CSS 變數加 `requestAnimationFrame` 做等效的緩動跟隨。

```css
.glow-bg { position: fixed; inset: 0; z-index: -1; pointer-events: none; overflow: hidden; }
.glow-bg::before { content: ""; position: absolute; width: 80vmin; aspect-ratio: 1; border-radius: 50%;
  left: calc(50% + var(--mx, 0) * 40px); top: calc(55% + var(--my, 0) * 40px);
  transform: translate(-50%, -50%); background: var(--gf-peach, #ffd9b3); filter: blur(60px); opacity: .9; }
```
```js
let tx = 0, ty = 0, x = 0, y = 0;
addEventListener('pointermove', e => { tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; });
(function loop() {
  x += (tx - x) * .04; y += (ty - y) * .04;   // damping 約 .04，為推測值
  document.documentElement.style.setProperty('--mx', x.toFixed(3));
  document.documentElement.style.setProperty('--my', y.toFixed(3));
  requestAnimationFrame(loop);
})();
```

## 9. 圖片視差〔類別名實測，行為神似〕

原站圖片容器有 `js-ParallaxImage`，捲動時圖片在框內微幅位移（幅度未量測）。

```css
.parallax { overflow: hidden; border-radius: 10px; }
.parallax > img { display: block; width: 100%; height: 120%; object-fit: cover; transform: translateY(var(--py, 0)); will-change: transform; }
```
```js
const ps = [...document.querySelectorAll('.parallax')];
addEventListener('scroll', () => ps.forEach(el => {
  const r = el.getBoundingClientRect(), p = (r.top + r.height / 2) / innerHeight - .5; // -.5 ~ .5
  el.style.setProperty('--py', (p * -8).toFixed(2) + '%');
}), { passive: true });
```
