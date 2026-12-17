import type { HTMLAttributes } from 'react'
import { twMerge } from 'tailwind-merge'

interface StoryWrapperProps extends HTMLAttributes<HTMLDivElement> {}

export const StoryWrapper = ({ className, ...props }: StoryWrapperProps) => (
  <div
    data-story-frame=""
    className={twMerge(
      'rounded-[1.25rem] bg-background-1 p-5 border-2 border-[#9747FF] border-dashed text-secondary',
      className,
    )}
    {...props}
  />
)
