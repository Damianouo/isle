<script setup lang="ts">
import PostCard from '~/features/post/PostCard.vue';
import { useThreads } from '~/features/thread/useThreads';

const { threads } = useThreads();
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
        rounded-3xl
        md:border md:py-2
      "
    >
      <NuxtLink
        v-for="thread in threads"
        :key="thread.id"
        :to="`/posts/${thread.id}`"
        class="
          block
          not-first:border-t
        "
      >
        <PostCard
          :post="thread.post"
        />
      </NuxtLink>
    </div>
  </section>
</template>
