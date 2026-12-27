import test from 'node:test';
import assert from 'node:assert/strict';
import { checkRequest, requestId, siteAddress } from '../src/lib/access.ts';

const good = { name: 'Ana', email: 'ana@northfold.example', brand: 'Northfold', website: 'northfold.com', decision: 'Going to market' };

test('a complete request passes and the website gets its https', () => {
  const { values, errors } = checkRequest(good);
  assert.deepEqual(errors, {});
  assert.equal(values.website, 'https://northfold.com/');
});
test('each missing answer is reported, in the order of the form', () => {
  assert.deepEqual(Object.keys(checkRequest({}).errors), ['name', 'email', 'brand', 'website', 'decision']);
});
test('personal addresses are turned away', () => {
  assert.match(checkRequest({ ...good, email: 'Ana@Gmail.com' }).errors.email, /work email/);
});
test('website and reference formats', () => {
  assert.equal(siteAddress('not a site'), '');
  assert.equal(siteAddress('javascript:alert(1)'), '');
  assert.match(requestId(new Date(2026, 11, 27)), /^BAA-261227-[A-Z2-9]{4}$/);
});
