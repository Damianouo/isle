# Posts 頁實作計畫

目標：把 `app/data/threads_documents.json`（LLM 整理的串摘要）與 `app/data/threads_items.json`（原始貼文與回覆）呈現成可搜尋、可標註的 Threads 珍藏工具。

## 已定案的決策

- 列表卡片以**原文**為主，LLM summary 為輔
- 持久化只用 **localStorage**，不做後端、暫不做匯出／匯入備份
- 搜尋做在**前端**
- 個人筆記與自訂 tag **只掛在整串**（document）上
- 「收藏集」以自訂 tag 取代；tag 只做**新增時自動完成**，不做管理面板
- 不做：已讀狀態、Markdown 匯出、tag 雲、時間軸

## 資料現況與注意事項

- 一串 = 一筆 document；items 以 `source_url` 指回該串主文 url，reply 無巢狀
- **兩層 tag**
  - `document.tags`：主題 tag（列表篩選、推薦用）
  - `item.tags`：對應該串 `key_points[].tag`（只在詳情頁篩回覆用）
- `key_points[].source_urls` ↔ `item.url` 可完全對上 → 引用跳轉
- 部分 reply 的互動數為 `null` → 一律視為 0
- `text` 的 UI 雜訊已清除；連結預覽文字（如 `tw.coupang.com\n…`）保留
- 真實資料沒有 `imgSrc` → 依 author 雜湊挑 `assets/images/avatars` 其中一張

---

## Phase 1：資料層

### 1.1 型別 `app/types/thread.ts`

```ts
type KeyPoint = { tag: string; content: string; source_urls: string[] };

type ThreadDocument = {
  url: string; title: string; summary: string;
  tags: string[]; key_points: KeyPoint[]; saved_at: string;
};

type ThreadItem = {
  url: string; source_url: string; type: 'post' | 'reply';
  author: string; published_at: string; text: string; tags: string[];
  like_count: number; reply_count: number; repost_count: number; share_count: number;
};

type Thread = ThreadDocument & {
  id: string;            // 由 url 產生：@author-postCode
  post: ThreadItem;
  replies: ThreadItem[];
};
```

- 舊的 `app/types/post.ts` 在 Phase 2 完成後移除，`PostCard` 改吃 `ThreadItem`

### 1.2 `app/features/thread/useThreads.ts`

- import 兩份 JSON，join 成 `Thread[]`
- 正規化：`null` 互動數 → 0
- `urlToId(url)` / 依 id 查詢 `getThread(id)`
- 匯出 `threads`（readonly）

### 1.3 `app/features/thread/useUserThreadData.ts`

- 依賴：`pnpm add @vueuse/core`（使用 `useLocalStorage`）
- localStorage key：`isle:user-thread-data`

```ts
type UserThreadData = {
  version: 1;
  threads: Record<string /* thread url */, {
    note: string;
    tags: string[];
    hiddenAiTags: string[];
  }>;
};
```

- 讀取時用 `initOnMounted: true` 避免 SSR hydration mismatch
- 提供：`getNote / setNote`、`addTag / removeTag`、`hideAiTag / restoreAiTag`、`allUserTags`（自動完成來源）

### 1.4 `effectiveTags(thread)`

- `document.tags − hiddenAiTags + 自訂 tags`（去重）
- 列表篩選、搜尋、相關推薦統一使用

### 1.5 移除 mock

- `app/constant.ts` 的 `postsData` 改由 `useThreads` 取代，完成後刪除

**驗收**：`pnpm typecheck` 通過；兩個頁面改用新資料後能正常渲染 6 串。

---

## Phase 2：詳情頁 `/posts/[postId]`

### 2.1 版面（由上而下）

1. 主文 `PostCard`
2. AI 摘要區 `ThreadSummary.vue`：title、summary、有效 tag
3. 個人區（Phase 4 再加）
4. Key points 區 `KeyPointList.vue`
5. 回覆工具列：排序選單、目前的 key point 篩選 chips、清除
6. 回覆列表
7. 相關討論（Phase 5）

### 2.2 Key point 篩選

- 每個 key point 顯示 tag、content、「n 則來源」
- 點 tag 切換選取（可複選），回覆列表只顯示 `item.tags` 與選取項有交集者
- 狀態存在 `?kp=` query

### 2.3 引用跳轉

- 每則 reply 的 DOM id = `reply-${urlToId(url)}`
- 點「來源」→ 清掉 key point 篩選（避免目標被濾掉）→ `scrollIntoView` → 暫時高亮 2 秒
- 主文 url 出現在 source_urls 時捲到主文

### 2.4 回覆排序

