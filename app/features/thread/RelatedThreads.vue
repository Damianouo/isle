<script setup lang="ts">
import type { Thread } from '~/types/thread';
import { useRelatedThreads } from './useRelatedThreads';

const props = defineProps<{ thread: Thread }>();

const related = useRelatedThreads(() => props.thread);
</script>

<template>
  <section
    v-if="related.length"
    class="flex flex-col gap-3"
  >
    <h2 class="text-lg font-bold text-highlighted">
      相關討論
    </h2>
    <ul class="flex flex-col gap-2">
      <li
        v-for="{ thread: other, sharedTags } in related"
        :key="other.id"
      >
        <NuxtLink
          :to="`/posts/${other.id}`"
          class="
            flex flex-col gap-2 rounded-xl border p-3 transition-colors
            hover:bg-elevated
          "
        >
          <span class="font-bold text-highlighted">{{ other.title }}</span>
          <div class="flex flex-wrap gap-1">
            <UBadge
              v-for="tag in sharedTags"
              :key="tag"
              :label="tag"
              variant="soft"
              color="neutral"
              size="sm"
            />
          </div>
        </NuxtLink>
      </li>
    </ul>
  </section>
</template>
