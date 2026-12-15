<script setup lang="ts">
import AuthorAvatar from '~/features/post/AuthorAvatar.vue';
import type { Thread } from '~/types/thread';

const props = defineProps<{
  thread: Thread;
}>();
const selected = defineModel<string[]>({ required: true });
const emit = defineEmits<{ jump: [url: string] }>();

const itemsByUrl = computed(() =>
  new Map([props.thread.post, ...props.thread.replies].map((item) => [item.url, item])),
);

// 手機版重點排在回覆前面，只露前幾個；已選的照樣顯示
const MOBILE_VISIBLE = 3;
const expanded = ref(false);
const isMobileHidden = (i: number, tag: string) =>
  !expanded.value && i >= MOBILE_VISIBLE && !selected.value.includes(tag);
const hiddenCount = computed(() => Math.max(0, props.thread.key_points.length - MOBILE_VISIBLE));

function toggle(tag: string) {
  selected.value = selected.value.includes(tag)
    ? selected.value.filter((t) => t !== tag)
    : [...selected.value, tag];
}
</script>

<template>
  <section class="flex flex-col gap-3">
    <h2 class="text-xs font-semibold tracking-[0.2em] text-muted">
      重點
    </h2>
    <ol class="flex flex-col divide-y">
      <li
        v-for="(kp, i) in thread.key_points"
        :key="kp.tag"
        :class="[`
          grid grid-cols-[2rem_1fr] gap-x-2 py-4
          first:pt-0
        `, isMobileHidden(i, kp.tag) && 'max-lg:hidden']"
      >
        <span class="pt-0.5 text-sm font-semibold text-muted tabular-nums">
          {{ String(i + 1).padStart(2, '0') }}
        </span>
        <div class="flex flex-col items-start gap-2">
          <UButton
            :label="kp.tag"
            :color="selected.includes(kp.tag) ? 'primary' : 'neutral'"
            :variant="selected.includes(kp.tag) ? 'solid' : 'outline'"
            :aria-pressed="selected.includes(kp.tag)"
            :trailing-icon="selected.includes(kp.tag) ? 'i-lucide-x' : 'i-lucide-filter'"
            size="xs"
            class="hit-area rounded-full"
            @click="toggle(kp.tag)"
          />
          <p class="text-sm/relaxed text-toned">
            {{ kp.content }}
          </p>
          <!-- 來源用回覆者的頭像，跟回覆列表對得上；點了跳到該則 -->
          <div class="flex flex-wrap items-center gap-1 text-muted">
            <UIcon
              name="i-lucide-corner-down-right"
              class="size-3.5"
            />
            <button
              v-for="url in kp.source_urls"
              :key="url"
              type="button"
              :title="`@${itemsByUrl.get(url)?.author ?? '未知'}`"
              :aria-label="`跳到 @${itemsByUrl.get(url)?.author ?? '未知'} 的回覆`"
              class="
                hit-area rounded-full outline-primary/50
                focus-visible:outline-2 focus-visible:outline-offset-1
                active:scale-95
              "
              @click="emit('jump', url)"
            >
              <AuthorAvatar
                :author="itemsByUrl.get(url)?.author ?? '?'"
                size="xs"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </li>
    </ol>
    <UButton
      v-if="hiddenCount"
      :label="expanded ? '收合重點' : `顯示全部（還有 ${hiddenCount} 個）`"
      :trailing-icon="expanded ? 'i-lucide-chevron-up' : 'i-lucide-chevron-down'"
      :aria-expanded="expanded"
      variant="link"
      color="neutral"
      size="sm"
      class="
        w-fit px-0
        lg:hidden
      "
      @click="expanded = !expanded"
    />
  </section>
</template>
