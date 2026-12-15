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

    <!-- 原文與作者是同一層，AI 內容放進淡底區塊，我的資料（標籤、筆記）在最下面 -->
    <div class="flex flex-col gap-3">
      <PostQuote
        :text="thread.post.text"
        clamp
      />
      <div
        class="flex flex-wrap items-center gap-x-4 gap-y-1 px-7.5 text-sm"
      >
        <span class="font-semibold text-highlighted">@{{ thread.post.author }}</span>
        <PostStats
          :post="thread.post"
          :stats="['like_count', 'reply_count']"
        />
      </div>
    </div>

    <div
      class="mt-auto flex flex-col gap-1.5 rounded-xl bg-elevated p-4 text-sm"
    >
      <span class="flex items-center gap-1.5 text-xs text-muted">
        <UIcon
          name="i-lucide-sparkles"
          class="size-3.5"
        />
        AI 摘要
      </span>
      <p
        class="
          font-semibold text-highlighted decoration-primary decoration-2
          underline-offset-4
          group-hover:underline
        "
      >
        {{ thread.title }}
      </p>
      <p class="line-clamp-2 text-toned">
        {{ thread.summary }}
      </p>
    </div>

    <div class="flex flex-col gap-3">
      <!-- 標籤與收藏資訊都是「我的資料」，同一列；標籤換行時收藏資訊對齊最後一行 -->
      <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <ThreadTags
          :thread="thread"
          :selected="selectedTags"
          clickable
          class="relative z-10 w-fit"
          @select="emit('selectTag', $event)"
        />
        <div
          class="
            ms-auto flex items-center gap-x-3 py-0.5 text-xs whitespace-nowrap
            text-muted
          "
        >
          <span>收藏於 <DisplayTime :datetime="thread.saved_at" /></span>
          <span
            v-if="hasNote"
            class="flex items-center gap-1"
          >
            <UIcon
              name="i-lucide-notebook-pen"
              class="size-3.5"
            />
            有筆記
          </span>
        </div>
      </div>

      <p
        v-if="hits.length"
        class="flex items-center justify-end gap-1 text-xs text-muted"
      >
        <UIcon
          name="i-lucide-search"
          class="size-3.5 shrink-0"
        />
        命中於：{{ hitText }}
      </p>
    </div>
  </article>
</template>
