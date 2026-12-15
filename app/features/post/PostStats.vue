<script setup lang="ts">
import type { ThreadItem } from '~/types/thread';

type StatKey = 'like_count' | 'reply_count' | 'repost_count' | 'share_count';

withDefaults(defineProps<{
  post: ThreadItem;
  stats?: StatKey[];
}>(), {
  stats: () => ['like_count', 'reply_count', 'repost_count', 'share_count'],
});

const statMeta: Record<StatKey, { icon: string; label: string }> = {
  like_count: { icon: 'i-lucide-heart', label: '讚' },
  reply_count: { icon: 'i-lucide-message-circle', label: '回覆' },
  repost_count: { icon: 'i-lucide-refresh-ccw', label: '轉發' },
  share_count: { icon: 'i-lucide-send-horizontal', label: '分享' },
};

// 1000 以上顯示成 1.2K；無條件捨去，避免 999,950 這類被進位成 1000K
function formatCount(n: number) {
  if (n < 1000) return String(n);
  return `${Math.floor(n / 100) / 10}K`;
}
</script>

<template>
  <div class="flex items-center gap-4 text-sm text-muted tabular-nums">
    <span
      v-for="key in stats"
      :key="key"
      class="flex items-center gap-1"
      :aria-label="`${statMeta[key].label} ${post[key]}`"
    >
      <UIcon
        :name="statMeta[key].icon"
        class="size-3.5"
      />
      <template v-if="post[key]">{{ formatCount(post[key]) }}</template>
    </span>
  </div>
</template>
