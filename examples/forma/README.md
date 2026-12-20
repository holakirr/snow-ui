# Forma · Workshop orders

[Open the live demo](https://demo.snow-ui.holakirr.com/forma/index.html) · [Prompt in Russian](prompt.txt) · [Snow UI skill](../../skills/snow-ui)

A React 19 and TypeScript example using Snow UI's Card, Table, Input, Select and Button. All seven orders are fictional. Shipping only changes local state. The browser stores shipped order IDs and the theme under `forma.demo.v1`.

Select **На сборке** (packing), search for **1084**, and press **Отправить** (ship). Clear just the search text. Two orders worth ₽34,400 remain in the queue. Weekly revenue stays at ₽81,900. **Сбросить демо** resets the example.

From the repository root with Bun and Node installed:

```sh
bun install --frozen-lockfile
bun run build
bun run build:forma
bunx --no-install vite examples/forma
```

The production build writes static files to `apps/demo/public/forma/` for the Snow UI demo site.
