<script setup lang="ts">
import PostCard from '~/features/post/PostCard.vue';
import type { Thread } from '~/types/thread';
import ThreadTags from './ThreadTags.vue';
import { searchHitLabels, type SearchHit } from './useThreadSearch';

const props = withDefaults(defineProps<{
  thread: Thread;
  hits?: SearchHit[];
  replyHitCount?: number;
  selectedTags?: string[];
}>(), {
  hits: () => [],
  replyHitCount: 0,
  selectedTags: () => [],
});

const emit = defineEmits<{ selectTag: [tag: string] }>();

const summaryExpanded = ref(false);

const hitText = computed(() =>
  props.hits
    .map((hit) => (hit === 'replies' ? `${searchHitLabels.replies} ${props.replyHitCount} 則` : searchHitLabels[hit]))
    .join('、'),
);
</script>

<template>
  <!-- stretched link：整張卡可點，內部互動元素以 relative z-10 浮在連結之上 -->
  <article class="relative">
    <NuxtLink
      :to="`/posts/${thread.id}`"
      :aria-label="thread.title"
      class="absolute inset-0"
    />

    <PostCard :post="thread.post" />

    <div
      class="
        flex flex-col gap-3 px-4 pb-4
        md:px-6
      "
    >
      <div class="rounded-xl bg-muted p-3 text-sm text-muted">
        <div class="mb-1 flex items-center gap-1">
          <UIcon
            name="i-lucide-sparkles"
            class="size-4"
          />
          <span class="font-bold">{{ thread.title }}</span>
        </div>
        <p :class="!summaryExpanded && 'line-clamp-2'">
          {{ thread.summary }}
        </p>
        <UButton
          :label="summaryExpanded ? '收合' : '展開'"
          variant="link"
          color="neutral"
          size="xs"
          class="relative z-10 px-0"
          @click.stop.prevent="summaryExpanded = !summaryExpanded"
        />
      </div>

      <ThreadTags
        :thread="thread"
        :selected="selectedTags"
        clickable
        class="relative z-10 w-fit"
        @select="emit('selectTag', $event)"
      />

      <p
        v-if="hits.length"
        class="text-sm text-muted"
      >
        <UIcon
          name="i-lucide-search"
          class="size-3.5 align-middle"
        />
        命中於：{{ hitText }}
      </p>
    </div>
  </article>
</template>
