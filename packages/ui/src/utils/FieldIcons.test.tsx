import { ArrowLineUpIcon, XCircleIcon } from '@holakirr/snow-ui-icons'
import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it } from 'vitest'
import { ClearIcon, FieldChevronUp } from './FieldIcons'

it('matches the filled XCircle for both clear button sizes', () => {
  for (const size of [16, 20]) {
    expect(renderToStaticMarkup(<ClearIcon size={size} />)).toBe(
      renderToStaticMarkup(<XCircleIcon size={size} weight="fill" />),
    )
  }
})

it('preserves the regular up arrow SVG, including classes and aria-hidden', () => {
  expect(
    renderToStaticMarkup(
      <FieldChevronUp size={16} className="shrink-0" aria-hidden />,
    ),
  ).toBe(
    renderToStaticMarkup(
      <ArrowLineUpIcon size={16} className="shrink-0" aria-hidden />,
    ),
  )
})
