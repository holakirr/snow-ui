---
"@holakirr/snow-ui": minor
---

PopoverContent, SelectContent, TooltipContent and the content and submenu content of ContextMenu and DropdownMenu accept `collisionStrategy="shift"` to slide the popup along the available space. The default remains `flip`.

Slider stays on Radix 1.6.4 so Home and End still target the first and last thumb of a range, and keyboard commits still precede changes.
