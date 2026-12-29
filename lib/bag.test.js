import assert from 'node:assert';
import { add, clean, total } from './bag.js';
import { PRODUCTS } from './products.js';

const bag = add(add([], 'canal-bootcut', 32), 'canal-bootcut', 32);
assert.deepEqual(bag, [{ slug: 'canal-bootcut', size: 32, qty: 2 }]);
assert.equal(total(bag, PRODUCTS), 3798);
assert.equal(add(bag, 'canal-bootcut', 34).length, 2);
assert.deepEqual(clean([{ slug: 'nope', size: 32, qty: 1 }, { slug: 'canal-bootcut', size: 99, qty: 1 }, { slug: 'canal-bootcut', size: 32, qty: -5 }, null], PRODUCTS), []);
assert.deepEqual(clean('junk', PRODUCTS), []);
assert.equal(new Set(PRODUCTS.map((p) => p.slug)).size, PRODUCTS.length);
console.log('bag ok');
