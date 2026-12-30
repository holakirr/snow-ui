'use client'

import * as AlertDialogPrimitive from '@radix-ui/react-alert-dialog'
import type { ComponentProps, FC } from 'react'
import { twMerge } from '../../utils/tw-merge'

/** Stacks the title and the description, centred. */
const AlertDialogHeader: FC<ComponentProps<'div'>> = ({
  className,
  ...props
}) => (
  <div
    className={twMerge('flex flex-col gap-2 text-center', className)}
    {...props}
  />
)
AlertDialogHeader.displayName = 'AlertDialogHeader'

/**
 * The actions, 16px apart: side by side at equal widths, or stacked when
 * they don't fit at 160px each (a phone), the last one (the main action)
 * on top.
 */
const AlertDialogFooter: FC<ComponentProps<'div'>> = ({
  className,
  ...props
}) => (
  <div
    className={twMerge(
      'flex flex-wrap-reverse gap-4 *:flex-[1_1_10rem]',
      className,
    )}
    {...props}
  />
)
AlertDialogFooter.displayName = 'AlertDialogFooter'

/** 24 Semibold. It names the dialog. */
const AlertDialogTitle: FC<
  ComponentProps<typeof AlertDialogPrimitive.Title>
> = ({ className, ...props }) => (
  <AlertDialogPrimitive.Title
    className={twMerge('text-24 font-semibold text-black', className)}
    {...props}
  />
)
AlertDialogTitle.displayName = AlertDialogPrimitive.Title.displayName

/** 14 Regular, `text-secondary`. It describes the dialog. */
const AlertDialogDescription: FC<
  ComponentProps<typeof AlertDialogPrimitive.Description>
> = ({ className, ...props }) => (
  <AlertDialogPrimitive.Description
    className={twMerge('text-14 text-secondary', className)}
    {...props}
  />
)
AlertDialogDescription.displayName =
  AlertDialogPrimitive.Description.displayName

/*
 * Destructive: `red-text` (#D42020; #FF8080 in dark mode) with the per-mode
 * `white` label, 5.21:1 in light mode and 8.65:1 in dark mode. Figma's
 * Secondary/Red under a white label would be 3.36:1. On hover it mixes 15%
 * of `black` in (white in dark mode), which keeps the label contrast up.
 */

export {
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
}
