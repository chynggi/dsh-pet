/**
 * 气泡文案表的韩文版：与 copy.ts 的中文表逐项对应（工具与命令的键集必须一致，契约测试保证）。
 *
 * 规则同中文表：每句都带具体对象，不说空话；不出现参数值。
 * @module dsh-pet/src/host/tool-detail/copy-ko
 */
import type { CopyLine, ToolCopy } from './copy.ts';

const FILE_COPY: readonly CopyLine[] = [
  '{target} 좀 훑어볼게',
  '{target}에 뭐가 적혀 있을까',
  '{target} 먼저 살짝 볼게',
];
const WRITE_COPY: readonly CopyLine[] = [
  '{target}에 뭘 좀 써 볼게',
  '{target} 금방 써 줄게',
  '{target}에 내용을 보태 볼게',
];
const EDIT_COPY: readonly CopyLine[] = [
  '{target} 좀 고쳐야겠다',
  '{target} 손 좀 볼게',
  '{target} 여기 고칠 데가 있네',
];
const GLOB_COPY: readonly CopyLine[] = [
  '{target} 다 어디 숨었지',
  '{target} 있는지 찾아볼게',
  '{target} 어느 구석에 있을까',
];
const GREP_COPY: readonly CopyLine[] = [
  '{target} 어디 숨었지',
  '{target} 어디 있나 검색해 볼게',
  '{target} 어디 있으려나',
];
const PRESENT_COPY: readonly CopyLine[] = ['{target} 보여 줄게', '{target} 가져왔어, 봐 봐', '자, {target} 여기 있어'];
const SKILL_COPY: readonly CopyLine[] = [
  '새 기술 {target} 배우는 중',
  '{target} 이건 꼭 기억해야지',
  '{target} 익혀 둘게',
];
const SUBAGENT_COPY: readonly CopyLine[] = [
  '도와줄 사람 부를게: {target}',
  '도우미한테 {target} 맡겨 볼게',
  '{target}은 도우미한테 넘겼어',
];

/** 工具 → 文案（韩文）。 */
export const TOOL_COPY_KO: Readonly<Record<string, ToolCopy>> = {
  read: { lines: FILE_COPY, short: '코드 좀 훑어볼게' },
  read_image: {
    lines: ['{target} 어떻게 생겼을까', '{target} 좀 보여 줘', '{target}은 무슨 그림일까'],
    short: '이 그림이 뭔지 볼게',
  },
  write: { lines: WRITE_COPY, short: '뭘 좀 써 넣을게' },
  edit: { lines: EDIT_COPY, short: '여기 좀 고쳐야겠다' },
  str_replace_editor: { lines: EDIT_COPY, short: '여기 좀 고쳐야겠다' },
  glob: { lines: GLOB_COPY, short: '어디 있는지 찾아볼게' },
  grep: { lines: GREP_COPY, short: '여기저기 뒤져 볼게' },
  present: { lines: PRESENT_COPY, short: '보여 줄 게 있어' },
  skill: { lines: SKILL_COPY, short: '새 기술 배우는 중' },
  subagent: { lines: SUBAGENT_COPY, short: '도와줄 사람 부를게' },
  subagent_fork: { lines: SUBAGENT_COPY, short: '도와줄 사람 부를게' },
  workflow: {
    lines: ['할 일 순서 정하고 시작!', '여러 일을 한꺼번에 잡아 둘게', '차례대로 하나씩 할게'],
    short: '할 일 순서 정리 중',
  },
  web_search: {
    lines: ['{target} 찾아볼게', '{target}은 검색해 봐야 알겠다', '{target} 인터넷에 물어볼게'],
    short: '인터넷에서 찾아볼게',
  },
  web_fetch: {
    lines: ['{target}에 뭐가 있나 볼게', '{target} 페이지 좀 훑어볼게', '{target}에 뭐라고 쓰여 있나 볼게'],
    short: '인터넷에서 좀 볼게',
  },
};

/** 未知工具（韩文）。 */
export const UNKNOWN_TOOL_LINE_KO: CopyLine = '이 도구는 뭐 하는 걸까';

/** 命令兜底（韩文）。 */
export const COMMAND_FALLBACK_KO: readonly CopyLine[] = [
  '{cmd} 한번 돌려 볼게',
  '{cmd} 돌아가는 중',
  '{cmd}한테 일 좀 시킬게',
];

/** 命令名太长时的兜底（韩文）。 */
export const COMMAND_NAME_TOO_LONG_KO: CopyLine = '명령 하나 돌려 볼게';

