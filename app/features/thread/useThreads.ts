import documentsJson from '~/data/threads_documents.json';
import itemsJson from '~/data/threads_items.json';
import type { Thread, ThreadDocument, ThreadItem } from '~/types/thread';

type RawThreadItem = Omit<ThreadItem, 'like_count' | 'reply_count' | 'repost_count' | 'share_count'> & {
  like_count: number | null;
  reply_count: number | null;
  repost_count: number | null;
  share_count: number | null;
};

// https://www.threads.com/@author/post/CODE → @author-CODE
export function urlToId(url: string): string {
  const match = url.match(/\/(@[^/]+)\/post\/([^/?#]+)/);
  if (!match) throw new Error(`Invalid thread url: ${url}`);
  return `${match[1]}-${match[2]}`;
}

function normalizeItem(item: RawThreadItem): ThreadItem {
  return {
    ...item,
    like_count: item.like_count ?? 0,
    reply_count: item.reply_count ?? 0,
    repost_count: item.repost_count ?? 0,
    share_count: item.share_count ?? 0,
  };
}

function buildThreads(): Thread[] {
  const items = (itemsJson as RawThreadItem[]).map(normalizeItem);
  const postsByUrl = new Map<string, ThreadItem>();
  const repliesBySource = new Map<string, ThreadItem[]>();
  for (const item of items) {
    if (item.type === 'post') {
      postsByUrl.set(item.url, item);
    } else {
      const list = repliesBySource.get(item.source_url) ?? [];
      list.push(item);
      repliesBySource.set(item.source_url, list);
    }
  }

  return (documentsJson as ThreadDocument[]).flatMap((doc) => {
    const post = postsByUrl.get(doc.url);
    if (!post) {
      console.warn(`[useThreads] missing post for ${doc.url}`);
      return [];
    }
    return [{ ...doc, id: urlToId(doc.url), post, replies: repliesBySource.get(doc.url) ?? [] }];
  });
}

// 靜態資料，模組層只建一次
const threads: readonly Thread[] = buildThreads();
const threadsById = new Map(threads.map((t) => [t.id, t]));

export function useThreads() {
  return {
    threads,
    getThread: (id: string) => threadsById.get(id),
  };
}
