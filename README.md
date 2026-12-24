# Black Dress Candle Co. — Shopify theme

Use this branch, `shopify-theme`, in Shopify under Online Store → Themes → Add theme → Connect from GitHub. Preview it as an unpublished theme. The separate main branch holds the static concept. Keep this branch independent and pull any changes made in Shopify before editing.

## Merchant setup

1. Confirm the business owner and billing details. Use the existing Gmail address for inquiries. Configure store contact and notification settings separately in Shopify.
2. Import the draft product CSV under Products after reviewing the names and notes. The sample price of $12 is provisional. All quantities start at zero. Confirm prices, counts, weights, sizes, images and sales channels before activating each product. Add wax squares separately after confirming the selection.
3. Keep the fragrance tags Fruity, Floral, Soothing, Woody, Sweet and Fresh for the scent finder. For product card notes, add a single-line product metafield named custom.notes. Use a featured collection in the storefront editor to pick the first four products.
4. Add a founder page in Online Store → Pages. In Theme settings → Store details, select that page, an approved portrait, a wide campaign photograph and an optional favicon. The editor-only sample image is illustrative. The live fallback is a burgundy background.
5. Configure payment processing, shipping, pickup, tax settings, returns and policies. Set up customer accounts for order history. Use Shopify’s notification editor for the logo and accent color. Add a reviews app block to Product details only for genuine reviews.
6. Check the domain at purchase, verify ownership and set the primary domain. Confirm the final subscription and domain charges before paying. Place a test order and check discounts, sales tax, shipping, stock changes, emails and refunds before launch.

## Development

Use Shopify CLI with theme check, theme dev and theme package. CSS and browser interactions live in assets. The layout contains global navigation, contact links and the scent finder. Edit the home and product sections in sections. Cart, search and collection views live in templates. Favorites are local to each browser. Shopify handles cart, inventory and checkout.

Never commit passwords, payment information, private customer data or access tokens.
