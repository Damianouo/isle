import type { Thread } from '~/types/thread';

export const THREAD_SORTS = ['saved', 'published', 'likes', 'replies'] as const;
export type ThreadSort = typeof THREAD_SORTS[number];

export const threadSortOptions: { label: string; value: ThreadSort }[] = [
  { label: '最新儲存', value: 'saved' },
  { label: '發文時間', value: 'published' },
  { label: '最多讚', value: 'likes' },
  { label: '最多回覆', value: 'replies' },
];

const comparators: Record<ThreadSort, (a: Thread, b: Thread) => number> = {
  saved: (a, b) => Date.parse(b.saved_at) - Date.parse(a.saved_at),
  published: (a, b) => Date.parse(b.post.published_at) - Date.parse(a.post.published_at),
  likes: (a, b) => b.post.like_count - a.post.like_count,
  replies: (a, b) => b.post.reply_count - a.post.reply_count,
};

export function sortThreads<T extends { thread: Thread }>(list: T[], sort: ThreadSort): T[] {
  return [...list].sort((a, b) => comparators[sort](a.thread, b.thread));
}
