<script setup lang="ts">
import type { Thread } from '~/types/thread';

defineProps<{ thread: Thread }>();
</script>

<template>
  <section class="flex max-w-3xl flex-col gap-2 rounded-xl bg-elevated p-5">
    <p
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
    </p>
    <h1 class="text-lg font-semibold text-highlighted">
      {{ thread.title }}
    </h1>
    <p class="text-sm/relaxed text-toned">
      {{ thread.summary }}
    </p>
  </section>
</template>
