/**
 * 独立模式设置页的整页本地化：按「原文 → 译文」目录（gettext 式，键就是中文原文）替换页面脚本与 HTML 里的文案。
 *
 * 设置页是拼成字符串、原样下发的脚本（见 ../settings-page），逐处改成按键取词会让整页脚本都多一层间接；
 * 这里只在下发前替换「整段字面量」：JS 的引号字符串与模板字符串的文本段、HTML 的文本节点与属性值。
 * 只认与目录键完全相同的整段，绝不做子串替换——注释、正则与代码本身原样不动。
 * 目录缺的键原样保留（回落中文）；契约测试保证 ko 目录覆盖全部中文字面量。
 * @module dsh-pet/src/standalone/settings-page/localize
 */

/** 一段字面量在源码里的位置（不含引号）。 */
interface Span {
  readonly start: number;
  readonly end: number;
}

/**
 * 扫出 JS 源码里全部字符串字面量的文本段：单双引号字符串整段，模板字符串按 `${` 切开的每一段。
 *
 * 跳过 `//` 与 `/* *\/` 注释；不识别正则字面量（设置页脚本里的正则不含引号与反引号，测试会因语法错误兜住）。
 *
 * @param src - JS 源码。
 * @returns 按出现顺序排列的文本段位置。
 */
export function jsLiteralSpans(src: string): Span[] {
  const spans: Span[] = [];
  const braces: number[] = [];
  const n = src.length;
  let i = 0;
  /** 从模板文本段开头（反引号或 `}` 之后）读到段尾；遇到 `${` 时压栈并返回。 */
  const readTemplate = (): void => {
    const start = i;
    while (i < n) {
      const c = src[i];
      if (c === '\\') {
        i += 2;
        continue;
      }
      if (c === '`') {
        spans.push({ start, end: i });
        i++;
        return;
      }
      if (c === '$' && src[i + 1] === '{') {
        spans.push({ start, end: i });
        i += 2;
        braces.push(0);
        return;
      }
      i++;
    }
  };
  while (i < n) {
    const c = src[i];
    if (c === '/' && src[i + 1] === '/') {
      while (i < n && src[i] !== '\n') i++;
      continue;
    }
    if (c === '/' && src[i + 1] === '*') {
      const close = src.indexOf('*/', i + 2);
      i = close === -1 ? n : close + 2;
      continue;
    }
    if (c === "'" || c === '"') {
      const start = ++i;
      while (i < n && src[i] !== c && src[i] !== '\n') i += src[i] === '\\' ? 2 : 1;
      spans.push({ start, end: i });
      i++;
      continue;
    }
    if (c === '`') {
      i++;
      readTemplate();
      continue;
    }
    if (braces.length > 0 && c === '{') {
      braces[braces.length - 1]++;
    } else if (braces.length > 0 && c === '}') {
      if (braces[braces.length - 1] === 0) {
        braces.pop();
        i++;
        readTemplate();
        continue;
      }
      braces[braces.length - 1]--;
    }
    i++;
  }
  return spans;
}

/**
 * 扫出 HTML 里的文本节点（`>…<` 之间）与双引号属性值。
 *
 * @param src - HTML 源码（设置页外壳，不含内联脚本与样式）。
 * @returns 文本段位置。
 */
export function htmlLiteralSpans(src: string): Span[] {
  const spans: Span[] = [];
  for (const m of src.matchAll(/>([^<]+)</g)) spans.push({ start: m.index + 1, end: m.index + 1 + m[1].length });
  for (const m of src.matchAll(/="([^"]*)"/g)) spans.push({ start: m.index + 2, end: m.index + 2 + m[1].length });
  return spans.sort((a, b) => a.start - b.start);
}

/** 按位置替换：整段等于目录键的换成译文，其余原样。 */
function replaceSpans(src: string, spans: readonly Span[], dict: Readonly<Record<string, string>>): string {
  let out = '';
  let last = 0;
  for (const { start, end } of spans) {
    const text = src.slice(start, end);
    const next = Object.prototype.hasOwnProperty.call(dict, text) ? dict[text] : undefined;
    if (next === undefined) continue;
    out += src.slice(last, start) + next;
    last = end;
  }
  return out + src.slice(last);
}

/**
 * 本地化页面脚本。
 *
 * @param src - 整页脚本。
 * @param dict - 原文 → 译文（译文按源码写法给出：引号与反斜杠须已转义）。
 * @returns 替换后的脚本。
 */
export function localizeScript(src: string, dict: Readonly<Record<string, string>>): string {
  return replaceSpans(src, jsLiteralSpans(src), dict);
}

/**
 * 本地化页面 HTML 外壳。
 *
 * @param src - 设置页 HTML。
 * @param dict - 原文 → 译文。
 * @returns 替换后的 HTML。
 */
export function localizeHtml(src: string, dict: Readonly<Record<string, string>>): string {
  return replaceSpans(src, htmlLiteralSpans(src), dict);
}

/** 含中文（汉字或全角标点）的判断，供契约测试与目录维护使用。 */
export const HAN = /[\p{Script=Han}、-〿！-～]/u;

/**
 * 列出源码里仍含中文的字面量（去重、按出现顺序）。
 *
 * @param src - 源码。
 * @param kind - `js` 或 `html`。
 * @returns 含中文的整段字面量。
 */
export function hanLiterals(src: string, kind: 'js' | 'html'): string[] {
  const spans = kind === 'js' ? jsLiteralSpans(src) : htmlLiteralSpans(src);
  const out = new Set<string>();
  for (const { start, end } of spans) {
    const text = src.slice(start, end);
    if (HAN.test(text)) out.add(text);
  }
  return [...out];
}
