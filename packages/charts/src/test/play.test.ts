import { afterEach, expect, it, vi } from 'vitest'
import { endInteraction, hoverChartAt } from './play'

afterEach(() => {
  vi.unstubAllGlobals()
  document.body.replaceChildren()
})

it('keeps the tooltip hidden after queued mousemove frames finish', async () => {
  const frames = new Map<number, ReturnType<typeof setTimeout>>()
  let nextFrame = 0
  vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
    const id = ++nextFrame
    frames.set(
      id,
      setTimeout(() => {
        frames.delete(id)
        callback(performance.now())
      }, 0),
    )
    return id
  })
  vi.stubGlobal('cancelAnimationFrame', (id: number) => {
    clearTimeout(frames.get(id))
    frames.delete(id)
  })

  const canvas = document.createElement('div')
  canvas.innerHTML = `
    <div data-slot="chart" data-chart-ready>
      <div class="recharts-wrapper">
        <button>mark</button>
        <div class="recharts-tooltip-wrapper" style="visibility: hidden"></div>
      </div>
    </div>`
  document.body.append(canvas)
  const wrapper = canvas.querySelector('.recharts-wrapper') as HTMLElement
  const tooltip = canvas.querySelector(
    '.recharts-tooltip-wrapper',
  ) as HTMLElement
  let moveFrame = 0
  // Recharts 3.10.1 defers mousemove to RAF; mouseout hides the tooltip
  // immediately without cancelling that queued move.
  wrapper.addEventListener('mousemove', () => {
    cancelAnimationFrame(moveFrame)
    moveFrame = requestAnimationFrame(() => {
      tooltip.style.visibility = 'visible'
    })
  })
  wrapper.addEventListener('mouseout', () => {
    tooltip.style.visibility = 'hidden'
  })

  await hoverChartAt(canvas, () => canvas.querySelector('button'))
  expect(tooltip).toBeVisible()
  await endInteraction(canvas)
  while (frames.size) await new Promise((resolve) => setTimeout(resolve, 0))
  expect(getComputedStyle(tooltip).visibility).toBe('hidden')
})
