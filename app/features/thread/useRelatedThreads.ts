import type { MaybeRefOrGetter } from 'vue';
import type { Thread } from '~/types/thread';
import { useThreads } from './useThreads';
import { useUserThreadData } from './useUserThreadData';

export type RelatedThread = {
  thread: Thread;
  sharedTags: string[];
  score: number;
};

export function useRelatedThreads(thread: MaybeRefOrGetter<Thread>, limit = 3) {
  const { threads } = useThreads();
  const { getEffectiveTags } = useUserThreadData();

  return computed<RelatedThread[]>(() => {
    const current = toValue(thread);
    const tags = new Set(getEffectiveTags(current));
    if (!tags.size) return [];

    return threads
      .filter((other) => other.url !== current.url)
      .map((other) => {
        const otherTags = getEffectiveTags(other);
        const sharedTags = otherTags.filter((t) => tags.has(t));
        const unionSize = tags.size + otherTags.length - sharedTags.length;
        // Jaccard：交集 / 聯集
        return { thread: other, sharedTags, score: unionSize ? sharedTags.length / unionSize : 0 };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score || b.sharedTags.length - a.sharedTags.length)
      .slice(0, limit);
  });
}
