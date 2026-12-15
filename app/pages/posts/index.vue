<script setup lang="ts">
import { useResizeObserver, watchDebounced } from '@vueuse/core';
import ThreadCard from '~/features/thread/ThreadCard.vue';
import { sortThreads, THREAD_SORTS, threadSortOptions } from '~/features/thread/threadSort';
import { useThreads } from '~/features/thread/useThreads';
import { useThreadSearch } from '~/features/thread/useThreadSearch';
import { useUserThreadData } from '~/features/thread/useUserThreadData';

const { threads } = useThreads();
const { getEffectiveTags } = useUserThreadData();

const query = useQueryString('q');
const selectedTags = useQueryList('tags');
const sort = useQueryEnum('sort', THREAD_SORTS, 'saved');

// 輸入框即時更新，debounce 後才寫進 URL
const searchInput = ref(query.value);
watchDebounced(searchInput, (value) => {
  query.value = value;
}, { debounce: 200 });
watch(query, (value) => {
  if (value !== searchInput.value) searchInput.value = value;
});

const replyCount = threads.reduce((sum, t) => sum + t.replies.length, 0);

// 依出現次數排序；已選但目前不存在的 tag 也保留，才能取消
const tagRail = computed(() => {
  const counts = new Map<string, number>();
  for (const tag of threads.flatMap((t) => getEffectiveTags(t))) {
    counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  for (const tag of selectedTags.value) {
    if (!counts.has(tag)) counts.set(tag, 0);
  }
  // 已選的排最前，收合時也看得到目前的篩選
  const selected = new Set(selectedTags.value);
  return [...counts]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) =>
      Number(selected.has(b.tag)) - Number(selected.has(a.tag))
      || b.count - a.count
      || a.tag.localeCompare(b.tag, 'zh-Hant'));
});

// 標籤列預設只露兩行：量每顆的 offsetTop 找出第三行從哪開始
const TAG_ROWS = 2;
const railEl = useTemplateRef<HTMLElement>('rail');
const railExpanded = ref(false);
const railVisibleCount = ref(Infinity);
const railClipHeight = ref<number>();
const railMeasured = ref(false);

function measureRail() {
  railMeasured.value = true;
  const children = [...(railEl.value?.children ?? [])] as HTMLElement[];
  const rowTops = [...new Set(children.map((el) => el.offsetTop))].sort((a, b) => a - b);
  const overflowTop = rowTops[TAG_ROWS];
  if (overflowTop === undefined) {
    railVisibleCount.value = Infinity;
    railClipHeight.value = undefined;
    return;
  }
  railVisibleCount.value = children.findIndex((el) => el.offsetTop >= overflowTop);
  railClipHeight.value = overflowTop;
}

useResizeObserver(railEl, measureRail);
watch(tagRail, () => nextTick(measureRail));

const railHiddenCount = computed(() => Math.max(0, tagRail.value.length - railVisibleCount.value));
const isRailClipped = (index: number) => !railExpanded.value && index >= railVisibleCount.value;

const results = useThreadSearch(threads, query, selectedTags);
const sortedResults = computed(() => sortThreads(results.value, sort.value));

const hasFilter = computed(() => !!query.value || selectedTags.value.length > 0);

function toggleTag(tag: string) {
  selectedTags.value = selectedTags.value.includes(tag)
    ? selectedTags.value.filter((t) => t !== tag)
    : [...selectedTags.value, tag];
}

function clearFilters() {
  searchInput.value = '';
  query.value = '';
  selectedTags.value = [];
}
</script>