- 選項：最多讚（預設）、最新、最舊、按重點分組
- 分組模式：依 key_points 順序分段，一則 reply 可出現在多組；沒有 tag 的放「其他」
- 狀態存在 `?sort=` query

### 2.5 原 PO 徽章

- `reply.author === thread.post.author` → `PostCard` 顯示「作者」badge

### 2.6 找不到 id

- `createError({ statusCode: 404 })`

**驗收**：點 key point 會過濾回覆；點來源會捲到對應的 reply 並高亮；4 種排序都正確；oyhuahua 與 wangchi_1211 的回覆有作者徽章。

---

## Phase 3：列表頁 `/posts`

### 3.1 卡片 `ThreadCard.vue`

- 主體：主文 `PostCard`（原文、作者、時間、互動數）
- 輔助：summary 以淡色顯示，預設截 2 行，可展開
- 底部：有效 tag（AI tag 為 outline，自訂 tag 為實心）、回覆數
- 點 tag → 加入篩選（`@click.stop`，不觸發進入詳情）

### 3.2 搜尋 `useThreadSearch.ts`

- 範圍：主文與回覆 text、title、summary、key_points.content、有效 tag、筆記
- 比對：小寫化 + `includes`，空白分隔的多個關鍵字為 AND
- 結果在卡片上標出命中來源（例如「命中於：回覆、筆記」）
- 輸入 debounce 200ms

### 3.3 篩選與排序

- 主題 tag 複選（AND），選項來自全部有效 tag
- 排序：最新儲存（預設）、發文時間、讚數、回覆數

### 3.4 URL query 同步

- `?q=&tags=a,b&sort=saved` ↔ 頁面狀態，用 `router.replace` 避免塞滿歷史紀錄

### 3.5 空狀態

- 無結果時顯示提示和「清除篩選」按鈕

**驗收**：搜尋「真空」能找到好市多那串；選取 tag 會過濾列表；重新整理後 query 狀態仍在；返回列表時狀態保留。

---

## Phase 4：個人層（筆記與自訂 tag）

### 4.1 `ThreadNote.vue`（詳情頁）

- `UTextarea`，輸入時 debounce 自動存，顯示「已儲存」提示
- 用 `<ClientOnly>` 包住

### 4.2 `ThreadTagEditor.vue`（詳情頁）

- 顯示有效 tag：AI tag 可隱藏（×），已隱藏的可在摺疊區還原
- 新增自訂 tag：`UInputMenu`，選項 = 全部 AI tag + `allUserTags`，可直接建立新的 tag
- 新增時去除前後空白，並忽略重複

### 4.3 列表頁整合

- 卡片 tag、篩選選項、搜尋範圍都改用有效 tag 與筆記（Phase 1.4 已備好）
- 有筆記的卡片顯示筆記 icon

**驗收**：加入自訂 tag「生活技巧」後，列表能用它篩選；寫筆記後重新整理仍在，且搜尋得到。

---

## Phase 5：相關討論

- `useRelatedThreads(thread)`：對其他串計算有效 tag 的 Jaccard 相似度，取 > 0 的前 3 名
- 詳情頁底部顯示 title、共同 tag；沒有結果時整區不渲染

**驗收**：替兩串加上相同的自訂 tag 後，會互相出現在相關討論中。

---

## 檔案總覽

| 檔案 | 動作 |
| --- | --- |
| `app/types/thread.ts` | 新增 |
| `app/types/post.ts` | 刪除（Phase 2 後） |
| `app/constant.ts` | 刪除 `postsData` |
| `app/features/thread/useThreads.ts` | 新增 |
| `app/features/thread/useUserThreadData.ts` | 新增 |
| `app/features/thread/useThreadSearch.ts` | 新增 |
| `app/features/thread/useRelatedThreads.ts` | 新增 |
| `app/features/thread/ThreadCard.vue` | 新增 |
| `app/features/thread/ThreadSummary.vue` | 新增 |
| `app/features/thread/KeyPointList.vue` | 新增 |
| `app/features/thread/ThreadNote.vue` | 新增 |
| `app/features/thread/ThreadTagEditor.vue` | 新增 |
| `app/features/post/PostCard.vue` | 改吃 `ThreadItem`、作者徽章、avatar 雜湊 |
| `app/pages/posts/index.vue` | 改寫 |
| `app/pages/posts/[postId].vue` | 改寫 |

## 之後再說

- localStorage 匯出／匯入備份
- tag 管理面板（改名、合併、刪除）
- 資料變多後改用 MiniSearch（中文需自訂 tokenizer）
- 連結預覽文字轉成可點連結
- 清理腳本移進 `scripts/`，接到 threads_collector 流程
