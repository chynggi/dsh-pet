/**
 * 模型指令文案（prompt-text）与内置默认文案本地化（config/localize）的契约测试：
 * ko 与 zh 键集与占位符一致、解析器认的标记原样保留，切到 ko 后人设拼装追加语言指令、内置台词换成韩文。
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { afterEach, describe, test } from 'node:test';

import { localizeDefaults } from './config/localize.ts';
import { setHostLang } from './i18n.ts';
import { composeSystemPrompt } from './persona.ts';
import { PROMPT_TEXT_KO, PROMPT_TEXT_ZH, pt } from './prompt-text.ts';

const placeholders = (text: string): string[] => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
const defaultFile = fileURLToPath(new URL('../../assets/config.jsonc', import.meta.url));

afterEach(() => {
  setHostLang('zh');
});

describe('prompt-text —— 键集与标记', () => {
  test('ko 与 zh 键集一致，占位符一致', () => {
    assert.deepEqual(Object.keys(PROMPT_TEXT_KO).sort(), Object.keys(PROMPT_TEXT_ZH).sort());
    for (const key of Object.keys(PROMPT_TEXT_ZH) as (keyof typeof PROMPT_TEXT_ZH)[]) {
      assert.deepEqual(placeholders(PROMPT_TEXT_KO[key]), placeholders(PROMPT_TEXT_ZH[key]), key);
    }
  });

  test('ko 指令保留解析器认的 [动作: / [图: 标记', () => {
    assert.match(PROMPT_TEXT_KO['chat.actionTail'], /\[动作:/);
    assert.match(PROMPT_TEXT_KO['chat.imageTail'], /\[图:/);
  });

  test('pt 按当前语言取并替换占位符', () => {
    assert.equal(pt('persona.name', { name: '小蓝' }), '你的名字是“小蓝”。');
    setHostLang('ko');
    assert.equal(pt('persona.name', { name: '소람' }), '너의 이름은 “소람”이야.');
  });
});

describe('composeSystemPrompt —— 语言指令', () => {
  const parts = { prompt: '人设', name: '小蓝', id: 'main', now: new Date(2026, 0, 1, 12, 0) };

  test('zh 不追加语言指令', () => {
    assert.ok(!composeSystemPrompt(parts).includes(PROMPT_TEXT_KO['persona.replyLang']));
  });

  test('ko 在末尾追加韩文回答指令', () => {
    setHostLang('ko');
    const text = composeSystemPrompt({ ...parts, historyTimes: true });
    assert.ok(text.endsWith(PROMPT_TEXT_KO['persona.replyLang']));
    assert.ok(text.includes(PROMPT_TEXT_KO['persona.history']));
  });
});

describe('localizeDefaults —— 内置默认文案', () => {
  const base = JSON.parse(
    JSON.stringify({
      whisperPrompt: '中文人设',
      sleepStartTexts: ['困了'],
      pets: [
        { id: 'main', name: '蓝发小女仆' },
        { id: 'other', name: '别的' },
      ],
      other: 1,
    }),
  ) as Record<string, unknown>;

  test('zh 原样返回', () => {
    assert.equal(localizeDefaults(base, defaultFile), base);
  });

  test('ko 换掉文案字段与默认宠物名，其余不动', () => {
    setHostLang('ko');
    const pack = JSON.parse(
      readFileSync(new URL('../../assets/config-texts/ko.json', import.meta.url), 'utf8'),
    ) as Record<string, unknown>;
    const out = localizeDefaults(base, defaultFile);
    assert.equal(out.whisperPrompt, pack.whisperPrompt);
    assert.deepEqual(out.sleepStartTexts, pack.sleepStartTexts);
    assert.deepEqual(out.pets, [
      { id: 'main', name: '파란 머리 꼬마 메이드' },
      { id: 'other', name: '别的' },
    ]);
    assert.equal(out.other, 1);
    assert.equal(base.whisperPrompt, '中文人设');
  });

  test('语言包缺失时原样返回', () => {
    setHostLang('ko');
    const missing = fileURLToPath(new URL('./no-such-dir/config.jsonc', import.meta.url));
    assert.equal(localizeDefaults(base, missing), base);
  });
});
