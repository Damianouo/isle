<script setup lang="ts">
import type { Thread } from '~/types/thread';

const props = defineProps<{ thread: Thread }>();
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
    <h2 class="text-lg font-bold text-highlighted">
      重點
    </h2>
    <ul class="flex flex-col gap-4">
      <li
        v-for="kp in thread.key_points"
        :key="kp.tag"
        class="flex flex-col gap-2"
      >
        <div>
          <UButton
            :label="kp.tag"
            :variant="selected.includes(kp.tag) ? 'solid' : 'soft'"
            :aria-pressed="selected.includes(kp.tag)"
            size="sm"
            :trailing-icon="selected.includes(kp.tag) ? 'i-lucide-filter-x' : 'i-lucide-filter'"
            @click="toggle(kp.tag)"
          />
        </div>
        <p class="text-toned">
          {{ kp.content }}
        </p>
        <div class="flex flex-wrap items-center gap-1 text-sm text-muted">
          <span>{{ kp.source_urls.length }} 則來源：</span>
          <UButton
            v-for="url in kp.source_urls"
            :key="url"
            :label="`@${itemsByUrl.get(url)?.author ?? '未知'}`"
            variant="link"
            color="neutral"
            size="xs"
            class="px-1"
            @click="emit('jump', url)"
          />
        </div>
      </li>
    </ul>
  </section>
</template>
