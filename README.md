# Shopify Theme Snippets

Liquid snippets I keep reusing across client stores. Each one is a single file (plus a small JS file where needed), with no dependencies and no theme-specific classes.

| Snippet | What it does |
|---|---|
| `sale-badge` | "Sale", "-20%" or "Sold out" badge for product cards |
| `stock-counter` | "Only 3 left" when inventory is low |
| `countdown` | Countdown to a date, hides itself when it ends |
| `recently-viewed` | Last few products the visitor looked at (localStorage) |
| `delivery-estimate` | "Order today, arrives Tue 14 – Thu 16", skipping weekends |
| `breadcrumbs` | Breadcrumbs with BreadcrumbList schema |
| `whatsapp-button` | Floating chat button with a prefilled message |

## Usage

Copy what you need into `snippets/` (and `assets/` for the JS ones), then render it. Each file starts with a comment listing its parameters.

```liquid
{% render 'sale-badge', product: product, style: 'percent' %}
{% render 'stock-counter', variant: product.selected_or_first_available_variant, threshold: 5 %}
{% render 'countdown', ends_at: '2025-11-28 23:59', label: 'Sale ends in' %}
{% render 'recently-viewed', product: product, limit: 4 %}
{% render 'delivery-estimate', min_days: 3, max_days: 5 %}
{% render 'breadcrumbs' %}
{% render 'whatsapp-button', number: '923001234567' %}
```

## Notes

- `stock-counter` only works for variants with inventory tracking on. Liquid can read `inventory_quantity` on the storefront, so if you don't want customers to see exact numbers, don't use it.
- `countdown` uses the visitor's clock, so treat it as a guide and not a hard cutoff.
- `delivery-estimate` counts business days from today in the store's timezone, which is what Liquid's `'now'` uses.

## License

MIT
