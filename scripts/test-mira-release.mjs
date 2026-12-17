import assert from 'node:assert/strict';
import test from 'node:test';
import endpoint from '../api/downloads/mira.ts';
import { miraInstallers, miraTag } from '../src/app/lib/miraRelease.js';

const request = new Request('http://localhost/api/downloads/mira');
const assets = Object.values(miraInstallers).map(url => ({
  name: url.split('/').pop(), state: 'uploaded', size: 10, browser_download_url: url,
}));
const release = { tag_name: miraTag, published_at: '2026-12-16T00:00:00Z', draft: false, prerelease: false, assets };

for (const [example, body, status, mac, windows] of [
  ['missing or private draft', {}, 404, false, false],
  ['draft', { ...release, draft: true }, 200, false, false],
  ['prerelease', { ...release, prerelease: true }, 200, false, false],
  ['published with only Mac', { ...release, assets: assets.slice(0,1) }, 200, true, false],
  ['published with only Windows', { ...release, assets: assets.slice(1) }, 200, false, true],
  ['published with both installers', release, 200, true, true],
  ['renamed or unrelated assets', { ...release, assets: [
    { ...assets[0], name: 'another-mac.dmg' }, { ...assets[1], browser_download_url: 'https://example.org/file.exe' }
  ] }, 200, false, false],
  ['incomplete uploads', { ...release, assets: [{ ...assets[0], state: 'starter' }, { ...assets[1], size: 0 }] }, 200, false, false],
]) {
  test(example, async t => {
    const fetch = t.mock.method(globalThis, 'fetch', async (url, options) => {
      assert.equal(url, `https://api.github.com/repos/TechMW26/MIRA/releases/tags/${miraTag}`);
      assert.equal(new Headers(options.headers).has('Authorization'), false);
      return Response.json(body, { status });
    });
    const response = await endpoint.fetch(request);
    assert.equal(fetch.mock.callCount(), 1);
    assert.equal(response.status, 200);
    assert.match(response.headers.get('cache-control'), /s-maxage=/);
    assert.deepEqual(await response.json(), { tagName: miraTag, downloads: {
      mac: { isAvailable: mac }, windows: { isAvailable: windows },
    }});
  });
}

test('temporary failures are retryable and do not enable downloads', async t => {
  t.mock.method(globalThis, 'fetch', async () => Response.json({}, { status: 429 }));
  const response = await endpoint.fetch(request);
  assert.equal(response.status, 503);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  assert.equal((await response.json()).downloads, undefined);
});
