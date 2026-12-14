<script setup lang="ts">
import PostCard from '~/features/post/PostCard.vue';
import KeyPointList from '~/features/thread/KeyPointList.vue';
import RelatedThreads from '~/features/thread/RelatedThreads.vue';
import { filterRepliesByTags, groupReplies, REPLY_SORTS, replySortOptions } from '~/features/thread/replySort';
import ThreadNote from '~/features/thread/ThreadNote.vue';
import ThreadSummary from '~/features/thread/ThreadSummary.vue';
import ThreadTagEditor from '~/features/thread/ThreadTagEditor.vue';
import { urlToId, useThreads } from '~/features/thread/useThreads';

const route = useRoute();
const router = useRouter();
const { getThread } = useThreads();
const thread = getThread(String(route.params.postId));
if (!thread) {
  throw createError({ statusCode: 404, statusMessage: 'Thread not found' });
}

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
  el?.scrollIntoView({ behavior: 'smooth', block: 'center' });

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
</script>

<template>
  <section
    class="
      w-full justify-self-center
      md:max-w-160
    "
  >
    <h1
      class="
        hidden px-4 text-3xl font-bold
        md:mb-4 md:block md:px-6
      "
    >
      Posts
    </h1>

    <div class="flex flex-col gap-6">
      <div
        class="
          overflow-hidden rounded-3xl
          md:border md:py-2
        "
      >
        <div
          :data-item-id="thread.id"
          :class="itemClass(thread.post.url)"
        >
          <PostCard :post="thread.post" />
        </div>
      </div>

      <ThreadSummary
        :thread="thread"
        class="
          px-4
          md:px-6
        "
      />

      <ClientOnly>
        <div
          class="
            flex flex-col gap-6 px-4
            md:px-6
          "
        >
          <ThreadTagEditor :thread="thread" />
          <ThreadNote :thread="thread" />
        </div>
      </ClientOnly>

      <KeyPointList
        v-model="selectedKps"
        :thread="thread"
        class="
          px-4
          md:px-6
        "
        @jump="jumpTo"
      />

      <div
        class="
          flex flex-wrap items-center gap-3 px-4
          md:px-6
        "
      >
        <span class="text-sm text-muted">
          顯示 {{ filteredReplies.length }} / {{ thread.replies.length }} 則回覆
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
          class="ml-auto w-36"
          aria-label="回覆排序"
        />
      </div>

      <div
        class="
          overflow-hidden rounded-3xl
          md:border md:py-2
        "
      >
        <template
          v-for="group in groups"
          :key="group.tag ?? '__others'"
        >
          <h3
            v-if="sort === 'grouped'"
            class="
              px-4 pt-4 pb-1 font-bold text-highlighted
              not-first:border-t
              md:px-6
            "
          >
            {{ group.tag ?? '其他' }}
            <span class="ml-1 text-sm font-normal text-muted">{{ group.replies.length }}</span>
          </h3>
          <div
            v-for="(reply, index) in group.replies"
            :key="reply.url"
            :data-item-id="urlToId(reply.url)"
            :class="[
              itemClass(reply.url),
              (sort !== 'grouped' || index > 0) && 'not-first:border-t',
            ]"
          >
            <PostCard
              :post="reply"
              variant="reply"
              :is-author="reply.author === thread.post.author"
            />
          </div>
        </template>

        <p
          v-if="!filteredReplies.length"
          class="p-6 text-center text-muted"
        >
          沒有符合的回覆
        </p>
      </div>

      <RelatedThreads
        :thread="thread"
        class="
          px-4
          md:px-6
        "
      />
    </div>
  </section>
</template>
