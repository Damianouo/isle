<script setup lang="ts">
import type { Thread } from '~/types/thread';
import { useUserThreadData } from './useUserThreadData';

const props = defineProps<{ thread: Thread }>();

const { getEffectiveTags } = useUserThreadData();
const tags = computed(() => getEffectiveTags(props.thread));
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
    <div class="flex flex-wrap gap-2">
      <UBadge
        v-for="tag in tags"
        :key="tag"
        :label="tag"
        variant="outline"
        color="neutral"
      />
    </div>
  </section>
</template>
