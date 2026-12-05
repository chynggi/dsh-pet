/**
 * 设置页韩文文案；键集必须与 zh 完全一致，缺键或多键在类型检查期报错。
 */
import type { Key } from './zh.ts';

export const ko: Record<Key, string> = {
  nav: '데스크톱 펫 설정',
  intro: '여러 펫을 관리합니다. 펫마다 크기와 위치를 따로 설정할 수 있습니다(저장하면 즉시 적용).',
  // 卡片标题与卡片级说明；说明统一进问号气泡。
  petCardTitle: '펫 설정',
  avatarLabel: '아바타',
  avatarHint:
    '대화 패널에서 이 펫의 메시지 옆에 표시되는 작은 이미지입니다. 업로드하지 않으면 플러그인 기본 이미지가 쓰이며, 업로드하면 즉시 적용되어 이전 이미지를 대체합니다. 「저장」을 누를 필요가 없습니다.',
  avatarUpload: '아바타 업로드',
  avatarChange: '변경',
  avatarUploading: '업로드 중…',
  avatarUploaded: '아바타가 변경되었습니다',
  petCardHint:
    '펫마다 따로 설정합니다: 이름 / 크기 / 표시 위치 / 위치 / 오프셋 / 네 가지 기능 스위치. 수정한 뒤 맨 아래 「저장」을 누르면 즉시 적용됩니다.',
  globalTitle: '전역 스위치',
  globalHint:
    '모든 펫이 공유합니다(pet pack은 자체 종류 파일에서 따로 덮어쓸 수 있음). 이 스위치들은 로컬 상태만 바꾸며 「저장」할 때 사용자 설정에 함께 기록됩니다(즉시 기록하지 않음). 시스템 알림은 저장 직후 다시 읽으므로 페이지를 새로 고칠 필요가 없습니다.',
  cornerHint: '펫이 붙어 있을 화면 모서리입니다(데스크톱 모드에서는 모니터별 작업 영역 기준).',
  marginXHint: '선택한 모서리로부터의 가로 거리(px)이며, 어떤 숫자든 입력할 수 있습니다.',
  marginYHint: '선택한 모서리로부터의 세로 거리(px)이며, 어떤 숫자든 입력할 수 있습니다.',
  // 「/」命令菜单的行标题（图标由 app.ts 经 command-faces.ts 补上）。
  'cmd.chat': '대화',
  'cmd.pet': '데스크톱 펫',
  'cmd.balance': '잔액',
  // 设置 → 通用 → 快捷键里的命令标题。
  'shortcut.open': '펫 대화 열기',
  'shortcut.chat': '대화 팝업 열기',
  'shortcut.hear': '음성 입력',
  'shortcut.capture': '스크린샷을 대화로 보내기',
  shortcutCardTitle: '단축키',
  shortcutCardHint: '펼치면 두 그룹으로 나뉩니다: 펫 단축키와 전역 단축키.',
  shortcutRowChat: '대화 열기',
  shortcutRowHold: '누르고 말하기',
  shortcutRowHear: '음성 입력',
  shortcutRowCapture: '스크린샷',
  shortcutRowPaste: '이미지 붙여넣기',
  shortcutRowTodo: '할 일',
  shortcutRowSleep: '잠자기 / 깨우기',
  shortcutRowDisplay: '표시 위치',
  shortcutRowSidebar: '사이드바 대화 열기',
  shortcutGroupPet: '펫 단축키',
  shortcutGroupPetHint:
    '웹에서는 마우스를 펫 위에 올려 두기만 하면 됩니다. 데스크톱 펫 창에서는 먼저 펫을 클릭해 키보드 포커스를 가져와야 작동합니다.',
  shortcutGroupGlobal: '전역 단축키',
  shortcutGroupGlobalHint:
    '웹과 데스크톱 앱 창에서 DSH가 전달합니다. 「설정 → 일반 → 단축키」에서 다시 지정할 수 있습니다.',
  petsLabel: '펫 목록',
  add: '펫 추가',
  remove: '삭제',
  confirmRemove: '펫 「{id}」을(를) 삭제할까요?',
  confirmTitle: '작업 확인',
  cancel: '취소',
  ok: '확인',
  atLeastOne: '펫을 하나 이상 남겨 두어야 합니다.',
  emptyPets: '아직 펫이 없습니다. 「펫 추가」를 눌러 만드세요.',
  sizeLabel: '크기(너비 px)',
  sizeHint: '높이는 자동으로 너비 × 9/16입니다.',
  sizePercentLabel: '화면 너비 상한(%)',
  sizePercentHint:
    '펫이 화면 너비를 최대 얼마나 차지할지 정합니다. 100 = 한 화면 너비를 넘지 않음(창이 펫보다 넓으면 px 표시와 완전히 같음). 30–40을 입력하면 휴대폰 세로 화면에서 눈에 띄게 작아지고 데스크톱에서는 그대로입니다. 페이지를 불러올 때 한 번만 계산하므로 창 크기를 바꾼 뒤에는 새로 고쳐야 적용됩니다.',
  nameLabel: '이름',
  nameHint:
    '표시 이름: 마우스를 펫 위에 올리면 나타나며, AI 페르소나(당신의 이름은 X)에도 추가됩니다. 중복 가능하며, 비워 두면 펫 id를 사용합니다.',
  personaLabel: '페르소나(선택)',
  personaHint:
    '이 펫에만 적용됩니다. 비워 두면 소속 항목의 페르소나를 따르며, 입력란의 회색 글자가 바로 그 내용입니다. 실제로 모델에 보내는 system = 이 내용 + 자동으로 덧붙는 「당신의 이름은 “<이름>”」 + 현재 시간 정보이므로, 여기에 이름과 날짜를 다시 쓰지 마세요.',
  personaCount: '{n}자',
  balanceEnabled: '잔액 기능',
  balanceEnabledHint:
    '켜면 이 펫이 잔액 단계별 애니메이션을 재생하고 잔액 말풍선을 띄웁니다. 백그라운드에서 주기적으로 잔액을 자동 조회하며(기본 30분마다), 끄면 자동 조회를 멈춥니다. 우클릭 「잔액 보기」로는 여전히 직접 조회할 수 있습니다.',
  whisperEnabled: '혼잣말',
  whisperEnabledHint:
    '켜면 이 펫이 주기적으로 AI로 한 마디를 생성하고 혼잣말 애니메이션을 재생합니다(페르소나는 아래 「페르소나」 입력란 참고, 기본 5분마다). 끄면 잠잘 때의 잠꼬대도 함께 멈춥니다. 우클릭 「혼잣말」로는 여전히 직접 실행할 수 있습니다.',
  workStatusEnabled: '작업 상태 연동',
  workStatusEnabledHint:
    '켜면 이 펫이 DSH 작업 상태를 따라갑니다: 생각 중 / 작업 중 / 확인 대기 / 완료 / 오류일 때 해당 애니메이션으로 자동 전환하고 말풍선을 띄웁니다(애니메이션 풀은 설정 최상위에 있으며, 감시만 할 뿐 모델을 호출하지 않음).',
  fixedEnabled: '펫 고정',
  fixedEnabledHint:
    '켜면 랜덤 애니메이션이 펫을 스스로 돌아서게 하거나 걸어가게 하지 않고, 제자리 대기와 랜덤 소동작만 재생합니다. 우클릭 메뉴 선택, API 호출, 잔액 / 혼잣말 / 작업 상태 애니메이션은 영향을 받지 않습니다.',
  displayLabel: '표시 위치',
  displayHint: 'web = 브라우저만 / desktop = 데스크톱만 / both = 둘 다 표시 / none = 표시 안 함',
  'display.web': '브라우저만',
  'display.desktop': '데스크톱만',
  'display.both': '둘 다 표시',
  'display.none': '표시 안 함',
  cornerLabel: '위치',
  'corner.top-left': '왼쪽 위',
  'corner.top-right': '오른쪽 위',
  'corner.bottom-left': '왼쪽 아래',
  'corner.bottom-right': '오른쪽 아래',
  marginX: '가로 오프셋',
  marginY: '세로 오프셋',
  save: '저장',
  saveHotkey: 'Ctrl+S / Cmd+S',
  sync: '동기화',
  confirmSync:
    '동기화할까요? 프로젝트에 내장된 기본 설정(전체 필드 + 주석)으로 사용자 설정을 덮어쓰며, 현재 사용자 지정 내용은 사라집니다.',
  corruptTitle: '사용자 설정이 손상되어 저장하지 않았습니다',
  corruptConfirm: '강제로 저장',
  corruptBody:
    '사용자 설정 파일을 해석할 수 없습니다(내용이 손상되어 올바른 JSON/JSONC가 아님): {path}. 계속 저장하면 화이트리스트에 따라 이 파일을 다시 만들며, 파일에 있던 기존 내용(animations / physics / memes 등 사용자 지정 필드)은 모두 사라집니다. 취소 = 파일을 건드리지 않음(먼저 설정을 올바르게 고친 뒤 저장); 확인 = 강제로 저장(파일의 기존 내용 버림).',
  syncHint:
    '「동기화」는 프로젝트에 내장된 기본 설정(주석과 모든 고급 필드 포함)을 사용자 설정 파일에 기록해 현재 사용자 지정 내용을 덮어씁니다. 그 뒤에는 이 파일을 직접 편집할 수 있습니다. 두 가지를 주의하세요: ① 파일이 한 번 생성되면 명시적인 덮어쓰기 계층이 되므로, 플러그인을 업그레이드해도 내장 기본값의 변경은 자동으로 적용되지 않습니다(다시 동기화하거나 파일을 삭제하기 전까지). ② 이 페이지에서 「저장」을 누르면 화이트리스트에 따라 파일을 다시 씁니다(필드 값은 유지되지만 주석은 제거됨).',
  configMeta: '고급 설정(파일)',
  configMetaHint:
    '사용자 설정으로 펫 목록 / 애니메이션 풀 / 재생 가중치를 덮어쓸 수 있으며, 수정 후 새로 고치거나 다시 시작해야 적용됩니다. 브라우저에서는 페이지를 새로 고치고, 데스크톱에서는 펫을 우클릭 → 「설정 다시 불러오기」(모든 데스크톱 펫 창을 다시 불러옴)를 누르세요. 기본 설정은 전체 참고용입니다.',
  defaultConfig: '기본 설정(읽기 전용, 전체 참고용)',
  userConfig: '사용자 설정(사용자 지정 덮어쓰기)',
  todosFile: '할 일 데이터(목록 내용, 마감 시간과 완료 상태; 삭제하면 할 일이 모두 비워짐)',
  animationDir: '애니메이션 리소스 폴더(애니메이션을 직접 추가/수정 가능)',
  memesDir: '밈 이미지 폴더(이미지를 직접 추가/수정 가능)',
  logFile: '로그 파일(문제 해결용, 비워도 됨)',
  logFileNote:
    '데스크톱 앱에는 콘솔이 없어서 플러그인의 실행 로그(시작, 데스크톱 펫 충돌/재시작, 오류와 경고)가 모두 이 파일 하나에 기록됩니다. 문제를 제보할 때 첨부해 주세요. 파일 하나의 상한은 1 MB이며, 가득 차면 최신 512 KB만 남깁니다.',
  saved: '저장했습니다. 펫에 즉시 적용되었습니다.',
  loadError: '설정을 불러오지 못했습니다',
  saveError: '설정을 저장하지 못했습니다. 서버 연결, 설정 폴더의 쓰기 권한 또는 서버 로그를 확인하세요.',
  saveInvalid: '설정을 저장하지 못했습니다: 설정 내용이 올바르지 않습니다. 확인 후 다시 시도하세요.',
  syncError: '설정을 동기화하지 못했습니다. 서버 연결과 설정 폴더의 쓰기 권한을 확인하세요.',
  loading: '설정을 불러오는 중…',
  retry: '다시 시도',
  invalid: '입력을 확인하세요: 크기는 양수여야 하며, 여백은 어떤 숫자든 될 수 있습니다.',
  busy: '저장 중…',
  extraPetsHint:
    '그 밖의 {n}개 종류는 pet/ 폴더의 파일(<이름>-config.json + <이름>-animation/)에서 왔습니다. 위의 「종류」 줄에서 전환해 수정할 수 있으며, 저장하면 각 캐릭터 팩의 설정에 다시 기록되고 main-config.jsonc에는 섞이지 않습니다.',
  kindLabel: '종류',
  kindMain: '내장',
  lastOfKind:
    '「{entry}」에는 이 펫 하나만 남았습니다. 삭제하면 이 종류가 사라집니다. 완전히 제거하려면 해당 캐릭터 팩 파일을 직접 삭제하세요.',
  savePartial:
    '기본 펫은 저장했지만 {names}은(는) 다시 기록하지 못했습니다. 해당 캐릭터 팩 설정이 올바른지, 폴더에 쓰기 권한이 있는지 확인하세요.',
  notifyToggle: '시스템 알림',
  notifyToggleHint:
    '대화 완료 / 생성 실패 / 권한 요청 / 사용자 선택 시 시스템 알림(데스크톱 오른쪽 아래)을 띄웁니다. 기본적으로 창이 포커스를 잃었을 때만 띄우므로, 이 페이지를 보고 있을 때는 방해하지 않습니다.',
  notifyWhenFocusedToggle: '포커스 중에도 알림',
  notifyWhenFocusedToggleHint:
    '이 페이지가 열려 있고 창이 앞에 있어도 시스템 알림을 띄우고 작업 상태 음성을 재생합니다. 기본값은 꺼짐이며, 화면을 보는 중에도 완료와 오류를 놓치고 싶지 않다면 켜세요.',
  nameTooltipToggle: '마우스 오버 시 이름 표시',
  nameTooltipToggleHint:
    '마우스를 펫 위에 올리면 이름 툴팁을 띄웁니다(브라우저 기본 툴팁 대체). 끄면 펫 본체만 남으며, 클릭 영역·드래그·우클릭 메뉴는 영향을 받지 않고 aria-label 등의 접근성 이름도 유지됩니다. 브라우저와 데스크톱 모드에 모두 적용됩니다.',
  automationSilentToggle: '자동화 작업 무음',
  automationSilentToggleHint:
    '예약 작업이 시작한 턴은 완전히 조용히 처리합니다: 작업 상태 표시, 음성 재생, 시스템 알림이 모두 없습니다. 직접 보낸 메시지는 영향을 받지 않습니다. 기본값은 꺼짐입니다.',
  clickSoundToggle: '클릭 효과음',
  clickSoundToggleHint:
    '펫을 클릭하면 내장 효과음(assets/sound/click-duck.wav, 볼륨 0.5)을 재생합니다. 100ms 안의 연속 클릭은 한 번만 울리며, 여러 펫을 띄워도 소리가 겹치지 않습니다. 끄면 완전히 무음입니다. 「저장」할 때 사용자 설정에 기록됩니다.',
  whisperImageToggle: '혼잣말 이미지',
  whisperImageToggleHint:
    '혼잣말할 때 밈 풀에서 한 장을 무작위로 골라 그 말과 함께 표시합니다(이미지 매핑은 설정 파일 최상위 memes). token: 혼잣말은 원래 매번 모델을 한 번 호출하므로, 이미지는 뽑힌 한 장의 이름 + 설명(약 100자 / ≈60 token)을 같은 요청에 덧붙일 뿐이라 증가량은 무시할 만합니다.',
  chatImageToggle: '대화 이미지',
  chatImageToggleHint:
    '대화할 때 AI가 현재 맥락에 맞춰 밈 풀에서 한 장을 골라 붙입니다(고르지 않을 수도 있음; 이미지 매핑은 설정 파일 최상위 memes). token: 메시지마다 전체 목록을 요청에 첨부하며, 현재 약 1.1k자(≈650 token, 혼잣말 이미지의 약 11배)이고 이미지 수에 비례해 늘어납니다. 끄면 한 글자도 첨부하지 않습니다.',
  chatAnimationToggle: '대화 동작 연동',
  chatAnimationToggleHint:
    '켜면 대화할 때 연기할 수 있는 동작 목록(animations.categories 아래의 모든 동작)을 모델에 넘깁니다. 모델이 이 말이 정말 어떤 동작을 연기하는 것이라고 판단하면 펫이 그 자리에서 연기하고, 맞는 동작이 없으면 글로만 답합니다. token: 메시지마다 전체 동작 목록을 첨부하며, 끄면 이름 하나도 첨부하지 않습니다. 전역 기본값으로 모든 펫이 공유합니다(pet pack은 자체 종류 파일에서 덮어쓸 수 있음).',
  confineToggle: '현재 화면에 고정',
  confineToggleHint:
    '다중 모니터 사용자용: 켜면 펫이 지금 있는 화면 안에서만 움직입니다. 던진 펫은 놓은 순간 있던 화면 안에서만 튕기고(화면 경계를 벽으로 취급해 옆 화면으로 날아가지 않음), 자율 이동도 현재 화면 안에서만 걷습니다(경계를 넘는 걸음은 바로 취소). 끄면 평소처럼 화면을 넘나들며 날고 걷습니다. 데스크톱 모드에만 적용되며, 브라우저 오버레이는 원래 뷰포트 안에서만 움직입니다.',
  trayToggle: '시스템 트레이',
  trayToggleHint:
    '데스크톱 모드가 시작되면 알림 영역(macOS는 메뉴 막대)에 아이콘을 상주시키고, 설정에 있는 모든 펫을 나열해 체크로 표시 위치를 전환할 수 있게 합니다. 지금 데스크톱에 없어서 우클릭할 창이 없는 펫도 포함됩니다. 끄면 펫을 데스크톱으로 다시 불러오려면 브라우저에서 설정 페이지를 열거나, 웹에 있는 그 펫을 우클릭해야 합니다. Windows는 원래 이 아이콘을 「숨겨진 아이콘」 패널로 접어 둡니다. 데스크톱 모드에만 적용됩니다.',
  voiceTitle: '음성 재생',
  voiceHint:
    '펫이 소리를 내는 네 가지 스위치와 음색입니다. 음성 종류마다 스위치가 하나씩 있으며 서로 종속되지 않습니다. 기본값은 모두 꺼짐이며, 「저장」할 때 사용자 설정에 기록됩니다(즉시 기록하지 않음).',
  voiceEnabled: '수동 재생',
  voiceEnabledHint:
    '우클릭 메뉴나 슬래시 명령으로 실행한 혼잣말과 대화 답변을 읽어 줍니다. 대화 패널의 스피커 버튼은 한 문장씩 재생하며 언제든 누를 수 있습니다. 「소리를 낼지」만 바뀌며 말풍선, 대화 기억, 시스템 알림 팝업은 영향을 받지 않습니다. 합성에 실패하면 로그만 남기고 대화를 끊지 않습니다.',
  voiceWhisperEnabled: '혼잣말 재생',
  voiceWhisperEnabledHint:
    '주기적으로 생성된 혼잣말을 읽어 줍니다. 기본값은 꺼짐입니다. 혼잣말은 배경 내레이션이라 기본으로 소리를 내지 않아야 합니다.',
  voiceTodoEnabled: '할 일 재생',
  voiceTodoEnabledHint:
    '때가 된 할 일 알림을 읽어 줍니다(같은 문장의 말풍선은 그대로 뜨며, 이 항목은 읽을지만 정합니다). 기본값은 꺼짐입니다.',
  voiceNotifyEnabled: '알림 재생',
  voiceNotifyEnabledHint:
    '작업이 완료되거나, 오류가 나거나, 확인을 기다릴 때 해당 단계에 설정된 작업 상태 문구를 한 마디 읽어 줍니다. 시스템 알림과 같은 방침으로, 사용자가 이 페이지에 없을 때(다른 곳으로 전환, 포커스 잃음, 최소화)만 읽고 화면을 보고 있을 때는 방해하지 않습니다. 설정된 대사만 읽으며 작업 상세는 읽지 않습니다. 기본값은 꺼짐입니다.',
  voiceNameLabel: '음색',
  voiceNameHint:
    '재생할 때 어떤 목소리를 쓸지 정합니다. 음색은 음성 합성 구현이 제공하며, 다른 구현을 설치해야 더 많은 선택지가 나타납니다.',
  memoryTitle: '장기 기억',
  memoryHint:
    '대화할 때 어떤 기억 구현을 쓸지 정합니다. PowerContext의 주소와 토큰은 PowerContext 전용이라 다른 구현을 고르면 표시되지 않습니다.',
  memoryProviderLabel: '장기 기억',
  memoryProviderHint:
    '대화할 때 어떤 기억 구현을 쓸지 정합니다. 내장된 「내장 기억」은 최근 몇 라운드의 기록만 가져갑니다. 서드파티 기억 플러그인을 설치해야 더 많은 선택지가 나타나며, 선택한 id는 사용자 설정에 기록됩니다. 해당 구현을 찾을 수 없으면 내장 기억으로 대체하고 로그를 남깁니다.',
  powercontextEndpointLabel: 'PowerContext 주소',
  powercontextEndpointHint: '이 PC의 PowerContext 서비스 루트 주소입니다. 예: http://127.0.0.1:8000',
  powercontextTokenLabel: '액세스 토큰',
  powercontextTokenHint:
    '서버에 인증이 켜져 있지 않으면 비워 두세요. 토큰은 이 PC의 설정에만 저장되며 로그에 남지 않습니다.',
  optimizeQuery: '쿼리 최적화',
  optimizeQueryHint:
    '켜면 모델이 이 문장을 검색 쿼리로 다시 쓰고, 최근 두 라운드를 함께 넣어 지시어를 풀어냅니다. 기본값은 꺼짐: 지시어는 대개 방금 한 말을 가리키고, 그 라운드들은 이미 대화 기록에 있으므로 굳이 매 라운드 모델을 한 번 더 호출할 필요가 없습니다.',
  balanceTitle: '잔액',
  balanceHint: '잔액 조회에 쓸 서비스 제공자입니다. 기본적으로 현재 대화 제공자를 따릅니다.',
  balanceProviderLabel: '잔액 제공자',
  balanceProviderHint:
    '잔액 조회에 쓸 서비스 제공자입니다. 기본값 「현재 대화 제공자 따르기」는 그 제공자에 저장된 키를 그대로 씁니다. 특정 제공자를 지정하면 그 제공자 항목에 저장된 키를 씁니다. 선택지는 등록된 제공자에서 오며, 서드파티 잔액 플러그인을 설치해야 더 많이 나타납니다.',
  balanceProviderFollow: '현재 대화 제공자 따르기',
  speechProviderLabel: '음성 인식',
  speechProviderHint:
    '누르고 녹음한 음성을 어떤 구현으로 받아쓸지 정합니다. 해당 음성 입력 플러그인을 설치해야 여러 선택지가 나타납니다. 선택한 값은 사용자 설정에 기록되며, 찾을 수 없으면 다른 것으로 자동 전환하지 않고 오류를 냅니다.',
  voiceVolumeLabel: '볼륨',
  voiceVolumeHint:
    '재생 볼륨으로, 0–1 사이의 소수입니다. 1은 최대 볼륨(100%), 0은 음소거입니다. 재생 크기만 바꾸고 오디오를 다시 합성하지 않으므로 조절해도 추가 비용이 들지 않습니다. 네 가지 음성이 이 볼륨 하나를 공유합니다.',
  menuTitle: '우클릭 메뉴',
  menuHint:
    '최상위 메뉴에만 적용됩니다: 한 번 누르면 숨기고, 다시 누르면 되돌립니다(맨 끝에 추가). ⠿를 누른 채 끌면 순서를 바꿉니다. 동작 안의 분류나 이미지 안의 개별 이미지는 영향을 받지 않습니다.',
  menuSummary: '{n}개 선택됨',
  menuShown: '표시됨',
  menuHidden: '숨김',
  menuReset: '기본값으로 복원',
  menuDesktop: '데스크톱',
  menuGrip: '끌어서 순서 변경',
  environmentTitle: '환경 및 위치',
  environmentHint: '날씨를 조회할 도시를 여기서 정합니다. 변경 사항은 「저장」할 때 사용자 설정에 기록됩니다.',
  environmentCityLabel: '도시',
  environmentCityHint: '도시 이름만 입력하면 됩니다. 「서울」과 「서울특별시」 모두 가능합니다.',
  environmentCityPlaceholder: '비워 두면 자동 위치 확인',
  environmentDetect: '감지',
  environmentDetected: '입력됨: {city}',
  environmentDetectFailed: '감지에 실패했습니다. 도시 이름을 직접 입력하세요',
  cardReset: '기본값으로 복원',
  confirmReset:
    '기본값으로 복원할까요? 이 카드의 필드가 내장 기본값으로 돌아가고 즉시 저장되며, 이 카드에서 바꾼 내용은 사라집니다.',
  physicsTitle: '물리(드래그·던지기 손맛)',
  physicsHint:
    '전역 기본값으로 모든 펫이 공유합니다(pet pack은 자체 종류 파일에서 따로 덮어쓸 수 있음). 「저장」할 때 사용자 설정에 기록됩니다(즉시 기록하지 않음). 브라우저에서는 저장 즉시 적용되고, 데스크톱에서는 저장으로 펫 창을 다시 불러온 뒤 적용됩니다.',
  mobileTitle: '모바일 효과',
  mobileHint:
    '이 항목들은 휴대폰 브라우저에서만 의미가 있습니다: 진동에는 모터가, 두 가지 모션 스위치에는 자세 / 가속도 센서가 필요하며, 센서는 HTTPS 또는 localhost도 필요합니다.',
  'physics.gravity': '중력',
  'physics.gravityHint': 'px/s². 클수록 빨리 떨어집니다. 0 = 무중력(던지면 등속 직선으로 날아감)',
  'physics.restitution': '탄성',
  'physics.restitutionHint': '0~1. 벽 / 바닥에 부딪혀 튕길 때 유지되는 속도 비율(1 = 완전 탄성, 0 = 부딪히면 멈춤)',
  'physics.groundFriction': '접촉 마찰',
  'physics.groundFrictionHint':
    '/s. 벽 / 바닥 / 천장에 부딪힌 뒤 접촉면 방향의 속도 감쇠율입니다. 0 = 사방이 빙판 같음',
  'physics.throwPower': '전체 힘',
  'physics.throwPowerHint': '> 0. 스프링 추종과 던질 때 초속의 전체 배율(1 = 기본; 클수록 더 잘 따라오고 더 세게 던짐)',
  physicsCeilingBounce: '천장 반사',
  physicsCeilingBounceHint: '끄면 던진 펫이 화면 위쪽 밖으로 날아갈 수 있습니다(중력이 여전히 다시 끌어내림)',
  physicsPetCollision: '펫끼리 충돌',
  physicsPetCollisionHint: '날아가는 펫이 다른 펫과 부딪히면 운동량 보존에 따라 튕겨 나갑니다(질량 ∝ 크기²)',
  physicsImpactAnim: '충돌 애니메이션',
  physicsImpactAnimHint:
    '드래그해 던진 펫이 화면 / 창 경계나 다른 펫에 부딪히면 animations.impacts의 애니메이션 중 하나를 무작위로 재생합니다. 내장 속도 기준보다 약한 충돌은 재생하지 않으며, 이전 애니메이션이 끝나기 전에는 다시 재생하지 않고, 잠자는 중에는 재생하지 않습니다',
  physicsDragSpring: '스프링 추종',
  physicsDragSpringHint:
    '켬(기본) = 드래그할 때 과감쇠 스프링으로 포인터를 쫓아가 약간 늦게 따라오며 부드럽게 느껴집니다. 끔 = 실시간으로 딱 붙어 따라가 펫이 마우스에 바로 붙습니다. 던지는 힘에는 영향이 없습니다.',
  physicsFlightTilt: '비행 기울기',
  physicsFlightTiltHint:
    '켬(기본) = 던진 뒤 몸이 속도 방향을 따라 기울고, 착지하거나 멈추면 다시 바로 섭니다. 끔 = 몸이 항상 똑바로 서 있습니다. 자세만 바뀌고 비행 궤적은 그대로입니다.',
  physicsHaptic: '충돌 진동',
  physicsHapticHint:
    '벽, 바닥, 천장, 펫끼리 부딪힐 때마다 한 번씩 진동합니다. Chrome / Edge에서 작동하며, iOS와 Via 같은 WebView 셸에서는 작동하지 않습니다. 방해 금지 모드는 진동을 막습니다.',
  physicsTilt: '기울여서 중력 조절',
  physicsTiltHint:
    '휴대폰을 기울이면 중력이 그쪽을 향하며, 크기는 위의 중력 값입니다. 중력이 0이면 기울여도 효과가 없습니다. HTTPS 또는 localhost가 필요합니다.',
  physicsShake: '흔들어 던지기',
  physicsShakeHint:
    '흔들면 흔든 방향으로 펫을 던집니다. 힘 = 기준 × 전체 힘. 중력과 무관하므로 중력을 0으로 해도 던질 수 있습니다. HTTPS 또는 localhost가 필요합니다.',
  invalidPhysics: '물리 값을 확인하세요: 중력 / 바닥 마찰 ≥ 0, 탄성 0~1, 전체 힘 > 0.',
  fontTitle: '외관 및 글꼴',
  fontHint:
    '글꼴 종류는 지금 젤리체를 쓰는 모든 글자에 적용됩니다: 펫 말풍선, 마우스 오버 툴팁, 대화 창, 점수 팝업. 글자 크기는 펫 말풍선과 마우스 오버 툴팁에만 적용됩니다(대화 창과 점수 팝업의 글자 크기는 그대로). 전역 기본값으로 모든 펫이 공유합니다(pet pack은 자체 종류 파일에서 따로 덮어쓸 수 있음). 「저장」할 때 사용자 설정에 기록되며, 브라우저에서는 저장 즉시 적용되고 데스크톱에서는 저장으로 펫 창을 다시 불러온 뒤 적용됩니다.',
  fontFamilyLabel: '글꼴',
  fontFamilyHint:
    '「젤리체(내장)」는 플러그인과 함께 제공되며, 나머지는 시스템 글꼴입니다. 이 PC에 설치되어 있지 않으면 글꼴 스택의 다음 글꼴로 자동 대체됩니다(비어 보이거나 오류가 나지 않음).',
  fontSizeLabel: '글자 크기(px)',
  fontSizeHint:
    '말풍선 본문 글자 크기입니다. 마우스 오버 툴팁과 말풍선 안의 작은 글자는 기존 비율대로 따라 바뀝니다. 범위 4~200.',
  fontFollowToggle: '펫 크기에 따라 글자 크기 조절',
  fontFollowToggleHint:
    '켬(기본): 펫을 키우면 글자도 같은 비율로 커지며, 너비 462일 때 정확히 위에서 설정한 크기가 됩니다. 끔: 글자 크기가 고정되어 펫 크기에 따라 바뀌지 않습니다.',
  invalidFont:
    '글꼴 설정을 확인하세요: 글꼴은 드롭다운 목록 안에 있어야 하고, 글자 크기는 4~200 사이의 숫자여야 합니다.',
  'font.candy': '젤리체(내장)',
  'font.yahei': 'Microsoft YaHei / PingFang',
  'font.youyuan': 'YouYuan',
  'font.kaiti': 'KaiTi',
  'font.simsun': 'SimSun',
  'font.comic': 'Comic Sans MS',
  'font.system': '시스템 기본값',
  modelTitle: '대화 및 모델',
  modelHint:
    '혼잣말과 대화가 각각 어떤 모델을 쓸지, 그리고 대화할 때마다 얼마나 많은 기록을 컨텍스트에 넣을지 정합니다. 「현재 대화 따르기」 = 지금 대화에서 쓰고 있는 모델을 사용(기본값). 전역 기본값으로 모든 펫에 적용되며, pet pack은 자체 종류 파일에서 따로 덮어쓸 수 있습니다. 선택지는 DSH 모델 선택기와 같은 출처이며 호스트가 실시간으로 제공합니다.',
  modelFollow: '현재 대화 따르기',
  modelSearch: '모델 검색…',
  modelEmpty: '일치하는 모델이 없습니다.',
  modelNoModels: '사용할 수 있는 모델이 없습니다.',
  modelLoading: '모델 목록을 새로 고치는 중…',
  modelTriggerAria: '모델 선택, 현재 {model}',
  modelUnknown: ' (현재 설정, 목록에 없음)',
  modelNone: '이 제공자에는 사용할 수 있는 모델이 없습니다',
  whisperModelLabel: '혼잣말 모델',
  chatModelLabel: '대화 모델',
  modelFieldHint:
    '「현재 대화 따르기」 = 현재 대화의 모델을 사용합니다. 지정한 모델 호출이 실패하면 현재 대화의 모델로 자동 대체해 한 번 다시 시도합니다.',
  invalidModel: '모델 설정을 확인하세요: 제공자와 모델을 둘 다 고르거나, 둘 다 비워 두세요(현재 대화 따르기).',
  modelCatalogFailed:
    '모델 목록을 불러오지 못했습니다(페이지를 새로 고쳐 다시 시도). 현재 설정 값은 그대로 유지됩니다.',
  chatMemory: '대화 기록 라운드 수',
  chatMemoryHint:
    '대화 요청마다 함께 보낼 최근 기록 라운드 수입니다(1라운드 = 질문 1개 + 답변 1개; 0 = 기록 없이 매번 새 대화). 대화 기억 자체는 모두 저장되며 지워지지 않고, 이 값은 컨텍스트에 얼마나 넣을지만 정합니다. 클수록 더 잘 기억하지만 token도 더 듭니다. 전역 기본값으로 모든 펫이 공유합니다(pet pack은 자체 종류 파일에서 따로 덮어쓸 수 있음).',
  invalidChatMemory: '대화 기록 라운드 수를 확인하세요: 0 이상의 숫자여야 합니다.',
  chatImageLimit: '대화 이미지 개수 상한',
  chatImageLimitHint:
    '대화할 때 모델에 보내는 밈 목록의 최대 장수입니다(「처음 N장」 = 설정에서 앞쪽에 적힌 N개 항목이므로, 우선 보내고 싶은 이미지는 앞으로 옮기세요). 전체 목록은 메시지마다 첨부되어 token이 장수에 비례해 늘어나므로, 장수가 많으면 그저 돈만 태우게 됩니다. 처음 N장으로 제한하면 모델은 그 안에서만 고릅니다. 0 = 제한 없음(모두 보냄). 내장 기본값 10. 전역 기본값으로 모든 펫이 공유합니다(pet pack은 자체 종류 파일에서 덮어쓸 수 있음). 대화 이미지 선택에만 영향을 주며, 혼잣말은 뽑힌 한 장만 가져갑니다.',
  invalidChatImageLimit: '대화 이미지 개수 상한을 확인하세요: 0 이상의 숫자여야 합니다(0 = 제한 없음).',
  notifyTest: '테스트 알림',
  notifyTestOk: '테스트 알림을 보냈습니다. 데스크톱 오른쪽 아래를 확인하세요.',
  notifyDenyUnsupported: '현재 환경은 시스템 알림을 지원하지 않습니다(브라우저에 Notification API 없음).',
  notifyDenyBlocked: '알림 권한이 브라우저에서 「차단」으로 설정되어 있습니다.',
  notifyDenyRejected: '권한 요청 팝업에서 「차단」을 선택했습니다.',
  notifyDenyError: '권한을 요청하는 중 오류가 발생했습니다',
  notifyGuide:
    '안내: 주소창 왼쪽의 🔒/ⓘ 클릭 → 「사이트 설정」 → 「알림」 → 「허용」으로 변경한 뒤 페이지를 새로 고쳐 다시 시도하세요.',
  storageTitle: '제거 및 저장소',
  storageHint:
    '플러그인이 이 PC에 남기는 모든 위치입니다. 캐시를 삭제해도 사용에는 지장이 없습니다(자동으로 다시 내려받거나 다시 만듦). 「플러그인 사용자 데이터」를 삭제하면 설정과 대화 기억이 사라집니다.',
  'storage.userData':
    '플러그인 사용자 데이터: 사용자 설정 main-config.jsonc, 대화 기억 memory.json, 사용자 애니메이션 리소스 main-animation/, 파일 펫 pet/',
  'storage.electron':
    '데스크톱 펫이 쓰는 Electron 런타임(용량이 큼; 삭제하면 다음에 데스크톱 모드를 켤 때 자동으로 다시 내려받음)',
  'storage.desktopCache': '데스크톱 펫 창의 캐시와 주 화면 배율 캐시(삭제 가능, 자동으로 다시 만듦)',
  'storage.electronCache': 'Electron 설치 파일 다운로드 캐시(삭제 가능, 필요할 때 다시 내려받음)',
  'storage.package': '플러그인 본체(DSH가 관리하므로, 직접 삭제하지 말고 아래 제거 명령을 사용하세요)',
  storageMissing: ' (아직 생성되지 않음)',
  uninstallTitle: '제거 방법',
  uninstallStep1: '1. 먼저 DSH를 종료하세요(데스크톱 펫도 함께 종료됨). 펫이 실행 중일 때 위의 파일을 삭제하지 마세요.',
  uninstallStep2: '2. 플러그인 본체를 제거합니다(터미널에서 실행하며, profile의 bundle 계층에서도 함께 제거됨):',
  uninstallStep3:
    '3. 필요에 따라 위의 위치를 삭제하세요: 캐시는 삭제해도 문제없습니다. 「플러그인 사용자 데이터」를 삭제하면 설정과 대화 기억이 사라집니다(유지하려면 먼저 main-config.jsonc를 백업하세요).',
  motionTitle: '동작 빈도',
  motionHint:
    '네 칸 중 대기 / 방향 전환 / 이동은 수정할 수 있고, 랜덤 동작은 자동으로 계산됩니다(= 100 − 나머지 세 항목). 전역 기본값으로 모든 펫이 공유하며, pet pack은 자체 종류 파일에서 덮어쓸 수 있습니다.',
  'motion.idle': '대기',
  'motion.turn': '방향 전환',
  'motion.move': '이동',
  'motion.action': '랜덤 동작',
  uninstallCmd: 'dsh plugin --profile {profile} remove dsh-pet',
};
