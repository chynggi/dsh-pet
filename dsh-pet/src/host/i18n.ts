/**
 * 宿主半侧的界面语言：宿主生成、最终给人看的文案（气泡、提醒、提示词等）按它取。
 *
 * 宿主不能 import src/shared（见 shared/index 的约束），这里自包含一份与 shared/i18n 同规则的实现：
 * 只认 zh（键集真源）与 ko，其余语言 id 回落 zh。
 * 语言来源：DSH 页面经 `POST /locale` 上报 locale 服务的当前语言；独立模式没有页面上报，
 * 启动时按环境变量 DSH_PET_LANG 或系统区域设定一次（见 standalone/context）。
 * 日志与内部错误不走这里，保持原文。
 * @module dsh-pet/src/host/i18n
 */

/** 支持的界面语言。 */
export type HostLang = 'zh' | 'ko';

/**
 * 把任意语言 id 归一到支持的语言。
 *
 * @param id - 语言 id（如 `ko`、`ko-KR`、`zh-CN`），或任意值。
 * @returns `ko` 开头（不分大小写）为 `ko`，其余一律 `zh`。
 */
export function normalizeHostLang(id: unknown): HostLang {
  return typeof id === 'string' && /^ko(?:$|[-_])/i.test(id.trim()) ? 'ko' : 'zh';
}

let current: HostLang = 'zh';

/** 当前界面语言。 */
export function hostLang(): HostLang {
  return current;
}

/**
 * 切换界面语言。
 *
 * @param id - 任意语言 id，按 normalizeHostLang 归一。
 * @returns 是否真的切换了。
 */
export function setHostLang(id: unknown): boolean {
  const next = normalizeHostLang(id);
  if (next === current) return false;
  current = next;
  return true;
}

/** 按语言分的字典：zh 必须完整，ko 可缺键（缺的键回落 zh）。 */
export interface HostLangDicts<K extends string> {
  readonly zh: Readonly<Record<K, string>>;
  readonly ko?: Readonly<Partial<Record<K, string>>>;
}

/**
 * 造翻译函数：每次调用按当前语言取文案，缺键回落 zh；`{name}` 占位符按参数替换，缺参替换为空串。
 *
 * @param dicts - 按语言分的字典。
 * @returns `t(key, params?)`。
 */
export function makeHostT<K extends string>(
  dicts: HostLangDicts<K>,
): (key: K, params?: Readonly<Record<string, unknown>>) => string {
  return (key, params) => {
    const text = (current === 'ko' ? dicts.ko?.[key] : undefined) ?? dicts.zh[key] ?? key;
    if (params === undefined) return text;
    return text.replace(/\{(\w+)\}/g, (_match, name: string) => String(params[name] ?? ''));
  };
}

/**
 * 按当前语言从一组候选里取一份（数组、对象等非字符串内容）。
 *
 * @param byLang - zh 必填，ko 可选。
 * @returns 当前语言的那份，没有则 zh。
 */
export function pickHostLang<T>(byLang: { readonly zh: T; readonly ko?: T }): T {
  return (current === 'ko' ? byLang.ko : undefined) ?? byLang.zh;
}
