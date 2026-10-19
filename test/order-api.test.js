import test from 'node:test';
import assert from 'node:assert/strict';
import { buildServer } from '../src/server.js';

async function withServer(run) {
  const server = buildServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  try {
    await run(`http://127.0.0.1:${port}`);
  } finally {
    await new Promise((resolve, reject) => server.close((err) => err ? reject(err) : resolve()));
  }
}

test('POST /orders creates an order when couponCode is omitted', async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/orders`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        customerId: 'cus_123',
        items: [{ sku: 'keyboard', price: 100, quantity: 1 }]
      })
    });

    assert.equal(response.status, 201);
    const body = await response.json();
    assert.equal(body.status, 'created');
    assert.equal(body.total, 100);
    assert.equal(body.couponCode, null);
  });
});

test('POST /orders applies SAVE10 when a valid coupon is supplied', async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/orders`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        customerId: 'cus_123',
        items: [{ sku: 'keyboard', price: 100, quantity: 1 }],
        couponCode: ' save10 '
      })
    });

    assert.equal(response.status, 201);
    const body = await response.json();
    assert.equal(body.discount, 10);
    assert.equal(body.total, 90);
    assert.equal(body.couponCode, 'SAVE10');
  });
});
