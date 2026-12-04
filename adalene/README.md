# Adalene — Mellow accessories storefront

A static customer storefront inspired by Wix Accessories Store template 2514. Adalene uses a restrained neutral palette, a centered typographic wordmark, wide handbag imagery, compact product labels, and color-forward accessories. It is a separate theme from Aurelle and Buttercup.

## Preview

From this folder run:

```sh
python3 -m http.server 8768 --bind 127.0.0.1
```

Open `http://127.0.0.1:8768/`. No package installation or build step is required.

## Customer page coverage

- Storefront: home, shop, category, brand, search, trending, best sellers, product, cart, wishlist, checkout, order confirmation, tracking, and 404.
- Customer account: login, registration, password recovery/reset, dashboard, orders, order details, and settings.
- Payments: Paystack, Squad, Stripe, Razorpay, bank transfer, generic external provider, success, failed, and pending/processing.
- Content: story, craft/product information, contact, FAQ, shipping, returns, terms, privacy, accessibility, and custom rich content.

All routes retain the shared Mellow preview behavior and page hooks. Product fixtures include bags, mini leather goods, belts, and gift cards; configurable variants and digital products demonstrate the flexible catalog model.

## Tenant boundary

`js/data.js` is the sample tenant adapter: store identity, navigation, contact details, currency/locale, gateways, optional homepage sections, catalog, and reviews are separate from presentation. `js/store.js` namespaces this browser preview with `adalene.`. Replace sample arrays and local storage with authorized Mellow tenant/customer endpoints during integration. The static demo does not authenticate customers, submit payment credentials, or create a live order.

## Preview scenarios

- Search with no result: `search.html?src=no-such-item`.
- Listing loading/error: `shop.html?state=loading` and `shop.html?state=error`.
- Empty catalog: `shop.html?state=empty`.
- Empty order history: `account/orders.html?state=empty`.
- Tracking reference: `ADA-DEMO-001`.
- Coupon: `COLOR10`; `EXPIRED` previews an expired code.
- Gift card product: `product.html?id=gift-card`.

## Assets

The demo images are sourced from the public Wix Accessories Store 2514 / Adalene preview and are reference-only. Replace with merchant-owned or properly licensed photography before production. The Tabler icon sprite is inherited from the existing Mellow theme package and remains local.
