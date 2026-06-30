export function useAdminFetch<T>(
  key: string,
  url: string | (() => string),
  opts: Parameters<typeof useAsyncData>[2] = {}
) {
  const headers = useRequestHeaders(['cookie'])
  const getUrl = typeof url === 'function' ? url : () => url
  return useAsyncData<T>(key, () => $fetch<T>(getUrl(), { headers }), opts)
}
