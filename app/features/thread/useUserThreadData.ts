import { createSharedComposable, useLocalStorage } from '@vueuse/core';
import type { Thread, UserThreadData, UserThreadEntry } from '~/types/thread';

const STORAGE_KEY = 'isle:user-thread-data';

const emptyEntry = (): UserThreadEntry => ({ note: '', tags: [], hiddenAiTags: [] });

function uniquePush(list: string[], value: string) {
  return list.includes(value) ? list : [...list, value];
}

export const useUserThreadData = createSharedComposable(() => {
  // initOnMounted：SSR 與 hydration 階段先用預設值，掛載後才讀 localStorage，避免 mismatch
  const data = useLocalStorage<UserThreadData>(
    STORAGE_KEY,
    { version: 1, threads: {} },
    { initOnMounted: true, mergeDefaults: true },
  );

  function getEntry(url: string): UserThreadEntry {
    return data.value.threads[url] ?? emptyEntry();
  }

  function updateEntry(url: string, patch: Partial<UserThreadEntry>) {
    const next = { ...getEntry(url), ...patch };
    const isEmpty = !next.note && !next.tags.length && !next.hiddenAiTags.length;
    // 清空的串直接移除，不留空 entry
    const { [url]: _removed, ...rest } = data.value.threads;
    data.value = { ...data.value, threads: isEmpty ? rest : { ...rest, [url]: next } };
  }

  function setNote(url: string, note: string) {
    updateEntry(url, { note });
  }

  function addTag(url: string, tag: string) {
    const value = tag.trim();
    if (!value) return;
    updateEntry(url, { tags: uniquePush(getEntry(url).tags, value) });
  }

  function removeTag(url: string, tag: string) {
    updateEntry(url, { tags: getEntry(url).tags.filter((t) => t !== tag) });
  }

  function hideAiTag(url: string, tag: string) {
    updateEntry(url, { hiddenAiTags: uniquePush(getEntry(url).hiddenAiTags, tag) });
  }

  function restoreAiTag(url: string, tag: string) {
    updateEntry(url, { hiddenAiTags: getEntry(url).hiddenAiTags.filter((t) => t !== tag) });
  }

  // AI tag − 隱藏的 + 自訂 tag；篩選、搜尋、推薦都以此為準
  function getEffectiveTags(thread: Thread): string[] {
    const { tags, hiddenAiTags } = getEntry(thread.url);
    const aiTags = thread.tags.filter((t) => !hiddenAiTags.includes(t));
    return [...new Set([...aiTags, ...tags])];
  }

  const allUserTags = computed(() =>
    [...new Set(Object.values(data.value.threads).flatMap((e) => e.tags))].sort(),
  );

  return {
    getEntry,
    setNote,
    addTag,
    removeTag,
    hideAiTag,
    restoreAiTag,
    getEffectiveTags,
    allUserTags,
  };
});
