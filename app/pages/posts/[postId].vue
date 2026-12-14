<script setup lang="ts">
import PostCard from '~/features/post/PostCard.vue';
import { useThreads } from '~/features/thread/useThreads';

const route = useRoute();
const { getThread } = useThreads();
const thread = getThread(String(route.params.postId));
if (!thread) {
  throw createError({ statusCode: 404, statusMessage: 'Thread not found' });
}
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
      <PostCard :post="thread.post" />
      <div
        v-for="reply in thread.replies"
        :key="reply.url"
        class="not-first:border-t"
      >
        <PostCard
          :post="reply"
          variant="reply"
        />
      </div>
    </div>
  </section>
</template>
