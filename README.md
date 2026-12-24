# Black Dress Candle Co.

A static storefront for handmade wickless candles. No build step or dependencies are required.

## Run locally
 
Clone with `git clone https://github.com/heaven-howard/black-candle-dress-co.git` and run `cd black-candle-dress-co`.

From this folder, use `py -m http.server 8000 --bind 127.0.0.1 --directory dist` on Windows or `python3 -m http.server 8000 --bind 127.0.0.1 --directory dist` on macOS or Linux.

- [Storefront](http://127.0.0.1:8000/)

You can also open dist/index.html directly. Use a local server for consistent browser storage.

## Edit the store

| File | What to change |
| --- | --- |
| dist/index.html | Page text, contact information, navigation, story and FAQs |
| dist/style.css | Colors, fonts, layout and responsive styles |
| dist/shop.js | Catalog, prices, search, scent finder, favorites, bag, inquiry address and checkout |
| dist/hero.webp and dist/0.webp through dist/3.webp | Generated preview photography. Replace with approved photos. |

In shop.js, each catalog line contains the name, scent notes, family and image number separated by vertical bars. The first four appear on the home page. The shared sample price is set by `price:12`. Bag and favorite keys use list positions. When reordering products, change both occurrences of the storage key `blackdress1` to a new version to clear outdated selections.

## Before launch

Confirm products, pricing, stock, specials, fulfillment and return policies. Checkout is off. The inquiry button opens a draft email. To connect Shopify, verify the store hostname, fill in the variants map with product names and numeric Shopify variant IDs as strings, and enable checkout only after payment setup. The cart link passes quantities to Shopify. Prices and stock do not sync back to this catalog. Verify every variant, price, shipping option and promotion in a test checkout. Update the preview notices before launch.

## Deployment

To deploy with a Git-based host, select the main branch, leave the build command blank and set the publish directory to `dist`. Changes pushed here do not automatically update a separately hosted preview.
