'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const invoice = require('../lib/invoice');
const pricing = require('../lib/pricing');

const cases = [
  {
    name: '#1001 mixed 5% and 12% lines, no coupon',
    coupon: '',
    items: [
      { name: 'Rice', price: 280, qty: 1, hsn: '1006', gstRate: undefined },
      { name: 'Ghee', price: 330, qty: 1, hsn: '0405', gstRate: undefined }
    ],
    checkout: { subtotal: 610, discount: 0, tax: 53.6, total: 663.6 },
  },
  {
    name: '#1002 SAVE10',
    coupon: 'SAVE10',
    items: [
      { name: 'Rice', price: 640, qty: 1, hsn: '1006', gstRate: undefined },
      { name: 'Sunflower oil', price: 190, qty: 2, hsn: '1512', gstRate: undefined }
    ],
    checkout: { subtotal: 1020, discount: 102, tax: 45.9, total: 963.9 },
  },
  {
    name: '#1004 SAVE10 on Rs 2,240 (cap applies at checkout)',
    coupon: 'SAVE10',
    items: [
      { name: 'Groundnut oil', price: 1120, qty: 2, hsn: '1508', gstRate: undefined }
    ],
    checkout: { subtotal: 2240, discount: 150, tax: 104.5, total: 2194.5 },
  },
  {
    name: '#1008 all 18%, no coupon',
    coupon: '',
    items: [
      { name: 'Packaged tea', price: 140, qty: 1, hsn: '0902', gstRate: undefined },
      { name: 'Sherbet concentrate', price: 180, qty: 2, hsn: '2106', gstRate: undefined }
    ],
    checkout: { subtotal: 500, discount: 0, tax: 90, total: 590 },
  }
];

for (const sample of cases) {
  test(`Invoice matches checkout: ${sample.name}`, () => {
    const checkout = pricing.computeTotals(sample.items, sample.coupon);
    const order = { items: sample.items, coupon: sample.coupon, total: checkout.total };
    const figures = invoice.computeInvoiceFigures(order);

    assert.deepEqual(
      {
        subtotal: checkout.subtotal,
        discount: checkout.discount,
        tax: checkout.tax,
        total: checkout.total
      },
      sample.checkout
    );
    assert.deepEqual(
      {
        subtotal: figures.subtotal,
        discount: figures.discount,
        tax: figures.tax,
        cgst: figures.cgst,
        sgst: figures.sgst,
        total: figures.total
      },
      {
        subtotal: checkout.subtotal,
        discount: checkout.discount,
        tax: checkout.tax,
        cgst: checkout.cgst,
        sgst: checkout.sgst,
        total: checkout.total
      }
    );
    assert.deepEqual(
      figures.rows.map(row => ({
        gstPercent: row.gstPercent,
        discount: row.discount,
        taxable: row.taxable,
        tax: row.lineTax,
        net: row.net
      })),
      checkout.lines.map(line => ({
        gstPercent: line.gstPercent,
        discount: line.discount,
        taxable: line.taxable,
        tax: line.tax,
        net: line.net
      }))
    );

    const html = invoice.render(order);
    assert.ok(html.includes('Coupon Discount'));
    assert.ok(html.includes('Taxable Value'));
    assert.ok(html.includes(`₹${checkout.tax.toFixed(2)}`));
    assert.ok(html.includes(`₹${checkout.total.toFixed(2)}`));
    assert.ok(!html.includes('Accountant Reconciliation Notice'));
  });
}
