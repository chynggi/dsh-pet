/**
 * 内置默认配置的文案本地化：界面语言不是 zh 时，把内置默认里的人设、睡觉台词、工作状态文案与默认宠物名
 * 换成 `assets/config-texts/<语言>.json` 里的那份。
 *
 * 只作用于内置默认（readAllConfig 的基座）：用户层与种类文件写了的值照样整体覆盖，自定义永远优先。
 * 语言包文件缺失或解析失败时原样返回（回落中文），不报错——它只是锦上添花。
 * 动画名、配置里的分类 id 与表情包都是数据（素材文件名），不在这里翻译。
 * @module dsh-pet/src/host/config/localize
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

import { hostLang } from '../i18n.ts';

/** 语言包里可替换的条目级文案字段。 */
const TEXT_FIELDS = [
  'whisperPrompt',
  'sleepStartTexts',
  'sleepEndTexts',
  'sleepRefuseTexts',
  'workStatusTexts',
] as const;

/** 读过的语言包（按文件路径缓存；null = 读不到）。 */
const cache = new Map<string, Record<string, unknown> | null>();

/** 读语言包；失败记成 null，之后不再重试。 */
function readPack(file: string): Record<string, unknown> | null {
  if (cache.has(file)) return cache.get(file) ?? null;
  let pack: Record<string, unknown> | null = null;
  try {
    const parsed: unknown = JSON.parse(readFileSync(file, 'utf8'));
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) pack = parsed as Record<string, unknown>;
  } catch {
    pack = null;
  }
  cache.set(file, pack);
  return pack;
}

/**
 * 按当前界面语言本地化内置默认配置（返回新对象，不改入参）。
 *
 * @param base - 解析后的内置默认配置。
 * @param defaultFile - 内置默认配置的路径；语言包在它旁边的 `config-texts/` 目录。
 * @returns zh 时原样返回；其余语言换掉文案字段与默认宠物名。
 */
export function localizeDefaults(base: Record<string, unknown>, defaultFile: string): Record<string, unknown> {
  const lang = hostLang();
  if (lang === 'zh') return base;
  const pack = readPack(join(dirname(defaultFile), 'config-texts', lang + '.json'));
  if (pack === null) return base;
  const out: Record<string, unknown> = { ...base };
  for (const field of TEXT_FIELDS) {
    if (pack[field] !== undefined) out[field] = pack[field];
  }
  const names = pack.petNames;
  if (names && typeof names === 'object' && Array.isArray(base.pets)) {
    out.pets = (base.pets as unknown[]).map((pet) => {
      if (!pet || typeof pet !== 'object') return pet;
      const name = (names as Record<string, unknown>)[String((pet as Record<string, unknown>).id ?? '')];
      return typeof name === 'string' && name !== '' ? { ...(pet as Record<string, unknown>), name } : pet;
    });
  }
  return out;
}
