import { buildServer } from '../src/server.js';

const server = buildServer();
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address();
const baseUrl = `http://127.0.0.1:${port}`;

async function createOrder(label, payload) {
  const response = await fetch(`${baseUrl}/orders`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const body = await response.json();
  console.log(`${label}: HTTP ${response.status}`);
  console.log(JSON.stringify(body, null, 2));
}

try {
  await createOrder('NO_COUPON', {
    customerId: 'cus_123',
    items: [{ sku: 'keyboard', price: 100, quantity: 1 }]
  });
  await createOrder('SAVE10', {
    customerId: 'cus_123',
    items: [{ sku: 'keyboard', price: 100, quantity: 1 }],
    couponCode: ' save10 '
  });
} finally {
  await new Promise((resolve) => server.close(resolve));
}
