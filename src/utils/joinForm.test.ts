import test from 'node:test';
import assert from 'node:assert/strict';
import {
  WHATSAPP_TARGET_NUMBER,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  validateJoinForm,
} from './joinForm';

test('validateJoinForm rejects empty email and empty phone', () => {
  const result = validateJoinForm({ email: '   ', phone: '' });
  assert.equal(result.valid, false);
  assert.equal(result.errors.email, 'required');
  assert.equal(result.errors.phone, 'required');
});

test('validateJoinForm rejects malformed email and too-short phone', () => {
  const result = validateJoinForm({ email: 'not-an-email', phone: '01638' });
  assert.equal(result.valid, false);
  assert.equal(result.errors.email, 'invalid');
  assert.equal(result.errors.phone, 'invalid');
});

test('validateJoinForm accepts valid Exness email and Bangladesh active phone', () => {
  const result = validateJoinForm({
    email: '  trader@exness.com ',
    phone: ' 01712-345678 ',
  });
  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
  assert.equal(result.normalized.email, 'trader@exness.com');
  assert.equal(result.normalized.phone, '01712-345678');
});

test('buildWhatsAppUrl targets 8801638366648 with encoded email and phone', () => {
  assert.equal(WHATSAPP_TARGET_NUMBER, '8801638366648');
  const url = buildWhatsAppUrl('trader@exness.com', '01712345678');
  assert.ok(url.startsWith('https://wa.me/8801638366648?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.equal(decoded, buildWhatsAppMessage('trader@exness.com', '01712345678'));
  assert.ok(decoded.includes('Exness Email: trader@exness.com'));
  assert.ok(decoded.includes('Active Phone: 01712345678'));
});
