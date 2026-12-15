# motions/dokomi｜DoKomi 動態效果庫

> 可與任何配色風格混搭。全部零依賴原生 CSS/JS，顏色用 CSS 變數（未定義時有預設值）。
> 標注：〔實測〕＝2026-10-08 從 dokomi.de 讀到的 `@keyframes`、animation、transition 宣告；
> 〔神似〕＝沒有親眼逐格觀察，依宣告或站上語彙推測重現。
> 站上首屏字母拼貼與主題輪播疑似 WebGL 或大量 JS 捲動動畫，本次只讀到 CSS 宣告，視覺結果未錄影，皆屬〔神似〕。

## 效果一覽

| 效果 | 一句話 | 適合場景 |
|------|--------|---------|
| 卡片遮罩形狀自轉 | 色塊內的形狀慢速旋轉、分段轉 90 度或來回擺〔實測宣告〕 | 節目卡片、嘉賓卡 |
| 膠囊直角變圓 | 黑膠囊 hover 時左下直角變圓〔實測 transition，hover 終態神似〕 | 分類標籤、篩選鈕 |
| 彈性進場 | 2 秒彈簧曲線，過衝到約 1.12 再回穩〔實測曲線前段〕 | 卡片遮罩、標題進場 |
| 跑馬燈 | 整列文字或圖案橫向無限循環〔實測 keyframes，用法神似〕 | 贊助商列、標語帶 |
| 貼紙傾斜與擺動 | 貼紙固定 -15 度，hover 輕晃〔傾斜實測，擺動神似〕 | 活動標語貼紙 |
| 圓形貼紙彈出 | 底部紅色圓形貼紙滑入定位〔overlay-slidein 實測，視覺神似〕 | 公告、倒數、報名 |

## 1. 卡片遮罩形狀自轉〔實測宣告〕

站上節目卡片的遮罩層 `cProgramItem__thumbnail_mask` 實測有四種循環：
24 秒線性整圈（item3）、8 秒分四段每次轉 90 度並停頓（item2，順時針；item4 為逆時針）、
5 秒 alternate 在 0 到 180 度間往返（item5），緩動皆為 `cubic-bezier(.645,.045,.355,1)`；
另有 item1 的 scale 1.1 回 1。以下是等效重現（形狀用 border-radius 代替原站 SVG 遮罩）。

```css
.dk-shape { width: 70%; aspect-ratio: 1; background: var(--photo, #f7d9c4);
  border-radius: 50% 50% 50% 8%; animation: dk-spin 24s linear infinite; }
.dk-shape.step { animation: dk-step 8s cubic-bezier(.645, .045, .355, 1) infinite; }
.dk-shape.swing { animation: dk-swing 5s cubic-bezier(.645, .045, .355, 1) infinite alternate; }
@keyframes dk-spin { to { rotate: 1turn; } }
@keyframes dk-step { 0%{rotate:0deg} 20%,25%{rotate:90deg} 45%,50%{rotate:180deg} 70%,75%{rotate:270deg} 95%,100%{rotate:1turn} }
@keyframes dk-swing { 0%{rotate:0deg} 40%,50%{rotate:90deg} 90%,100%{rotate:180deg} }
@media (prefers-reduced-motion: reduce) { .dk-shape { animation: none; } }
```

注意：形狀旋轉時照片會一起轉，實務上要把照片放在不旋轉的父層，用 `mask-image` 的形狀層旋轉，
或接受照片隨形狀轉動；原站做法屬推測。

## 2. 膠囊直角變圓〔實測 transition，終態神似〕

實測 `transition: border-radius .2s cubic-bezier(.215,.61,.355,1), background-color .2s`，起始圓角 `440px 400px 400px 0`。

```css
.dk-pill { border-radius: 999px 999px 999px 0; background: var(--dk-ink, #000); color: #fff;
  transition: border-radius .2s cubic-bezier(.215, .61, .355, 1), background-color .2s cubic-bezier(.215, .61, .355, 1); }
.dk-pill:hover { border-radius: 999px; background: var(--dk-royal, #2c46db); }
```

## 3. 彈性進場〔實測曲線前段，用法神似〕

站上遮罩層有 `2s linear(0 0%, .009 1.05%, .035 2.1%, .141 4.4%, .723 12.9%, .938 16.7%, 1.017 18.6%, 1.077 20.5%, 1.121 22.4% ...)`
的彈簧曲線（前 22% 已實測，後段回穩為推測）。下面把後段補成收斂的阻尼擺動。

```css
:root { --dk-spring: linear(0 0%, .009 1.05%, .035 2.1%, .141 4.4%, .723 12.9%, .938 16.7%, 1.017 18.6%,
  1.077 20.5%, 1.121 22.4%, 1.1 30%, 1.02 40%, .985 52%, 1.004 66%, .999 80%, 1 100%); }
.dk-pop { opacity: 0; scale: .6; }
.dk-pop.in { opacity: 1; scale: 1; transition: opacity .3s, scale 2s var(--dk-spring); }
```
```js
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .25 });
document.querySelectorAll('.dk-pop').forEach(el => io.observe(el));
```

## 4. 跑馬燈〔實測 keyframes，用法神似〕

實測 `loop-x1`（`translateX(100%)` 到 `-100%`）與 `loop-x2`（`0` 到 `-200%`）；秒數未讀，下面取 30 秒。

```css
.dk-marquee { display: flex; overflow: hidden; white-space: nowrap; }
.dk-marquee > * { flex: none; min-width: 100%; animation: dk-x 30s linear infinite; }
@keyframes dk-x { from { transform: translateX(0); } to { transform: translateX(-100%); } }
@media (prefers-reduced-motion: reduce) { .dk-marquee > * { animation: none; } }
```
使用時把同一份內容複製兩份放進 `.dk-marquee`，就能無縫銜接。

## 5. 貼紙傾斜與擺動〔傾斜實測，擺動神似〕

```css
.dk-sticker { display: inline-block; rotate: -15deg; transition: rotate .4s cubic-bezier(.34, 1.56, .64, 1); }
.dk-sticker:hover { rotate: -9deg; }
```

## 6. 圓形貼紙彈出〔keyframe 實測，視覺神似〕

實測 `@keyframes overlay-slidein { 100% { opacity: 1; top: 50% } }`，只有終點影格。
等效做法：元素初始 `opacity:0; top:` 偏下，動畫把它帶到 `top: 50%`。

```css
.dk-overlay { position: fixed; left: 50%; top: 60%; translate: -50% -50%; opacity: 0;
  animation: dk-slidein .8s cubic-bezier(.215, .61, .355, 1) .3s forwards; }
@keyframes dk-slidein { 100% { opacity: 1; top: 50%; } }
```
