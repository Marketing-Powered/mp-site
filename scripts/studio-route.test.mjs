import test from 'node:test';
import assert from 'node:assert/strict';
import { checkedRoute } from './studio-ship.mjs';

test('the site builder rejects nonpublic routes', () => {
  assert.equal(checkedRoute('/resources/public-guide/'), '/resources/public-guide');
  for (const route of ['/internal/lead-audit', '/admin/reports', '/api/data', '/private/client', '/draft/page', '/staging/page', '/_archive/page', '/design-7/page']) {
    assert.throws(() => checkedRoute(route), /reserved for internal or nonpublic use/, route);
  }
});
