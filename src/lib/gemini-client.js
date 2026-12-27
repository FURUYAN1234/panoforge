import { classifyApiAccessError } from './api-key.js';

// The web app only needs these two HTTPS operations. Credentials stay in the header.
export function createGeminiClient(apiKey) {
  async function post(path, body, signal, timeout) {
    const deadline = AbortSignal.timeout(timeout);
    const response = await fetch('https://generativelanguage.googleapis.com/v1beta/' + path, {
      method: 'POST', redirect: 'error', credentials: 'omit', cache: 'no-store',
      signal: signal ? AbortSignal.any([signal, deadline]) : deadline,
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      body: JSON.stringify(body),
    });
    const result = await response.json().catch(() => null);
    if (!response.ok || !result) {
      throw classifyApiAccessError('gemini', response.status, result?.error)
        || Object.assign(new Error('Gemini API HTTP ' + response.status), { status: response.status });
    }
    return result;
  }
  return {
    interactions: {
      create(body, { signal, timeout }) {
        return post('interactions', body, signal, timeout);
      },
    },
    models: {
      generateContent({ model, contents, config, timeout }) {
        if (!/^gemini-[a-z0-9.-]+$/.test(model)) throw new Error('Invalid Gemini model');
        const { abortSignal, ...generationConfig } = config;
        return post('models/' + model + ':generateContent', { contents, generationConfig }, abortSignal, timeout);
      },
    },
  };
}
