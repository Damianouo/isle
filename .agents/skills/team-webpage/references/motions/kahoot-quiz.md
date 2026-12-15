# motions/kahoot-quiz｜Kahoot! 動態效果庫

> 可與任何配色風格混搭。全部零依賴原生 CSS/JS，顏色用 CSS 變數（預設值取自 kahoot-quiz 色票）。
> 標注：〔實測〕＝從原站樣式表讀到的 transition／keyframes；〔神似〕＝依 Kahoot 搶答遊戲語彙重現，未在原站觀察到。
> 本次只做靜態 computedStyle 與樣式表抽取，未錄影逐幀比對，實測項目僅限「讀到的數值」，實際手感仍屬推定。

## 效果一覽

| 效果 | 一句話 | 適合場景 |
|------|--------|---------|
| 按鈕換色過渡 | 背景、字色、框色 0.2s 平滑變暗〔實測〕 | 所有按鈕 |
| 卡片浮起 | transform 與 box-shadow 0.2s 過渡〔實測 transition，位移量神似〕 | 方案卡、用例卡 |
| 膠囊提亮 | border-color 與 filter 0.2s 過渡〔實測 transition，亮度值神似〕 | Go 導覽列膠囊 |
| 彈跳進場 | 縮放 0.3 到 0.9 到 1 的回彈出現〔實測 keyframes `notificationIn` 的結構〕 | 通知、徽章 |
| 淡入延遲 | 前三分之一不動，再淡入〔實測 keyframes `fadein`〕 | 區塊進場 |
| 轉換按鈕壓平 | 按下往下 4px 並去掉陰影〔實測規則，原站未見實例〕 | 主 CTA 選配 |
| 答題四色選中 | 選項被點中時放大、其餘變灰〔神似〕 | 互動測驗展示 |
| 倒數條 | 題目倒數的橫條收縮〔神似〕 | 搶答計時 |

## 1. 按鈕換色過渡〔實測〕

原站 `.btn` 的 transition 為 `background-color .2s, color .2s, border-color .2s, box-shadow .2s`，
hover 綠 `#26890c` 變 `#195a08`、紫 `#46178f` 變 `#301063`，外框鈕 hover 反轉為深灰底白字。

```css
.kh-btn { background: var(--kh-green, #26890c); color: #fff;
  transition: background-color .2s, color .2s, border-color .2s, box-shadow .2s; }
.kh-btn:hover { background: var(--kh-green-hover, #195a08); }
.kh-btn.outline { background: transparent; color: #333; border: 1px solid #333; }
.kh-btn.outline:hover { background: #333; color: #fff; }
```

## 2. 卡片浮起〔實測 transition，位移量神似〕

原站 `.carousel-card` 與方案卡 transition 為 `transform .2s, box-shadow .2s`；hover 時的實際位移與陰影值沒有讀取，以下數值為神似。

```css
.kh-card { box-shadow: 0 10px 25px -5px rgba(9, 9, 11, .1); transition: transform .2s, box-shadow .2s; }
.kh-card:hover { transform: translateY(-4px); box-shadow: 0 16px 30px -5px rgba(9, 9, 11, .18); }
@media (prefers-reduced-motion: reduce) { .kh-card { transition: none; } .kh-card:hover { transform: none; } }
```

## 3. 膠囊提亮〔實測 transition，亮度值神似〕

```css
.kh-pill { border: 1px solid rgba(255, 255, 255, .2); transition: border-color .2s, filter .2s; }
.kh-pill:hover { filter: brightness(1.15); border-color: rgba(255, 255, 255, .6); }
```

## 4. 彈跳進場〔實測 keyframes 結構〕

原站 `notificationIn` 以 `cubic-bezier(.215, .61, .355, 1)` 做逐段縮放：0% 與 20% 透明且 scale 0.3，
40% scale 0.9，之後回彈到 1（60% 之後的完整值被截斷，下方後段為神似補完，等同常見的 bounceIn）。

```css
@keyframes kh-bounce-in {
  0%, 20%, 40%, 60%, 80%, 100% { animation-timing-function: cubic-bezier(.215, .61, .355, 1); }
  0%, 20% { opacity: 0; transform: scale3d(.3, .3, .3); }
  40% { transform: scale3d(.9, .9, .9); }
  60% { opacity: 1; transform: scale3d(1.03, 1.03, 1.03); }
  80% { transform: scale3d(.97, .97, .97); }
  100% { opacity: 1; transform: scale3d(1, 1, 1); }
}
.kh-pop { animation: kh-bounce-in .75s both; }
@media (prefers-reduced-motion: reduce) { .kh-pop { animation: none; } }
```

## 5. 淡入延遲〔實測 keyframes〕

原站 `fadein`：0% 與 33% 透明，100% 才不透明，即前三分之一時間靜止，之後淡入。

```css
@keyframes kh-fadein { 0%, 33% { opacity: 0; } 100% { opacity: 1; } }
.kh-late { animation: kh-fadein 1.2s both; }
```

## 6. 轉換按鈕壓平〔實測規則，原站未見實例〕

樣式表有 `.btn--conversion:hover, :active { background: #106b02; box-shadow: 0 0; top: .25rem }`，
由此推得按鈕平時帶實色陰影（陰影色未讀取），按下時往下 0.25rem 並去陰影。以下陰影色為神似。

```css
.kh-btn.press { position: relative; top: 0; box-shadow: 0 .25rem 0 #106b02; }
.kh-btn.press:hover, .kh-btn.press:active { top: .25rem; box-shadow: 0 0 0 #106b02; background: #106b02; }
```

## 7. 答題四色選中〔神似〕

```css
.kh-opts { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.kh-opts button { padding: 18px; border: 0; border-radius: 4px; color: #fff; font: 700 16px "Montserrat", sans-serif;
  cursor: pointer; transition: transform .2s, opacity .2s, filter .2s; }
.kh-opts button:nth-child(1) { background: var(--kh-red, #e21b3c); }
.kh-opts button:nth-child(2) { background: var(--kh-blue, #1368ce); }
.kh-opts button:nth-child(3) { background: var(--kh-yellow, #d89e00); }
.kh-opts button:nth-child(4) { background: var(--kh-green, #26890c); }
.kh-opts.picked button { opacity: .35; filter: grayscale(.6); }
.kh-opts.picked button.on { opacity: 1; filter: none; transform: scale(1.04); }
```
```js
document.querySelectorAll('.kh-opts').forEach(g => g.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  g.classList.add('picked'); g.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
}));
```

## 8. 倒數條〔神似〕

```css
.kh-timer { height: 12px; border-radius: 6px; background: rgba(0, 0, 0, .12); overflow: hidden; }
.kh-timer > i { display: block; height: 100%; width: 100%; background: var(--kh-purple, #46178f);
  transform-origin: left; animation: kh-count 20s linear forwards; }
@keyframes kh-count { to { transform: scaleX(0); } }
@media (prefers-reduced-motion: reduce) { .kh-timer > i { animation-duration: 0s; } }
```
