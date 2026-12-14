<script setup lang="ts">
import type { Thread } from '~/types/thread';
import ThreadTags from './ThreadTags.vue';

defineProps<{ thread: Thread }>();
</script>

<template>
  <section class="flex flex-col gap-3">
    <div class="flex items-center gap-2 text-sm text-muted">
      <UIcon
        name="i-lucide-sparkles"
        class="size-4"
      />
      AI 摘要
    </div>
    <h2 class="text-xl font-bold text-highlighted">
      {{ thread.title }}
    </h2>
    <p class="text-toned">
      {{ thread.summary }}
    </p>
    <ThreadTags :thread="thread" />
  </section>
</template>
