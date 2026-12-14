import type { MaybeRefOrGetter } from 'vue';
import type { Thread } from '~/types/thread';
import { useUserThreadData } from './useUserThreadData';

export type SearchHit = 'post' | 'replies' | 'title' | 'summary' | 'keyPoints' | 'tags' | 'note';

export const searchHitLabels: Record<SearchHit, string> = {
  post: '原文',
  replies: '回覆',
  title: '標題',
  summary: '摘要',
  keyPoints: '重點',
  tags: '標籤',
  note: '筆記',
};

export type ThreadSearchResult = {
  thread: Thread;
  hits: SearchHit[];
  replyHitCount: number;
};

const lower = (s: string) => s.toLowerCase();

// 靜態欄位只需轉一次小寫
const staticFieldsCache = new WeakMap<Thread, { post: string; replies: string[]; title: string; summary: string; keyPoints: string }>();
function getStaticFields(thread: Thread) {
  let fields = staticFieldsCache.get(thread);
  if (!fields) {
    fields = {
      post: lower(thread.post.text),
      replies: thread.replies.map((r) => lower(r.text)),
      title: lower(thread.title),
      summary: lower(thread.summary),
      keyPoints: lower(thread.key_points.map((kp) => `${kp.tag} ${kp.content}`).join('\n')),
    };
    staticFieldsCache.set(thread, fields);
  }
  return fields;
}

export function parseTerms(query: string) {
  return lower(query).split(/\s+/).filter(Boolean);
}

export function useThreadSearch(
  threads: MaybeRefOrGetter<readonly Thread[]>,
  query: MaybeRefOrGetter<string>,
  requiredTags: MaybeRefOrGetter<string[]>,
) {
  const { getEntry, getEffectiveTags } = useUserThreadData();

  return computed<ThreadSearchResult[]>(() => {
    const terms = parseTerms(toValue(query));
    const tagsFilter = toValue(requiredTags);

    return toValue(threads).flatMap((thread) => {
      const effectiveTags = getEffectiveTags(thread);
      if (!tagsFilter.every((t) => effectiveTags.includes(t))) return [];
      if (!terms.length) return [{ thread, hits: [], replyHitCount: 0 }];

      const fields = getStaticFields(thread);
      const texts: Record<Exclude<SearchHit, 'replies'>, string> = {
        post: fields.post,
        title: fields.title,
        summary: fields.summary,
        keyPoints: fields.keyPoints,
        tags: lower(effectiveTags.join('\n')),
        note: lower(getEntry(thread.url).note),
      };
      const haystack = [...Object.values(texts), ...fields.replies].join('\n');
      // 多個關鍵字為 AND：每個詞都要在這串某處出現
      if (!terms.every((term) => haystack.includes(term))) return [];

      const matchesAny = (text: string) => terms.some((term) => text.includes(term));
      const hits: SearchHit[] = (Object.keys(texts) as (keyof typeof texts)[]).filter((key) => matchesAny(texts[key]));
      const replyHitCount = fields.replies.filter(matchesAny).length;
      if (replyHitCount) hits.splice(1, 0, 'replies');

      return [{ thread, hits, replyHitCount }];
    });
  });
}
