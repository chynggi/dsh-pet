/**
 * 共享层的界面语言：当前语言的唯一持有者与按语言取文案的翻译器。
 *
 * 只认识两种语言：zh（键集真源）与 ko；其余语言 id 一律回落 zh，与引入多语言之前的表现一致。
 * 浏览器半侧由 DSH 的 locale 服务驱动（见 client/locale-report），桌面 Helper 由 /state 的
 * sections.locale 驱动；两端都只调 setLang，渲染时再按 getLang 取文案。
 * 宿主半侧不得 import 本文件（见 shared/index 的约束），它有自己的一份 host/i18n。
 * @module dsh-pet/src/shared/i18n
 */

/** 支持的界面语言。 */
export type Lang = 'zh' | 'ko';

/** 支持的界面语言清单（zh 在前：它是键集真源与回落目标）。 */
export const SUPPORTED_LANGS: readonly Lang[] = ['zh', 'ko'];

/**
 * 把任意语言 id 归一到支持的语言。
 *
 * @param id - DSH locale 的语言 id（如 `ko`、`ko-KR`、`zh-CN`、`en`），或任意值。
 * @returns `ko` 开头（不分大小写）为 `ko`，其余一律 `zh`。
 */
export function normalizeLang(id: unknown): Lang {
  return typeof id === 'string' && /^ko(?:$|[-_])/i.test(id.trim()) ? 'ko' : 'zh';
}

let current: Lang = 'zh';
const listeners = new Set<() => void>();

/** 当前界面语言。 */
export function getLang(): Lang {
  return current;
}

/**
 * 切换界面语言；归一后与当前相同则什么都不做。
 *
 * @param id - 任意语言 id，按 normalizeLang 归一。
 * @returns 是否真的切换了。
 */
export function setLang(id: unknown): boolean {
  const next = normalizeLang(id);
  if (next === current) return false;
  current = next;
  for (const fn of [...listeners]) fn();
  return true;
}

/**
 * 订阅语言切换。
 *
 * @param fn - 切换后调用。
 * @returns 退订函数。
 */
export function onLangChange(fn: () => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** 一组按语言分的字典：zh 必须完整，其余语言可缺键（缺的键回落 zh）。 */
export type LangDicts<K extends string> = { zh: Readonly<Record<K, string>> } & {
  readonly [L in Exclude<Lang, 'zh'>]?: Readonly<Partial<Record<K, string>>>;
};

/**
 * 按 `{name}` 规则替换占位符；缺失的参数替换为空串。
 *
 * @param text - 带占位符的文案。
 * @param params - 参数表；不传则原样返回。
 * @returns 替换后的文案。
 */
export function interpolate(text: string, params?: Readonly<Record<string, unknown>>): string {
  if (params === undefined) return text;
  return text.replace(/\{(\w+)\}/g, (_match, name: string) => String(params[name] ?? ''));
}

/**
 * 造翻译函数：每次调用按当前语言取文案，缺键回落 zh。
 *
 * @param dicts - 按语言分的字典。
 * @returns `t(key, params?)`。
 */
export function makeT<K extends string>(
  dicts: LangDicts<K>,
): (key: K, params?: Readonly<Record<string, unknown>>) => string {
  return (key, params) => {
    const lang = current;
    const text = (lang === 'zh' ? undefined : dicts[lang]?.[key]) ?? dicts.zh[key] ?? key;
    return interpolate(text, params);
  };
}

/**
 * 按当前语言从一组候选里取一份（用于数组、对象这类非字符串的本地化内容）。
 *
 * @param byLang - zh 必填，其余语言可选。
 * @returns 当前语言的那份，没有则 zh。
 */
export function pickLang<T>(byLang: { zh: T } & { readonly [L in Exclude<Lang, 'zh'>]?: T }): T {
  return (current === 'zh' ? undefined : byLang[current]) ?? byLang.zh;
}
