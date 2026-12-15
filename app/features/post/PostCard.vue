<script setup lang="ts">
import type { ThreadItem } from '~/types/thread';
import AuthorAvatar from './AuthorAvatar.vue';
import DisplayTime from './DisplayTime.vue';
import PostStats from './PostStats.vue';

withDefaults(defineProps<{
  post: ThreadItem;
  isAuthor?: boolean;
}>(), {
  isAuthor: false,
});
</script>

<template>
  <section class="grid grid-cols-[2rem_1fr] gap-x-3 py-5">
    <!-- 名稱就在旁邊，頭像只是視覺辨識，對輔助技術隱藏 -->
    <AuthorAvatar
      :author="post.author"
      aria-hidden="true"
    />

    <div class="flex min-w-0 flex-col gap-1.5">
      <div class="flex items-center gap-3 text-sm">
        <span class="truncate font-semibold text-highlighted">@{{ post.author }}</span>
        <UBadge
          v-if="isAuthor"
          label="作者"
          size="sm"
          variant="outline"
          class="rounded-full"
        />
        <DisplayTime
          :datetime="post.published_at"
          class="shrink-0 text-muted"
        />
        <UButton
          class="hit-area ml-auto"
          variant="ghost"
          color="neutral"
          size="xs"
          icon="i-lucide-arrow-up-right"
          :to="post.url"
          target="_blank"
          aria-label="在 Threads 開啟"
        />
      </div>

      <p class="whitespace-pre-line">
        {{ post.text }}
      </p>

      <PostStats
        :post="post"
        :stats="['like_count', 'reply_count']"
        class="mt-1"
      />
    </div>
  </section>
</template>
