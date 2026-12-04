import test from 'node:test';
import assert from 'node:assert/strict';
import { expectedCashForShift } from '../shared/shift-utils.mjs';

test('expected cash includes eligible cash payments and shift movements only', () => {
  const shift = { id: 'shift-a', openingCash: 1000 };
  const sales = [
    {
      status: 'Lunas',
      shiftId: 'shift-a',
      payments: [{ method: 'Tunai', amount: 500, shiftId: 'shift-a' }],
    },
    { status: 'Piutang', shiftId: 'shift-a', payments: [{ method: 'Tunai', amount: 50 }] },
    { status: 'Lunas', shiftId: 'shift-a', payments: [{ method: 'Tunai', amount: 20 }] },
    {
      status: 'Lunas',
      shiftId: 'shift-a',
      payments: [{ method: 'Tunai', amount: 200, shiftId: 'shift-b' }],
    },
    { status: 'Gagal', shiftId: 'shift-a', payments: [{ method: 'Tunai', amount: 80 }] },
    { status: 'Void', shiftId: 'shift-a', payments: [{ method: 'Tunai', amount: 70 }] },
    { status: 'Menunggu', shiftId: 'shift-a', payments: [{ method: 'Tunai', amount: 60 }] },
    { status: 'Lunas', shiftId: 'shift-a', payments: [{ method: 'QRIS', amount: 300 }] },
  ];
  const movements = [
    { shiftId: 'shift-a', type: 'in', amount: 100 },
    { shiftId: 'shift-a', type: 'out', amount: 30 },
    { shiftId: 'shift-a', type: 'in', amount: 700, approvalStatus: 'pending' },
    { shiftId: 'shift-a', type: 'in', amount: 900, approvalStatus: 'rejected' },
    { shiftId: 'shift-b', type: 'in', amount: 900 },
  ];

  assert.equal(expectedCashForShift(shift, sales, movements), 1640);
});

test('expected cash returns zero for a missing or invalid shift', () => {
  assert.equal(expectedCashForShift(null, [], []), 0);
  assert.equal(expectedCashForShift({ openingCash: 500 }, [], []), 0);
});

test('unapproved sale discounts are added back proportionally to cash tender', () => {
  const shift = { id: 'shift-a', openingCash: 500 };
  const sales = [
    {
      id: 'pending',
      status: 'Lunas',
      shiftId: 'shift-a',
      discount: 2000,
      payments: [
        { method: 'Tunai', amount: 4000, shiftId: 'shift-a' },
        { method: 'QRIS', amount: 4000, shiftId: 'shift-a' },
      ],
    },
    {
      id: 'rejected',
      status: 'Lunas',
      shiftId: 'shift-a',
      discount: 1000,
      payments: [
        { method: 'Tunai', amount: 2500, shiftId: 'shift-a' },
        { method: 'QRIS', amount: 2500, shiftId: 'shift-a' },
      ],
    },
    {
      id: 'approved',
      status: 'Lunas',
      shiftId: 'shift-a',
      discount: 1000,
      payments: [{ method: 'Tunai', amount: 4000, shiftId: 'shift-a' }],
    },
  ];
  const requests = [
    { scope: 'sale', saleId: 'pending', value: 2000, approvalStatus: 'pending' },
    { scope: 'sale', saleId: 'rejected', value: 1000, approvalStatus: 'rejected' },
    { scope: 'sale', saleId: 'approved', value: 1000, approvalStatus: 'approved' },
  ];

  assert.equal(expectedCashForShift(shift, sales, [], requests), 12500);
});

test('partial receivable payments add back only the discount share for cash collected this shift', () => {
  const shift = { id: 'shift-a', openingCash: 0 };
  const sales = [
    {
      id: 'receivable',
      status: 'Piutang',
      shiftId: 'shift-a',
      total: 9000,
      discount: 1000,
      outstanding: 5000,
      payments: [{ method: 'Tunai', amount: 4000, shiftId: 'shift-a' }],
    },
  ];
  const requests = [
    {
      scope: 'sale',
      saleId: 'receivable',
      value: 1000,
      approvalStatus: 'pending',
    },
  ];

  assert.equal(expectedCashForShift(shift, sales, [], requests), 4444);
});

test('a fully discounted cash sale still adds its full value back until approval', () => {
  const shift = { id: 'shift-a', openingCash: 0 };
  const sales = [
    {
      id: 'free-sale',
      status: 'Lunas',
      shiftId: 'shift-a',
      total: 0,
      discount: 10000,
      payments: [{ method: 'Tunai', amount: 0, shiftId: 'shift-a' }],
    },
  ];
  const requests = [
    {
      scope: 'sale',
      saleId: 'free-sale',
      value: 10000,
      approvalStatus: 'pending',
    },
  ];

  assert.equal(expectedCashForShift(shift, sales, [], requests), 10000);
});
