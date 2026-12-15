# motions/sethlukin-brutalist｜Seth Lukin 動態效果庫

> 可與任何配色風格混搭。全部零依賴原生 CSS/JS，直接貼用。
> 標注：〔實測〕＝原站觀察到的行為；〔神似〕＝依該站語彙重現的等效做法。

## 效果一覽

| 效果 | 一句話 | 適合場景 |
|------|--------|---------|
| LOADING 進場閘門 | 進站先全屏 LOADING，載完簾幕掀開〔實測〕 | 作品集、形象站 |
| 即時時鐘 | 角落跳動的當地時間〔實測〕 | 頁首頁尾的活細節 |
| 巨字下方升起 | 大標從裁切線後面整行升起〔神似〕 | 巨型標題進場 |
| hover 位移 | 圖片滑過時乾脆地位移，無縮放〔實測〕 | 作品圖、清單列 |

## 1. LOADING 進場閘門

```css
.gate {
  position: fixed; inset: 0; z-index: 999;
  background: #000; color: #fff;
  display: flex; align-items: center; justify-content: center;
  font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em;
  transition: transform 0.7s cubic-bezier(0.8, 0, 0.2, 1);
}
.gate.open { transform: translateY(-100%); }
```
```js
window.addEventListener('load', () => {
  setTimeout(() => document.querySelector('.gate').classList.add('open'), 500);
});
```
```html
<div class="gate">LOADING</div>
```

## 2. 即時時鐘

```html
<span class="clock"></span>
```
```js
function tick() {
  const d = new Date();
  let h = d.getHours(); const ampm = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12;
  document.querySelectorAll('.clock').forEach(el =>
    el.textContent = `${String(h).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')} ${ampm}`);
}
tick(); setInterval(tick, 1000);
```

## 3. 巨字下方升起（clip reveal）

```css
.rise-clip { overflow: hidden; }
.rise-clip > * {
  display: block; transform: translateY(110%);
  transition: transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.rise-clip.in > * { transform: none; }
/* 多行標題：每行包一個 .rise-clip，delay 遞增 */
.rise-clip:nth-of-type(2) > * { transition-delay: 0.1s; }
```
```js
const rio = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); }
}), { threshold: 0.3 });
document.querySelectorAll('.rise-clip').forEach(el => rio.observe(el));
```

## 4. hover 位移（硬派、無縮放）

```css
.shift { transition: transform 0.25s ease-out; }
.shift:hover { transform: translate(6px, -6px); }
/* 清單列版本：底線從左掃入 */
.wipe-link { position: relative; text-decoration: none; }
.wipe-link::after {
  content: ""; position: absolute; left: 0; bottom: -2px;
  width: 100%; height: 2px; background: currentColor;
  transform: scaleX(0); transform-origin: left;
  transition: transform 0.3s cubic-bezier(0.8, 0, 0.2, 1);
}
.wipe-link:hover::after { transform: scaleX(1); }
```

## 節奏參數（粗獷手感的關鍵）

- 緩動用急停型 `cubic-bezier(0.8, 0, 0.2, 1)`，動得果斷、停得硬
- 不用淡入淡出的曖昧，用位移與裁切的乾脆；永不縮放圖片
- 動態總量少，每屏最多一個主動態，其餘全靜止
