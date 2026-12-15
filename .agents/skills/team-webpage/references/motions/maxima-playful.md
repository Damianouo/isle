# motions/maxima-playful｜Maxima 動態效果庫

> 可與任何配色風格混搭。全部零依賴原生 CSS/JS，直接貼用。
> 標注：〔實測〕＝原站觀察到的行為；〔神似〕＝依該站語彙重現的等效做法。

## 效果一覽

| 效果 | 一句話 | 適合場景 |
|------|--------|---------|
| 逐字母彈跳 | 單字拆成字母一顆顆彈進場〔實測〕 | 標題、關鍵詞 |
| 滿版色塊疊頁換場 | 滾動時下一個色塊蓋上來，像翻繪本〔實測〕 | 逐章敘事頁 |
| 貼紙 hover 擺動 | 卡片滑過時旋轉角度改變，像撥貼紙〔實測〕 | 卡片、插畫 |
| 彈性進場 | 元素進視窗時帶回彈的縮放入場〔神似〕 | 任何區塊 |

## 1. 逐字母彈跳

```css
.letters span {
  display: inline-block;
  animation: mx-pop 0.7s cubic-bezier(0.3, 1.6, 0.5, 1) backwards;
}
@keyframes mx-pop { from { transform: translateY(0.9em) scale(0.5); opacity: 0; } }
```
```js
// 把標題文字自動拆成 span 並逐字延遲
document.querySelectorAll('.letters').forEach(el => {
  el.innerHTML = [...el.textContent].map((ch, i) =>
    `<span style="animation-delay:${i * 0.08}s">${ch === ' ' ? '&nbsp;' : ch}</span>`).join('');
});
```

## 2. 滿版色塊疊頁換場（sticky stack）

```css
/* 每個 panel 都 sticky 在頂端，後面的自然蓋掉前面的 */
.stack-wrap { position: relative; }
.stack-panel { position: sticky; top: 0; min-height: 100vh; display: flex; align-items: center; justify-content: center; }
/* 各 panel 給不同底色即可，滾動時就是「下一頁蓋上來」 */
```
```html
<div class="stack-wrap">
  <section class="stack-panel" style="background:#fdcb40">章節一</section>
  <section class="stack-panel" style="background:#a7eb98">章節二</section>
  <section class="stack-panel" style="background:#f780d4">章節三</section>
</div>
```

## 3. 貼紙 hover 擺動

```css
.sticker { transform: rotate(-2deg); transition: transform 0.3s cubic-bezier(0.3, 1.6, 0.5, 1); }
.sticker:nth-child(even) { transform: rotate(1.5deg); }
.sticker:hover { transform: rotate(0deg) scale(1.04); }
```

## 4. 彈性進場（回彈 reveal）

```css
.bounce-in { opacity: 0; transform: translateY(40px) scale(0.92); transition: opacity 0.5s ease, transform 0.6s cubic-bezier(0.3, 1.6, 0.5, 1); }
.bounce-in.in { opacity: 1; transform: none; }
```
```js
const mio = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); mio.unobserve(e.target); }
}), { threshold: 0.2 });
document.querySelectorAll('.bounce-in').forEach(el => mio.observe(el));
```

## 節奏參數（Maxima 手感的關鍵）

- 緩動一律帶回彈：`cubic-bezier(0.3, 1.6, 0.5, 1)`（過衝再回來）
- 位移大（40px+）、旋轉 1~3 度、字母錯開 80ms，活潑但不失控
- 換場靠 sticky 疊頁不靠淡入淡出，顏色相接要「啪」一聲乾脆
