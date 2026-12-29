// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import BoardgamesGrid from '../src/components/BoardgamesGrid.tsx'

const TOTAL = 30

const pageOf = (page: number) => ({
  page,
  pageSize: 10,
  total: TOTAL,
  boardgames: [
    { id: `${page}`, name: `Game ${page}`, rankings: { overall: page } },
  ],
})

const renderGrid = (isFailing: (page: number) => boolean) => {
  const requestedPages: Array<number> = []
  vi.stubGlobal('fetch', (url: string) => {
    const page = Number(new URL(url, 'http://x').searchParams.get('page'))
    requestedPages.push(page)
    return Promise.resolve(
      isFailing(page)
        ? new Response('', { status: 500 })
        : Response.json(pageOf(page)),
    )
  })

  render(
    <QueryClientProvider
      client={
        new QueryClient({ defaultOptions: { queries: { retryDelay: 1 } } })
      }
    >
      <BoardgamesGrid type="hot" />
    </QueryClientProvider>,
  )
  return requestedPages
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test('stops requesting when a later page fails', async () => {
  const requestedPages = renderGrid((page) => page === 2)
  await waitFor(() => expect(requestedPages).toContain(2))
  await wait(300)

  // Page 1, then page 2 with its single retry
  expect(requestedPages).toEqual([1, 2, 2])
})

test('keeps loaded games on screen and resumes after "Try again"', async () => {
  let isDown = true
  renderGrid((page) => page === 2 && isDown)

  const tryAgain = await screen.findByRole('button', { name: 'Try again' })
  expect(screen.getAllByText('Game 1').length).toBeGreaterThan(0)

  isDown = false
  fireEvent.click(tryAgain)

  expect((await screen.findAllByText('Game 3')).length).toBeGreaterThan(0)
  expect(screen.queryByRole('button', { name: 'Try again' })).toBeNull()
})

test('shows the error message when the first page fails', async () => {
  renderGrid(() => true)

  expect(await screen.findByText('Error loading data.')).toBeTruthy()
})
