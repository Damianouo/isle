<script setup lang="ts">
import { watchDebounced } from '@vueuse/core';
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

const tagOptions = computed(() => {
  const all = threads.flatMap((t) => getEffectiveTags(t));
  // 已選但目前不存在的 tag 也保留，才能在選單中取消
  return [...new Set([...all, ...selectedTags.value])].sort((a, b) => a.localeCompare(b, 'zh-Hant'));
});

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

    <div
      class="
        mb-4 flex flex-col gap-3 px-4
        md:px-6
      "
    >
      <UInput
        v-model="searchInput"
        icon="i-lucide-search"
        placeholder="搜尋原文、回覆、摘要、重點、標籤、筆記"
        aria-label="搜尋"
        class="w-full"
        :ui="{ trailing: 'pe-1' }"
      >
        <template
          v-if="searchInput"
          #trailing
        >
          <UButton
            icon="i-lucide-x"
            variant="link"
            color="neutral"
            size="sm"
            aria-label="清除搜尋"
            @click="searchInput = ''"
          />
        </template>
      </UInput>

      <div class="flex flex-wrap items-center gap-3">
        <USelectMenu
          v-model="selectedTags"
          :items="tagOptions"
          multiple
          icon="i-lucide-tags"
          placeholder="依標籤篩選"
          aria-label="依標籤篩選"
          class="min-w-40 flex-1"
        />
        <USelect
          v-model="sort"
          :items="threadSortOptions"
          class="w-32"
          aria-label="排序"
        />
      </div>

      <div class="flex items-center gap-3 text-sm text-muted">
        <span>共 {{ sortedResults.length }} 串</span>
        <UButton
          v-if="hasFilter"
          label="清除篩選"
          icon="i-lucide-x"
          variant="ghost"
          color="neutral"
          size="sm"
          @click="clearFilters"
        />
      </div>
    </div>

    <div
      class="
        rounded-3xl
        md:border md:py-2
      "
    >
      <ThreadCard
        v-for="{ thread, hits, replyHitCount } in sortedResults"
        :key="thread.id"
        :thread="thread"
        :hits="hits"
        :reply-hit-count="replyHitCount"
        :selected-tags="selectedTags"
        class="not-first:border-t"
        @select-tag="toggleTag"
      />

      <div
        v-if="!sortedResults.length"
        class="flex flex-col items-center gap-3 p-10 text-muted"
      >
        <UIcon
          name="i-lucide-search-x"
          class="size-8"
        />
        <p>沒有符合的貼文</p>
        <UButton
          v-if="hasFilter"
          label="清除篩選"
          variant="soft"
          @click="clearFilters"
        />
      </div>
    </div>
  </section>
</template>