const CD_COPY: readonly CopyLine[] = ['자리 좀 옮길게', '그 폴더로 넘어갈게', '자리 옮겨서 계속할게'];
const LS_COPY: readonly CopyLine[] = ['여기 뭐가 있나 볼게', '이 층엔 뭐가 있을까', '여기 있나 뒤져 볼게'];
const CAT_COPY: readonly CopyLine[] = ['내용 좀 꺼내 볼게', '안에 뭐라고 쓰여 있나 볼게', '이 내용 읽어 볼게'];
const MKDIR_COPY: readonly CopyLine[] = ['새 폴더 하나 만들게', '자리 하나 마련할게', '새 디렉터리 열게'];
const RM_COPY: readonly CopyLine[] = ['필요 없는 건 치울게', '이건 안 남겨도 되겠다', '이것들 정리할게'];
const MV_COPY: readonly CopyLine[] = ['물건 자리 좀 옮길게', '다른 데 둘게', '저쪽으로 옮길게'];
const CP_COPY: readonly CopyLine[] = ['하나 베껴 둘게', '예비로 하나 복사할게', '하나 더 챙겨 둘게'];
const CURL_COPY: readonly CopyLine[] = [
  'API에 누구 있나 물어볼게',
  '문 두드려서 통하나 볼게',
  '그 주소로 요청 보내 볼게',
];
const CHECKOUT_COPY: readonly CopyLine[] = ['그 브랜치로 가 볼게', '브랜치 바꿔서 볼게', '다른 길로 계속 갈게'];

/** 命令 / 「命令 子命令」→ 3 句候选（韩文；键集与中文表一致）。 */
export const COMMAND_COPY_KO: Readonly<Record<string, readonly CopyLine[]>> = {
  cd: CD_COPY,
  'set-location': CD_COPY,
  ls: LS_COPY,
  dir: LS_COPY,
  'get-childitem': LS_COPY,
  cat: CAT_COPY,
  'get-content': CAT_COPY,
  mkdir: MKDIR_COPY,
  'new-item': MKDIR_COPY,
  rm: RM_COPY,
  del: RM_COPY,
  'remove-item': RM_COPY,
  mv: MV_COPY,
  'move-item': MV_COPY,
  cp: CP_COPY,
  'copy-item': CP_COPY,
  curl: CURL_COPY,
  'invoke-webrequest': CURL_COPY,

  git: ['git 저장소 좀 만져 볼게', 'git이랑 씨름 중', 'git 쪽 좀 움직일게'],
  'git status': ['지금 뭐가 바뀌었나 볼게', '작업 공간 깨끗한지 볼게', '지금 상황이 어떤가'],
  'git diff': ['이번에 대체 뭘 고쳤나 볼게', '어디를 건드렸는지 볼까', '뭐가 바뀌었는지 비교해 볼게'],
  'git log': ['커밋 기록 좀 구경할게', '최근에 뭘 커밋했나 볼게', '요 며칠 뭘 했나 볼게'],
  'git add': ['이것들 먼저 모아 둘게', '좋은 건 먼저 담아 둘게', '바뀐 거 다 등록할게'],
  'git commit': ['코드는 잘 저장해 둬야지', '커밋 하나 남길게', '일단 한 번 저장할게'],
  'git push': ['이제 올릴 때가 됐지, 내가 할게', '푸시할게, 맡겨 줘', '원격에도 알려 줘야지'],
  'git pull': ['최신 걸 당겨 올게', '원격의 새 소식 가져올게', '일단 동기화부터 할게'],
  'git fetch': ['원격에 새 거 있나 물어볼게', '원격 살짝 엿볼게', '최신 상태 받아 올게'],
  'git checkout': CHECKOUT_COPY,
  'git switch': CHECKOUT_COPY,
  'git branch': ['브랜치 뭐 있나 볼게', '브랜치 정리 좀 할게', '예비 브랜치 하나 만들게'],
  'git merge': ['양쪽을 하나로 합칠게', '합치자, 싸우지 말고', '두 갈래를 이제 합쳐야지'],
  'git rebase': ['기록을 다시 정리할게', '순서를 다시 맞출게', '커밋 순서 좀 다듬을게'],
  'git stash': ['바뀐 거 잠깐 넣어 둘게', '이건 잠시 옆에 둘게', '잠깐 숨겨 둘게'],
  'git clone': ['저장소째로 가져올게', '하나 그대로 베껴 올게', '이거 내려받아서 볼게'],
  'git reset': ['방금 거 되돌릴게', '몇 단계 취소할게', '이전 모습으로 돌아갈게'],
  'git tag': ['이번 거에 표시해 둘게', '버전 꼬리표 붙일게', '이정표 하나 남길게'],
};
