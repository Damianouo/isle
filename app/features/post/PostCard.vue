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
      <span>{{ post.published_at }}</span>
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
          class="flex items-center gap-1"
        >
          <UIcon
            :name="value"
            class="size-5"
          />
          <span>{{ post[key] }}</span>
        </span>
      </div>
    </div>
  </section>
</template>
