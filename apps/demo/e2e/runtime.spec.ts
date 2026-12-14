import { expect, test } from './fixtures'

test('runtime reports only the serving Node version and release SHA without caching', async ({
  context,
}) => {
  // Use the browser context's request client so production protection cookies apply.
  const response = await context.request.get('/api/runtime')
  expect(response.status()).toBe(200)
  expect(response.headers()['cache-control']).toMatch(/\bno-store\b/)
  const body = await response.json()
  expect(Object.keys(body).sort()).toEqual(['node', 'sha'])
  expect(body.node).toMatch(/^v\d+\.\d+\.\d+$/)
  const release = await context.request.get('/api/release')
  expect(release.status()).toBe(200)
  expect(body.sha).toBe((await release.json()).sha)
})

test('runtime does not accept writes', async ({ context }) => {
  const response = await context.request.post('/api/runtime')
  expect(response.status()).toBe(405)
})
