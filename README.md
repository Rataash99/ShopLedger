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

## Screenshots and architecture

- [Application screenshots](docs/screenshots.md)
- [Architecture diagram](docs/architecture.svg)
- [ShopLedger project page](https://rataash99.github.io/ShopLedger/)

GitHub Pages documents the interface and links to the source. It does not host the Express API or run the POS backend; run the app locally to place orders.
