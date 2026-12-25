import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isOnLeave, isPinkOctober, showPinkOctober } from './campaign.ts';
import { karachiParts } from './clinic-status.ts';

test('Pink October only in October', () => {
  assert.deepEqual([9, 10, 11].map(isPinkOctober), [false, true, false]);
});

test('band needs confirmed breast checks', () => {
  assert.equal(showPinkOctober(10, [{ name: 'Breast checks', pending: true }]), false);
  assert.equal(showPinkOctober(10, [{ name: 'Breast checks' }]), true);
  assert.equal(showPinkOctober(11, [{ name: 'Breast checks' }]), false);
  assert.equal(showPinkOctober(10, []), false);
});

test('leave runs 24 Dec 2026 to 10 Jan 2027, both days included, Pakistan time', () => {
  const on = (iso: string) => isOnLeave(karachiParts(new Date(iso)).date);
  assert.equal(on('2026-12-23T23:59:00+05:00'), false);
  assert.equal(on('2026-12-24T00:00:00+05:00'), true);
  assert.equal(on('2027-01-10T23:59:00+05:00'), true);
  assert.equal(on('2027-01-11T00:00:00+05:00'), false);
});
