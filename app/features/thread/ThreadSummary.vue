<script setup lang="ts">
import type { Thread } from '~/types/thread';

defineProps<{ thread: Thread }>();
</script>

<template>
  <section class="flex flex-col gap-2">
    <h2
      class="
        flex items-center gap-1.5 text-xs font-semibold tracking-[0.2em]
        text-muted
      "
    >
      <UIcon
        name="i-lucide-sparkles"
        class="size-3.5"
      />
      AI 摘要
    </h2>
    <p class="font-serif text-xl font-bold text-highlighted">
      {{ thread.title }}
    </p>
    <p class="text-sm/relaxed text-toned">
      {{ thread.summary }}
    </p>
  </section>
</template>
