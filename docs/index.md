---
title: ShopLedger
---

# ShopLedger

A demo point-of-sale, inventory, GST invoicing, and Khata ledger application built with Node.js and Express.

## Screenshots

### Point of sale

![ShopLedger demo POS showing the product catalog, HSN slabs, and checkout controls](screenshots/pos-catalog.jpg)

### Inventory and GST audit

![ShopLedger demo inventory with HSN slabs, reserved units, and sellable stock](screenshots/inventory-audit.jpg)

See the [application screenshot gallery](screenshots.md) for both screenshots at full size.

## Run the application

GitHub Pages serves this documentation only. To run the interactive POS, clone the [ShopLedger repository](https://github.com/Rataash99/ShopLedger), run `npm install`, copy `data/db.example.json` to `data/db.json`, then run `npm start`. The app will be available at `http://localhost:3000`.

## Architecture

![ShopLedger architecture](architecture.svg)
