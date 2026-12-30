'use client'

import { CloseIcon } from '@holakirr/snow-ui-icons'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import type { ComponentProps, FC, JSX, ReactNode } from 'react'
import { warnDeprecated } from '../../utils/deprecation'
import { twMerge } from '../../utils/tw-merge'

import { Button } from '../Button'
import { useMessages } from '../SnowUIProvider'
import { Typography } from '../Text'

type DialogHeaderProps = ComponentProps<'div'> & {
  /**
   * Content before the title (on the left in left-to-right text), in a slot
   * at least 40px wide that balances the close button. The Figma "Add data"
   * dialog puts a 48px Add icon there, whose plus is 36px.
   */
  startContent?: ReactNode
  /**
   * @deprecated Use `startContent`, which follows the text direction.
   * `leftContent` will be removed in the next major version.
   */
  leftContent?: JSX.Element
  /**
   * Accessible name of the close button.
   * @default messages.dialog.close: "Close"
   */
  closeLabel?: string
}

const DialogHeader: FC<DialogHeaderProps> = ({
  className,
  startContent,
  leftContent,
  closeLabel,
  children,
  ...props
}) => {
  const messages = useMessages()
  if (leftContent !== undefined) {
    warnDeprecated(
      'DialogHeader:leftContent',
      'DialogHeader: `leftContent` is deprecated and will be removed in the next major version. Use `startContent`, which follows the text direction.',
    )
  }

  return (
    <div
      className={twMerge('flex justify-between items-center px-2', className)}
      {...props}
    >
      {/* At least 40px, the close button's width; it widens for larger
          content, such as the Figma "Add data" 48px icon. shrink-0: the
          explicit min-width replaces the flex auto minimum, so a long title
          would otherwise shrink it back to 40px under a wider icon. */}
      <div className="min-w-10 shrink-0">{startContent ?? leftContent}</div>
      {children}
      <DialogPrimitive.Close asChild>
        {/* Figma "Close": Button Medium "Gray", icon-only (padding 8, radius
            12, 40px), with the kit's Close icon (an 11px X in a 24px box). */}
        <Button
          variant="gray"
          size="md"
          className="rounded-12"
          startContent={<CloseIcon size={24} />}
        >
          <Typography className="sr-only">
            {closeLabel ?? messages.dialog.close}
          </Typography>
        </Button>
      </DialogPrimitive.Close>
    </div>
  )
}

DialogHeader.displayName = 'DialogHeader'

export { DialogHeader, type DialogHeaderProps }
