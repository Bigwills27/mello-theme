# Adalene storefront design

## Reference read

Wix template 2514 is the Accessories Store design. Its live demo is branded Adalene. The visible homepage composition uses a centered wordmark and compact navigation, a wide neutral handbag photograph with the spaced headline “CUE THE COLOR” and one shopping action, a BEST SELLERS shelf, two large category panels (MINI LEATHER GOODS and LEATHER BELTS), three brand/craft/origin story panels, an Instagram grid, shipping/returns/warranty promises, and a newsletter form.

## Mellow implementation

Adalene is a third, independent customer storefront beside Aurelle and Buttercup. It uses the existing static Mellow storefront contract for the tenant data adapter, configurable store shell, catalog filtering, product variants, cart/wishlist, checkout, payment handoffs, customer account, order tracking and content pages. The reference homepage order and visual tone are retained, with additional Mellow product discovery sections on the collection pages. No merchant dashboard, editor, or customization controls are exposed.

The sample tenant keeps store identity, menu, contact details, locale/currency, enabled gateways, product data and optional homepage sections in `js/data.js`. Browser-local state is namespaced `adalene.` and remains a design preview rather than live Mellow authentication or payment processing.

## Responsive direction

The wide hero image remains the first mobile focal point; its copy scales down and stays legible over a soft overlay. Primary collections become two-column product grids, category cards and editorial features stack vertically, and the six-image social strip becomes three columns. Navigation moves to a touch-sized mobile drawer, forms and checkout fields become single-column, filter controls remain operable, and horizontal scrolling is avoided for page content.

## Asset provenance

The downloaded hero, product, and category photographs come from the public Wix template 2514 / Adalene demo (`https://www.wix.com/demone2/womens-accessories`) and are used here as visual reference assets. The demo uses stock imagery; this package does not grant rights to reuse those images in a production store. Replace them with merchant-owned or appropriately licensed assets before production.
