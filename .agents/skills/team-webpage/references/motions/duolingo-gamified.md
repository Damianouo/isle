# motions/duolingo-gamified｜Duolingo 動態效果庫

> 可與任何配色風格混搭。全部零依賴原生 CSS/JS，顏色用 CSS 變數。
> 標注：〔實測〕＝原站觀察到的結構；〔神似〕＝依該站遊戲化語彙重現的等效做法。
> 本次只抽取靜態樣式（含 transition: all 的確認），動態行為皆屬〔神似〕，未逐一錄影比對。

## 效果一覽

| 效果 | 一句話 | 適合場景 |
|------|--------|---------|
| 3D 按鈕按壓 | 按下時面板下沉、厚度消失〔實測結構＋神似行為〕 | 所有 CTA |
| 吉祥物輕晃 | 角色上下緩動，像呼吸〔神似〕 | 首屏主視覺 |
| 彈性進場 | 區塊進視窗時帶回彈縮放〔神似〕 | 章節標題、插畫 |
| 答對彈跳 | 點選後元素 scale 彈一下並變綠〔神似〕 | 互動練習、選項卡 |
| 連勝進度條 | 進度條填滿時帶高光掃過〔神似〕 | 學習進度、完成率 |

## 1. 3D 按鈕按壓

見 SKILL.md 起手式的 `.dl-btn`。節奏：`transition: transform .08s, box-shadow .08s`，
按下位移量等於厚度（主按鈕 4px、次要 2px）。

## 2. 吉祥物輕晃

```css
.mascot { animation: dl-bob 3s ease-in-out infinite; }
@keyframes dl-bob { 50% { transform: translateY(-10px) rotate(-1.5deg); } }
@media (prefers-reduced-motion: reduce) { .mascot { animation: none; } }
```

## 3. 彈性進場

```css
.dl-reveal { opacity: 0; transform: translateY(24px) scale(.96); }
.dl-reveal.in { opacity: 1; transform: none;
  transition: opacity .4s, transform .6s cubic-bezier(.34, 1.56, .64, 1); }
```
```js
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .2 });
document.querySelectorAll('.dl-reveal').forEach(el => io.observe(el));
```

## 4. 答對彈跳

```css
.dl-choice { border: 2px solid var(--dl-line, #e5e5e5); border-radius: 16px;
  box-shadow: 0 4px 0 var(--dl-line, #e5e5e5); background: #fff; cursor: pointer; }
.dl-choice.correct { border-color: var(--dl-green, #58cc02); background: #d7ffb8;
  box-shadow: 0 4px 0 var(--dl-green-dark, #58a700); animation: dl-pop .35s cubic-bezier(.34, 1.56, .64, 1); }
@keyframes dl-pop { 50% { transform: scale(1.06); } }
```

## 5. 連勝進度條

```css
.dl-progress { height: 16px; border-radius: 8px; background: var(--dl-line, #e5e5e5); overflow: hidden; }
.dl-progress > i { display: block; height: 100%; width: var(--p, 40%); border-radius: 8px;
  background: var(--dl-green, #58cc02); position: relative; transition: width .5s ease-out; }
.dl-progress > i::after { content: ""; position: absolute; left: 8px; right: 8px; top: 4px; height: 4px;
  border-radius: 2px; background: rgba(255, 255, 255, .35); } /* 高光條 */
```
