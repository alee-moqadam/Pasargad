# Pasargad Design System v1.0

PDS is the shared design foundation for Pasargad trading, investment, banking, wealth, personal finance, web, mobile, and internal dashboard products.

## Files

- `pds-tokens.css`: primitive tokens, semantic tokens, typography, spacing, radius, elevation, RTL, dark mode.
- `pds-components.css`: reusable core and financial component classes.
- `pds-bootstrap.css`: Bootstrap 5 compatible `--bs-*` mapping.
- `pds.html`: documentation and component preview page.
- `shared.css`: current app integration layer mapped to PDS tokens.

## Principles

- Clarity before decoration.
- Dense financial data must remain scannable.
- UI states must feel stable, calm, and professional.
- Use semantic tokens in components. Avoid raw colors in component CSS.
- Persian UI defaults to RTL; financial numbers stay LTR with tabular numbers.

## Figma Variables

Recommended collections:

- `Pasargad / Primitive / Color / Brand`
- `Pasargad / Primitive / Color / Neutral`
- `Pasargad / Primitive / Color / Success`
- `Pasargad / Primitive / Color / Danger`
- `Pasargad / Primitive / Color / Warning`
- `Pasargad / Primitive / Color / Info`
- `Pasargad / Semantic / Color / Background`
- `Pasargad / Semantic / Color / Text`
- `Pasargad / Semantic / Color / Border`
- `Pasargad / Semantic / Color / Action`
- `Pasargad / Semantic / Color / State`
- `Pasargad / Type / Persian`
- `Pasargad / Space`
- `Pasargad / Radius`
- `Pasargad / Elevation`

Modes:

- Light
- Dark

## Bootstrap Mapping

| Bootstrap | PDS |
| --- | --- |
| `--bs-primary` | `--pds-color-action-primary` |
| `--bs-success` | `--pds-color-state-success` |
| `--bs-danger` | `--pds-color-state-danger` |
| `--bs-warning` | `--pds-color-state-warning` |
| `--bs-info` | `--pds-color-state-info` |
| `--bs-body-bg` | `--pds-color-bg-default` |
| `--bs-body-color` | `--pds-color-text-primary` |
| `--bs-border-color` | `--pds-color-border-default` |

## Component Library

Core components:

- Button: primary, secondary, ghost, text, danger, success; small, medium, large; disabled and loading-ready.
- Input and Select: text, number, currency, search, password, OTP-ready.
- Checkbox, radio, switch-ready.
- Tabs, segmented control, chip, badge.
- Tooltip, snackbar, toast, modal, bottom sheet, drawer-ready.
- Card, table, pagination-ready.

Financial components:

- Price cell.
- Percentage change.
- Profit/loss indicator.
- Portfolio card.
- Asset allocation card-ready.
- Fund card.
- Market depth table.
- Order book.
- Watchlist item.
- Market index widget.
- Order status chip.
- Trading action bar.
- Buy/sell sheet-ready.
- Holdings summary.

Navigation components:

- Top app bar.
- Bottom navigation.
- Sidebar-ready.
- Mega menu-ready.
- Breadcrumb-ready.
- Page header-ready.

## Storybook Setup

This static prototype does not install Storybook dependencies by default. For a package-based product, install Storybook and import the PDS CSS files globally:

```js
// .storybook/preview.js
import "../pds-tokens.css";
import "../pds-components.css";
import "../pds-bootstrap.css";
```

Recommended stories:

- Foundations: colors, typography, spacing, radius, elevation.
- Core: Button, Input, Select, Tabs, Chip, Badge, Card, Table.
- Financial: PriceCell, FundCard, WatchlistItem, MarketIndexWidget, OrderBook, TradingActionBar.
- Themes: Light, Dark, RTL.

## Accessibility

- Minimum touch target: `44px`.
- Minimum text contrast target: WCAG AA.
- Interactive controls must support `:focus-visible`.
- Icon-only controls need `aria-label`.
- Financial values use `.pds-number`, `.number`, or `[data-number]`.
