<script setup lang="ts">
import type { AvatarProps } from '@nuxt/ui';

const props = withDefaults(defineProps<{
  author: string;
  size?: AvatarProps['size'];
}>(), {
  size: 'md',
});

// 真實資料沒有頭貼：用帳號縮寫，顏色依名稱固定。
// 避開紅、玫瑰、粉、桃紅：太接近主色，主色已用於選中與作者
// Tailwind 要看到完整 class 字串才會產生，所以逐條寫出
const PALETTE = [
  'bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-200',
  'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200',
  'bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-200',
  'bg-lime-100 text-lime-800 dark:bg-lime-950 dark:text-lime-200',
  'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-200',
  'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200',
  'bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-200',
  'bg-cyan-100 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-200',
  'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-200',
  'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200',
  'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200',
  'bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-200',
  'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-200',
  'bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-200',
  'bg-stone-200 text-stone-800 dark:bg-stone-800 dark:text-stone-200',
];

const initials = computed(() => props.author.replace(/[^a-z0-9]/gi, '').slice(0, 2).toUpperCase() || '?');
const color = computed(() => {
  // FNV-1a：用 *31 的話 31 % 15 = 1，結果只剩字元碼加總，顏色會擠在少數幾色
  let hash = 0x811C9DC5;
  for (const ch of props.author) {
    hash = Math.imul(hash ^ ch.charCodeAt(0), 0x01000193) >>> 0;
  }
  return PALETTE[hash % PALETTE.length];
});
</script>

<template>
  <UAvatar
    :text="initials"
    :alt="`@${author}`"
    :size="size"
    :class="color"
    :ui="{ fallback: 'font-semibold text-current' }"
  />
</template>
