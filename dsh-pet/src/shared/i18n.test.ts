/**
 * 共享层界面语言的单元测试：归一规则、切换通知、按语言取文案与缺键回落。
 */
import assert from 'node:assert/strict';
import { afterEach, describe, test } from 'node:test';

import { getLang, makeT, normalizeLang, onLangChange, pickLang, setLang } from './i18n.ts';

afterEach(() => {
  setLang('zh');
});

describe('shared/i18n', () => {
  test('normalizeLang：ko 系一律 ko，其余回落 zh', () => {
    for (const id of ['ko', 'KO', 'ko-KR', 'ko_KR']) assert.equal(normalizeLang(id), 'ko', id);
    for (const id of ['zh', 'zh-CN', 'en', 'kok', '', undefined, 3]) assert.equal(normalizeLang(id), 'zh', String(id));
  });

  test('setLang 只在真的切换时通知', () => {
    let calls = 0;
    const off = onLangChange(() => calls++);
    assert.equal(setLang('zh-CN'), false);
    assert.equal(setLang('ko'), true);
    assert.equal(getLang(), 'ko');
    assert.equal(calls, 1);
    off();
    setLang('zh');
    assert.equal(calls, 1, '退订后不再通知');
  });

  test('makeT：按当前语言取，缺键回落 zh，占位符替换', () => {
    const t = makeT<'a' | 'b'>({ zh: { a: '甲 {n}', b: '乙' }, ko: { a: '가 {n}' } });
    assert.equal(t('a', { n: 1 }), '甲 1');
    setLang('ko');
    assert.equal(t('a', { n: 2 }), '가 2');
    assert.equal(t('b'), '乙');
  });

  test('pickLang：没有当前语言的那份就给 zh', () => {
    assert.deepEqual(pickLang({ zh: [1], ko: [2] }), [1]);
    setLang('ko');
    assert.deepEqual(pickLang({ zh: [1], ko: [2] }), [2]);
    assert.deepEqual(pickLang({ zh: [1] }), [1]);
  });
});
