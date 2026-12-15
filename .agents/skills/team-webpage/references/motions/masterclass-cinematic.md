# motions/masterclass-cinematic｜MasterClass 電影感暗色動態效果庫

> 可與任何配色風格混搭。全部零依賴原生 CSS/JS，顏色用 CSS 變數。
> 標注：〔實測〕＝從原站 CSS 或 computedStyle 直接讀到的數值；〔神似〕＝依該站電影感語彙推測重現，未實際觀察。
> 本次實測到的只有：首屏海報牆的對向捲動關鍵影格（60s linear infinite）、按鈕 `background .25s, box-shadow .25s` 過場、
> 清單淡入 `opacity` 的關鍵影格，以及 `transform .3s cubic-bezier(.29,1.185,1,1)` 這條過場曲線（作用元素未確認）。
> 其餘皆為〔神似〕。未錄影比對，hover 後的實際色值未取得。

## 效果一覽

| 效果 | 一句話 | 適合場景 |
|------|--------|---------|
| 海報牆對向捲動 | 多欄直式海報奇偶欄反向無限緩移〔實測〕 | 首屏背景 |
| CTA 色塊過場 | 按鈕背景與陰影 0.25 秒變化〔實測時間，變色值神似〕 | 所有按鈕 |
| 結果淡入 | 篩選後清單 opacity 0 到 1〔實測關鍵影格〕 | 分類頁、搜尋結果 |
| 彈性位移曲線 | 輕微過衝的 transform 過場〔實測曲線，用途神似〕 | 卡片 hover、選單 |
| 片名字卡進場 | 窄體大標逐行上浮淡入〔神似〕 | Hero 標題 |
| 海報 hover 放大 | 海報放大並提亮〔神似〕 | 課程海報列 |

## 1. 海報牆對向捲動〔實測〕

原站：每欄 `animation: 60s linear 0s infinite`，奇數欄 `translateY(0 → -50%)`，偶數欄反向 `-50% → 0`。
欄內內容需複製一份，才能無縫循環。

```css
.wall { display: flex; gap: 12px; height: 100%; overflow: hidden; }
.wall-col { width: 172px; flex: none; display: flex; flex-direction: column; gap: 12px;
  animation: wall-up 60s linear infinite; }
.wall-col:nth-child(2n) { animation-name: wall-down; }
@keyframes wall-up   { from { transform: translateY(0); }    to { transform: translateY(-50%); } }
@keyframes wall-down { from { transform: translateY(-50%); } to { transform: translateY(0); } }
.wall-col i { display: block; height: 250px; background: var(--poster, #222326); }
@media (prefers-reduced-motion: reduce) { .wall-col { animation: none; } }
```
```js
// 把每欄內容複製一份，讓 -50% 剛好接回起點
document.querySelectorAll('.wall-col').forEach(c => c.append(...[...c.children].map(n => n.cloneNode(true))));
```

## 2. CTA 色塊過場〔實測時間，變色值神似〕

原站按鈕 `transition: background .25s, box-shadow .25s`，並無位移或偽元素動畫。
hover 色以 `color-mix` 加深，不寫死色值，方便混搭。

```css
.btn { background: var(--cta, #e32652); color: #fff; border-radius: 8px;
  transition: background .25s, box-shadow .25s; }
.btn:hover { background: color-mix(in srgb, var(--cta, #e32652) 85%, #000); }
.btn:focus-visible { box-shadow: 0 0 0 3px color-mix(in srgb, var(--cta, #e32652) 40%, transparent); }
```

## 3. 結果淡入〔實測關鍵影格〕

原站關鍵影格為 `0% opacity 0 到 100% opacity 1`（名稱 Results_fade），時間與次數未取得，下列 .3s 為〔神似〕。

```css
.result { animation: fade-in .3s ease-out both; }
@keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
```

## 4. 彈性位移曲線〔實測曲線，用途神似〕

原站有一條 `transform .3s cubic-bezier(.29, 1.185, 1, 1)` 的過場（微幅過衝），作用元素未確認，
這裡套在海報與選單上。

```css
.lift { transition: transform .3s cubic-bezier(.29, 1.185, 1, 1); }
.lift:hover { transform: translateY(-6px); }
```

## 5. 片名字卡進場〔神似〕

```css
.title-line { display: block; opacity: 0; transform: translateY(24px);
  animation: title-in .7s cubic-bezier(.2, .7, .2, 1) forwards; }
.title-line:nth-child(2) { animation-delay: .15s; }
@keyframes title-in { to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .title-line { animation: none; opacity: 1; transform: none; } }
```

## 6. 海報 hover 放大〔神似〕

```css
.poster { overflow: hidden; border-radius: 8px; }
.poster img, .poster > i { display: block; width: 100%; transition: transform .4s ease, filter .4s ease; }
.poster:hover img, .poster:hover > i { transform: scale(1.05); filter: brightness(1.1); }
```
