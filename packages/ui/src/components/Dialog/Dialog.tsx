'use client'

import * as DialogPrimitive from '@radix-ui/react-dialog'
import type { ComponentProps, FC } from 'react'
import { twMerge } from '../../utils/tw-merge'

import { useSnowUI } from '../SnowUIProvider'
import {
  dialogMotionClasses,
  dialogOverlayClasses,
  dialogOverlayMotionClasses,
  dialogPopupClasses,
  dialogPositionClasses,
} from './styles'

const Dialog = DialogPrimitive.Root

const DialogTrigger = DialogPrimitive.Trigger

const DialogPortal = DialogPrimitive.Portal

const DialogClose = DialogPrimitive.Close

const DialogOverlay: FC<ComponentProps<typeof DialogPrimitive.Overlay>> = ({
  className,
  ...props
}) => (
  <DialogPrimitive.Overlay
    className={twMerge(
      dialogOverlayClasses,
      dialogOverlayMotionClasses,
      className,
    )}
    {...props}
  />
)

DialogOverlay.displayName = DialogPrimitive.Overlay.displayName

/**
 * The dialog, in a portal. It takes the `dir` and the `theme` of a
 * `SnowUIProvider` or `ThemeScope` (the portal is outside your layout's
 * `dir` and `data-theme` scopes).
 */
const DialogContent: FC<ComponentProps<typeof DialogPrimitive.Content>> = ({
  className,
  children,
  ...props
}) => {
  const { dir, theme, contrast } = useSnowUI()

  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Content
        dir={dir}
        data-theme={theme}
        data-contrast={contrast}
        className={twMerge(
          dialogPositionClasses,
          // Figma "Add data": 576px wide, the title row and the popup 28px apart.
          'grid max-w-xl gap-7',
          dialogMotionClasses,
          className,
        )}
        {...props}
      >
        {children}
      </DialogPrimitive.Content>
    </DialogPortal>
  )
}

DialogContent.displayName = DialogPrimitive.Content.displayName

/**
 * The popup card. Its padding is the `--dialog-padding` CSS variable (32px,
 * 80px from the md breakpoint): pass a padding class such as `p-4` to replace
 * it at every breakpoint, or set the variable to keep it responsive.
 */
const DialogBody: FC<ComponentProps<'div'>> = ({ className, ...props }) => (
  <div
    // Figma "Popup", with padding 80 (32 below the md breakpoint). The
    // padding reads the --dialog-padding variable, so a padding class
    // replaces it at every breakpoint, and setting the variable changes it
    // responsively.
    className={twMerge(
      dialogPopupClasses,
      'p-(--dialog-padding) [--dialog-padding:--spacing(8)] md:[--dialog-padding:--spacing(20)]',
      className,
    )}
    {...props}
  />
)

DialogBody.displayName = 'DialogBody'

const DialogTitle: FC<ComponentProps<typeof DialogPrimitive.Title>> = ({
  className,
  ...props
}) => (
  <DialogPrimitive.Title
    className={twMerge(
      'text-48 font-semibold tracking-tight text-center',
      className,
    )}
    {...props}
  />
)

DialogTitle.displayName = DialogPrimitive.Title.displayName

const DialogDescription: FC<
  ComponentProps<typeof DialogPrimitive.Description>
> = ({ className, ...props }) => (
  <DialogPrimitive.Description
    className={twMerge('text-14 text-secondary text-center', className)}
    {...props}
  />
)

DialogDescription.displayName = DialogPrimitive.Description.displayName

export { DialogHeader, type DialogHeaderProps } from './DialogHeader'
export {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
}
