# ShopLedger

ShopLedger is a small Node.js/Express point-of-sale demo with inventory, GST-aware checkout, customer credit (Khata), settlements, reports, and printable invoices.

## Run locally

```sh
npm install
cp data/db.example.json data/db.json
npm start
```

Open `http://localhost:3000`. Set `PORT` to use another port. The app stores runtime changes in `data/db.json`, which is ignored by Git. Start with the sanitized demo file above; do not commit a live database.

## Configuration and security

Shop identity fields can be set with `SHOP_NAME`, `SHOP_TAGLINE`, `SHOP_ADDRESS`, `SHOP_PHONE`, and `SHOP_GSTIN`. Admin export is disabled unless `ADMIN_KEY` is set in the environment. Never commit `.env` files, credentials, or customer records.

## Tests

Run the built-in tests with `npm test` (or `node --test`). No additional test dependencies are needed.

## Screenshots

### Point of sale

![ShopLedger demo POS showing the product catalog, HSN slabs, and checkout controls](docs/screenshots/pos-catalog.jpg)

### Inventory and GST audit

![ShopLedger demo inventory with HSN slabs, reserved units, and sellable stock](docs/screenshots/inventory-audit.jpg)

## Architecture

![ShopLedger architecture diagram](docs/architecture.svg)

## Live demo

[Open ShopLedger POS](https://shopledger-demo.vercel.app/) for the working demo. The public Vercel deployment is seeded from the original business database, including customer contact details, GSTINs, balances, orders, and settlements; anyone with the link can view those records. The GitHub repository itself contains only synthetic sample data and excludes `data/db.json`. Vercel stores changes temporarily, so records may reset to the deployed snapshot when an instance changes. The [GitHub Pages URL](https://rataash99.github.io/ShopLedger/) redirects to this app. The [screenshot gallery](docs/screenshots.md) remains available separately.
