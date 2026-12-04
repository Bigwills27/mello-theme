# Adalene Theme Implementation Plan

> Inline execution, authorized by the user. The theme reuses the existing static Mellow storefront contracts while giving the Adalene storefront its own visual system and all customer pages.

**Goal:** Add a responsive Adalene accessories storefront covering the full Mellow customer page set and matching Wix template 2514's editorial visual direction.

**Architecture:** Copy Buttercup's standalone HTML/CSS/JS storefront as the structural baseline, then replace tenant data, page copy, imagery, homepage composition, and page-family styling. Keep the copy isolated in `adalene/`; update the root chooser to link to it. No merchant/admin/editor UI is added.

**Tech Stack:** Static HTML, CSS, and JavaScript; existing Mellow demo data adapter and local icon sprite.

**Spec:** `adalene/DESIGN.md`

## Global Constraints

- Preserve Aurelle and Buttercup unchanged.
- Keep catalog, store identity, currency, menu, optional content, and gateways tenant configurable.
- Cover every customer route present in Buttercup, including accounts, payment handoffs/results, policies, and 404.
- Responsive layouts prioritize mobile; controls remain touch-sized and content reflows without horizontal scrolling.
- Do not introduce build dependencies or admin/editor interfaces.

---

### Task 1: Establish the Adalene theme package

Create `adalene/` from the existing standalone storefront architecture. Replace inherited design notes and QA artifacts with an Adalene design brief and page coverage map. Add the theme to the root chooser.

### Task 2: Match the reference homepage and tenant content

Configure Adalene's brand, categories, accessory catalog, logo text, navigation, footer, and product data. Rebuild the homepage around the centered navigation, wide handbag hero, best sellers, leather-goods categories, brand/craft story, Instagram gallery, and store benefits. Use local reference images with provenance notes.

### Task 3: Adapt all remaining customer pages responsively

Restyle collection, product, cart, wishlist, checkout, confirmation, tracking, account, payment, policy, and 404 pages for Adalene. Replace inherited cake-specific language and labels. Retain existing IDs and data hooks so catalog/cart/checkout/account/payment demo flows continue working.
