---
version: alpha
name: AI 加速網頁設計 課程設計系統
description: 明亮、清新的「設計雜誌」風格。奶油白底、深藍當墨水、杏桃色是唯一強調色；全部使用微軟正黑體。
colors:
  ink: "#16264A"
  text: "#2B2B2B"
  text-muted: "#5B6472"
  primary: "#2A56C6"
  primary-text: "#2F5FD0"
  accent: "#FFBE94"
  on-accent: "#16264A"
  accent-text: "#A94F1D"
  background: "#FFFCF6"
  surface: "#FFFFFF"
  surface-sunken: "#FAF5EB"
  border: "#EFE8DA"
  info-bg: "#E6F0FF"
  fill-blue: "#4D86F7"
  fill-mint: "#8EE3C8"
  fill-lemon: "#FFE17A"
  good: "#1A7358"
  good-bg: "#DDF6EE"
  bad: "#C8453A"
  bad-bg: "#FFE4DF"
typography:
  display:
    fontFamily: Microsoft JhengHei
    fontSize: 52px
    fontWeight: 700
    lineHeight: 1.15
  h1:
    fontFamily: Microsoft JhengHei
    fontSize: 36px
    fontWeight: 700
    lineHeight: 1.3
  section:
    fontFamily: Microsoft JhengHei
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.35
  h2:
    fontFamily: Microsoft JhengHei
    fontSize: 19px
    fontWeight: 700
    lineHeight: 1.4
  lede:
    fontFamily: Microsoft JhengHei
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: Microsoft JhengHei
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  caption:
    fontFamily: Microsoft JhengHei
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5
  eyebrow:
    fontFamily: Microsoft JhengHei
    fontSize: 12px
    fontWeight: 700
    letterSpacing: 0.12em
rounded:
  sm: 6px
  md: 12px
  lg: 20px
  pill: 999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  page: 48px
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.h2}"
    rounded: "{rounded.md}"
    height: 48px
    padding: 0 28px
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    height: 48px
    padding: 0 28px
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: 24px
  callout:
    backgroundColor: "{colors.info-bg}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    padding: 16px 24px
  section-divider:
    backgroundColor: "{colors.primary}"
    textColor: "#FFFFFF"
    typography: "{typography.display}"
  tag-good:
    backgroundColor: "{colors.good}"
    textColor: "#FFFFFF"
    rounded: "{rounded.pill}"
  tag-bad:
    backgroundColor: "{colors.bad}"
    textColor: "#FFFFFF"
    rounded: "{rounded.pill}"
---

## Overview

明亮、清新，像一本做得很好的設計雜誌：乾淨的奶油白紙、說話清楚的粗黑體、深藍只當「墨水」，再配上幾個輕快的顏色：杏桃、亮藍、薄荷、檸檬黃。對象是非設計背景的同事，所以畫面要一眼看懂：一頁一個重點、留白多、不要花俏。

四個簡單形狀（圓、方、三角、半圓）是唯一的裝飾，也是課程角色「塊塊」的身體，呼應「網頁是由一塊一塊組成的」。

角色有兩位，是同一家人：設計師「塊塊」和數位編輯「點點」。塊塊管版面，點點管螢幕；「塊」是版面的最小單位，「點」是數位的最小單位。細節見 Characters 一節。

## Colors

