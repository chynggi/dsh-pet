/**
 * 宿主文案（host-text、工作状态气泡表、天气码）的契约测试：ko 与 zh 键集与占位符一致，
 * 以及切到 ko 后待办提醒、工作状态气泡、天气说法都换成韩文。
 */
import assert from 'node:assert/strict';
import { afterEach, describe, test } from 'node:test';

import { HOST_TEXT_KO, HOST_TEXT_ZH } from './host-text.ts';
import { setHostLang } from './i18n.ts';
import { reminderText } from './todo/policy.ts';
import { COMMAND_COPY, TOOL_COPY } from './tool-detail/copy.ts';
import { COMMAND_COPY_KO, TOOL_COPY_KO } from './tool-detail/copy-ko.ts';
import { toolDetailFromEvent } from './tool-detail/detail.ts';
import { wmoText } from './wmo-code.ts';

const placeholders = (text: string): string[] => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
const han = /[一-鿿]/;

afterEach(() => {
  setHostLang('zh');
});

describe('host-text 字典契约', () => {
  test('键集与占位符一致，ko 不残留汉字', () => {
    assert.deepEqual(Object.keys(HOST_TEXT_KO).sort(), Object.keys(HOST_TEXT_ZH).sort());
    for (const key of Object.keys(HOST_TEXT_ZH) as Array<keyof typeof HOST_TEXT_ZH>) {
      assert.deepEqual(placeholders(HOST_TEXT_KO[key]), placeholders(HOST_TEXT_ZH[key]), key);
      assert.ok(!han.test(HOST_TEXT_KO[key]), key);
    }
  });

  test('工作状态气泡表：工具与命令键集一致，每句占位符与中文同组一致', () => {
    assert.deepEqual(Object.keys(TOOL_COPY_KO).sort(), Object.keys(TOOL_COPY).sort());
    assert.deepEqual(Object.keys(COMMAND_COPY_KO).sort(), Object.keys(COMMAND_COPY).sort());
    for (const [name, entry] of Object.entries(TOOL_COPY_KO)) {
      const zhHasTarget = TOOL_COPY[name].lines.some((line) => line.includes('{target}'));
      assert.equal(
        entry.lines.some((line) => line.includes('{target}')),
        zhHasTarget,
        name,
      );
      for (const line of [...entry.lines, entry.short]) assert.ok(!han.test(line), `${name}: ${line}`);
    }
  });
});

describe('宿主文案跟随语言', () => {
  test('默认 zh：提醒与天气保持原文', () => {
    const now = Date.UTC(2026, 0, 1);
    assert.equal(
      reminderText({ text: '交报告', dueAt: now + 3 * 3_600_000 } as never, now),
      '「交报告」还有3小时就到点啦',
    );
    assert.equal(wmoText(0), '晴');
  });

  test('ko：提醒、天气、工作状态气泡换成韩文', () => {
    setHostLang('ko');
    const now = Date.UTC(2026, 0, 1);
    assert.equal(
      reminderText({ text: '보고서 제출', dueAt: now + 3 * 3_600_000 } as never, now),
      '「보고서 제출」 마감까지 3시간 남았어요',
    );
    assert.equal(wmoText(0), '맑음');
    assert.equal(wmoText(12345), '알 수 없는 날씨');
    const detail = toolDetailFromEvent({ data: { name: 'unknown_tool_xyz', arguments: '{}' } });
    assert.equal(detail, '이 도구는 뭐 하는 걸까');
  });
});
