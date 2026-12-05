/**
 * 设置页整页本地化的契约测试：韩文目录覆盖全部中文字面量、没有过期键、替换只动整段字面量，
 * 以及按宿主界面语言下发对应版本。
 */
import assert from 'node:assert/strict';
import { afterEach, describe, test } from 'node:test';

import { setHostLang } from '../../host/i18n.ts';
import { localizedSettingsAssets, settingsPage, settingsScript } from '../settings-page.ts';
import { SETTINGS_PAGE_KO } from './ko.ts';
import { hanLiterals, localizeHtml, localizeScript } from './localize.ts';

afterEach(() => {
  setHostLang('zh');
});

describe('settings-page 韩文目录', () => {
  const koScript = localizeScript(settingsScript, SETTINGS_PAGE_KO);
  const koPage = localizeHtml(settingsPage, SETTINGS_PAGE_KO);

  test('ko 版脚本与 HTML 不再残留中文字面量', () => {
    // 「」等全角标点韩文里也用，只查汉字
    const ideograph = /\p{Script=Han}/u;
    assert.deepEqual(
      hanLiterals(koScript, 'js').filter((text) => ideograph.test(text)),
      [],
    );
    assert.deepEqual(
      hanLiterals(koPage, 'html').filter((text) => ideograph.test(text)),
      [],
    );
  });

  test('ko 版脚本仍能解析', () => {
    assert.doesNotThrow(() => new Function(koScript));
  });

  test('目录里没有过期键（每个键都还出现在源码字面量里）', () => {
    const source = new Set([...hanLiterals(settingsScript, 'js'), ...hanLiterals(settingsPage, 'html')]);
    const stale = Object.keys(SETTINGS_PAGE_KO).filter((key) => !source.has(key));
    assert.deepEqual(stale, []);
  });

  test('译文不含引号与反引号', () => {
    for (const [key, value] of Object.entries(SETTINGS_PAGE_KO)) assert.doesNotMatch(value, /['"`]/, key);
  });
});

describe('localizeScript / localizeHtml', () => {
  test('只替换与键完全相同的整段字面量，注释与子串不动', () => {
    const src = "// 保存\nconst a = '保存';\nconst b = '保存设置';\nconst c = `前${x}保存`;";
    assert.equal(
      localizeScript(src, { 保存: '저장' }),
      "// 保存\nconst a = '저장';\nconst b = '保存设置';\nconst c = `前${x}저장`;",
    );
  });

  test('模板字符串里嵌套花括号后仍能接着认出文本段', () => {
    const src = '`前${f({ a: 1 })}后`';
    assert.equal(localizeScript(src, { 前: '앞', 后: '뒤' }), '`앞${f({ a: 1 })}뒤`');
  });

  test('HTML 只换文本节点与属性值', () => {
    const src = '<button title="保存">保存</button><p>保存设置</p>';
    assert.equal(localizeHtml(src, { 保存: '저장' }), '<button title="저장">저장</button><p>保存设置</p>');
  });
});

describe('localizedSettingsAssets', () => {
  test('zh 下发源码原文', () => {
    const assets = localizedSettingsAssets();
    assert.equal(assets.page, settingsPage);
    assert.equal(assets.script, settingsScript);
  });

  test('ko 下发韩文版，并把页面 lang 换成 ko', () => {
    setHostLang('ko');
    const assets = localizedSettingsAssets();
    assert.match(assets.page, /<html lang="ko">/);
    assert.match(assets.page, /데스크톱 펫 설정/);
    assert.match(assets.script, /전역 스위치/);
  });
});
