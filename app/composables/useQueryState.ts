import type { LocationQueryValue } from 'vue-router';

type QueryValue = LocationQueryValue | LocationQueryValue[] | undefined;

function toList(value: QueryValue): string[] {
  const list = Array.isArray(value) ? value : [value];
  return list.filter((v): v is string => !!v);
}

function useQueryWriter() {
  const route = useRoute();
  const router = useRouter();
  // replace：篩選切換不塞進瀏覽紀錄
  return (key: string, value: string | string[] | undefined) =>
    router.replace({ query: { ...route.query, [key]: value }, hash: route.hash });
}

// ?key=a&key=b ↔ string[]
export function useQueryList(key: string) {
  const route = useRoute();
  const write = useQueryWriter();
  return computed<string[]>({
    get: () => toList(route.query[key]),
    set: (list) => write(key, list.length ? list : undefined),
  });
}

// ?key=value ↔ string，空字串時移除
export function useQueryString(key: string) {
  const route = useRoute();
  const write = useQueryWriter();
  return computed<string>({
    get: () => toList(route.query[key])[0] ?? '',
    set: (value) => write(key, value || undefined),
  });
}

// ?key=value ↔ 限定選項的 string，不合法時回預設值
export function useQueryEnum<T extends string>(key: string, options: readonly T[], fallback: T) {
  const route = useRoute();
  const write = useQueryWriter();
  return computed<T>({
    get: () => {
      const value = toList(route.query[key])[0];
      return options.includes(value as T) ? value as T : fallback;
    },
    set: (value) => write(key, value === fallback ? undefined : value),
  });
}
