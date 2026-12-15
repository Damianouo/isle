<script setup lang="ts">
import type { Thread } from '~/types/thread';
import { useThreads } from './useThreads';
import { useUserThreadData } from './useUserThreadData';

const props = defineProps<{ thread: Thread }>();

const { threads } = useThreads();
const { getEntry, addTag, removeTag, hideAiTag, restoreAiTag, getEffectiveTags, allUserTags } = useUserThreadData();

const entry = computed(() => getEntry(props.thread.url));
const visibleAiTags = computed(() => props.thread.tags.filter((t) => !entry.value.hiddenAiTags.includes(t)));
// 同時是 AI tag 的自訂 tag 已在 AI 區顯示，不重複列出
const extraUserTags = computed(() => entry.value.tags.filter((t) => !visibleAiTags.value.includes(t)));

const allAiTags = [...new Set(threads.flatMap((t) => t.tags))];
const options = computed(() => {
  const current = new Set(getEffectiveTags(props.thread));
  return [...new Set([...allAiTags, ...allUserTags.value])]
    .filter((t) => !current.has(t))
    .sort((a, b) => a.localeCompare(b, 'zh-Hant'));
});

const searchTerm = ref('');
const selected = ref<string>();

function add(tag: string | null | undefined) {
  if (!tag) return;
  const value = tag.trim();
  if (!value) return;
  // 新增的若是被隱藏的 AI tag，直接還原即可
  if (entry.value.hiddenAiTags.includes(value)) restoreAiTag(props.thread.url, value);
  else if (!getEffectiveTags(props.thread).includes(value)) addTag(props.thread.url, value);
  searchTerm.value = '';
  // 只當觸發器用，選完立即清空，輸入框不保留選取值
  nextTick(() => {
    selected.value = undefined;
  });
}
</script>

<template>
  <section class="flex flex-col gap-3">
    <h2 class="text-xs font-semibold tracking-[0.2em] text-muted">
      標籤
    </h2>

    <div class="flex flex-wrap gap-2">
      <UBadge
        v-for="tag in visibleAiTags"
        :key="`ai-${tag}`"
        :label="tag"
        variant="outline"
        color="neutral"
        class="rounded-full"
      >
        <template #trailing>
          <UButton
            icon="i-lucide-x"
            variant="link"
            color="neutral"
            size="xs"
            class="-me-1 p-0"
            :aria-label="`隱藏 AI 標籤 ${tag}`"
            @click="hideAiTag(thread.url, tag)"
          />
        </template>
      </UBadge>
      <UBadge
        v-for="tag in extraUserTags"
        :key="`user-${tag}`"
        :label="tag"
        variant="solid"
        color="neutral"
        class="rounded-full"
      >
        <template #trailing>
          <UButton
            icon="i-lucide-x"
            variant="link"
            color="neutral"
            size="xs"
            class="-me-1 p-0 text-inverted"
            :aria-label="`移除標籤 ${tag}`"
            @click="removeTag(thread.url, tag)"
          />
        </template>
      </UBadge>
    </div>

    <UInputMenu
      v-model:search-term="searchTerm"
      v-model="selected"
      :items="options"
      :create-item="{ when: 'always', position: 'top' }"
      icon="i-lucide-tag"
      placeholder="新增標籤"
      aria-label="新增標籤"
      class="w-full"
      @update:model-value="add($event)"
      @create="add"
    />

    <UCollapsible v-if="entry.hiddenAiTags.length">
      <UButton
        :label="`已隱藏 ${entry.hiddenAiTags.length} 個 AI 標籤`"
        trailing-icon="i-lucide-chevron-down"
        variant="link"
        color="neutral"
        size="sm"
        class="px-0"
      />
      <template #content>
        <div class="flex flex-wrap gap-2 pt-2">
          <UButton
            v-for="tag in entry.hiddenAiTags"
            :key="tag"
            :label="tag"
            icon="i-lucide-undo-2"
            variant="soft"
            color="neutral"
            size="xs"
            class="rounded-full"
            :aria-label="`還原 AI 標籤 ${tag}`"
            @click="restoreAiTag(thread.url, tag)"
          />
        </div>
      </template>
    </UCollapsible>
  </section>
</template>
