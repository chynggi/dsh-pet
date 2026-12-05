/**
 * `/locale` 的契约测试：协议校验、语言归一、写进 host/i18n 与 /state 的 sections.locale。
 */
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, test } from 'node:test';

import { hostLang, setHostLang } from '../i18n.ts';
import { PollStateStore } from '../state.ts';
import { handleLocaleRoutes } from './locale.ts';
import type { PetRouteDeps, RouteInput } from './types.ts';

function harness() {
  const state = new PollStateStore();
  const logs: string[] = [];
  const restarts: string[] = [];
  const dir = mkdtempSync(join(tmpdir(), 'dsh-pet-locale-'));
  const deps = {
    state,
    userConfigPath: join(dir, 'main-config.jsonc'),
    requestRestart: async () => {
      restarts.push('restart');
    },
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
  return { state, logs, call, restarts, dir };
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

  test('ko-KR → 宿主切到 ko，写 sections.locale、发配置信号、重建桌面窗口并记下语言', async () => {
    const { call, state, logs, restarts, dir } = harness();
    await call('POST', '{"lang":"ko-KR"}');
    assert.equal(hostLang(), 'ko');
    assert.deepEqual(state.read().sections.locale.data, { lang: 'ko' });
    assert.ok(state.read().sections.config.counter > 0, '要让浏览器重拉 /config（内置台词随语言换）');
    assert.deepEqual(restarts, ['restart']);
    assert.deepEqual(JSON.parse(readFileSync(join(dir, 'ui-lang.json'), 'utf8')), { lang: 'ko' });
    assert.equal(logs.length, 1);
  });

  test('不支持的语言回落 zh；首次上报即便没切换也写一次快照', async () => {
    const harnessResult = harness();
    const { call, state } = harnessResult;
    const { restarts } = harnessResult;
    await call('POST', '{"lang":"en"}');
    assert.equal(hostLang(), 'zh');
    assert.deepEqual(restarts, [], '语言没变不重建桌面窗口');
    assert.deepEqual(state.read().sections.locale.data, { lang: 'zh' });
    const counter = state.read().sections.locale.counter;
    await call('POST', '{"lang":"ja"}');
    assert.equal(state.read().sections.locale.counter, counter, '没变化不再写，免得白唤醒长轮询');
  });
});
