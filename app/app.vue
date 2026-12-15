<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui';
import { zh_tw } from '@nuxt/ui/locale';
import { avatarImage } from '@/assets/images/avatars';

const colorMode = useColorMode();

const route = useRoute();
const isActive = (to: string) =>
  route.path === to || route.path.startsWith(`${to}/`);

const mainNav = [
  { label: '貼文', to: '/posts' },
];

// 尚未實作的頁面先收在「更多」
const moreItems = [
  [
    { label: 'New Post', icon: 'i-lucide-square-pen' },
    { label: 'Messages', icon: 'i-lucide-send-horizontal', to: '/messages' },
    { label: 'Saved Threads', icon: 'i-lucide-bookmark', to: '/saved-threads' },
  ],
  [
    { label: 'Bug Report', icon: 'i-lucide-inbox', to: '/bug-report' },
  ],
] satisfies DropdownMenuItem[][];

const user = {
  name: 'Damian',
  avatar: {
    src: avatarImage.cat,
    alt: 'Damian',
  },
};

const userItems = computed<DropdownMenuItem[][]>(() => [
  [
    { label: 'Profile', icon: 'i-lucide-user', to: '/profile' },
    { label: 'Settings', icon: 'i-lucide-settings', to: '/settings' },
  ],
  [
    {
      label: 'Appearance',
      icon: 'i-lucide-sun-moon',
      children: (['light', 'dark'] as const).map((mode) => ({
        label: mode === 'light' ? 'Light' : 'Dark',
        icon: mode === 'light' ? 'i-lucide-sun' : 'i-lucide-moon',
        type: 'checkbox' as const,
        checked: colorMode.value === mode,
        onUpdateChecked(checked: boolean) {
          if (checked) colorMode.preference = mode;
        },
        onSelect(e: Event) {
          e.preventDefault();
        },
      })),
    },
  ],
  [
    { label: 'Log out', icon: 'i-lucide-log-out' },
  ],
]);
</script>

<template>
  <UApp :locale="zh_tw">
    <div class="flex min-h-screen flex-col">
      <header class="sticky top-0 z-50 border-b bg-default/95 backdrop-blur-sm">
        <div
          class="
            mx-auto flex h-16 max-w-7xl items-center gap-6 px-4
            md:px-8
          "
        >
          <NuxtLink
            to="/posts"
            class="
              flex items-center gap-2 rounded-md outline-primary/25
              focus-visible:outline-3
            "
          >
            <img
              src="assets/images/isle-logo.webp"
              alt=""
              class="size-7"
            >
            <span class="text-2xl font-bold tracking-tight text-highlighted">Isle</span>
          </NuxtLink>

          <nav class="flex items-center gap-5">
            <NuxtLink
              v-for="item in mainNav"
              :key="item.to"
              :to="item.to"
              :class="[
                'border-b-2 py-1 text-sm font-semibold transition-colors',
                isActive(item.to) ? 'border-primary text-highlighted' : `
                  border-transparent text-muted
                  hover:text-highlighted
                `,
              ]"
            >
              {{ item.label }}
            </NuxtLink>

            <UDropdownMenu
              :items="moreItems"
              :content="{ align: 'start' }"
            >
              <UButton
                label="更多"
                trailing-icon="i-lucide-chevron-down"
                variant="link"
                color="neutral"
                class="px-0 text-sm font-semibold"
              />
            </UDropdownMenu>
          </nav>

          <div class="ml-auto flex items-center gap-1">
            <UColorModeButton />
            <UDropdownMenu
              :items="userItems"
              :content="{ align: 'end' }"
              :ui="{ content: 'min-w-48' }"
            >
              <UButton
                :avatar="user.avatar"
                color="neutral"
                variant="ghost"
                square
                class="rounded-full"
                :aria-label="user.name"
              />
            </UDropdownMenu>
          </div>
        </div>
      </header>

      <UMain
        class="
          mx-auto w-full max-w-7xl flex-1 px-4
          md:px-8
        "
      >
        <NuxtPage />
      </UMain>

      <footer
        class="
          mx-auto mt-16 w-full max-w-7xl px-4
          md:px-8
        "
      >
        <div
          class="
            flex items-baseline gap-3 border-t-4 border-double py-6 text-sm
            text-muted
          "
        >
          <span class="font-bold text-highlighted">Isle</span>
          <span class="ml-auto tabular-nums">© {{ new Date().getFullYear() }}</span>
        </div>
      </footer>
    </div>
  </UApp>
</template>
