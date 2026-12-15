<script setup lang="ts">
import { avatarImage } from '~/assets/images/avatars';
import type { ThreadItem } from '~/types/thread';

const props = withDefaults(defineProps<{
  post: ThreadItem;
  variant?: 'post' | 'reply';
  isAuthor?: boolean;
}>(),
{
  variant: 'post',
  isAuthor: false,
},
);

// 真實資料沒有頭像，依作者名稱固定挑一張
const avatars = Object.values(avatarImage);
const avatarSrc = computed(() => {
  const hash = [...props.post.author].reduce((acc, ch) => (acc * 31 + ch.charCodeAt(0)) >>> 0, 0);
  return avatars[hash % avatars.length];
});

// 一週內顯示相對時間，更早的顯示日期（今年不顯示年份）
const WEEK = 7 * 24 * 60 * 60 * 1000;
const publishedAt = computed(() => new Date(props.post.published_at));
const isRecent = computed(() => Date.now() - publishedAt.value.getTime() < WEEK);
const isThisYear = computed(() => publishedAt.value.getFullYear() === new Date().getFullYear());
// 依使用者時區格式化，只在瀏覽器端算，避免與 SSR 時區不同造成 hydration mismatch
const fullDateTime = ref<string>();
onMounted(() => {
  fullDateTime.value = publishedAt.value.toLocaleString('zh-TW', { dateStyle: 'long', timeStyle: 'short' });
});

// 1000 以上顯示成 1.2K；無條件捨去，避免 999,950 這類被進位成 1000K
function formatCount(n: number) {
  if (n < 1000) return String(n);
  return `${Math.floor(n / 100) / 10}K`;
}

const statIcons = { like_count: 'i-lucide-heart', reply_count: 'i-lucide-message-circle', repost_count: 'i-lucide-refresh-ccw', share_count: 'i-lucide-send-horizontal' };
</script>

<template>
  <section
    :class="[
      `
        grid grid-cols-[auto_1fr] grid-rows-[auto_1fr] gap-x-4 p-4
        md:px-6
      `, variant==='post'?`gap-y-2`:`gap-y-1`,
    ]"
  >
    <UAvatar
      :class="variant==='post'?'':'row-span-2'"
      :src="avatarSrc"
      size="xl"
      loading="lazy"
    />
    <div class="col-start-2 flex items-center gap-4">
      <span class="font-bold">{{ post.author }}</span>
      <UBadge
        v-if="isAuthor"
        label="作者"
        size="sm"
        variant="subtle"
      />
      <NuxtTime
        :datetime="post.published_at"
        locale="zh-TW"
        :title="fullDateTime"
        class="text-sm text-muted"
        v-bind="isRecent
          ? { relative: true, numeric: 'auto' }
          : { year: isThisYear ? undefined : 'numeric', month: 'long', day: 'numeric' }"
      />
      <UButton
        class="relative z-10 ml-auto"
        variant="outline"
        color="neutral"
        size="sm"
        icon="i-lucide-external-link"
        :to="post?.url"
        target="_blank"
        @click.stop
      />
    </div>

    <div :class="variant==='post'?'col-span-2':'col-start-2'">
      <p class="mx-auto max-w-147.5 whitespace-pre-line">
        {{ post.text }}
      </p>

      <div class="mt-3 flex items-center gap-6">
        <span
          v-for="(value, key) in statIcons"
          :key="key"
          class="flex items-center gap-1 text-sm"
        >
          <UIcon
            :name="value"
            class="size-4"
          />
          <span>{{ formatCount(post[key]) }}</span>
        </span>
      </div>
    </div>
  </section>
</template>
