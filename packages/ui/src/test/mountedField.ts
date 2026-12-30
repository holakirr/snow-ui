import { waitFor } from 'storybook/test'

// Registering a custom Radix anchor can remount the trigger. Keep the
// element only if a fresh role query still finds it after the first paint.
export const mountedField = (getField: () => HTMLElement) =>
  waitFor(async () => {
    const field = getField()
    await new Promise<void>((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
    )
    if (!field.isConnected || getField() !== field) {
      throw new Error('DatePicker trigger changed during mount')
    }
    return field
  })
