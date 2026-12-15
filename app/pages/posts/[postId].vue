<script setup lang="ts">
import { usePreferredReducedMotion } from '@vueuse/core';
import { avatarImage } from '~/assets/images/avatars';
import DisplayTime from '~/features/post/DisplayTime.vue';
import PostCard from '~/features/post/PostCard.vue';
import PostQuote from '~/features/post/PostQuote.vue';
import PostStats from '~/features/post/PostStats.vue';
import KeyPointList from '~/features/thread/KeyPointList.vue';
import RelatedThreads from '~/features/thread/RelatedThreads.vue';
import { filterRepliesByTags, groupReplies, REPLY_SORTS, replySortOptions } from '~/features/thread/replySort';
import ThreadNote from '~/features/thread/ThreadNote.vue';
import ThreadSummary from '~/features/thread/ThreadSummary.vue';
import ThreadTagEditor from '~/features/thread/ThreadTagEditor.vue';
import ThreadTags from '~/features/thread/ThreadTags.vue';
import { urlToId, useThreads } from '~/features/thread/useThreads';

const route = useRoute();
const router = useRouter();
const { getThread } = useThreads();
const thread = getThread(String(route.params.postId));
if (!thread) {
  throw createError({ statusCode: 404, statusMessage: 'Thread not found' });
}

// 回覆依發文時間編號，不隨排序改變，重點來源才能對得上
const replyNumbers = new Map<string, string>([
  [thread.post.url, '主文'],
  ...[...thread.replies]
    .sort((a, b) => Date.parse(a.published_at) - Date.parse(b.published_at))
    .map((r, i): [string, string] => [r.url, String(i + 1).padStart(2, '0')]),
]);

// 真實資料沒有頭像，依作者名稱固定挑一張
const avatars = Object.values(avatarImage);
const authorHash = [...thread.post.author].reduce((acc, ch) => (acc * 31 + ch.charCodeAt(0)) >>> 0, 0);
const authorAvatar = avatars[authorHash % avatars.length];

const sort = useQueryEnum('sort', REPLY_SORTS, 'likes');
const kpQuery = useQueryList('kp');
const validKpTags = new Set(thread.key_points.map((kp) => kp.tag));
const selectedKps = computed({
  get: () => kpQuery.value.filter((t) => validKpTags.has(t)),
  set: (tags) => {
    kpQuery.value = tags;
  },
});

const filteredReplies = computed(() => filterRepliesByTags(thread.replies, selectedKps.value));
const groups = computed(() => groupReplies(filteredReplies.value, sort.value, thread.key_points, selectedKps.value));

const reducedMotion = usePreferredReducedMotion();
const highlightedUrl = ref<string | null>(null);
let highlightTimer: ReturnType<typeof setTimeout> | undefined;

async function jumpTo(url: string) {
  // 先清掉篩選，避免目標回覆被濾掉
  if (selectedKps.value.length) {
    await router.replace({ query: { ...route.query, kp: undefined } });
    await nextTick();
  }
  // 分組模式下同一則可能出現多次，捲到第一個
  const el = document.querySelector(`[data-item-id="${CSS.escape(urlToId(url))}"]`);
  el?.scrollIntoView({ behavior: reducedMotion.value === 'reduce' ? 'auto' : 'smooth', block: 'center' });

  highlightedUrl.value = url;
  clearTimeout(highlightTimer);
  highlightTimer = setTimeout(() => {
    highlightedUrl.value = null;
  }, 2000);
}

onBeforeUnmount(() => clearTimeout(highlightTimer));

const itemClass = (url: string) => [
  'transition-colors duration-500',
  highlightedUrl.value === url && 'bg-primary/10',
];

function filterByTag(tag: string) {
  router.push({ path: '/posts', query: { tags: tag } });
}
</script>

