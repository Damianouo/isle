# motions/tastelabs-darklab｜Taste Labs 動態效果庫

> 可與任何配色風格混搭。全部零依賴原生 CSS/JS，直接貼用。
> 標注：〔實測〕＝原站觀察到的行為；〔神似〕＝依該站語彙重現的等效做法。

## 效果一覽

| 效果 | 一句話 | 適合場景 |
|------|--------|---------|
| 扇形卡片輪播 | hero 中央一排卡片呈扇形展開，自動輪轉換位〔實測〕 | 首頁 hero、作品精選 |
| 雙色調點亮 | 滾到哪句，哪句從暗灰亮成主色〔神似〕 | 宣言、長文重點 |
| 安靜淡入 | 極慢的透明度進場，無位移〔實測〕 | 全站區塊 |

## 1. 扇形卡片輪播（fan carousel）★招牌

原理：卡片依「與中央的距離」計算旋轉與下沉，中央那張最大最正；
定時把 active 指標往前推，重算所有卡片位置，就是輪轉效果。

```css
.fan { position: relative; height: 420px; display: flex; align-items: center; justify-content: center; }
.fan-card {
  position: absolute; width: 200px; height: 280px;
  border-radius: 16px; overflow: hidden;
  display: flex; align-items: center; justify-content: center;
  transition: transform 0.7s cubic-bezier(0.25, 0.8, 0.25, 1), opacity 0.7s, z-index 0s 0.3s;
  will-change: transform;
}
```
```js
function initFan(container, interval = 2200) {
  const cards = [...container.querySelectorAll('.fan-card')];
  const n = cards.length;
  let active = Math.floor(n / 2);
  function layout() {
    cards.forEach((card, i) => {
      // 環狀距離：讓輪轉可以無限循環
      let d = i - active;
      if (d > n / 2) d -= n; if (d < -n / 2) d += n;
      const abs = Math.abs(d);
      card.style.transform =
        `translateX(${d * 120}px) translateY(${abs * abs * 14}px) rotate(${d * 7}deg) scale(${d === 0 ? 1.15 : 1 - abs * 0.06})`;
      card.style.zIndex = String(100 - abs);
      card.style.opacity = abs > 4 ? '0' : '1';
    });
  }
  layout();
  setInterval(() => { active = (active + 1) % n; layout(); }, interval);
}
initFan(document.querySelector('.fan'));
```
```html
<div class="fan">
  <div class="fan-card" style="background:#fdcb40">A</div>
  <div class="fan-card" style="background:#a7eb98">B</div>
  <div class="fan-card" style="background:#f780d4">C</div>
  <div class="fan-card" style="background:#2668fd">D</div>
  <div class="fan-card" style="background:#fd4401">E</div>
  <div class="fan-card" style="background:#00b351">F</div>
  <div class="fan-card" style="background:#fff2b7">G</div>
</div>
```
調參：`120px` 卡距、`7deg` 每格旋轉、`14` 弧線下沉係數、`interval` 輪轉速度。
卡片內容可放圖片（`<img>` 填滿）或純色塊。

## 2. 雙色調點亮（scroll-lit two-tone）

```css
.lit-line { color: #8b8b8b; transition: color 0.6s ease; }
.lit-line.lit { color: #f5f7f2; } /* 亮色依配色風格換 */
```
```js
const lio = new IntersectionObserver(es => es.forEach(e => {
  e.target.classList.toggle('lit', e.isIntersecting);
}), { threshold: 0.6, rootMargin: "-20% 0px -20% 0px" });
document.querySelectorAll('.lit-line').forEach(el => lio.observe(el));
```
```html
<p class="voice">
  <span class="lit-line">AI 讓生成變得容易，</span>
  <span class="lit-line">難的是知道什麼才是好。</span>
</p>
```

## 3. 安靜淡入

```css
.calm-in { opacity: 0; transition: opacity 1.1s ease; }
.calm-in.in { opacity: 1; }
```
```js
const qio = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); qio.unobserve(e.target); }
}), { threshold: 0.15 });
document.querySelectorAll('.calm-in').forEach(el => qio.observe(el));
```

## 節奏參數（研究室手感的關鍵）

- 一切都慢：淡入 1s 起跳、輪播換位 0.7s，緩動平滑無回彈
- 位移極少，主要靠透明度與顏色變化，畫面永遠安靜
- 全頁只允許一個「大動態」（扇形輪播），其他都是微呼吸
