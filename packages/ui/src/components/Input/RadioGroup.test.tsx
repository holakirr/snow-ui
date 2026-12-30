import { composeStories } from '@storybook/react'
import { act, fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { RadioGroup, RadioGroupItem } from './RadioGroup'
import * as stories from './RadioGroup.stories'

const { Default, WithDisabled } = composeStories(stories)

describe('RadioGroup', () => {
  it('keeps the ids of the stories unique when they share a page', () => {
    // The docs page renders every story of a component.
    const { container } = render(
      <>
        <Default />
        <WithDisabled />
      </>,
    )

    const ids = Array.from(container.querySelectorAll('[id]'), (el) => el.id)
    expect(new Set(ids).size).toBe(ids.length)

    // Each label names the radio of its own story.
    const [enabled, disabled] = screen.getAllByLabelText('Comfortable')
    expect(enabled).not.toBe(disabled)
    expect(enabled).toBeEnabled()
    expect(disabled).toBeDisabled()
  })

  it('checks the default value and selects on click', () => {
    render(<Default />)

    const comfortable = screen.getByRole('radio', { name: 'Comfortable' })
    expect(comfortable).toBeChecked()

    const compact = screen.getByRole('radio', { name: 'Compact' })
    fireEvent.click(compact)
    expect(compact).toBeChecked()
    expect(comfortable).not.toBeChecked()
  })
})

describe('RadioGroup arrow navigation', () => {
  // Radix defers the focus change to the next task and checks whether
  // the arrow is still held when the new item receives focus.
  const press = async (item: HTMLElement, key: string) => {
    let allowed = false
    await act(async () => {
      item.focus()
      allowed = fireEvent.keyDown(item, { key })
      await new Promise<void>((resolve) => setTimeout(resolve, 0))
    })
    fireEvent.keyUp(document.activeElement ?? item, { key })
    return allowed
  }

  it.each([
    ['horizontal', 'ltr', 'ArrowDown', 'b'],
    ['horizontal', 'rtl', 'ArrowUp', 'b'],
    ['vertical', 'ltr', 'ArrowLeft', 'b'],
    ['vertical', 'rtl', 'ArrowRight', 'b'],
    ['horizontal', 'ltr', 'ArrowRight', 'c'],
    ['horizontal', 'rtl', 'ArrowLeft', 'c'],
    ['vertical', 'rtl', 'ArrowUp', 'a'],
    [undefined, 'ltr', 'ArrowDown', 'c'],
    [undefined, 'rtl', 'ArrowRight', 'a'],
  ] as const)(
    'orientation %s, %s, %s selects %s',
    async (orientation, dir, key, expected) => {
      const onValueChange = vi.fn()
      const onKeyDown = vi.fn()
      const onGroupKeyDown = vi.fn()
      render(
        <RadioGroup
          orientation={orientation}
          dir={dir}
          defaultValue="b"
          onValueChange={onValueChange}
          onKeyDown={onGroupKeyDown}
        >
          <RadioGroupItem value="a" aria-label="a" />
          <RadioGroupItem value="b" aria-label="b" onKeyDown={onKeyDown} />
          <RadioGroupItem value="c" aria-label="c" />
        </RadioGroup>,
      )
      const allowed = await press(screen.getByRole('radio', { name: 'b' }), key)
      const selected = screen.getByRole('radio', { name: expected })
      expect(selected).toHaveFocus()
      expect(selected).toBeChecked()
      expect(onKeyDown).toHaveBeenCalledTimes(1)
      expect(onGroupKeyDown).toHaveBeenCalledTimes(1)
      // Keep browser scrolling for arrows outside the group's axis.
      expect(allowed).toBe(expected === 'b')
      if (expected === 'b') expect(onValueChange).not.toHaveBeenCalled()
      else expect(onValueChange).toHaveBeenCalledWith(expected)
    },
  )

  it('respects preventDefault from the item on both axes', async () => {
    const onValueChange = vi.fn()
    render(
      <RadioGroup
        orientation="horizontal"
        defaultValue="a"
        onValueChange={onValueChange}
      >
        <RadioGroupItem
          value="a"
          aria-label="a"
          onKeyDown={(event) => event.preventDefault()}
        />
        <RadioGroupItem value="b" aria-label="b" />
      </RadioGroup>,
    )
    const first = screen.getByRole('radio', { name: 'a' })
    expect(await press(first, 'ArrowRight')).toBe(false)
    expect(await press(first, 'ArrowDown')).toBe(false)
    expect(first).toHaveFocus()
    expect(first).toBeChecked()
    expect(onValueChange).not.toHaveBeenCalled()
  })
})
