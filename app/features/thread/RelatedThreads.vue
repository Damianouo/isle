<script setup lang="ts">
import type { Thread } from '~/types/thread';
import { useRelatedThreads } from './useRelatedThreads';

const props = defineProps<{ thread: Thread }>();

const related = useRelatedThreads(() => props.thread);
</script>

<template>
  <section
    v-if="related.length"
    class="flex flex-col gap-2"
  >
    <h2
      class="
        border-b-4 border-double pb-2 font-serif text-2xl font-bold
        text-highlighted
      "
    >
      延伸閱讀
    </h2>
    <!-- 欄數跟著實際篇數，避免只有一兩篇時留下空欄 -->
    <ul
      :class="[
        'grid divide-y',
        related.length > 1 && 'md:divide-x md:divide-y-0',
        related.length === 2 && 'md:grid-cols-2',
        related.length >= 3 && 'md:grid-cols-3',
        related.length === 1 && 'max-w-2xl',
      ]"
    >
      <li
        v-for="{ thread: other, sharedTags } in related"
        :key="other.id"
        class="
          py-5
          md:px-6
          md:first:pl-0
          md:last:pr-0
        "
      >
        <NuxtLink
          :to="`/posts/${other.id}`"
          class="
            group flex flex-col gap-2 rounded-md outline-primary/25
            focus-visible:outline-3
          "
        >
          <span class="text-xs text-muted">共同標籤：{{ sharedTags.join('、') }}</span>
          <span
            class="
              font-serif text-lg font-bold text-highlighted decoration-primary
              decoration-2 underline-offset-4
              group-hover:underline
            "
          >
            {{ other.title }}
          </span>
          <span class="line-clamp-3 text-sm text-muted">{{ other.post.text }}</span>
        </NuxtLink>
      </li>
    </ul>
  </section>
</template>
