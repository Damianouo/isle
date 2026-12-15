<script setup lang="ts">
import { useDebounceFn } from '@vueuse/core';
import type { Thread } from '~/types/thread';
import { useUserThreadData } from './useUserThreadData';

const props = defineProps<{ thread: Thread }>();

const { getEntry, setNote } = useUserThreadData();
const stored = computed(() => getEntry(props.thread.url).note);

const draft = ref(stored.value);
const status = ref<'idle' | 'pending' | 'saved'>('idle');

// localStorage 晚於元件載入時，補上已存的內容
watch(stored, (value) => {
  if (status.value !== 'pending') draft.value = value;
});

function save() {
  if (draft.value !== stored.value) setNote(props.thread.url, draft.value);
  status.value = 'saved';
}

const debouncedSave = useDebounceFn(save, 500);

function onInput(value: string) {
  draft.value = value;
  status.value = 'pending';
  debouncedSave();
}

// 沒有筆記時只露按鈕；清空後失焦就收回
const editing = ref(false);
const showEditor = computed(() => editing.value || !!draft.value);

// 離開頁面時 debounce 可能還沒觸發
onBeforeUnmount(() => {
  if (status.value === 'pending') save();
});
</script>

<template>
  <section class="flex flex-col gap-2">
    <div class="flex items-center justify-between">
      <h2 class="text-xs font-semibold tracking-[0.2em] text-muted">
        筆記
      </h2>
      <span
        class="text-sm text-muted"
        aria-live="polite"
      >
        <template v-if="status === 'pending'">儲存中…</template>
        <template v-else-if="status === 'saved'">
          <UIcon
            name="i-lucide-check"
            class="size-3.5 align-middle"
          />
          已儲存
        </template>
      </span>
    </div>
    <UButton
      v-if="!showEditor"
      label="寫筆記"
      icon="i-lucide-pencil-line"
      variant="outline"
      color="neutral"
      size="sm"
      class="w-fit"
      @click="editing = true"
    />
    <UTextarea
      v-else
      :model-value="draft"
      :autofocus="editing && !draft"
      placeholder="寫下你的想法…"
      aria-label="筆記"
      autoresize
      :rows="3"
      class="w-full"
      @update:model-value="onInput(String($event ?? ''))"
      @blur="editing = false"
    />
  </section>
</template>