<template>
  <section class="flex flex-col gap-8 pt-10">
    <header class="flex flex-col gap-2">
      <p class="text-xs font-semibold tracking-[0.2em] text-muted">
        ISLE · SAVED THREADS
      </p>
      <h1
        class="
          font-serif text-4xl font-bold text-highlighted
          md:text-5xl
        "
      >
        收藏的串
      </h1>
      <p class="text-sm text-muted tabular-nums">
        {{ threads.length }} 串收藏 · {{ tagRail.length }} 個標籤 · {{ replyCount }} 則回覆
      </p>
    </header>

    <div class="flex flex-col gap-4">
      <label
        class="
          flex items-center gap-2 rounded-full border bg-default py-2 ps-6 pe-2
          shadow-float transition-shadow
          focus-within:ring-2 focus-within:ring-primary/30
        "
      >
        <UInput
          v-model="searchInput"
          variant="none"
          size="xl"
          placeholder="搜尋原文、回覆、摘要、重點、標籤、筆記"
          aria-label="搜尋"
          class="flex-1"
          :ui="{ base: 'px-0' }"
        />
        <UButton
          v-if="searchInput"
          icon="i-lucide-x"
          variant="ghost"
          color="neutral"
          class="rounded-full"
          aria-label="清除搜尋"
          @click="searchInput = ''"
        />
        <span
          aria-hidden="true"
          class="
            grid size-11 shrink-0 place-items-center rounded-full bg-primary
            text-white
          "
        >
          <UIcon
            name="i-lucide-search"
            class="size-5"
          />
        </span>
      </label>

      <div class="flex flex-col items-start gap-1">
        <!-- 量到之前先用 max-h-16 近似兩行，避免 SSR 時全部攤開 -->
        <div
          ref="rail"
          :class="[
            'relative flex flex-wrap gap-2 overflow-hidden',
            !railExpanded && !railMeasured && `max-h-16`,
          ]"
          :style="!railExpanded && railClipHeight ? { maxHeight: `${railClipHeight - 8}px` } : undefined"
          role="group"
          aria-label="依標籤篩選"
        >
          <UButton
            v-for="({ tag, count }, i) in tagRail"
            :key="tag"
            :color="selectedTags.includes(tag) ? 'primary' : 'neutral'"
            variant="outline"
            :aria-pressed="selectedTags.includes(tag)"
            :tabindex="isRailClipped(i) ? -1 : undefined"
            :aria-hidden="isRailClipped(i) || undefined"
            size="sm"
            class="rounded-full"
            @click="toggleTag(tag)"
          >
            {{ tag }}
            <span class="tabular-nums opacity-60">{{ count }}</span>
          </UButton>
        </div>

        <UButton
          v-if="railHiddenCount"
          :label="railExpanded ? '收合標籤' : `顯示全部（還有 ${railHiddenCount} 個）`"
          :trailing-icon="railExpanded ? 'i-lucide-chevron-up' : 'i-lucide-chevron-down'"
          :aria-expanded="railExpanded"
          variant="link"
          color="neutral"
          size="sm"
          class="px-0"
          @click="railExpanded = !railExpanded"
        />
      </div>
    </div>

    <div>
      <div
        class="
          flex items-center gap-3 border-b-4 border-double pb-2 text-sm
          text-muted
        "
      >
        <span class="tabular-nums">共 {{ sortedResults.length }} 串</span>
        <UButton
          v-if="hasFilter"
          label="清除篩選"
          icon="i-lucide-x"
          variant="ghost"
          color="neutral"
          size="sm"
          @click="clearFilters"
        />
        <USelect
          v-model="sort"
          :items="threadSortOptions"
          variant="ghost"
          class="ml-auto w-32"
          aria-label="排序"
        />
      </div>

      <div
        v-if="sortedResults.length"
        class="
          grid
          md:grid-cols-2
        "
      >
        <ThreadCard
          v-for="({ thread, hits, replyHitCount }, i) in sortedResults"
          :key="thread.id"
          :thread="thread"
          :index="i + 1"
          :hits="hits"
          :reply-hit-count="replyHitCount"
          :selected-tags="selectedTags"
          class="
            border-b
            md:odd:border-r md:odd:pr-8
            md:even:pl-8
          "
          @select-tag="toggleTag"
        />
      </div>

      <div
        v-else
        class="flex flex-col items-center gap-3 py-16 text-muted"
      >
        <UIcon
          name="i-lucide-search-x"
          class="size-8"
        />
        <p class="font-serif text-lg">
          沒有符合的貼文
        </p>
        <UButton
          v-if="hasFilter"
          label="清除篩選"
          variant="soft"
          class="rounded-full"
          @click="clearFilters"
        />
      </div>
    </div>
  </section>
</template>
