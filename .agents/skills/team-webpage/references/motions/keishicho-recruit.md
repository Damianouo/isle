# motions/keishicho-recruit｜警視庁採用サイト風 動態效果庫

> 可與任何配色風格混搭。全部零依賴原生 CSS/JS，顏色用 CSS 變數。
> 標注：〔實測〕＝從原站樣式表讀到的 @keyframes 與動畫宣告（名稱、時長、延遲、緩動皆為原值）；
> 〔神似〕＝沒有實際觀察到、依該站語彙重現的等效做法。
> 本次只讀樣式表規則與 computedStyle，沒有錄影逐格比對，也沒有讀頁面腳本；
> 「何時加上 is-show 類別」的觸發機制屬〔神似〕（原站有 `.trigger.is-show` 規則，但未驗證其 JS）。
> 站上無 WebGL，也沒有捲動綁定的視差，動態克制，以進場淡入為主。

## 效果一覽

| 效果 | 一句話 | 適合場景 |
|------|--------|---------|
| 首屏照片錯位滑入 | 兩張照片帶模糊從左右滑進定位〔實測〕 | 首屏主視覺 |
| 色塊模糊淡入 | 粉彩色塊從 blur(30px) 清晰化〔實測〕 | 首屏背景裝飾 |
| 標語延遲浮現 | 最後才出現的標語，縮放加去模糊〔實測〕 | 首屏標語 |
| 章節上浮淡入 | 區段進視窗時由下 20px 淡入〔實測關鍵影格，觸發為神似〕 | 每個資訊區段 |
| 膠囊按鈕反白 | hover 時底色轉白、字色換主色〔實測〕 | 所有 CTA |
| 連結降透明 | 全站連結 hover 透明度 0.7〔實測〕 | 文字連結與卡片 |
| 頁籤切換 | 點選後底色換主色，面板切換〔實測轉場時長，面板動畫為神似〕 | 關鍵字入口 |
| 進場側滑選單 | 選單由左側滑入〔實測關鍵影格，用法為神似〕 | 漢堡展開選單 |

## 1. 首屏照片錯位滑入〔實測〕

左照 0.8s、`ease-out`、延遲 1.2s，由左 4vw 帶 blur(10px) 滑入；右照延遲 1.55s，方向相反。
手機版原站改為 15% 與 50% 位移，這裡只收桌面版數值。

```css
.ks-photo { opacity: 0; }
.ks-photo.a { animation: ks-slide-l .8s ease-out 1.2s both; }
.ks-photo.b { animation: ks-slide-r .8s ease-out 1.55s both; }
@keyframes ks-slide-l { from { opacity: 0; filter: blur(10px); transform: translateX(-4vw); }
                        to   { opacity: 1; filter: blur(0);    transform: none; } }
@keyframes ks-slide-r { from { opacity: 0; filter: blur(10px); transform: translateX(4vw); }
                        to   { opacity: 1; filter: blur(0);    transform: none; } }
@media (prefers-reduced-motion: reduce) { .ks-photo { animation: none; opacity: 1; } }
```

## 2. 色塊模糊淡入〔實測〕

兩塊粉彩色塊先出現（延遲 0.3s 與 0.6s、時長 0.9s、`ease`），由 blur(30px) 與 4vw 位移清晰化，形成「光暈聚焦」的開場。

```css
.ks-deco.a { animation: ks-deco-l .9s ease .3s both; }
.ks-deco.b { animation: ks-deco-r .9s ease .6s both; }
@keyframes ks-deco-l { 0% { filter: blur(30px); opacity: 0; transform: translateX(-4vw); } 10% { opacity: 0; }
                       100% { filter: blur(0); opacity: 1; transform: none; } }
@keyframes ks-deco-r { 0% { filter: blur(30px); opacity: 0; transform: translateX(4vw); } 10% { opacity: 0; }
                       100% { filter: blur(0); opacity: 1; transform: none; } }
```

## 3. 標語延遲浮現〔實測〕

整個開場節奏是「色塊 0.3s，照片 1.2s，標語 2.3s」，標語最後才現身：1.4s、`ease`，
由 `scale(.95)` 加 blur(3px) 到正常。

```css
.ks-mv h1 { animation: ks-title 1.4s ease 2.3s both; }
@keyframes ks-title { from { opacity: 0; transform: scale(.95); filter: blur(3px); }
                      to   { opacity: 1; transform: scale(1);   filter: blur(0); } }
```

## 4. 章節上浮淡入

關鍵影格為〔實測〕（`section_fade_in`：由 `translateY(20px)` 透明到定位，0.8s、`ease-in-out`）；
以 IntersectionObserver 加類別是〔神似〕，原站規則寫在 `.trigger.is-show`，觸發腳本未驗證。

```css
.ks-trigger { opacity: 0; }
.ks-trigger.is-show { animation: ks-fade-up .8s ease-in-out both; }
@keyframes ks-fade-up { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .ks-trigger { opacity: 1; } .ks-trigger.is-show { animation: none; } }
```
```js
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('is-show'); io.unobserve(e.target); }
}), { threshold: .15 });
document.querySelectorAll('.ks-trigger').forEach(el => io.observe(el));
```

## 5. 膠囊按鈕反白與連結降透明〔實測〕

`a.link_btn` 的 `transition: .4s`，hover 時 `background: #fff`（框與字沿用 currentColor，
實心版的字色在白底上會與底同色，原站實心版另有處理，這裡改為字轉主色）。
全站 `a:hover` 為 `opacity: .7`、`.2s ease-in-out`。起手式已含，不再重複貼。

## 6. 頁籤切換

選中換色的轉場為 `0.3s`〔實測，`ul.tab-list li { transition: .3s }`〕；
面板只是 `display:none` 與 `block` 切換，原站未見動畫。想加入淡入屬〔神似〕：

```css
.ks-tab-panel { display: none; } .ks-tab-panel.on { display: block; animation: ks-fade .3s ease both; }
@keyframes ks-fade { from { opacity: 0; } to { opacity: 1; } }
```
```js
document.querySelectorAll('.ks-tabs button').forEach((b, i) => b.addEventListener('click', () => {
  document.querySelectorAll('.ks-tabs li').forEach((li, j) => li.classList.toggle('on', i === j));
  document.querySelectorAll('.ks-tab-panel').forEach((p, j) => p.classList.toggle('on', i === j));
}));
```

## 7. 進場側滑選單

原站有 `pulldown`（由 `translateX(-100%)` 透明滑入）與 `pullup`（反向）兩組影格〔實測〕，
推測用於漢堡選單展開收合，實際套用元素未驗證〔神似〕。

```css
.ks-menu.open { animation: ks-pull .4s ease both; }
@keyframes ks-pull { from { opacity: 0; transform: translateX(-100%); } to { opacity: 1; transform: none; } }
```