<template>
  <article class="flex flex-col gap-10 pt-8">
    <header class="flex flex-col gap-6 border-b pb-8">
      <UButton
        to="/posts"
        label="所有收藏"
        icon="i-lucide-arrow-left"
        variant="link"
        color="neutral"
        size="sm"
        class="w-fit px-0"
      />

      <div
        :data-item-id="thread.id"
        :class="[itemClass(thread.post.url), 'max-w-3xl rounded-md py-4']"
      >
        <PostQuote
          :text="thread.post.text"
          size="lg"
        />
      </div>

      <div
        class="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm"
      >
        <UAvatar
          :src="authorAvatar"
          size="sm"
          loading="lazy"
        />
        <span class="font-semibold text-highlighted">@{{ thread.post.author }}</span>
        <DisplayTime
          :datetime="thread.post.published_at"
          class="text-muted"
        />
        <PostStats :post="thread.post" />
        <UButton
          :to="thread.post.url"
          target="_blank"
          label="在 Threads 開啟"
          trailing-icon="i-lucide-arrow-up-right"
          variant="outline"
          color="neutral"
          size="sm"
          class="ml-auto"
        />
      </div>

      <ThreadTags
        :thread="thread"
        clickable
        @select="filterByTag"
      />
    </header>

    <div
      class="
        grid gap-10
        lg:grid-cols-12 lg:gap-12
      "
    >
      <aside
        class="
          flex flex-col gap-8 self-start
          lg:sticky lg:top-24 lg:order-last lg:col-span-4
          lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto lg:pr-1
        "
      >
        <!-- AI 產出（摘要、重點）一塊淡底，使用者自己的標籤與筆記留在白底 -->
        <div class="flex flex-col gap-6 rounded-xl bg-elevated p-5">
          <ThreadSummary :thread="thread" />
          <KeyPointList
            v-model="selectedKps"
            :thread="thread"
            :numbers="replyNumbers"
            @jump="jumpTo"
          />
        </div>
        <ClientOnly>
          <div class="flex flex-col gap-8">
            <ThreadTagEditor :thread="thread" />
            <ThreadNote :thread="thread" />
          </div>
        </ClientOnly>
      </aside>

      <section
        class="
          flex flex-col
          lg:col-span-8
        "
      >
        <div class="flex flex-wrap items-center gap-3 border-b pb-2">
          <h2 class="text-xl font-semibold text-highlighted">
            回覆
          </h2>
          <span class="text-sm text-muted tabular-nums">
            {{ filteredReplies.length }} / {{ thread.replies.length }}
          </span>
          <UButton
            v-if="selectedKps.length"
            label="清除重點篩選"
            icon="i-lucide-x"
            variant="ghost"
            color="neutral"
            size="sm"
            @click="selectedKps = []"
          />
          <USelect
            v-model="sort"
            :items="replySortOptions"
            variant="ghost"
            class="ml-auto w-36"
            aria-label="回覆排序"
          />
        </div>

        <template
          v-for="group in groups"
          :key="group.tag ?? '__others'"
        >
          <h3
            v-if="sort === 'grouped'"
            class="
              mt-6 border-b pb-2 text-xs font-semibold tracking-[0.2em]
              text-muted
            "
          >
            {{ group.tag ?? '其他' }}
            <span class="ml-1 tabular-nums">{{ group.replies.length }}</span>
          </h3>
          <div
            v-for="reply in group.replies"
            :key="reply.url"
            :data-item-id="urlToId(reply.url)"
            :class="[itemClass(reply.url), `
              -mx-3 px-3
              not-last:border-b
            `]"
          >
            <PostCard
              :post="reply"
              :number="replyNumbers.get(reply.url) ?? ''"
              :is-author="reply.author === thread.post.author"
            />
          </div>
        </template>

        <p
          v-if="!filteredReplies.length"
          class="py-10 text-center text-muted"
        >
          沒有符合的回覆
        </p>
      </section>
    </div>

    <RelatedThreads :thread="thread" />
  </article>
</template>
