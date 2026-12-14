import type { KeyPoint, ThreadItem } from '~/types/thread';

export const REPLY_SORTS = ['likes', 'newest', 'oldest', 'grouped'] as const;
export type ReplySort = typeof REPLY_SORTS[number];

export const replySortOptions: { label: string; value: ReplySort }[] = [
  { label: '最多讚', value: 'likes' },
  { label: '最新', value: 'newest' },
  { label: '最舊', value: 'oldest' },
  { label: '按重點分組', value: 'grouped' },
];

export type ReplyGroup = { tag: string | null; replies: ThreadItem[] };

const time = (item: ThreadItem) => Date.parse(item.published_at);

const comparators: Record<Exclude<ReplySort, 'grouped'>, (a: ThreadItem, b: ThreadItem) => number> = {
  likes: (a, b) => b.like_count - a.like_count || time(a) - time(b),
  newest: (a, b) => time(b) - time(a),
  oldest: (a, b) => time(a) - time(b),
};

export function filterRepliesByTags(replies: ThreadItem[], tags: string[]) {
  if (!tags.length) return replies;
  return replies.filter((r) => r.tags.some((t) => tags.includes(t)));
}

// 回傳一律為分組；非分組模式只有一組 tag=null
export function groupReplies(
  replies: ThreadItem[],
  sort: ReplySort,
  keyPoints: KeyPoint[],
  selectedTags: string[],
): ReplyGroup[] {
  if (sort !== 'grouped') {
    return [{ tag: null, replies: [...replies].sort(comparators[sort]) }];
  }

  const sorted = [...replies].sort(comparators.likes);
  const tags = keyPoints.map((kp) => kp.tag).filter((t) => !selectedTags.length || selectedTags.includes(t));
  // 一則回覆可屬多個重點，會出現在多組
  const groups: ReplyGroup[] = tags
    .map((tag) => ({ tag, replies: sorted.filter((r) => r.tags.includes(tag)) }))
    .filter((g) => g.replies.length);

  const allKpTags = new Set(keyPoints.map((kp) => kp.tag));
  const others = sorted.filter((r) => !r.tags.some((t) => allKpTags.has(t)));
  if (others.length && !selectedTags.length) groups.push({ tag: null, replies: others });

  return groups;
}
