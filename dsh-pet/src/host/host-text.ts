/**
 * 宿主半侧给人看的文案：待办提醒、斜杠命令回执、余额与生成失败的原因（会显示在气泡或对话里）。
 *
 * zh 是键集真源，ko 逐键对应（契约测试保证）；按 host/i18n 的当前语言取，缺键回落 zh。
 * 日志、HTTP 路由的错误信息与配置校验告警不在这里，保持原文。
 * 斜杠命令的 description / hint 在插件启动时就注册，那时宿主还没收到页面上报的语言，因此仍用中文。
 * @module dsh-pet/src/host/host-text
 */
import { makeHostT } from './i18n.ts';

/** 中文（键集真源）。 */
export const HOST_TEXT_ZH = {
  'span.minutes': '{n}分钟',
  'span.hours': '{n}小时',
  'span.days': '{n}天',
  'todo.due': '「{label}」到点啦，记得处理',
  'todo.overdue': '「{label}」已经逾期{span}啦，记得处理',
  'todo.soon': '「{label}」还有{span}就到点啦',
  'cmd.currentPet': '当前桌宠：{name}',
  'cmd.noPet': '（无可交互桌宠）',
  'cmd.selectedPet': '已选择桌宠：{name}',
  'cmd.ambiguousPet': '「{arg}」有 {count} 只桌宠（id：{ids}），请用 id 指定',
  'cmd.idSeparator': '、',
  'cmd.petNotFound': '找不到桌宠「{arg}」（id 或名字都行；/pet 回车可打开选择框）',
  'cmd.noInteractivePet': '没有可交互的桌宠',
  'cmd.whisperSent': '已让桌宠碎碎念一句',
  'cmd.tooLong': '消息过长（限 {limit} 字）',
  'cmd.chatSent': '已发送，桌宠马上回应',
  'cmd.balanceShown': '已触发桌宠余额显示',
  'balance.missingCredential': '缺少凭证 {ref}',
  'balance.missingAccount': '缺少账号服务（{provider}）',
  'balance.timeout': '余额查询超时（{seconds} 秒），请稍后重试',
  'llm.aborted': '生成已取消',
  'llm.maxTokens': '输出达到上限，未产出正文',
  'llm.noText': '模型未返回文本',
  'llm.noReason': '未提供失败原因',
  'chat.timeout': '生成超时（{ms}ms）',
} as const;

/** 文案键。 */
export type HostTextKey = keyof typeof HOST_TEXT_ZH;

/** 韩文：键集必须与 zh 完全一致。 */
export const HOST_TEXT_KO: Readonly<Record<HostTextKey, string>> = {
  'span.minutes': '{n}분',
  'span.hours': '{n}시간',
  'span.days': '{n}일',
  'todo.due': '「{label}」 시간이 됐어요, 잊지 말고 처리하세요',
  'todo.overdue': '「{label}」 마감이 {span} 지났어요, 잊지 말고 처리하세요',
  'todo.soon': '「{label}」 마감까지 {span} 남았어요',
  'cmd.currentPet': '현재 펫: {name}',
  'cmd.noPet': '(상호작용할 수 있는 펫 없음)',
  'cmd.selectedPet': '펫을 선택했습니다: {name}',
  'cmd.ambiguousPet': '「{arg}」 이름의 펫이 {count}마리 있습니다(id: {ids}). id로 지정해 주세요',
  'cmd.idSeparator': ', ',
  'cmd.petNotFound': '펫 「{arg}」을(를) 찾을 수 없습니다(id나 이름 모두 가능; /pet 후 Enter로 선택 상자를 열 수 있음)',
  'cmd.noInteractivePet': '상호작용할 수 있는 펫이 없습니다',
  'cmd.whisperSent': '펫에게 혼잣말을 시켰습니다',
  'cmd.tooLong': '메시지가 너무 깁니다({limit}자 제한)',
  'cmd.chatSent': '보냈습니다. 펫이 곧 답합니다',
  'cmd.balanceShown': '펫 잔액 표시를 실행했습니다',
  'balance.missingCredential': '자격 증명 없음: {ref}',
  'balance.missingAccount': '계정 서비스 없음({provider})',
  'balance.timeout': '잔액 조회 시간 초과({seconds}초). 잠시 후 다시 시도하세요',
  'llm.aborted': '생성이 취소되었습니다',
  'llm.maxTokens': '출력 상한에 도달해 본문이 생성되지 않았습니다',
  'llm.noText': '모델이 텍스트를 반환하지 않았습니다',
  'llm.noReason': '실패 이유가 제공되지 않았습니다',
  'chat.timeout': '생성 시간 초과({ms}ms)',
};

/** 宿主文案的翻译函数。 */
export const ht = makeHostT<HostTextKey>({ zh: HOST_TEXT_ZH, ko: HOST_TEXT_KO });
