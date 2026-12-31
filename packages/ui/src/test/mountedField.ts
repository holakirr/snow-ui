import { useEffect, useState } from 'react'
import { waitFor } from 'storybook/test'

// Radix registers the custom Popover anchor in a mount effect. Its state
// update replaces the trigger. Queue our marker in the same effect pass
// so it appears in the DOM with that update, even after a slow first paint.
export function useFieldReady() {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  return ready
}

export const mountedField = (getField: () => HTMLElement) =>
  waitFor(() => {
    const field = getField()
    if (!field.isConnected || !field.closest('[data-field-ready="true"]')) {
      throw new Error('Waiting for DatePicker anchor registration')
    }
    return field
  })
