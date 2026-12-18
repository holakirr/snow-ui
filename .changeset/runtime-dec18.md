---
"@holakirr/snow-ui": patch
---

Refresh Radix UI primitives and React Hook Form resolvers.

If your app supplies its own Radix DirectionProvider, align @radix-ui/react-direction with Snow UI at 1.2.2 and deduplicate it. With two copies, components such as Sheet cannot read the external RTL context. Apps using SnowUIProvider need no changes.
