import test from 'node:test';
import assert from 'node:assert/strict';
import { PanoramaEngine } from '../src/panorama.js';

function sample(verdicts) {
  const engine = new PanoramaEngine();
  const images = [], checks = [];
  engine.activeEngine = 'gemini';
  engine.geminiClient = {
    interactions: { create: async request => {
      images.push(request);
      return { status: 'completed', steps: [{ type: 'model_output', content: [
        { type: 'image', data: 'cGFubw==', mime_type: 'image/jpeg' }
      ] }] };
    } },
    models: { generateContent: async request => {
      checks.push(request);
      const verdict = verdicts.shift();
      const text = JSON.stringify({ verdict, issues: verdict === 'retry' ? ['broken path'] : [] });
      return { candidates: [{ content: { parts: [{ text }] } }] };
    } },
  };
  engine._normalizeDirectPanorama = async image => ({ ...image, base64: 'normalized' });
  engine._createPanoramaSeamView = async () => ({ mimeType: 'image/png', base64: 'rear' });
  return { engine, images, checks };
}

test('direct generation requests only text and verifies the full image and the rear join', async () => {
  const { engine, images, checks } = sample(['pass']);
  const result = await engine.generateDirectPanorama('red tower', 'ink');
  assert.equal(result.base64, 'normalized');
  assert.equal(images.length, 1);
  assert.equal(images[0].model, 'gemini-nano-banana-3');
  assert.equal(images[0].response_format.aspect_ratio, '21:9');
  assert.deepEqual(images[0].input.map(part => part.type), ['text']);
  assert.match(images[0].input[0].text, /equirectangular.*red tower.*ink/s);
  assert.equal(checks.length, 1);
  assert.deepEqual(checks[0].contents[0].parts.slice(0,2).map(part => part.inlineData.data), ['normalized', 'rear']);
  await engine.generateImage('red tower','ink');
  assert.equal(images[1].response_format.aspect_ratio, undefined);
});

test('one correction only and a rejected result keeps both diagnostic views', async () => {
  const { engine, images, checks } = sample(['retry','retry']);
  await assert.rejects(engine.generateDirectPanorama('town','ink'), error =>
    error.code === 'panorama_quality_rejected' && error.panorama.base64 === 'normalized' && error.seamView.base64 === 'rear');
  assert.equal(images.length, 2);
  assert.equal(checks.length, 2);
  assert.match(images[1].input[0].text, /broken path/);
  assert.equal(images[1].response_format.aspect_ratio, '21:9');
});

test('retry can pass and invalid QA never triggers a paid redraw', async () => {
  const { engine, images } = sample(['retry','pass','invalid']);
  assert.equal((await engine.generateDirectPanorama('town','ink')).base64, 'normalized');
  await assert.rejects(engine.generateDirectPanorama('town','ink'), /verdict/);
  assert.equal(images.length, 3);
});

test('empty input, cancellation and OpenAI cannot start direct generation', async () => {
  const { engine, images } = sample([]);
  await assert.rejects(engine.generateDirectPanorama(' ','ink'));
  const controller = new AbortController();
  engine.requestSignal = controller.signal;
  controller.abort();
  await assert.rejects(engine.generateDirectPanorama('town','ink'), {name:'AbortError'});
  engine.requestSignal = null;
  engine.activeEngine = 'openai';
  await assert.rejects(engine.generateDirectPanorama('town','ink'), /Gemini/);
  assert.equal(images.length, 0);
});

test('stop during the first attempt does not start QA or correction', async () => {
  const { engine, checks, images } = sample(['retry']);
  const controller = new AbortController();
  engine.requestSignal = controller.signal;
  await assert.rejects(engine.generateDirectPanorama('town','ink', step => {
    if (step === 'normalize') controller.abort();
  }), {name:'AbortError'});
  assert.equal(checks.length, 0);
  assert.equal(images.length, 1);
});
