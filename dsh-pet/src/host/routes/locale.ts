/**
 * 界面语言上报：`POST /locale` 把 DSH 页面 locale 服务的当前语言写进宿主，
 * 并同步到 /state 的 sections.locale，桌面 Helper 据此切换自己的文案语言。
 *
 * 只做协议校验与一次写入；归一规则在 host/i18n（只认 zh / ko，其余回落 zh）。
 * @module dsh-pet/src/host/routes/locale
 */
import { type RouteResult } from '../http.ts';
import { hostLang, hostLangFile, saveHostLang, setHostLang } from '../i18n.ts';
import type { PetRouteDeps, RouteInput } from './types.ts';
import { failResult, invalidJson, methodNotAllowed, okResult } from './result.ts';

/** 语言 id 的长度上限：BCP 47 标签远短于此，超长按坏请求拒。 */
const LANG_ID_MAX = 35;

/** 界面语言领域：未命中返回 undefined，命中返回应答。 */
export async function handleLocaleRoutes(deps: PetRouteDeps, input: RouteInput): Promise<RouteResult | undefined> {
  const { body, method, rest } = input;
  if (rest === 'locale') return reportLocale(deps, method, body);
  return undefined;
}

/** `POST /locale` 的处理体。 */
function reportLocale(deps: PetRouteDeps, method: string, body: string | undefined): RouteResult {
  if (method !== 'POST') return methodNotAllowed();
  let parsed: unknown;
  try {
    parsed = JSON.parse(body ?? '');
  } catch {
    return invalidJson();
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return invalidJson();
  const lang = (parsed as { lang?: unknown }).lang;
  if (typeof lang !== 'string' || lang.length === 0 || lang.length > LANG_ID_MAX) {
    return failResult('bad-request', 'lang 必须是非空字符串');
  }
  const changed = setHostLang(lang);
  const current = hostLang();
  // 首次上报也要写一次：桌面 Helper 晚于页面启动时，要能从快照里读到当前语言。
  if (changed || deps.state.read().sections.locale.data === null) deps.state.writeSection('locale', { lang: current });
  if (changed) {
    deps.log.info('[dsh-pet] 界面语言 → ' + current + '（页面上报 ' + lang + '）');
    saveHostLang(hostLangFile(deps.userConfigPath));
    // 内置默认里的人设与台词随语言换（见 config/localize）：让浏览器重拉 /config，桌面 Helper 重建窗口。
    deps.state.writeSection('config', {});
    void deps.requestRestart();
  }
  return okResult({ ok: true, lang: current });
}
