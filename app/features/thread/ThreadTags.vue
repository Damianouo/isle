<script setup lang="ts">
import type { Thread } from '~/types/thread';
import { useUserThreadData } from './useUserThreadData';

const props = withDefaults(defineProps<{
  thread: Thread;
  clickable?: boolean;
  selected?: string[];
}>(), {
  clickable: false,
  selected: () => [],
});

const emit = defineEmits<{ select: [tag: string] }>();

const { getEntry, getEffectiveTags } = useUserThreadData();
const tags = computed(() => {
  const userTags = getEntry(props.thread.url).tags;
  return getEffectiveTags(props.thread).map((tag) => ({ tag, isUser: userTags.includes(tag) }));
});
</script>

<template>
  <div class="flex flex-wrap gap-2">
    <!-- AI tag 用 outline、自訂 tag 用實心 -->
    <UBadge
      v-for="{ tag, isUser } in tags"
      :key="tag"
      :as="clickable ? 'button' : 'span'"
      :type="clickable ? 'button' : undefined"
      :label="tag"
      :variant="isUser ? 'solid' : 'outline'"
      :color="selected.includes(tag) ? 'primary' : 'neutral'"
      :class="clickable && 'cursor-pointer'"
      :aria-pressed="clickable ? selected.includes(tag) : undefined"
      @click.stop.prevent="clickable && emit('select', tag)"
    />
  </div>
</template>
