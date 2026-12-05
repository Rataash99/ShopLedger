'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const orders = require('../lib/orders');
const dates = require('../lib/dates');
const ledger = require('../lib/ledger');
const inventory = require('../lib/inventory');

const datedOrders = [
  { id: 1001, date: '28/12/2021' },
  { id: 1004, date: '30/01/2022' },
  { id: 1008, date: '15/03/2022' }
];

test('order history sorts DD/MM/YYYY dates newest first', () => {
  assert.deepEqual(
    orders.list({ orders: datedOrders }, { status: 'all' }).map(order => order.id),
    [1008, 1004, 1001]
  );
});

test('order history filters inclusive date ranges with ISO and DD/MM/YYYY dates', () => {
  assert.deepEqual(
    orders.list({ orders: datedOrders }, { from: '2022-01-01', to: '2022-02-01' }).map(order => order.id),
    [1004]
  );
  assert.deepEqual(
    orders.list({ orders: datedOrders }, { from: '30/01/2022', to: '2022-03-15' }).map(order => order.id),
    [1008, 1004]
  );
});

test('date normalization creates sortable valid keys and fiscal year works for both formats', () => {
  assert.equal(dates.normalizeDateKey('15/03/2022'), '2022-03-15');
  assert.equal(dates.normalizeDateKey('2022-03-15'), '2022-03-15');
  assert.equal(dates.normalizeDateKey('31/02/2022'), '');
  assert.equal(dates.getFiscalYear('15/03/2022'), 'FY21-22');
  assert.equal(dates.getFiscalYear('2022-03-15'), 'FY21-22');
});

test('Khata settlement treats form amount strings as numbers', () => {
  const db = {
    nextSettlementId: 505,
    customers: [{
      id: 1,
      name: 'Demo Customer',
      openingBalance: 450,
      totalBilled: 1982.01,
      totalSettled: 1200
    }],
    settlements: []
  };

  const result = ledger.recordSettlement(db, 1, '500', 'cash', 'Part payment');

  assert.equal(result.ok, true);
  assert.equal(result.settlement.amount, 500);
  assert.equal(typeof result.settlement.amount, 'number');
  assert.equal(result.customer.totalSettled, 1700);
  assert.equal(result.customer.balance, 732.01);
  assert.equal(db.settlements[0].amount, 500);
});

test('Khata settlement rejects non-finite and non-positive amounts without changing balances', () => {
  for (const amount of ['', 'abc', 'Infinity', '0', '-1']) {
    const db = {
      customers: [{ id: 1, name: 'Demo Customer', openingBalance: 450, totalBilled: 1982.01, totalSettled: 1200 }],
      settlements: []
    };
    const result = ledger.recordSettlement(db, 1, amount);

    assert.equal(result.ok, false);
    assert.equal(db.customers[0].totalSettled, 1200);
    assert.equal(db.customers[0].balance, undefined);
    assert.equal(db.settlements.length, 0);
  }
});

test('inventory permits selling the last sellable unit and rejects quantities above it', () => {
  const products = [
    { id: 6, name: 'Sample Ghee 500ml', stock: 1, reserved: 0 },
    { id: 11, name: 'Sample Chilli Powder', stock: 4, reserved: 3 }
  ];

  assert.deepEqual(inventory.check(products, [{ id: 6, qty: 1 }]), { ok: true });
  assert.deepEqual(inventory.check(products, [{ id: 11, qty: 1 }]), { ok: true });
  assert.equal(inventory.check(products, [{ id: 11, qty: 2 }]).ok, false);

  inventory.reserve(products, [{ id: 6, qty: 1 }, { id: 11, qty: 1 }]);
  assert.equal(products[0].stock, 0);
  assert.equal(products[1].stock, 3);
  assert.equal(inventory.getSellableStock(products[1]), 0);
});

test('cancelling a pending order restores physical stock once', () => {
  const db = {
    products: [
      { id: 6, name: 'Sample Ghee 500ml', stock: 1, reserved: 0 },
      { id: 4, name: 'Sample Sunflower Oil 1L', stock: 5, reserved: 0 }
    ],
    orders: [{
      id: 1007,
      status: 'pending',
      paymentMode: 'cash',
      items: [{ id: 6, sku: 'DRY-001', qty: 2 }, { id: 4, sku: 'OIL-001', qty: 2 }]
    }]
  };

  const result = orders.cancel(db, 1007, 'Cancelled at customer request');

  assert.equal(result.ok, true);
  assert.equal(result.order.status, 'cancelled');
  assert.equal(db.products[0].stock, 3);
  assert.equal(db.products[1].stock, 7);
  assert.equal(db.products[0].reserved, 0);

  const secondAttempt = orders.cancel(db, 1007);
  assert.equal(secondAttempt.ok, false);
  assert.equal(db.products[0].stock, 3);
  assert.equal(db.products[1].stock, 7);
});
