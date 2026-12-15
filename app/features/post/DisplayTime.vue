<script setup lang="ts">
const props = defineProps<{ datetime: string }>();

// 一週內顯示相對時間，更早的顯示日期（今年不顯示年份）
const WEEK = 7 * 24 * 60 * 60 * 1000;
const date = computed(() => new Date(props.datetime));
const isRecent = computed(() => Date.now() - date.value.getTime() < WEEK);
const isThisYear = computed(() => date.value.getFullYear() === new Date().getFullYear());
// 依使用者時區格式化，只在瀏覽器端算，避免與 SSR 時區不同造成 hydration mismatch
const fullDateTime = ref<string>();
onMounted(() => {
  fullDateTime.value = date.value.toLocaleString('zh-TW', { dateStyle: 'long', timeStyle: 'short' });
});
</script>

<template>
  <NuxtTime
    :datetime="datetime"
    locale="zh-TW"
    :title="fullDateTime"
    v-bind="isRecent
      ? { relative: true, numeric: 'auto' }
      : { year: isThisYear ? undefined : 'numeric', month: 'long', day: 'numeric' }"
  />
</template>
