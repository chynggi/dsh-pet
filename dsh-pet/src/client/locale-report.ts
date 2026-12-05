/**
 * 界面语言同步：读 DSH locale 服务的当前语言，切共享层语言并上报宿主。
 *
 * 浏览器半侧直接按 locale 服务切文案；宿主与桌面 Helper 读不到这个服务，靠 `POST /locale`
 * 转一手（宿主再写进 /state 的 sections.locale）。韩语等语言本身由语言包插件（如 dsh-locale-ko）
 * 注册，本插件不调 addLanguage，免得与语言包重复注册。
 * @module dsh-pet/src/client/locale-report
 */
import { ROUTE_PATH } from '../shared/constants.ts';
import { setLang } from '../shared/i18n.ts';
import { postAction } from '../shared/state.ts';

/** locale 服务里本模块用到的那一小块。 */
export interface LocaleService {
  getLocale?: () => { active?: unknown } | undefined;
  subscribe?: (fn: () => void) => () => void;
}

/**
 * 读当前语言 id。
 *
 * @param locale - DSH locale 服务；缺失或形状不对时返回 undefined。
 * @returns 当前语言 id。
 */
export function readActiveLang(locale: LocaleService | undefined): string | undefined {
  try {
    const active = locale?.getLocale?.()?.active;
    return typeof active === 'string' && active.length > 0 ? active : undefined;
  } catch {
    return undefined;
  }
}

/**
 * 启动同步：先按当前语言切一次并上报，之后语言每变一次再来一次。
 *
 * @param locale - DSH locale 服务。
 * @returns 清理函数（退订）。
 */
export function initLocaleReport(locale: LocaleService | undefined): () => void {
  let lastSent: string | undefined;
  const sync = (): void => {
    const lang = readActiveLang(locale);
    if (lang === undefined) return;
    setLang(lang);
    if (lang === lastSent) return;
    lastSent = lang;
    // 没送到（宿主还没起来 / 重载中）就忘掉这次，下次语言事件再补发。
    void postAction(ROUTE_PATH + '/locale', { lang }).then((ok) => {
      if (!ok && lastSent === lang) lastSent = undefined;
    });
  };
  sync();
  const unsubscribe = typeof locale?.subscribe === 'function' ? locale.subscribe(sync) : undefined;
  return () => unsubscribe?.();
}
