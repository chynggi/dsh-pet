/**
 * 共享层界面文案（ui-text）的契约测试：ko 与 zh 键集一致、占位符一致、ko 里没有残留汉字；
 * 以及切到 ko 后菜单、待办、键帽等调用点真的跟着换语言。
 */
import assert from 'node:assert/strict';
import { afterEach, describe, test } from 'node:test';

import { setLang } from './i18n.ts';
import { MENU_LABELS } from './menu/catalog.ts';
import { displayMenuBranch } from './menu/tree.ts';
import { sleepHotkeyHint } from './sleep-hotkey.ts';
import { dueLabel, spanText } from './todo/format.ts';
import { UI_KO, UI_ZH, hotkeyHint, ut } from './ui-text.ts';

const placeholders = (text: string): string[] => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

afterEach(() => {
  setLang('zh');
});

describe('ui-text 字典契约', () => {
  test('ko 与 zh 键集完全一致', () => {
    assert.deepEqual(Object.keys(UI_KO).sort(), Object.keys(UI_ZH).sort());
  });

  test('占位符一致', () => {
    for (const key of Object.keys(UI_ZH) as Array<keyof typeof UI_ZH>) {
      assert.deepEqual(placeholders(UI_KO[key]), placeholders(UI_ZH[key]), key);
    }
  });

  test('ko 不残留汉字、不留空白', () => {
    for (const [key, value] of Object.entries(UI_KO)) {
      assert.ok(value.trim().length > 0, key);
      assert.ok(!/[一-鿿]/.test(value), `${key}: ${value}`);
    }
  });

  test('列表型文案（逗号 / 竖线分隔）两种语言条数一致', () => {
    assert.equal(UI_KO['todo.weekHead'].split(',').length, 7);
    assert.equal(UI_KO['todo.weekdays'].split(',').length, 7);
    for (const key of Object.keys(UI_ZH).filter((k) => k.startsWith('baifan.lines.')) as Array<keyof typeof UI_ZH>) {
      assert.equal(UI_KO[key].split('|').length, UI_ZH[key].split('|').length, key);
    }
  });
});

describe('ui-text 调用点跟随语言', () => {
  test('默认 zh：与引入多语言之前的文案一致', () => {
    assert.equal(MENU_LABELS.chat, '对话');
    assert.equal(sleepHotkeyHint(), 'Z 键');
    assert.equal(spanText(3 * 60_000), '3分钟');
  });

  test('切到 ko：菜单、键帽、待办时间都换成韩文', () => {
    setLang('ko');
    assert.equal(MENU_LABELS.chat, '대화');
    assert.equal(hotkeyHint('Z'), 'Z 키');
    assert.equal(displayMenuBranch().label, '표시 위치');
    assert.equal(displayMenuBranch().children[0].label, '웹만');
    assert.equal(spanText(2 * 3_600_000), '2시간');
    const now = new Date(2026, 0, 5, 9, 0).getTime();
    assert.equal(dueLabel(new Date(2026, 0, 5, 18, 30).getTime(), now), '오늘 18:30');
    assert.equal(ut('todo.count', { n: 3 }), '미완료 3개');
  });
});
