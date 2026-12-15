<script setup lang="ts">
import type { Thread } from '~/types/thread';

const props = defineProps<{
  thread: Thread;
  // url → 回覆編號，來源以註腳編號顯示
  numbers: Map<string, string>;
}>();
const selected = defineModel<string[]>({ required: true });
const emit = defineEmits<{ jump: [url: string] }>();

const itemsByUrl = computed(() =>
  new Map([props.thread.post, ...props.thread.replies].map((item) => [item.url, item])),
);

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
        class="
          grid grid-cols-[2rem_1fr] gap-x-2 py-4
          first:pt-0
        "
      >
        <span class="pt-1 font-serif text-sm font-bold text-muted tabular-nums">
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
          <div class="flex flex-wrap items-center gap-x-1 text-xs text-muted">
            <UIcon
              name="i-lucide-corner-down-right"
              class="size-3.5"
            />
            <UButton
              v-for="url in kp.source_urls"
              :key="url"
              :label="numbers.get(url) ?? '?'"
              :title="`@${itemsByUrl.get(url)?.author ?? '未知'}`"
              variant="link"
              color="neutral"
              size="xs"
              class="hit-area px-1 font-serif font-bold tabular-nums"
              @click="emit('jump', url)"
            />
          </div>
        </div>
      </li>
    </ol>
  </section>
</template>
