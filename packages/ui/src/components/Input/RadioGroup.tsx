'use client'

import * as RadioGroupPrimitive from '@radix-ui/react-radio-group'
import { Slot } from '@radix-ui/react-slot'
import { type ComponentProps, createContext, type FC, useContext } from 'react'
import { twMerge } from '../../utils/tw-merge'

type RadioGroupProps = ComponentProps<typeof RadioGroupPrimitive.Root>

const Orientation = createContext<RadioGroupProps['orientation']>(undefined)

const RadioGroup: FC<RadioGroupProps> = ({ className, ...props }) => (
  <Orientation.Provider value={props.orientation}>
    <RadioGroupPrimitive.Root
      className={twMerge('group/radio-group grid gap-2', className)}
      {...props}
    />
  </Orientation.Provider>
)
RadioGroup.displayName = RadioGroupPrimitive.Root.displayName

type RadioGroupItemProps = ComponentProps<typeof RadioGroupPrimitive.Item>

// Radix 1.5.6 moves focus along both axes even when orientation is set.
// Filter only its handler. Cancelling the event here would also prevent
// the browser from scrolling on the other axis.
const RadioButton = ({
  asChild,
  handleKey,
  onKeyDown,
  ...props
}: ComponentProps<'button'> & {
  asChild?: boolean
  handleKey?: RadioGroupItemProps['onKeyDown']
}) => {
  const orientation = useContext(Orientation)
  const Button = asChild ? Slot : 'button'
  return (
    <Button
      {...props}
      onKeyDown={(event) => {
        handleKey?.(event)
        const { key } = event
        if (
          event.defaultPrevented ||
          (orientation === 'horizontal' &&
            (key === 'ArrowUp' || key === 'ArrowDown')) ||
          (orientation === 'vertical' &&
            (key === 'ArrowLeft' || key === 'ArrowRight'))
        )
          return
        onKeyDown?.(event)
      }}
    />
  )
}

/**
 * Figma "Radio" (Select True / False × State Default / Hover): a 28px circle
 * with a 2px Black/20% ring on Background/3 (a Black/40%
 * ring on hover; the `control-border*` tokens, WCAG AA with more contrast). Selected, a 14px Primary dot with the Figma inner shadow
 * sits in the middle (Primary under White/40% on hover).
 */
const RadioGroupItem: FC<RadioGroupItemProps> = ({
  className,
  asChild,
  onKeyDown,
  ...props
}) => (
  <RadioGroupPrimitive.Item
    asChild
    className={twMerge(
      'peer group m-0.5 aspect-square size-7 shrink-0 cursor-pointer rounded-full bg-background-3 text-black inset-ring-2 inset-ring-control-border transition-all',
      'enabled:hover:inset-ring-control-border-strong',
      // Invalid (an `aria-invalid` group): Secondary/Red rings, hovered or
      // not, as the kit's Error stroke on text fields.
      'group-aria-invalid/radio-group:inset-ring-control-border-invalid enabled:hover:group-aria-invalid/radio-group:inset-ring-control-border-invalid',
      'focus-ring',
      // Disabled: a Black/4% circle with a Black/10% ring and a Black/20%
      // dot. Visible in both modes. The kit dims the whole radio to 20% with
      // the arrow cursor: planned for 6.0.
      'disabled:cursor-default disabled:bg-black-4 disabled:inset-ring-black-10',
      className,
    )}
    {...props}
  >
    <RadioButton asChild={asChild} handleKey={onKeyDown}>
      <RadioGroupPrimitive.Indicator className="flex size-full items-center justify-center">
        <span className="size-3.5 rounded-full bg-primary inset-shadow-inner transition-colors group-enabled:group-hover:bg-primary-hover-strong group-disabled:bg-black-20 group-disabled:inset-shadow-none" />
      </RadioGroupPrimitive.Indicator>
    </RadioButton>
  </RadioGroupPrimitive.Item>
)
RadioGroupItem.displayName = RadioGroupPrimitive.Item.displayName

export {
  RadioGroup,
  RadioGroupItem,
  type RadioGroupItemProps,
  type RadioGroupProps,
}
