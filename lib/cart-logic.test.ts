import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS, STORE_LOCATIONS } from './store-data';
import {
  addItemToCart,
  updateItemQuantity,
  removeItemFromCart,
  calculateCartTotals,
  filterProducts,
  filterStores,
  validateNewsletterEmail,
  validateContactForm,
} from './cart-logic';

test('cart adds, increments, updates quantity, and removes items accurately', () => {
  const almond = PRODUCTS[0];
  const cake = PRODUCTS[1];

  let cart = addItemToCart([], almond, 1);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 1);

  cart = addItemToCart(cart, almond, 1);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 2);

  cart = addItemToCart(cart, cake, 1);
  assert.equal(cart.length, 2);

  cart = updateItemQuantity(cart, almond.id, -2);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].product.id, cake.id);

  cart = removeItemFromCart(cart, cake.id);
  assert.equal(cart.length, 0);
});

test('calculateCartTotals handles promo codes and free shipping threshold', () => {
  const almond = PRODUCTS[0]; // $40.50
  const cart1 = addItemToCart([], almond, 1);
  const totals1 = calculateCartTotals(cart1, '');

  assert.equal(totals1.subtotal, 40.5);
  assert.equal(totals1.shipping, 6.95);
  assert.equal(totals1.total, 47.45);
  assert.equal(totals1.freeShippingRemaining, 34.5);

  const cart2 = addItemToCart([], almond, 2); // $81.00 >= $75
  const totals2 = calculateCartTotals(cart2, 'one20');
  assert.equal(totals2.appliedPromo, 'ONE20');
  assert.equal(totals2.discountAmount, 16.2); // 20% of 81
  // 81 - 16.2 = 64.80 (< 75 so shipping applies)
  assert.equal(totals2.shipping, 6.95);
  assert.equal(totals2.total, 71.75);

  const cart3 = addItemToCart([], almond, 3); // $121.50 * 0.8 = $97.20 >= 75
  const totals3 = calculateCartTotals(cart3, 'ONE20');
  assert.equal(totals3.shipping, 0);
  assert.equal(totals3.total, 97.2);
});

test('filterProducts matches query and category', () => {
  const cakeResults = filterProducts(PRODUCTS, 'birthday');
  assert.equal(cakeResults.length, 2);
  assert.equal(cakeResults[0].id, 'birthday-cake');

  const varietyResults = filterProducts(PRODUCTS, '', 'Variety Packs');
  assert.equal(varietyResults.length, 1);
  assert.equal(varietyResults[0].id, 'variety-fuel-pack');
});

test('filterStores finds stores by city, state, or zip', () => {
  const austin = filterStores(STORE_LOCATIONS, 'Austin');
  assert.equal(austin.length, 1);
  assert.equal(austin[0].state, 'TX');

  const zipMatch = filterStores(STORE_LOCATIONS, '10012');
  assert.equal(zipMatch.length, 1);
  assert.equal(zipMatch[0].city, 'New York');
});

test('newsletter and contact form validation enforce required fields and format', () => {
  assert.equal(validateNewsletterEmail('').valid, false);
  assert.equal(validateNewsletterEmail('not-an-email').valid, false);
  assert.equal(validateNewsletterEmail('alex@oneprotein.com').valid, true);

  const invalidContact = validateContactForm({
    name: 'A',
    email: 'bad',
    topic: '',
    message: 'hi',
  });
  assert.equal(invalidContact.valid, false);
  assert.ok(invalidContact.errors.name);
  assert.ok(invalidContact.errors.email);
  assert.ok(invalidContact.errors.topic);
  assert.ok(invalidContact.errors.message);

  const validContact = validateContactForm({
    name: 'Alex Morgan',
    email: 'alex@example.com',
    topic: 'Wholesale',
    message: 'Interested in carrying ONE Protein bars in our gym.',
  });
  assert.equal(validContact.valid, true);
});
