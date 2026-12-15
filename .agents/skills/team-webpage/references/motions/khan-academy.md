# motions/khan-academy｜Khan Academy 動態效果庫

> 可與任何配色風格混搭。全部零依賴原生 CSS/JS，顏色用 CSS 變數。
> 標注：〔實測〕＝原站 computedStyle 量到的屬性；〔神似〕＝依該站克制、友善的語彙重現的等效做法。
> 本次只抽取靜態樣式與 transition 屬性；實測到的只有「按鈕 `transition: border-radius .1s ease-in-out`」
> 「身分卡 `transition: all`」「成果卡 `transition: all`」與一組 `box-shadow/color/background/border-radius .15s`。
> hover 後的目標數值與進場動畫沒有逐一錄影比對，其餘皆為〔神似〕。

## 效果一覽

| 效果 | 一句話 | 適合場景 |
|------|--------|---------|
| 圓角呼吸按鈕 | hover 時圓角由 8px 放大，.1s 過渡〔過渡實測、目標值神似〕 | 所有 CTA |
| 身分卡浮起 | hover 時邊框變品牌色、陰影加深〔過渡實測、目標值神似〕 | 身分分流卡、課程卡 |
| 箭頭滑動 | 卡片右側 `›` 向右移 4px〔神似〕 | 可點卡片、清單列 |
| 數字計數 | 統計數字進視窗時由 0 數到目標〔神似〕 | 影響力統計帶 |
| 溫和淡入 | 區塊進視窗時上移 12px 並淡入〔神似〕 | 章節標題、卡片 |
| FAQ 展開 | 答案區以高度過渡展開，箭頭旋轉〔神似，結構實測為 aria-expanded 按鈕〕 | FAQ 手風琴 |

## 1. 圓角呼吸按鈕

```css
.kh-btn { border-radius: 8px; transition: border-radius .1s ease-in-out, background .15s; }
.kh-btn:hover { border-radius: 12px; background: var(--kh-purple-dark, #363498); }
.kh-btn:focus-visible { outline: 3px solid var(--kh-purple, #5753fa); outline-offset: 2px; }
```

## 2. 身分卡浮起

```css
.kh-role { border: 1px solid var(--kh-line, #cbcbcd); border-radius: 8px;
  box-shadow: 0 2px 2px rgba(37, 35, 104, .2); transition: border-color .15s, box-shadow .15s, transform .15s; }
.kh-role:hover { border-color: var(--kh-purple, #5753fa); box-shadow: 0 4px 8px rgba(37, 35, 104, .2); transform: translateY(-1px); }
```

## 3. 箭頭滑動

```css
.kh-role::after { content: "\203A"; color: var(--kh-purple, #5753fa); transition: transform .15s; }
.kh-role:hover::after { transform: translateX(4px); }
```

## 4. 數字計數

```html
<b data-count="180" data-suffix="M+">0</b>
```
```js
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target, to = +el.dataset.count, suf = el.dataset.suffix || '', t0 = performance.now();
  const tick = t => { const p = Math.min((t - t0) / 1200, 1);
    el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + suf; if (p < 1) requestAnimationFrame(tick); };
  requestAnimationFrame(tick); io.unobserve(el);
}), { threshold: .6 });
document.querySelectorAll('[data-count]').forEach(el => io.observe(el));
```

## 5. 溫和淡入

```css
.kh-reveal { opacity: 0; transform: translateY(12px); }
.kh-reveal.in { opacity: 1; transform: none; transition: opacity .4s ease-out, transform .4s ease-out; }
@media (prefers-reduced-motion: reduce) { .kh-reveal { opacity: 1; transform: none; transition: none; } }
```
```js
const rv = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target); }
}), { threshold: .15 });
document.querySelectorAll('.kh-reveal').forEach(el => rv.observe(el));
```

## 6. FAQ 展開

```html
<div class="kh-faq"><button aria-expanded="false">這真的免費嗎？</button><div class="kh-faq-a"><p>是的。</p></div></div>
```
```css
.kh-faq button { width: 100%; text-align: left; background: none; border: 0; font: 700 18px/24px "Plus Jakarta Sans", "Noto Sans TC", sans-serif; padding: 16px 0; cursor: pointer; color: var(--kh-ink, #151521); }
.kh-faq button::after { content: "\203A"; float: right; transition: transform .2s; }
.kh-faq button[aria-expanded="true"]::after { transform: rotate(90deg); }
.kh-faq-a { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .25s ease; }
.kh-faq-a > p { overflow: hidden; margin: 0; }
.kh-faq button[aria-expanded="true"] + .kh-faq-a { grid-template-rows: 1fr; }
```
```js
document.querySelectorAll('.kh-faq button').forEach(b => b.addEventListener('click',
  () => b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') !== 'true')));
```
