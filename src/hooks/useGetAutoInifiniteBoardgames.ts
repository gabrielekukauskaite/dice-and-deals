import { useInfiniteQuery } from '@tanstack/react-query'
import { useEffect } from 'react'
const PAGE_SIZE = 10

const useGetAutoInfiniteBoardgames = (endpointName: string) => {
  const query = useInfiniteQuery({
    queryKey: [endpointName],
    queryFn: async ({ pageParam = 1 }) => {
      const res = await fetch(
        `/api/${endpointName}?page=${pageParam}&pageSize=${PAGE_SIZE}`,
      )
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`)
      return res.json()
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
    getNextPageParam: (lastPage, allPages) => {
      if (lastPage.total > PAGE_SIZE * lastPage.page) {
        return allPages.length + 1
      }
      return undefined
    },
    initialPageParam: 1,
    retry: 1,
  })

  // Automatically fetch next page after each successful page load.
  // Stops when a page fails, otherwise it would request that page forever
  useEffect(() => {
    if (
      query.hasNextPage &&
      !query.isFetchingNextPage &&
      !query.isFetchNextPageError
    ) {
      query.fetchNextPage()
    }
  }, [
    query.hasNextPage,
    query.isFetchingNextPage,
    query.isFetchNextPageError,
    query.fetchNextPage,
  ])

  return query
}

export default useGetAutoInfiniteBoardgames
