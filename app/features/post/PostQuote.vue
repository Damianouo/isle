<script setup lang="ts">
withDefaults(defineProps<{
  text: string;
  size?: 'md' | 'lg';
  // 列表卡片要截斷，詳細頁顯示全文
  clamp?: boolean;
}>(), {
  size: 'md',
  clamp: false,
});
</script>

<template>
  <!-- 「」放在左上與右下，把原文框在引號內；截斷時」仍留在框角 -->
  <blockquote
    :class="[
      'grid grid-cols-[auto_1fr_auto] font-serif font-semibold text-highlighted',
      size === 'lg' ? `
        gap-x-2
        md:gap-x-3
      ` : 'gap-x-1.5',
    ]"
  >
    <span
      aria-hidden="true"
      :class="[
        'self-start leading-none text-primary',
        size === 'lg' ? `
          text-3xl
          md:text-4xl
        ` : 'text-2xl',
      ]"
    >「</span>
    <p
      :class="[
        'whitespace-pre-line',
        size === 'lg' ? `
          text-2xl/relaxed
          md:text-3xl/relaxed
        ` : 'text-xl/relaxed',
        clamp && 'line-clamp-5',
      ]"
    >
      {{ text }}
    </p>
    <span
      aria-hidden="true"
      :class="[
        'self-end leading-none text-primary',
        size === 'lg' ? `
          text-3xl
          md:text-4xl
        ` : 'text-2xl',
      ]"
    >」</span>
  </blockquote>
</template>
