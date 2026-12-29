import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import hotBoardgames from '../api/hot-boardgames.js'
import topBoardgames from '../api/top-boardgames.js'
import type { VercelRequest, VercelResponse } from '@vercel/node'

const HOT_XML =
  '<items><item id="224517" rank="1"><thumbnail value="t"/><name value="Brass"/></item></items>'
const DETAILS_XML =
  '<items><item type="boardgame" id="224517"><image>box.jpg</image></item></items>'

const callWithPrices = async (
  handler: typeof hotBoardgames,
  pricesResponse: (signal?: AbortSignal) => Promise<Response>,
) => {
  vi.stubGlobal('fetch', (url: string, init?: RequestInit) => {
    if (url.includes('boardgameprices'))
      return pricesResponse(init?.signal ?? undefined)
    if (url.includes('pollinations')) return Promise.resolve(new Response('[]'))
    return Promise.resolve(
      new Response(url.includes('/hot?') ? HOT_XML : DETAILS_XML),
    )
  })

  const json = vi.fn()
  const status = vi.fn(() => ({ json }))
  await handler(
    { query: {} } as unknown as VercelRequest,
    { status } as unknown as VercelResponse,
  )
  return { status, body: json.mock.calls[0][0] }
}

beforeEach(() => {
  vi.spyOn(console, 'error').mockImplementation(() => {})
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

const handlers = [
  { name: 'hot', handler: hotBoardgames },
  { name: 'top', handler: topBoardgames },
]

// Hangs like a real stalled connection: only an abort signal ends it
const neverAnswers = (signal?: AbortSignal) =>
  new Promise<Response>((_, reject) => {
    signal?.addEventListener('abort', () => reject(signal.reason))
  })

const outages = [
  {
    outage: 'returns an error',
    response: () => Promise.resolve(new Response('', { status: 503 })),
  },
  {
    outage: 'is unreachable',
    response: () => Promise.reject(new Error('network down')),
  },
  {
    outage: 'returns something other than JSON',
    response: () => Promise.resolve(new Response('<html>')),
  },
  {
    outage: 'returns no items',
    response: () => Promise.resolve(new Response('{}')),
  },
]

for (const { name, handler } of handlers) {
  test.each(outages)(
    `${name} boardgames still load when the price service $outage`,
    async ({ response }) => {
      const { status, body } = await callWithPrices(handler, response)

      expect(status).toHaveBeenCalledWith(200)
      expect(body.boardgames[0]).toMatchObject({
        id: '224517',
        image: 'box.jpg',
      })
      expect(body.boardgames[0].price).toBeUndefined()
    },
  )

  test(`${name} boardgames still load when the price service hangs`, async () => {
    const abort = new AbortController()
    vi.spyOn(AbortSignal, 'timeout').mockReturnValue(abort.signal)
    setTimeout(() => abort.abort(), 20)

    const { status } = await callWithPrices(handler, neverAnswers)

    expect(status).toHaveBeenCalledWith(200)
  }, 500)

  test(`${name} boardgames include prices when the service works`, async () => {
    const { body } = await callWithPrices(handler, () =>
      Promise.resolve(
        Response.json({
          items: [
            {
              external_id: '224517',
              versions: { lang: ['GB'] },
              prices: [{ price: 45.5, link: 'https://shop.example' }],
            },
          ],
        }),
      ),
    )

    expect(body.boardgames[0].price).toBe(45.5)
  })
}
