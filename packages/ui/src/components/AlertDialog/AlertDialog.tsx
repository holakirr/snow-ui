'use client'

import * as AlertDialogPrimitive from '@radix-ui/react-alert-dialog'
import type { ComponentProps, FC } from 'react'
import type { ButtonVariant } from '../../types'
import { twMerge } from '../../utils/tw-merge'
import { Button, type ButtonProps } from '../Button'
import {
  dialogMotionClasses,
  dialogOverlayClasses,
  dialogOverlayMotionClasses,
  dialogPopupClasses,
  dialogPositionClasses,
} from '../Dialog/styles'
import { alertDefaults } from '../SnowUIProvider/alertDialogDefaults'
import { useOptionalSnowUI } from '../SnowUIProvider/context'

const AlertDialog = AlertDialogPrimitive.Root

const AlertDialogTrigger = AlertDialogPrimitive.Trigger

const AlertDialogPortal = AlertDialogPrimitive.Portal

/**
 * The Dialog's mask: the Figma gradient with "Background blur 40". A click
 * on it doesn't close an alert dialog, and doesn't take the focus out of it
 * either.
 */
const AlertDialogOverlay: FC<
  ComponentProps<typeof AlertDialogPrimitive.Overlay>
> = ({ className, onMouseDown, ...props }) => (
  <AlertDialogPrimitive.Overlay
    className={twMerge(
      dialogOverlayClasses,
      dialogOverlayMotionClasses,
      className,
    )}
    onMouseDown={(event) => {
      onMouseDown?.(event)
      // Focus would move to <body>, outside the dialog's focus trap.
      event.preventDefault()
    }}
    {...props}
  />
)
AlertDialogOverlay.displayName = AlertDialogPrimitive.Overlay.displayName

/**
 * The `role="alertdialog"` card, in a portal over the Dialog's mask: the
 * Dialog's popup (Background/3, "Background blur 40", radius 32) with 32px
 * padding, 448px wide at most. It takes the `dir` and the `theme` of a
 * `SnowUIProvider` or `ThemeScope` (the portal is outside your layout's
 * `dir` and `data-theme` scopes). Opening focuses `AlertDialogCancel`; a
 * click on the mask doesn't close it.
 */
const AlertDialogContent: FC<
  ComponentProps<typeof AlertDialogPrimitive.Content>
> = ({ className, ...props }) => {
  const { dir, theme, contrast } = useOptionalSnowUI() ?? {}

  return (
    <AlertDialogPortal>
      <AlertDialogOverlay />
      <AlertDialogPrimitive.Content
        dir={dir}
        data-theme={theme}
        data-contrast={contrast}
        className={twMerge(
          dialogPositionClasses,
          dialogPopupClasses,
          // The text and the actions 28px apart, like the Dialog's title row
          // and popup.
          'flex max-w-md flex-col gap-7 p-8',
          dialogMotionClasses,
          className,
        )}
        {...props}
      />
    </AlertDialogPortal>
  )
}
AlertDialogContent.displayName = AlertDialogPrimitive.Content.displayName

const destructiveClasses =
  'bg-red-text hover:bg-[color-mix(in_srgb,var(--color-red-text),var(--color-black)_15%)]'

/**
 * Props for AlertDialogAction.
 */
export type AlertDialogActionProps = Omit<ButtonProps, 'variant'> & {
  /**
   * A Button variant, or `destructive`: a red Filled button for an action
   * that deletes something or can't be undone.
   * @default "filled"
   */
  variant?: ButtonVariant | 'destructive'
}

/**
 * The action that confirms, a Button (`lg`, Filled by default) that closes
 * the dialog. Run the action in its `onClick`; `event.preventDefault()`
 * there keeps the dialog open.
 */
const AlertDialogAction: FC<AlertDialogActionProps> = ({
  variant = 'filled',
  size = 'lg',
  className,
  ...props
}) => (
  <AlertDialogPrimitive.Action asChild>
    <Button
      variant={variant === 'destructive' ? 'filled' : variant}
      size={size}
      data-variant={variant}
      className={twMerge(
        variant === 'destructive' && destructiveClasses,
        className,
      )}
      {...props}
    />
  </AlertDialogPrimitive.Action>
)
AlertDialogAction.displayName = AlertDialogPrimitive.Action.displayName

/**
 * The way out, a Button (`lg`, Gray by default) that closes the dialog. It
 * gets the focus when the dialog opens. Without children or a `label` it
 * reads "Cancel" (`messages.alertDialog.cancel`).
 */
const AlertDialogCancel: FC<ButtonProps> = ({
  variant = 'gray',
  size = 'lg',
  label,
  children,
  ...props
}) => {
  const messages =
    useOptionalSnowUI()?.messages.alertDialog ?? alertDefaults.alertDialog

  return (
    <AlertDialogPrimitive.Cancel asChild>
      <Button variant={variant} size={size} label={label} {...props}>
        {children ?? (label === undefined ? messages.cancel : undefined)}
      </Button>
    </AlertDialogPrimitive.Cancel>
  )
}
AlertDialogCancel.displayName = AlertDialogPrimitive.Cancel.displayName

export {
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './AlertDialogExtras'
export {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogOverlay,
  AlertDialogPortal,
  AlertDialogTrigger,
}
