import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';
const source = readFileSync(new URL('../src/lib/demoRequest.ts', import.meta.url), 'utf8');
const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const { sendDemoRequest, demoRequestEmailLink, DEMO_SEND_ERROR } = await import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`);
const originalFetch = globalThis.fetch;
const input = { name: ' Visitor ', email: ' visitor@example.com ', organisation: ' Company ', comments: ' Multiple floors & access needs\nSecond line ' };
try {
  for (const success of [true, 'true']) {
    globalThis.fetch = async (url, init) => {
      assert.equal(url, 'https://formsubmit.co/ajax/info@lgstech.co');
      const body = JSON.parse(init.body);
      assert.equal(body.comments, input.comments.trim());
      assert.equal(body.email, 'visitor@example.com');
      assert.equal(body._replyto, body.email);
      assert.equal(init.signal.aborted, false);
      return { ok: true, json: async () => ({ success }) };
    };
    await sendDemoRequest(input);
  }
  for (const body of [{ success: false }, { success: 'false', message: 'Activate form' }, {}, null]) {
    globalThis.fetch = async () => ({ ok: true, json: async () => body });
    await assert.rejects(sendDemoRequest(input), { message: DEMO_SEND_ERROR });
  }
  globalThis.fetch = async () => ({ ok: false, json: async () => ({ success: true }) });
  await assert.rejects(sendDemoRequest(input));
  globalThis.fetch = async () => ({ ok: true, json: async () => { throw new Error('HTML response'); } });
  await assert.rejects(sendDemoRequest(input));
  globalThis.fetch = async () => { throw new TypeError('Network failed'); };
  await assert.rejects(sendDemoRequest(input));
  const originalSetTimeout = globalThis.setTimeout;
  try {
    globalThis.setTimeout = callback => originalSetTimeout(callback, 1);
    globalThis.fetch = async (_, { signal }) => new Promise((_, reject) => signal.addEventListener('abort', () => reject(new Error('aborted'))));
    await assert.rejects(sendDemoRequest(input));
  } finally { globalThis.setTimeout = originalSetTimeout; }
  const mail = new URL(demoRequestEmailLink(input));
  assert.equal(mail.protocol, 'mailto:');
  assert.equal(mail.pathname, 'info@lgstech.co');
  assert.equal(mail.searchParams.get('subject'), 'LGS demo request');
  assert.ok(mail.searchParams.get('body').includes(input.comments.trim()));
  assert.ok(mail.searchParams.get('body').includes('Email: visitor@example.com'));
  assert.match(new URL(demoRequestEmailLink({ ...input, comments: undefined })).searchParams.get('body'), /Comments: \(none\)/);
  console.log('PASS: confirmed acceptance, rejected/unconfirmed responses, HTTP failure, invalid JSON, network failure, timeout, comments payload and complete email fallback.');
} finally { globalThis.fetch = originalFetch; }
