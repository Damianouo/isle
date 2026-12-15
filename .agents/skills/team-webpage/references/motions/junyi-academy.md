# motions/junyi-academy｜均一教育平台 動態效果庫

> 可與任何配色風格混搭。全部零依賴原生 CSS/JS，顏色用 CSS 變數。
> 標注：〔實測〕＝原站 computedStyle 讀到的 transition 參數；〔神似〕＝依該站清爽低調語彙重現的等效做法。
> 本次只抽取靜態樣式與 transition 屬性，未錄影逐一比對 hover 行為，也讀不到 Webflow 互動規則，
> 因此除下列〔實測〕的時間參數外，動態畫面皆屬〔神似〕。

## 效果一覽

| 效果 | 一句話 | 適合場景 |
|------|--------|---------|
| 卡片上浮 | hover 時卡片微上移，時間 0.3s〔實測參數＋神似行為〕 | 新聞卡、課程卡 |
| 按鈕色彩過渡 | 背景色 0.25s 標準曲線淡入〔實測〕 | 外框小按鈕、CTA |
| 頁籤淡入換頁 | 頁籤切換用 opacity／transform 0.2s〔實測參數＋神似行為〕 | 我是老師／學生／家長 |
| 標籤輕浮現 | 首屏標籤依序淡入上移〔神似〕 | 首屏井字標籤 |
| 進場淡升 | 章節進視窗時淡入並上移 16px〔神似〕 | 章節標題、卡片列 |

## 1. 卡片上浮

原站卡片 `transition: 0.3s, margin 0.3s`〔實測〕，推測 hover 改 margin（〔神似〕）；改用 transform 效能更好。

```css
.jy-card { transition: transform .3s, box-shadow .3s; }
.jy-card:hover { transform: translateY(-6px); box-shadow: 0 0 10px rgba(0,0,0,.2); }
@media (prefers-reduced-motion: reduce) { .jy-card { transition: none; } .jy-card:hover { transform: none; } }
```

## 2. 按鈕色彩過渡

MUI 外框鈕實測 `transition: background-color .25s cubic-bezier(.4,0,.2,1)`〔實測〕，
CTA 為 `transition: all`〔實測〕。

```css
.jy-btn-outline { transition: background-color .25s cubic-bezier(.4, 0, .2, 1); }
.jy-btn-outline:hover { background: rgba(42, 121, 214, .08); }
.jy-cta { transition: filter .2s; }
.jy-cta:hover { filter: brightness(.94); }
```

## 3. 頁籤淡入換頁

頁籤連結實測 `transition: opacity .2s, transform .2s`〔實測〕；面板切換為〔神似〕。

```css
.jy-tab { transition: opacity .2s, transform .2s; opacity: .6; }
.jy-tab[aria-selected="true"] { opacity: 1; transform: translateY(-4px); }
.jy-panel { display: none; }
.jy-panel.on { display: block; animation: jy-fade .25s ease-out; }
@keyframes jy-fade { from { opacity: 0; transform: translateY(8px); } }
```
```js
document.querySelectorAll('.jy-tab').forEach(t => t.addEventListener('click', () => {
  document.querySelectorAll('.jy-tab').forEach(x => x.setAttribute('aria-selected', x === t));
  document.querySelectorAll('.jy-panel').forEach(p => p.classList.toggle('on', p.id === t.dataset.target));
}));
```

## 4. 標籤輕浮現〔神似〕

```css
.jy-tag { opacity: 0; animation: jy-rise .5s ease-out forwards; }
.jy-tag:nth-child(2) { animation-delay: .12s; }
.jy-tag:nth-child(3) { animation-delay: .24s; }
@keyframes jy-rise { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .jy-tag { animation: none; opacity: 1; } }
```

## 5. 進場淡升〔神似〕

```css
.jy-reveal { opacity: 0; transform: translateY(16px); transition: opacity .5s, transform .5s ease-out; }
.jy-reveal.in { opacity: 1; transform: none; }
```
```js
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .15 });
document.querySelectorAll('.jy-reveal').forEach(el => io.observe(el));
```