- **Ink (#16264A)：** 深藍墨水。標題、所有淺色底上的文字。不當大面積背景。
- **Primary (#2A56C6)：** 亮藍。封面、章節分隔頁的底色，上面放白字。
- **Primary text (#2F5FD0)：** 奶油底上的藍色文字：小標、連結、重點字。
- **Accent (#FFBE94)：** 杏桃色，唯一的強調色。主按鈕、重點線條。上面的字一律用深藍，**不放白字、也不拿來當文字色**。
- **Background (#FFFCF6)：** 奶油白，每一頁的底。卡片用純白浮起來，凹進去的區塊用 #FAF5EB。
- **Fill blue / mint / lemon：** 只用在形狀、插圖、色塊，不承載文字或意義。
- **Good (#1A7358) / Bad (#C8453A)：** 「較好／較差」的判斷，一定搭配 ✓ ／ ✕ 和文字，不只靠顏色。

所有文字配色都通過 WCAG AA（深藍在奶油底 14.5:1，深藍在杏桃色 9.25:1，白字在亮藍 6.47:1）。

## Typography

只用一套字：**微軟正黑體**（Regular 與 Bold），網頁上沒有時以 Noto Sans TC 代替。不用任何明體、楷體。層級靠「大小」而不是換字型：大標 52、頁標題 36（工具頁、布達頁 30）、區段標題 24、卡片標題 19、內文 16（行高 1.6）、說明 13。小標（eyebrow）用 12px 粗體、字距拉開，顏色用 primary text。

唯一例外是封面：標題畫在生成的封面圖裡（白色、透明塑膠質感的立體字，2 到 6 個字），較長的文字放在圖下方當副標題。

## Layout

投影片 16:9（960 × 540），網頁內容最大寬 1120px。左右留白 48px，間距以 8px 為一格（4、8、16、24、32、48）。一頁只放：一個標題、一組內容、最多一個提示框。手機版一律一欄排下來，內文不小於 16px。

## Elevation & Depth

只有兩種陰影，都是很淡、帶一點藍的：卡片平常用 0 8px 24px rgba(47,95,208,.08)；主打卡片、角色底盤用 0 16px 40px rgba(47,95,208,.14)。不用漸層、材質、或拿照片當裝飾。

## Shapes

卡片與面板圓角 20px；按鈕、列表、提示框、截圖外框 12px；小標籤 6px；角色標籤、判斷標籤用膠囊形（999px）。細線 1px，顏色 #EFE8DA。

## Components

- **主按鈕：** 杏桃底、深藍粗體字、圓角 12、高度 48px（手指點得到）。一頁只有一顆主按鈕。
- **兩種頁型兩組尺寸：** 上面 token 是落地頁的數值（h1 36px、按鈕 48px）。工具頁、時程頁、布達頁的頁首比較收斂：h1 30px、按鈕 44px、內距 24px，兩組都合規。
- **次按鈕：** 白底、深藍字、1px 細框。
- **卡片：** 白底、圓角 20、內距 24，淡藍陰影。
- **提示框：** 淺藍底（#E6F0FF），開頭一個藍色粗體關鍵字，例如「重點」「想一想」。
- **章節分隔頁：** 亮藍滿版，白色大標、檸檬黃小標，右上角放 3D 塊塊（站在奶油色圓盤上）。
- **判斷標籤：** 較好＝深綠膠囊＋✓；較差＝紅色膠囊＋✕。

## Characters

兩個角色共用同一套長相：杏桃色圓頭、深藍小圓點眼睛、小微笑、粉橘腮紅、檸檬黃領巾、二頭身、短圓手腳，3D 版有兩種材質：課程簡報沿用軟黏土霧面質感；新做的網頁用細毛絨植絨質感（像毛氈布偶，眼睛、嘴巴、手上道具維持光滑），同一頁不混用。2D 版是沒有外框線的純色塊貼圖。只用系統裡的五個顏色（#FFBE94、#4D86F7、#8EE3C8、#FFE17A、#16264A）。差別在三個地方：頭上的配件、頭頂的符號、手上的道具。

- **塊塊（Kuai Kuai）：設計師、美術編輯。** 薄荷色貝雷帽，頭頂一個深藍游標箭頭，亮藍色身體，抱著一枝大鉛筆。美編把一頁切成一塊一塊（圖塊、文字塊、色塊），排好就是版面。用在版面、設計、排版、課程教學的頁面。
- **點點（Dian Dian）：數位編輯。** 亮藍色頭戴式耳機（耳罩上有檸檬黃圓點），頭頂一個深藍 Wi-Fi 訊號，薄荷綠身體，抱著一台平板（螢幕上是播放鍵）。數編把排好的東西變成一點一點（像素點、點擊、節點），送上螢幕和平台。用在數位資源、平台上傳、影音、時程布達、系統工具的頁面。

3D 版放在主視覺位置（封面、章節分隔頁、網頁頁首）；2D 貼圖放在狀態提示（空狀態、完成、思考）。網頁頁首的做法是亮藍底，右側放大的去背半身角色，頭頂超出色底、下半身被色底下緣裁掉，不畫線條場景（細節見 kuaidian.md 的頁首角色區）；簡報章節分隔頁維持角色站在奶油色圓盤上。

要新增家族成員時守三條：頭部一個辨識配件、頭頂一個職務符號、手上一個職務道具；身體顏色從亮藍、薄荷、檸檬、杏桃裡挑一個還沒人用的；圓頭、眼睛、腮紅、領巾不變。

## Do's and Don'ts

- ✓ 主按鈕用杏桃色、字用深藍。
- ✓ 一頁一個重點，標題一句話講完，用「你」跟讀者說話。
- ✓ 繁體中文、全形標點；數字與中文之間空半形空格（約 3 小時 45 分）。
- ✓ 評論真實網站時講「取捨」，不批評品牌。
- ✕ 不要把杏桃色當文字色，也不要在杏桃色上放白字。
- ✕ 不要用深藍當大面積背景；大面積的藍一律用亮藍 #2A56C6。
- ✕ 不要加漸層、陰影很重的立體按鈕、emoji 或驚嘆號。
- ✕ 不要換字型，不要出現明體或楷體。
- ✕ 塊塊和點點都不要重新上色、拉長、裁掉頭，也不要在圖裡加字；一頁最多一隻，兩位不同框（介紹角色家族時例外）。
