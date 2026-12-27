import test from 'node:test';
import assert from 'node:assert/strict';
import { createGeminiClient } from '../src/lib/gemini-client.js';

test('Gemini sends credentials only to its HTTPS endpoints and redacts provider failures', async t => {
  const key = 'local-transport-fixture';
  const client = createGeminiClient(key);
  const requests = [];
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    assert.equal(init.headers['x-goog-api-key'], key);
    assert.equal(init.redirect, 'error');
    assert.equal(init.credentials, 'omit');
    assert.equal(init.method, 'POST');
    assert.ok(!url.includes(key) && !init.body.includes(key));
    requests.push(url);
    return requests.length < 3 ? Response.json({ status: 'completed' })
      : Response.json({ error: { message: key } }, { status: 401 });
  });
  const text = { model: 'gemini-helium', contents: [], config: {responseModalities:['TEXT']}, timeout: 5000 };
  await client.models.generateContent(text);
  await client.interactions.create({ model: 'gemini-nano-banana-3' }, {timeout:5000});
  assert.deepEqual(requests, ['https://generativelanguage.googleapis.com/v1beta/models/gemini-helium:generateContent',
    'https://generativelanguage.googleapis.com/v1beta/interactions']);
  await assert.rejects(client.models.generateContent(text), e => e.code === 'API_KEY_REJECTED' && !e.message.includes(key));
  assert.throws(() => client.models.generateContent({...text, model: '../other'}), /Invalid/);
});
