/**
 * `/locale` 的契约测试：协议校验、语言归一、写进 host/i18n 与 /state 的 sections.locale。
 */
import assert from 'node:assert/strict';
import { afterEach, describe, test } from 'node:test';

import { hostLang, setHostLang } from '../i18n.ts';
import { PollStateStore } from '../state.ts';
import { handleLocaleRoutes } from './locale.ts';
import type { PetRouteDeps, RouteInput } from './types.ts';

function harness() {
  const state = new PollStateStore();
  const logs: string[] = [];
  const deps = {
    state,
    log: {
      info: (message: string) => logs.push(message),
      debug: () => undefined,
      warn: () => undefined,
      error: () => undefined,
    },
  } as unknown as PetRouteDeps;
  const call = (method: string, body?: string, rest = 'locale') =>
    handleLocaleRoutes(deps, {
      url: new URL('http://127.0.0.1/dsh-pet-7340/' + rest),
      rest,
      method,
      body,
    } as RouteInput);
  return { state, logs, call };
}

afterEach(() => {
  setHostLang('zh');
});

describe('handleLocaleRoutes', () => {
  test('不是本端点 → 交给后面的处理器', async () => {
    const { call } = harness();
    assert.equal(await call('POST', '{"lang":"ko"}', 'state'), undefined);
  });

  test('非 POST → 405；坏 JSON → 400；lang 不是字符串 → 业务失败', async () => {
    const { call } = harness();
    assert.equal(((await call('GET')) as { status: number }).status, 405);
    assert.equal(((await call('POST', '{ bad')) as { status: number }).status, 400);
    const bad = (await call('POST', '{"lang":1}')) as { obj: { ok: boolean; reason: string } };
    assert.equal(bad.obj.ok, false);
    assert.equal(bad.obj.reason, 'bad-request');
    assert.equal(hostLang(), 'zh');
  });

  test('ko-KR → 宿主切到 ko，并写 sections.locale', async () => {
    const { call, state, logs } = harness();
    await call('POST', '{"lang":"ko-KR"}');
    assert.equal(hostLang(), 'ko');
    assert.deepEqual(state.read().sections.locale.data, { lang: 'ko' });
    assert.equal(logs.length, 1);
  });

  test('不支持的语言回落 zh；首次上报即便没切换也写一次快照', async () => {
    const { call, state } = harness();
    await call('POST', '{"lang":"en"}');
    assert.equal(hostLang(), 'zh');
    assert.deepEqual(state.read().sections.locale.data, { lang: 'zh' });
    const counter = state.read().sections.locale.counter;
    await call('POST', '{"lang":"ja"}');
    assert.equal(state.read().sections.locale.counter, counter, '没变化不再写，免得白唤醒长轮询');
  });
});
