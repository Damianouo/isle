# motions/apple-style｜Apple 動態效果庫

> 可與任何配色風格混搭。全部零依賴原生 CSS/JS，直接貼用。
> 標注：〔實測〕＝原站觀察到的行為；〔神似〕＝依該站語彙重現的等效做法。

## 效果一覽

| 效果 | 一句話 | 適合場景 |
|------|--------|---------|
| 滾動浮現 | 區塊進入視窗時淡入上浮，元素依序錯開〔實測〕 | 任何逐區敘事頁 |
| 毛玻璃吸頂導覽 | 導覽列半透明模糊，永遠浮在內容上〔實測〕 | 所有長頁 |
| 卡片列滑動吸附 | 橫向卡片列，放開時自動對齊卡位〔實測〕 | 產品清單、作品列 |
| hover 微縮放 | 卡片與圖片滑過時輕微放大〔實測〕 | 卡片、縮圖 |

## 1. 滾動浮現（stagger reveal）

```css
.reveal { opacity: 0; transform: translateY(28px); transition: opacity 0.7s ease, transform 0.7s cubic-bezier(0.2, 0.6, 0.2, 1); }
.reveal.in { opacity: 1; transform: none; }
/* 同一區塊內的子元素依序錯開 */
.reveal.in > :nth-child(2) { transition-delay: 0.08s; }
.reveal.in > :nth-child(3) { transition-delay: 0.16s; }
```
```js
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: 0.18 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
```

## 2. 毛玻璃吸頂導覽

```css
.nav-glass {
  position: sticky; top: 0; z-index: 100;
  background: rgba(251, 251, 253, 0.8);           /* 深色頁換 rgba(22,22,23,0.8) */
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
}
```

## 3. 卡片列滑動吸附

```css
.shelf-snap {
  display: flex; gap: 20px;
  overflow-x: auto; scroll-snap-type: x mandatory;
  scroll-padding-left: 24px; padding: 8px 24px 24px;
  scrollbar-width: none;
}
.shelf-snap::-webkit-scrollbar { display: none; }
.shelf-snap > * { flex: 0 0 300px; scroll-snap-align: start; }
```

## 4. hover 微縮放

```css
.zoomable { transition: transform 0.35s cubic-bezier(0.2, 0.6, 0.2, 1); }
.zoomable:hover { transform: scale(1.02); }
/* 圖片版：外框裁切，圖放大 */
.zoom-crop { overflow: hidden; }
.zoom-crop img { transition: transform 0.5s ease; display: block; }
.zoom-crop:hover img { transform: scale(1.05); }
```

## 節奏參數（Apple 手感的關鍵）

- 時長 0.5~0.7s、緩動 `cubic-bezier(0.2, 0.6, 0.2, 1)`（快出慢停）
- 位移量小（20~30px）、縮放小（1.02~1.05），克制優雅，不彈跳
- 錯開間隔 80ms，一組最多錯 3~4 個元素
