# @holakirr/snow-ui-charts

## 0.2.8

### Patch Changes

- [#370](https://github.com/holakirr/snow-ui/pull/370) [`fbbe17c`](https://github.com/holakirr/snow-ui/commit/fbbe17cb9b408ace83a914bc59fc889f36913ed7) Thanks [@holakirr](https://github.com/holakirr)! - Build the packages with tsdown 0.23.11 and Rolldown 1.5.1. The runtime dependencies and supported peer versions stay the same.

## 0.2.7

### Patch Changes

- [#357](https://github.com/holakirr/snow-ui/pull/357) [`97c52b8`](https://github.com/holakirr/snow-ui/commit/97c52b80bb9d4d8bf3820bdae33e1558e1af45c4) Thanks [@holakirr](https://github.com/holakirr)! - Update compatible runtime dependencies and package build tooling while preserving the supported docgen pipeline and chart size budgets.

## 0.2.6

### Patch Changes

- [#315](https://github.com/holakirr/snow-ui/pull/315) [`784adf1`](https://github.com/holakirr/snow-ui/commit/784adf10de8762983473d953919aaf9fa3cb4af9) Thanks [@holakirr](https://github.com/holakirr)! - Update UI primitive dependencies and tailwind-merge fixes, and refresh the package build tooling.

  Preserve search text when Escape cancels an IME composition.

## 0.2.5

### Patch Changes

- [#284](https://github.com/holakirr/snow-ui/pull/284) [`54473c5`](https://github.com/holakirr/snow-ui/commit/54473c506420ae4503993549834cea73c43fd161) Thanks [@holakirr](https://github.com/holakirr)! - Update the package build tooling.

## 0.2.4

### Patch Changes

- [#276](https://github.com/holakirr/snow-ui/pull/276) [`22bcb47`](https://github.com/holakirr/snow-ui/commit/22bcb473b5418e8e74d23da75c4e26cbb617417c) Thanks [@holakirr](https://github.com/holakirr)! - Update the tooling used to build the published packages.

- [#270](https://github.com/holakirr/snow-ui/pull/270) [`b20f055`](https://github.com/holakirr/snow-ui/commit/b20f0559cd5afbd9e132835c00b19f51d08f0f84) Thanks [@holakirr](https://github.com/holakirr)! - Update the package build tooling and token generator.

## 0.2.3

### Patch Changes

- [#248](https://github.com/holakirr/snow-ui/pull/248) [`4407631`](https://github.com/holakirr/snow-ui/commit/4407631a3084fa298f14e9ae63cb89ece17ea683) Thanks [@holakirr](https://github.com/holakirr)! - Update the React Is runtime dependency to the stable React 19.3.1 patch.

## 0.2.2

### Patch Changes

- Update the react-is runtime dependency to ^19.3.0 alongside the stack refresh.

## 0.2.1

### Patch Changes

- [#225](https://github.com/holakirr/snow-ui/pull/225) [`ce23a41`](https://github.com/holakirr/snow-ui/commit/ce23a41bf2f3746bd3b6a94daefa8ecc3a0b9635) Thanks [@holakirr](https://github.com/holakirr)! - Align non-colour component states with the SnowUI kit: keep popover strokes inside their surfaces, restore the single 4px focus ring, use the default disabled cursor, remove the extra Link hover underline and the standard-theme Calendar today dot, and keep Scheduler today text at its designed weight. Preserve contrast-adjusted colours, semantic current-date markers and forced-colours support.

  Restore source Button, Tabs, counted Textarea, Tooltip and DatePicker geometry, and reveal scrollbars on hover/focus. Charts accept optional plot margins, axis dimensions, plot width and overlay artwork while retaining existing defaults and accessible data interactions.

## 0.2.0

### Minor Changes

- [#176](https://github.com/holakirr/snow-ui/pull/176) [`c800cf8`](https://github.com/holakirr/snow-ui/commit/c800cf897a670f404d2ba3cfece4416def8555c0) Thanks [@holakirr](https://github.com/holakirr)! - The charts' built-in strings come from `SnowUIProvider`: `messages.charts` (`empty`, `loading`, `keyboardHint`, `navigation`, `value`, `point`, added in `@holakirr/snow-ui` 5.1) translate the empty and loading states, the keyboard hint, the name of the focusable plot and the table headers of `DonutChart` and `Sparkline`. The props (`emptyMessage`, `loadingLabel`, `keyboardHint`, `navigationLabel`, `valueLabel`, `categoryLabel`) still win, a `null` one included (`emptyMessage={null}` keeps the empty state blank, as in 0.1), and with `@holakirr/snow-ui` 5.0 the English strings are used as before. `LineChart`, `AreaChart` and `BarChart` now take `navigationLabel` (it was only on `ChartContainer`).

### Patch Changes

- [#193](https://github.com/holakirr/snow-ui/pull/193) [`50d43d9`](https://github.com/holakirr/snow-ui/commit/50d43d964f804ad4d43c095a66bdd9676c372c4d) Thanks [@holakirr](https://github.com/holakirr)! - DonutChart follows the Figma dashboards more closely: a slice coloured `primary` shades from black at the top to grey at the bottom, as in "Traffic by Location" (flat in the dark theme).

## 0.1.0

### Minor Changes

- [#167](https://github.com/holakirr/snow-ui/pull/167) [`deea1d4`](https://github.com/holakirr/snow-ui/commit/deea1d4a7266dc80fbdcc9c087ab98b6a8329fd3) Thanks [@holakirr](https://github.com/holakirr)! - New package: charts in the SnowUI design, built on [Recharts](https://recharts.github.io) 3.
  - **Ready-made charts:** `LineChart` (smooth lines, dashed series, a dashed projection after `projectionFrom`, stacking), `AreaChart` (gradient fills, stacking), `BarChart` (grouped or stacked, horizontal, per-category colours, 28px bars with an 8px radius), `DonutChart` (the "Traffic by Location" ring with a legend of shares and a centre label) and `Sparkline` (for KPI cards: plain SVG, about 2 kB, rendered on the server too).
  - **Composable parts:** `ChartContainer`, `ChartTooltip` / `ChartTooltipContent` and `ChartLegend` / `ChartLegendContent` around your own Recharts charts, whose primitives you import from `@holakirr/snow-ui-charts/recharts` (the package's own Recharts, so everything shares one copy). A `ChartConfig` names each series and gives it a SnowUI colour token (`primary`, `indigo`, `cyan`…) as a CSS custom property, so charts follow dark mode and scoped themes.
  - **Accessible:** every chart is a named `<figure>` with a visually hidden data table and a development warning when it has no name; the line, area and bar charts also move between data points with ← / →, announced through a live region (the donut and the sparkline, whose values are text beside them, are not tab stops).
  - **Localized:** numbers and dates follow the `SnowUIProvider` locale (or the `locale` prop); in right-to-left text the axes mirror and the figure takes the direction.

  Import `@holakirr/snow-ui-charts/styles.css` after the `@holakirr/snow-ui` stylesheet (`index.css` or `theme.css`), whose tokens the charts use.
