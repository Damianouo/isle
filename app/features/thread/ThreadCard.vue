<script setup lang="ts">
import DisplayTime from '~/features/post/DisplayTime.vue';
import PostQuote from '~/features/post/PostQuote.vue';
import PostStats from '~/features/post/PostStats.vue';
import type { Thread } from '~/types/thread';
import ThreadTags from './ThreadTags.vue';
import { searchHitLabels, type SearchHit } from './useThreadSearch';
import { useUserThreadData } from './useUserThreadData';

const props = withDefaults(defineProps<{
  thread: Thread;
  index: number;
  hits?: SearchHit[];
  replyHitCount?: number;
  selectedTags?: string[];
}>(), {
  hits: () => [],
  replyHitCount: 0,
  selectedTags: () => [],
});

const emit = defineEmits<{ selectTag: [tag: string] }>();

const { getEntry } = useUserThreadData();
const hasNote = computed(() => !!getEntry(props.thread.url).note.trim());

const hitText = computed(() =>
  props.hits
    .map((hit) => (hit === 'replies' ? `${searchHitLabels.replies} ${props.replyHitCount} 則` : searchHitLabels[hit]))
    .join('、'),
);
</script>

<template>
  <!-- stretched link：整張卡可點，內部互動元素以 relative z-10 浮在連結之上 -->
  <article class="group relative flex flex-col gap-5 py-8">
    <NuxtLink
      :to="`/posts/${thread.id}`"
      :aria-label="thread.title"
      class="
        absolute inset-0 rounded-md outline-primary/25
        focus-visible:outline-3
      "
    />

    <div class="flex items-baseline gap-3 text-xs text-muted">
      <span class="font-serif text-sm font-bold text-highlighted tabular-nums">
        No.{{ String(index).padStart(2, '0') }}
      </span>
      <span>收藏於 <DisplayTime :datetime="thread.saved_at" /></span>
      <UIcon
        v-if="hasNote"
        name="i-lucide-notebook-pen"
        class="ml-auto size-4 self-center"
        aria-label="有筆記"
      />
    </div>

    <PostQuote
      :text="thread.post.text"
      clamp
    />

    <div class="flex flex-col gap-1 text-sm">
      <p
        class="
          font-bold text-highlighted decoration-primary decoration-2
          underline-offset-4
          group-hover:underline
        "
      >
        {{ thread.title }}
      </p>
      <p class="line-clamp-2 text-muted">
        {{ thread.summary }}
      </p>
    </div>

    <div class="mt-auto flex flex-col gap-3">
      <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
        <span class="font-semibold">@{{ thread.post.author }}</span>
        <PostStats
          :post="thread.post"
          :stats="['like_count', 'reply_count']"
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
        class="text-xs text-muted"
      >
        <UIcon
          name="i-lucide-search"
          class="size-3 align-middle"
        />
        命中於：{{ hitText }}
      </p>
    </div>
  </article>
</template>
