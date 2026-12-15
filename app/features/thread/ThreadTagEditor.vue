<script setup lang="ts">
import type { Thread } from '~/types/thread';
import { useThreads } from './useThreads';
import { useUserThreadData } from './useUserThreadData';

const props = defineProps<{ thread: Thread }>();
const emit = defineEmits<{ select: [tag: string] }>();

const { threads } = useThreads();
const { getEntry, addTag, removeTag, hideAiTag, restoreAiTag, getEffectiveTags, allUserTags } = useUserThreadData();

const entry = computed(() => getEntry(props.thread.url));
const visibleAiTags = computed(() => props.thread.tags.filter((t) => !entry.value.hiddenAiTags.includes(t)));
// 同時是 AI tag 的自訂 tag 已在 AI 區顯示，不重複列出
const extraUserTags = computed(() => entry.value.tags.filter((t) => !visibleAiTags.value.includes(t)));

const chips = computed(() => [
  ...visibleAiTags.value.map((tag) => ({ tag, isUser: false })),
  ...extraUserTags.value.map((tag) => ({ tag, isUser: true })),
]);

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
  <!-- 點標籤文字到列表篩選，× 移除（AI 標籤是隱藏） -->
  <div
    class="flex flex-wrap items-center gap-2"
    role="group"
    aria-label="標籤"
  >
    <UBadge
      v-for="chip in chips"
      :key="`${chip.isUser ? 'user' : 'ai'}-${chip.tag}`"
      :variant="chip.isUser ? 'solid' : 'outline'"
      color="neutral"
      class="gap-0 rounded-full p-0"
    >
      <button
        type="button"
        class="
          rounded-s-full py-1 ps-2.5 pe-1
          hover:underline
          focus-visible:outline-2 focus-visible:outline-primary/50
        "
        @click="emit('select', chip.tag)"
      >
        {{ chip.tag }}
      </button>
      <button
        type="button"
        :aria-label="chip.isUser ? `移除標籤 ${chip.tag}` : `隱藏 AI 標籤 ${chip.tag}`"
        class="
          rounded-e-full py-1 ps-0.5 pe-2 opacity-60
          hover:opacity-100
          focus-visible:outline-2 focus-visible:outline-primary/50
        "
        @click="chip.isUser ? removeTag(thread.url, chip.tag) : hideAiTag(thread.url, chip.tag)"
      >
        <UIcon
          name="i-lucide-x"
          class="block size-3"
        />
      </button>
    </UBadge>

    <ClientOnly>
      <UPopover>
        <UButton
          label="新增標籤"
          icon="i-lucide-plus"
          variant="ghost"
          color="neutral"
          size="xs"
          class="rounded-full"
        />
        <template #content>
          <div class="flex w-72 flex-col gap-3 p-3">
            <UInputMenu
              v-model:search-term="searchTerm"
              v-model="selected"
              :items="options"
              :create-item="{ when: 'always', position: 'top' }"
              icon="i-lucide-tag"
              placeholder="輸入或選擇標籤"
              aria-label="新增標籤"
              autofocus
              class="w-full"
              @update:model-value="add($event)"
              @create="add"
            />
            <div
              v-if="entry.hiddenAiTags.length"
              class="flex flex-col gap-2"
            >
              <p class="text-xs text-muted">
                已隱藏的 AI 標籤
              </p>
              <div class="flex flex-wrap gap-2">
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
            </div>
          </div>
        </template>
      </UPopover>
    </ClientOnly>
  </div>
</template>
