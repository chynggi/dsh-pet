# dsh-pet 🐾

[中文](README.md) | **한국어**

<p align="center">
  <a href="https://www.npmjs.com/package/dsh-pet"><img alt="npm version" src="https://img.shields.io/npm/v/dsh-pet?label=npm&color=blue"></a>
  <a href="https://www.npmjs.com/package/dsh-pet"><img alt="npm monthly downloads" src="https://img.shields.io/npm/dm/dsh-pet?label=%EC%9B%94%EA%B0%84%20%EB%8B%A4%EC%9A%B4%EB%A1%9C%EB%93%9C&color=brightgreen"></a>
  <a href="https://www.npmjs.com/package/dsh-pet"><img alt="total downloads" src="https://img.shields.io/npm/dt/dsh-pet?label=%EC%B4%9D%20%EB%8B%A4%EC%9A%B4%EB%A1%9C%EB%93%9C&color=success"></a>
  <a href="https://github.com/PC2005-cloud/dsh-pet/releases"><img alt="release downloads" src="https://img.shields.io/github/downloads/PC2005-cloud/dsh-pet/total?label=Release%20%EB%8B%A4%EC%9A%B4%EB%A1%9C%EB%93%9C&color=5C6BC0"></a>
  <a href="https://github.com/PC2005-cloud/dsh-pet"><img alt="stars" src="https://img.shields.io/github/stars/PC2005-cloud/dsh-pet?style=social"></a>
  <a href="https://github.com/PC2005-cloud/dsh-pet/blob/main/LICENSE"><img alt="license" src="https://img.shields.io/github/license/PC2005-cloud/dsh-pet?color=orange"></a>
  <a href="https://awesome-dsh-plugin.com"><img alt="awesome dsh plugin" src="https://awesome-dsh-plugin.com/badge.svg"></a>
  <a href="https://github.com/PC2005-cloud/dsh-pet"><img alt="repo size" src="https://img.shields.io/github/repo-size/PC2005-cloud/dsh-pet"></a>
  <a href="https://github.com/PC2005-cloud/dsh-pet/issues"><img alt="issues" src="https://img.shields.io/github/issues/PC2005-cloud/dsh-pet"></a>
  <img alt="platform" src="https://img.shields.io/badge/platform-DeepSeek%20Harness%20Web-8A2BE2">
  <img alt="assets" src="https://img.shields.io/badge/assets-dynamic%20animations-ff69b4">
  <a href="https://atomgit.com/PC2005-cloud/dsh-pet"><img alt="AtomGit" src="https://img.shields.io/badge/AtomGit-%EB%AF%B8%EB%9F%AC%20%EB%8F%99%EA%B8%B0%ED%99%94-4B8BBE"></a>
  <a href="https://pet.lxpavilion.top"><img alt="데이터 대시보드" src="https://img.shields.io/badge/%EB%8D%B0%EC%9D%B4%ED%84%B0%20%EB%8C%80%EC%8B%9C%EB%B3%B4%EB%93%9C-pet.lxpavilion.top-4C8DF6"></a>
</p>

[DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 안에 사는 데스크톱 펫입니다. 대기 중 숨쉬기, 랜덤 동작(졸기, 큐브 맞추기, 훠궈 먹기……), 좌우 방향 전환, 화면 돌아다니기, 클릭하면 말랑하게 튕기기, 드래그해서 던지면 튕겨 나오기, 우클릭 메뉴로 골라 재생하기 — 100개가 넘는 투명 애니메이션이 언제든 끊김 없이 이어집니다. DSH 세션 이벤트에 따라 작업 상태 애니메이션으로 바뀌고, 잔액 단계에 맞춰 잔액 애니메이션 + 머리 위 말풍선을 보여 주며, 혼잣말과 대화를 하고, 창이 포커스를 잃으면 시스템 알림을 띄웁니다. 한 화면에 여러 마리를 띄울 수 있고, 브라우저를 벗어나 **데스크톱**(투명 최상위 작은 창)에 살 수도 있으며, **완전히 새로운 펫 종류**(pet pack)를 직접 추가할 수도 있습니다.

이건 평범한 플러그인이 아니라 **세 부분으로 이루어진 완전한 프로젝트**입니다.

```
① 프롬프트(레시피)   →  ② 리소스 생성 파이프라인(엔진)  →  ③ 플러그인(완성품)
AI 애니메이션 생성 레시피   원본 영상 → 투명 애니메이션 파이프라인   DSH에서 돌아가는 펫
```

누구든 이 저장소를 clone하면 **처음부터 자신만의 데스크톱 펫을 만들 수 있습니다** — 캐릭터, 동작, 스타일을 바꿔도 전 과정을 재현할 수 있습니다.

---

## 빠른 시작(플러그인 설치)

두 가지 방법 중 하나를 고르세요.

- **GUI(데스크톱 앱 안에서)**: 「플러그인 관리」 페이지를 열고 설치 입력란에 `dsh-pet`을 입력합니다. 터미널을 열 필요가 없습니다.
- **명령줄**: `dsh plugin --profile <profile> add dsh-pet`. `<profile>`은 쓰고 있는 화면에 맞춰 입력합니다 — `dsh web`이면 `web`, 데스크톱 앱(Electron 버전)이면 `desktop`.

**DSH를 설치하고 싶지 않다면?** Release에 압축만 풀면 바로 쓰는 포터블 패키지 두 개가 있으며 DSH 환경이 필요 없습니다. Windows x64는 `dsh-pet-win-x64.zip`(`dsh-pet.exe` 더블클릭), Linux x64는 `dsh-pet-linux-x64.tar.gz`(`tar -xzf`로 푼 뒤 폴더 안의 `dsh-pet.desktop`을 더블클릭하거나 터미널에서 `./dsh-pet.sh` 실행)입니다.

설치한 뒤 **DSH를 다시 열어야**(`dsh web` 사용자는 `dsh web` 재시작) 적용됩니다 — 실행 중인 프로세스는 메모리에 이전 플러그인을 들고 있기 때문입니다. 펫은 기본적으로 화면 오른쪽 위에 나타납니다.

사전 요구 사항, 소스 설치, 독립 모드 사용법과 패키징, Electron 최초 다운로드, 설치 후 보게 될 화면은 **[INSTALL.ko.md](INSTALL.ko.md)** 를 참고하세요.

## 플러그인 기능

데스크톱 펫 자체만 다루며 DSH 코어는 건드리지 않습니다. 기능은 다음과 같습니다.

- **100개 이상의 애니메이션 리소스**: 대기, 걸어 다니기, 놀기, 작업, 대화 등 모든 표현이 영상 애니메이션으로 구동되며, 가중치에 따라 앞뒤가 이어집니다. 자신의 리소스로 바꿀 수도 있습니다.
- **여러 마리와 종류**: 동시에 여러 마리를 키우고 각자 크기와 위치를 정할 수 있습니다. 펫 종류(pet pack)를 직접 정의할 수도 있으며, 종류마다 애니메이션과 리소스 한 벌을 가집니다.
- **세 가지 실행 형태**: DSH web의 브라우저 overlay, DSH 데스크톱 앱의 투명 최상위 창, DSH에 전혀 의존하지 않는 독립 모드.
- **상호작용과 물리**: 클릭 반응, 드래그해서 던지기, 더블클릭 새총, 펫끼리 충돌. 같은 물리와 말랑한 찌그러짐 감각을 공유하며 파라미터를 조절할 수 있습니다.
- **휴대폰과 터치**: 터치로 바로 드래그해 던질 수 있으며, 마우스와 같은 물리와 찌그러짐 감각을 씁니다. 휴대폰 브라우저에서는 기울여서 중력 방향을 바꾸고, 흔들어서 펫을 던지고, 충돌 시 진동 피드백도 받을 수 있습니다 — 세 가지 모두 설정 페이지 「모바일 효과」에서 따로 끌 수 있습니다. 센서는 HTTPS 또는 localhost에서만 쓸 수 있고(iOS는 한 번 권한 허용 필요), iOS와 데스크톱에는 진동 API가 없어 자동으로 건너뜁니다.
- **혼잣말과 대화**: 주기적으로 한 마디씩 하고, 언제든 대화할 수 있습니다. 기억이 영구 저장되며, 이미지를 붙이고 소리 내어 읽을 수도 있습니다.
- **음성(말하기와 듣기)**: 대화 답변과 수동 혼잣말을 읽어 주며, 음색·볼륨·전체 스위치를 설정할 수 있습니다. 대화 창의 마이크를 누른 채 말하면 녹음이 글자로 바뀌어 입력란에 바로 들어갑니다.
- **잔액 표시**: 흔한 서비스 제공자의 잔액 / 한도 조회가 내장되어 있으며, 남은 한도에 따라 단계별 애니메이션과 말풍선을 보여 줍니다. 자신의 제공자를 등록할 수도 있습니다.
- **날씨와 위치**: 우클릭 「날씨 조회」로 현재 도시와 날씨를 한 번 조회합니다(출구 IP 기반 대략적 위치 + Open-Meteo, 키·설정 불필요). 말풍선에 기온, 체감 온도, 습도, 풍속과 날씨 아이콘을 보여 주며, 이 환경 정보는 대화의 배경으로도 전달됩니다.
- **작업 상태 연동**: DSH 세션 상태를 따라 단계별 애니메이션으로 바뀌고, 머리 위에 한 마디를 계속 띄워 둡니다.
- **할 일**: 한 문장과 선택적 마감 시간으로 추가하면 목록이 펫 머리 위에 걸립니다. 마감이 가까워질수록 더 자주 알려 주며, 펫이 직접 말해 줍니다.
- **잠자기**: 우클릭 「잠자기」로 재우고, 한 번 클릭하거나 우클릭 「일어나기」로 깨웁니다. 자는 동안은 완전히 조용합니다 — 랜덤 동작, 혼잣말, 잔액, 할 일, 작업 상태가 방해하지 않으며, 주기적으로 잠꼬대를 합니다. 잠자는 자세는 `animations.sleep`으로 여러 벌(쪼그려 자기, 엎드려 자기…) 설정할 수 있습니다.
- **시스템 알림**: 작업이 끝나거나 확인이 필요하면 시스템 알림을 띄웁니다 — 제목은 세션 이름(없으면 이벤트 이름), 본문은 무슨 일이 있었는지(완료는 답변 첫 문장만, 너무 짧으면 이어서 붙임; 승인/질문은 각각 「승인 필요:」「답변 대기:」로 시작) 적습니다. 클릭하면 해당 세션으로 돌아가며, DSH 창이 뒤에 있거나 다른 창에 가려져 있으면 함께 앞으로 불러옵니다(호스트 자신은 백그라운드 프로세스라 창 API를 직접 호출하면 전경 잠금에 거부되므로, 호스트 자신을 다시 실행해 단일 인스턴스 잠금으로 창을 불러오는 방식을 씁니다).
- **우클릭 메뉴**: 애니메이션 바꾸기, 대화 시작, 원래 위치로 돌아가기, DSH / 웹사이트 열기, 설정 다시 불러오기.
- **밥 먹기(웹 전용)**: 내장 놀이 「밥 먹기」는 브라우저에서만 쓸 수 있으며, 데스크톱 모드와 독립 모드의 우클릭 메뉴에는 이 항목이 없습니다.
- **기타**: 클릭 효과음, 시스템 트레이, 펫별 표시 위치.

각 기능의 자세한 설명은 **[FEATURES.ko.md](FEATURES.ko.md)**, 설정(크기 / 위치 / 여러 마리 / 물리 / 모델 / 페르소나 / 펫 종류)은 **[CONFIG.ko.md](CONFIG.ko.md)** 를 참고하세요.

## 🔌 외부 인터페이스(다른 플러그인에서 호출)

데스크톱 펫은 혼자 노는 것만이 아니라 **외부에 두 가지 호출 채널을 열어 두어**, 다른 플러그인이나 스크립트가 펫을 움직이고 상태를 읽을 수 있게 합니다.

- **할 수 있는 일**: 지정한 말을 하게 하기, 지정한 애니메이션 재생하기, 대화하기; 지금 하는 말, 작업 상태, 시스템 알림, 잔액, 그리고 있는 도시와 현재 날씨 읽기
- **왜 열어 두었나**: 데스크톱 펫이 장식품에 그쳐서는 안 됩니다 — 예를 들어 「메이드」 플러그인이 점검을 마치고 한 마디 하고 싶을 때 펫을 그 「몸」 삼아 말하게 할 수 있습니다. 누구나 이를 바탕으로 2차 개발하기도 쉽습니다
- **채널 1 · HTTP**: DSH 자체 웹 서비스에 붙어 있습니다(접두사 `/dsh-pet-7340`, 로컬에서만 수신, 인증 없음). 프로세스 간 호출이 가능하고 스크립트에서 바로 부를 수 있습니다. 동작 계열 인터페이스는 `{ok}`만 돌려주고, 데이터는 모두 `GET /state`에서 읽습니다
- **채널 2 · Cordis 서비스**: 클라이언트 쪽이 DSH web 페이지 안에서 등록되며, 같은 페이지의 클라이언트 플러그인은 `ctx.get('petApi7340')`으로 바로 가져옵니다. 네트워크·포트가 필요 없으며 해당 페이지 인스턴스 안에서만 유효합니다. 메서드와 반환값은 [`CORDIS.ko.md`](CORDIS.ko.md)를 참고하세요

관련 파일(HTTP와 Cordis 각 한 벌):

- [`API.ko.md`](API.ko.md) —— HTTP 인터페이스 목록(인터페이스마다 한 줄, 기능 미리보기)
- [`openapi.yaml`](openapi.yaml) —— 전체 계약(OpenAPI 3.1, Swagger UI / Postman에 바로 가져오기 가능)
- [`CORDIS-API.ko.md`](CORDIS-API.ko.md) —— Cordis 서비스 목록(멤버마다 한 줄, 기능 미리보기)
- [`CORDIS.ko.md`](CORDIS.ko.md) —— 외부용 Cordis 서비스(클라이언트 쪽, 페이지 안의 `ctx.get('petApi7340')`, 네트워크를 거치지 않음)
- [`tools/api-tester.html`](tools/api-tester.html) —— HTTP 쪽 예제: 데스크톱 펫 콘솔. 서드파티 소비자 역할을 하며 직관적으로 시험해 볼 수 있습니다(`node tools/api-tester.cjs`로 실행)
- [`tools/cordis-probe`](tools/cordis-probe/README.md) —— Cordis 쪽 예제: 같은 페이지의 클라이언트 플러그인 역할로 `ctx.get()`을 써서 서비스를 사용합니다

## 호환성

- **운영체제**: Windows / Linux / macOS 모두에서 실행됩니다 — 브라우저 overlay와 데스크톱 모드(Electron 투명 최상위 창)의 동작이 완전히 같습니다. Electron은 플랫폼별로 자동 탐지/다운로드되므로(`electron.exe` / `Electron.app` / linux 단일 파일) 직접 설치할 필요가 없습니다
- **헤드리스 / 데스크톱 환경 없음**: Linux headless 같은 그래픽 세션이 없는 환경을 지원합니다 — 데스크톱 모드가 디스플레이 환경을 자동 감지하며(Linux에서 `DISPLAY` / `WAYLAND_DISPLAY`가 없으면 디스플레이 없음으로 판단해 데스크톱 창을 건너뛰고 로그 경고만 남김), 브라우저 overlay는 영향을 받지 않습니다
- **브라우저**: 브라우저 overlay는 **Chromium 계열(Chrome / Edge 등)과 Firefox**를 지원합니다 — 투명 애니메이션은 VP9-Alpha webm에 의존하며, 세 브라우저 모두 투명 렌더링을 실측 확인했습니다. **Safari는 지원하지 않습니다**(macOS는 webm alpha를 인식하지 못해 투명 부분이 검게 렌더링됨) — macOS에서는 `.mov` 리소스(GitHub Release `assets-mov`)를 내려받아 넣으면 됩니다(「②.5 Safari/HEVC 호환 리소스」 참고)
- **다중 모니터**: 여러 화면 환경을 지원합니다 — 화면 간 이동/던지기는 각 화면의 작업 영역을 경계로 하며, 서로 다른 배율(화면마다 DPI가 다름), 작업 표시줄 띠, 화면 사이의 빈 공간도 올바르게 판정합니다(가로 / 세로 / 위아래 배치 모두 가능). 설정 페이지의 「현재 화면에 고정」을 켜면 펫(던지기와 돌아다니기)이 지금 있는 화면 안에서만 움직입니다

## 실행 모습

DSH Web 화면에서 실제로 돌아가는 펫의 모습:

<p>
  <img src="assets/screenshots/dsh-pet-running-1.png" width="380" alt="dsh-pet 실행 모습 1" title="dsh-pet 실행 모습 1">
  <img src="assets/screenshots/dsh-pet-running-2.png" width="380" alt="dsh-pet 실행 모습 2" title="dsh-pet 실행 모습 2">
  <img src="assets/screenshots/dsh-pet-running-3.png" width="380" alt="dsh-pet 실행 모습 3" title="dsh-pet 실행 모습 3">
  <img src="assets/screenshots/dsh-pet-running-4.png" width="380" alt="dsh-pet 실행 모습 4" title="dsh-pet 실행 모습 4">
  <img src="assets/screenshots/dsh-pet-running-5.png" width="380" alt="dsh-pet 실행 모습 5" title="dsh-pet 실행 모습 5">
  <img src="assets/screenshots/dsh-pet-running-6.png" width="380" alt="dsh-pet 실행 모습 6" title="dsh-pet 실행 모습 6">
  <img src="assets/screenshots/dsh-pet-running-7.png" width="380" alt="dsh-pet 실행 모습 7" title="dsh-pet 실행 모습 7">
  <img src="assets/screenshots/dsh-pet-running-8.png" width="380" alt="dsh-pet 실행 모습 8" title="dsh-pet 실행 모습 8">
</p>

## 애니메이션 미리보기

모든 애니메이션(640×360, 플러그인이 실제로 재생하는 리소스) — GIF 미리보기는 저장소의 `dsh-pet/assets/preview/`에 있습니다(raw 직링크로 렌더링, 크로스 플랫폼을 위해 파일 이름은 병음 사용). 완전한 투명 영상은 플러그인 패키지의 `dsh-pet/assets/webm/`에 있습니다(VP9-alpha, 유일한 배포 형식).

**대기 / 방향 전환**

<p>
  <img src="dsh-pet/assets/preview/daiji-huxi-xiuxian.gif" width="160" alt="대기 숨쉬기 휴식" title="대기 숨쉬기 휴식">
  <img src="dsh-pet/assets/preview/dongzhangxiwang.gif" width="160" alt="두리번거리기" title="두리번거리기">
</p>

**이동**

<p>
  <img src="dsh-pet/assets/preview/pangxie-zoulu.gif" width="160" alt="게걸음" title="게걸음">
  <img src="dsh-pet/assets/preview/yuandi-piaofu-tabu.gif" width="160" alt="제자리에서 떠서 걷기" title="제자리에서 떠서 걷기">
  <img src="dsh-pet/assets/preview/yuandi-zuozhuan-benpao.gif" width="160" alt="제자리 좌회전 달리기" title="제자리 좌회전 달리기">
</p>

**소동작**

<p>
  <img src="dsh-pet/assets/preview/youxian-hengga.gif" width="160" alt="한가롭게 콧노래" title="한가롭게 콧노래">
  <img src="dsh-pet/assets/preview/chaoda-shenlanyao.gif" width="160" alt="크게 기지개 켜기" title="크게 기지개 켜기">
  <img src="dsh-pet/assets/preview/yuandi-qiaoji-zhuomian-hudong.gif" width="160" alt="제자리에서 책상 두드리기" title="제자리에서 책상 두드리기">
  <img src="dsh-pet/assets/preview/yuandi-zhongli-xiadun-yasuo.gif" width="160" alt="제자리 중력 쪼그려 앉기" title="제자리 중력 쪼그려 앉기">
  <img src="dsh-pet/assets/preview/haqian-liantian.gif" width="160" alt="하품 연발" title="하품 연발">
  <img src="dsh-pet/assets/preview/yuandi-xiaoqi-chenmian.gif" width="160" alt="제자리 낮잠" title="제자리 낮잠">
  <img src="dsh-pet/assets/preview/nvpu-quxi-liyi.gif" width="160" alt="메이드 무릎 굽혀 인사" title="메이드 무릎 굽혀 인사">
  <img src="dsh-pet/assets/preview/beixiayitiao-zhamao.gif" width="160" alt="깜짝 놀라기" title="깜짝 놀라기">
  <img src="dsh-pet/assets/preview/xiaofudu-yuandi-360du-xuanzhuan-zhanshi.gif" width="160" alt="제자리 360도 살짝 돌기" title="제자리 360도 살짝 돌기">
  <img src="dsh-pet/assets/preview/touchi-lingshi-bei-zhuazhu.gif" width="160" alt="간식 몰래 먹다 들킴" title="간식 몰래 먹다 들킴">
  <img src="dsh-pet/assets/preview/yong-jingyu-weiba-paidadi.gif" width="160" alt="고래 꼬리로 바닥 치기" title="고래 꼬리로 바닥 치기">
  <img src="dsh-pet/assets/preview/da-keshui-bei-jingxing.gif" width="160" alt="졸다가 깜짝 깨기" title="졸다가 깜짝 깨기">
  <img src="dsh-pet/assets/preview/zhao-jingzi.gif" width="160" alt="거울 보기" title="거울 보기">
  <img src="dsh-pet/assets/preview/zhengti-huanzhuang-shise.gif" width="160" alt="옷 갈아입고 색 맞춰 보기" title="옷 갈아입고 색 맞춰 보기">
  <img src="dsh-pet/assets/preview/qingkuai-jilu.gif" width="160" alt="경쾌하게 기록하기" title="경쾌하게 기록하기">
  <img src="dsh-pet/assets/preview/xie-daima.gif" width="160" alt="코드 작성" title="코드 작성">
  <img src="dsh-pet/assets/preview/yaoshan-naliang.gif" width="160" alt="부채질하며 더위 식히기" title="부채질하며 더위 식히기">
  <img src="dsh-pet/assets/preview/chenjian-shuaya.gif" width="160" alt="아침 양치" title="아침 양치">
</p>

**놀기**

<p>
  <img src="dsh-pet/assets/preview/yuandi-zhuanxin-wan-mofang.gif" width="160" alt="제자리에서 집중해 큐브 맞추기" title="제자리에서 집중해 큐브 맞추기">
  <img src="dsh-pet/assets/preview/yuandi-dunxia-wan-wanju-qiche.gif" width="160" alt="쪼그려 앉아 장난감 자동차 놀이" title="쪼그려 앉아 장난감 자동차 놀이">
  <img src="dsh-pet/assets/preview/jingyu-tu-paopao-texiao.gif" width="160" alt="고래 거품 뿜기 효과" title="고래 거품 뿜기 효과">
  <img src="dsh-pet/assets/preview/yuandi-tiaoyue-zhuasui-touding-wupin.gif" width="160" alt="점프해서 머리 위 물건 잡아 부수기" title="점프해서 머리 위 물건 잡아 부수기">
  <img src="dsh-pet/assets/preview/wan-youxi-qijibaituai.gif" width="160" alt="게임하다 열받기" title="게임하다 열받기">
  <img src="dsh-pet/assets/preview/wan-shuiqiang.gif" width="160" alt="물총 놀이" title="물총 놀이">
  <img src="dsh-pet/assets/preview/xiaotiqin-yanzou.gif" width="160" alt="바이올린 연주" title="바이올린 연주">
  <img src="dsh-pet/assets/preview/lanjing-xianshi.gif" width="160" alt="흰긴수염고래 등장" title="흰긴수염고래 등장">
  <img src="dsh-pet/assets/preview/youya-nvpuwu.gif" width="160" alt="우아한 메이드 춤" title="우아한 메이드 춤">
  <img src="dsh-pet/assets/preview/qingkuai-yaobaiwu.gif" width="160" alt="경쾌한 스윙 춤" title="경쾌한 스윙 춤">
  <img src="dsh-pet/assets/preview/keai-zhaiwu.gif" width="160" alt="귀여운 오타쿠 춤" title="귀여운 오타쿠 춤">
  <img src="dsh-pet/assets/preview/chui-qiqiu.gif" width="160" alt="풍선 불기" title="풍선 불기">
  <img src="dsh-pet/assets/preview/dongwu-huanrao.gif" width="160" alt="동물들에 둘러싸임" title="동물들에 둘러싸임">
  <img src="dsh-pet/assets/preview/fang-fengzheng.gif" width="160" alt="연날리기" title="연날리기">
  <img src="dsh-pet/assets/preview/chai-liwu.gif" width="160" alt="선물 뜯기" title="선물 뜯기">
  <img src="dsh-pet/assets/preview/bian-gezi.gif" width="160" alt="비둘기 마술" title="비둘기 마술">
  <img src="dsh-pet/assets/preview/puke-moshu.gif" width="160" alt="카드 마술" title="카드 마술">
  <img src="dsh-pet/assets/preview/chou-tuoluo.gif" width="160" alt="팽이 치기" title="팽이 치기">
  <img src="dsh-pet/assets/preview/chui-dizi.gif" width="160" alt="피리 불기" title="피리 불기">
  <img src="dsh-pet/assets/preview/hudie-mifeng-huanrao-touding-kaihua.gif" width="160" alt="나비와 벌이 맴돌고 머리 위에 꽃 피우기" title="나비와 벌이 맴돌고 머리 위에 꽃 피우기">
  <img src="dsh-pet/assets/preview/lu-mao.gif" width="160" alt="고양이 쓰다듬기" title="고양이 쓰다듬기">
  <img src="dsh-pet/assets/preview/pingkong-shenghua.gif" width="160" alt="허공에서 꽃 피우기" title="허공에서 꽃 피우기">
  <img src="dsh-pet/assets/preview/qi-muma.gif" width="160" alt="목마 타기" title="목마 타기">
  <img src="dsh-pet/assets/preview/sanqiu-paojie.gif" width="160" alt="공 세 개 저글링" title="공 세 개 저글링">
  <img src="dsh-pet/assets/preview/ti-jianzi.gif" width="160" alt="제기차기" title="제기차기">
  <img src="dsh-pet/assets/preview/xiawuziqi.gif" width="160" alt="오목 두기" title="오목 두기">
  <img src="dsh-pet/assets/preview/dangqiuqian.gif" width="160" alt="그네 타기" title="그네 타기">
</p>

**먹을거리**

<p>
  <img src="dsh-pet/assets/preview/chi-baifan.gif" width="160" alt="맨밥 먹기" title="맨밥 먹기">
  <img src="dsh-pet/assets/preview/dakou-chi-lingshi.gif" width="160" alt="간식 크게 한 입" title="간식 크게 한 입">
  <img src="dsh-pet/assets/preview/chi-token.gif" width="160" alt="Token 먹기" title="Token 먹기">
  <img src="dsh-pet/assets/preview/chi-zaocan.gif" width="160" alt="아침 먹기" title="아침 먹기">
  <img src="dsh-pet/assets/preview/chi-wucan.gif" width="160" alt="점심 먹기" title="점심 먹기">
  <img src="dsh-pet/assets/preview/chi-wancan.gif" width="160" alt="저녁 먹기" title="저녁 먹기">
  <img src="dsh-pet/assets/preview/chi-bingqilin-ronghua.gif" width="160" alt="아이스크림이 녹음" title="아이스크림이 녹음">
  <img src="dsh-pet/assets/preview/chi-dazhaxie.gif" width="160" alt="참게 먹기" title="참게 먹기">
  <img src="dsh-pet/assets/preview/chi-tanghulu.gif" width="160" alt="탕후루 먹기" title="탕후루 먹기">
  <img src="dsh-pet/assets/preview/chi-changshoumian.gif" width="160" alt="장수면 먹기" title="장수면 먹기">
  <img src="dsh-pet/assets/preview/chi-xigua.gif" width="160" alt="수박 먹기" title="수박 먹기">
  <img src="dsh-pet/assets/preview/shuan-huoguo.gif" width="160" alt="훠궈 먹기" title="훠궈 먹기">
</p>

**절기**

<p>
  <img src="dsh-pet/assets/preview/beiluoye-yanmo.gif" width="160" alt="낙엽에 파묻힘" title="낙엽에 파묻힘">
  <img src="dsh-pet/assets/preview/zhongqiu-shangyue-chi-yuebing.gif" width="160" alt="중추절 달구경하며 월병 먹기" title="중추절 달구경하며 월병 먹기">
  <img src="dsh-pet/assets/preview/duixueren.gif" width="160" alt="눈사람 만들기" title="눈사람 만들기">
  <img src="dsh-pet/assets/preview/fang-yanhua.gif" width="160" alt="불꽃놀이" title="불꽃놀이">
  <img src="dsh-pet/assets/preview/chi-zongzi.gif" width="160" alt="쭝쯔 먹기" title="쭝쯔 먹기">
  <img src="dsh-pet/assets/preview/chi-niangao.gif" width="160" alt="녠가오 먹기" title="녠가오 먹기">
  <img src="dsh-pet/assets/preview/chi-qingtuan.gif" width="160" alt="칭퇀 먹기" title="칭퇀 먹기">
  <img src="dsh-pet/assets/preview/chi-labazhou.gif" width="160" alt="라바죽 먹기" title="라바죽 먹기">
  <img src="dsh-pet/assets/preview/chi-chongyanggao.gif" width="160" alt="중양절 떡 먹기" title="중양절 떡 먹기">
  <img src="dsh-pet/assets/preview/shou-hongbao.gif" width="160" alt="세뱃돈 받기" title="세뱃돈 받기">
  <img src="dsh-pet/assets/preview/xie-fuzi.gif" width="160" alt="복(福) 자 쓰기" title="복(福) 자 쓰기">
  <img src="dsh-pet/assets/preview/chuanzhenqiqiao.gif" width="160" alt="칠석 바늘 꿰기" title="칠석 바늘 꿰기">
  <img src="dsh-pet/assets/preview/wu-shitou.gif" width="160" alt="사자춤" title="사자춤">
  <img src="dsh-pet/assets/preview/taotang-nanguadeng.gif" width="160" alt="호박등 들고 사탕 받기" title="호박등 들고 사탕 받기">
  <img src="dsh-pet/assets/preview/cha-zhuyu-shangju.gif" width="160" alt="수유 꽂고 국화 구경" title="수유 꽂고 국화 구경">
  <img src="dsh-pet/assets/preview/fanghedeng.gif" width="160" alt="강물에 등 띄우기" title="강물에 등 띄우기">
  <img src="dsh-pet/assets/preview/menghua-xiaoyouling.gif" width="160" alt="귀여운 꼬마 유령" title="귀여운 꼬마 유령">
  <img src="dsh-pet/assets/preview/zhuangdian-shengdanshu.gif" width="160" alt="크리스마스트리 꾸미기" title="크리스마스트리 꾸미기">
  <img src="dsh-pet/assets/preview/fang-kongmingdeng.gif" width="160" alt="풍등 날리기" title="풍등 날리기">
  <img src="dsh-pet/assets/preview/chitangyuan.gif" width="160" alt="탕위안 먹기" title="탕위안 먹기">
  <img src="dsh-pet/assets/preview/chijiaozi.gif" width="160" alt="만두 먹기" title="만두 먹기">
</p>

**글자**

<p>
  <img src="dsh-pet/assets/preview/shia-chishenme.gif" width="160" alt="그러게, 뭐 먹지" title="그러게, 뭐 먹지">
  <img src="dsh-pet/assets/preview/shendu-sikao-suisuinian.gif" width="160" alt="깊은 생각 혼잣말" title="깊은 생각 혼잣말">
</p>

**클릭 반응**

<p>
  <img src="dsh-pet/assets/preview/dianji-huiying-kaixin-yuedong.gif" width="160" alt="클릭 반응-신나서 폴짝" title="클릭 반응-신나서 폴짝">
  <img src="dsh-pet/assets/preview/dianji-huiying-haixiu-jingya.gif" width="160" alt="클릭 반응-수줍은 놀람" title="클릭 반응-수줍은 놀람">
  <img src="dsh-pet/assets/preview/dianji-huiying-aojiao-shengqi-ceshen-zhanshi.gif" width="160" alt="클릭 반응-츤데레 삐짐" title="클릭 반응-츤데레 삐짐">
  <img src="dsh-pet/assets/preview/dianji-huiying-naoyang-gegexiao.gif" width="160" alt="클릭 반응-간지러워 깔깔" title="클릭 반응-간지러워 깔깔">
  <img src="dsh-pet/assets/preview/dianji-huiying-yuanqi-huishou.gif" width="160" alt="클릭 반응-힘차게 손 흔들기" title="클릭 반응-힘차게 손 흔들기">
</p>

**드래그**

<p>
  <img src="dsh-pet/assets/preview/beishubiao-tuozhuai-xuankong-fankui.gif" width="160" alt="마우스로 들려 공중에 뜬 반응" title="마우스로 들려 공중에 뜬 반응">
</p>

**잔액 이벤트**(잔액 사용 비율에 따라 단계 구분, 가득 → 위급 → 소진)

<p>
  <img src="dsh-pet/assets/preview/qian-dai-man-yi.gif" width="160" alt="잔액-돈주머니 넘침" title="잔액-돈주머니 넘침">
  <img src="dsh-pet/assets/preview/jin-dai-ding-dang.gif" width="160" alt="잔액-금주머니 짤랑" title="잔액-금주머니 짤랑">
  <img src="dsh-pet/assets/preview/qian-dai-ru-chang.gif" width="160" alt="잔액-돈주머니 평소대로" title="잔액-돈주머니 평소대로">
  <img src="dsh-pet/assets/preview/shu-jin-zhou-mei.gif" width="160" alt="잔액-돈 세며 찡그림" title="잔액-돈 세며 찡그림">
  <img src="dsh-pet/assets/preview/dai-kong-ru-xi.gif" width="160" alt="잔액-주머니가 텅텅" title="잔액-주머니가 텅텅">
  <img src="dsh-pet/assets/preview/fen-wen-bu-sheng.gif" width="160" alt="잔액-한 푼도 없음" title="잔액-한 푼도 없음">
</p>

**혼잣말 말하기 애니메이션**(혼잣말 / 대화 답변 때 무작위로 1개)

<p>
  <img src="dsh-pet/assets/preview/suisuinian-cazhuo-suisuinian.gif" width="160" alt="혼잣말-책상 닦으며" title="혼잣말-책상 닦으며">
  <img src="dsh-pet/assets/preview/suisuinian-fadai-suisuinian.gif" width="160" alt="혼잣말-멍때리며" title="혼잣말-멍때리며">
  <img src="dsh-pet/assets/preview/suisuinian-duiping-suisuinian.gif" width="160" alt="혼잣말-화면 보며" title="혼잣말-화면 보며">
</p>

**작업 상태 애니메이션**(DSH 세션 이벤트를 따름, 6단계: 생각 / 작업 / 정리 / 대기 / 성공 / 오류)

<p>
  <img src="dsh-pet/assets/preview/gongzuozhuangtai-sikao-maopao.gif" width="160" alt="작업 상태-생각 거품" title="작업 상태-생각 거품">
  <img src="dsh-pet/assets/preview/gongzuozhuangtai-manglu-dianan.gif" width="160" alt="작업 상태-바쁘게 두드리기" title="작업 상태-바쁘게 두드리기">
  <img src="dsh-pet/assets/preview/gongzuozhuangtai-qingdian-guidang.gif" width="160" alt="작업 상태-점검하고 정리" title="작업 상태-점검하고 정리">
  <img src="dsh-pet/assets/preview/gongzuozhuangtai-yuandi-duobu-zhangwang.gif" width="160" alt="작업 상태-서성이며 두리번" title="작업 상태-서성이며 두리번">
  <img src="dsh-pet/assets/preview/gongzuozhuangtai-queyue-qingzhu.gif" width="160" alt="작업 상태-신나서 축하" title="작업 상태-신나서 축하">
  <img src="dsh-pet/assets/preview/gongzuozhuangtai-chuitou-tanqi-maohan.gif" width="160" alt="작업 상태-고개 숙여 한숨과 식은땀" title="작업 상태-고개 숙여 한숨과 식은땀">
</p>

**잠자기**(우클릭 「잠자기」 또는 마우스를 올리고 `S`; 자는 중에 클릭하면 깨어남)

<p>
  <img src="dsh-pet/assets/preview/shuijiao-kaishi.gif" width="160" alt="잠자기-시작" title="잠자기-시작">
  <img src="dsh-pet/assets/preview/shuijiao-xunhuan.gif" width="160" alt="잠자기-반복" title="잠자기-반복">
  <img src="dsh-pet/assets/preview/shuijiao-qilai.gif" width="160" alt="잠자기-일어나기" title="잠자기-일어나기">
</p>

> 참고: 애니메이션은 투명 배경입니다. GIF 미리보기에서는 투명 부분이 페이지 배경색으로 보이지만, 실제 webm 재생은 투명합니다.

## 처음부터 나만의 펫 만들기

AI 프롬프트 → 그린스크린 영상 → 투명 애니메이션 → 플러그인. 캐릭터, 동작, 스타일을 바꿔도 전 과정을 재현할 수 있습니다.

전체 단계는 **[MAKE-YOUR-OWN-PET.ko.md](MAKE-YOUR-OWN-PET.ko.md)** 를 참고하세요(프롬프트 레시피, 리소스 파이프라인, Safari 호환, 배포).

## 프로젝트 구조

코드와 배포 관련 폴더만 나열합니다. 리소스 파이프라인의 video / scripts / step / pr은 [MAKE-YOUR-OWN-PET.ko.md](MAKE-YOUR-OWN-PET.ko.md)의 ② 장을 참고하세요(gitignore된 로컬 폴더는 제외).

```
├── README.md  INSTALL.md  FEATURES.md  MAKE-YOUR-OWN-PET.md  CONFIG.md  API.md  CORDIS.md  openapi.yaml   # 소개 / 설치 / 기능 상세 / 펫 제작 가이드 / 설정 / HTTP 인터페이스 / Cordis 서비스 / OpenAPI 명세 (*.ko.md는 한국어판)
├── prompts/           # ① 애니메이션 생성 프롬프트 레시피(그린스크린 규격 + 초 단위 분해)
├── assets/            # 저장소 소개용 스크린샷
├── tools/             # 개발 도구: API 디버그 페이지, cordis-probe 모의 제공자, DPI 프로브
├── .github/workflows/ # CI: Safari/HEVC 변환 파이프라인(macOS runner, 수동 실행 → assets-mov Release 배포)
├── dsh-pet/           # ③ 플러그인(npm에 독립 배포 가능)
│   ├── src/
│   │   ├── host/       # 호스트 쪽: 설정 / 라우팅 / 잔액 / 작업 상태
│   │   ├── client/     # 브라우저 쪽: 펫 렌더링 / 애니메이션 체인 / 설정 페이지
│   │   ├── shared/     # 양쪽 공용 순수 로직(물리 / 메뉴 / 데이터 조회)
│   │   └── standalone/ # 독립 모드 CLI(DSH 없이 펫 실행)
│   ├── lib/            # 빌드 결과물(npm run build로 생성, 저장소에 포함하지 않음)
│   ├── runtime/        # 데스크톱 모드 실행 셸(Electron 투명 창)
│   ├── assets/         # webm 애니메이션 / preview GIF / 글꼴 / 아이콘 / config.jsonc 기본 설정
│   └── scripts/        # 빌드, 배포, 개발 스크립트
└── LICENSE             # MIT
```

## 관련 프로젝트

- **[aipets](https://github.com/kallen-noelle/aipets)** —— Windows 11 데스크톱 펫. 캐릭터 다섯을 여러 마리 띄울 수 있고, 투명 최상위·클릭 통과·관성 있는 던지기를 지원합니다. 특징은 **동작을 대형 모델이 결정한다**는 점입니다. 대화가 끝날 때마다 모델이 시간, 날씨, 배터리, 호감도를 고려해 동작을 고르고, 아무도 말하지 않을 때는 거의 하루치 편성을 짜며, 모델을 쓸 수 없으면 내장 규칙으로 돌아갑니다. 채팅은 OpenAI 호환 인터페이스라면 무엇이든 연결되고, 장기 기억, 스티커, 그림 그리기, 도구 호출(웹 검색 / Home Assistant / MCP)을 갖추며 음성 읽기와 음성 입력을 지원합니다. 같은 코드로 단일 파일 `aipets.exe` 데스크톱 버전과 브라우저 전체 페이지 무대 버전을 모두 제공합니다.

## 💬 피드백과 배포 주기

[issue](https://github.com/PC2005-cloud/dsh-pet/issues)와 PR을 환영합니다 — 버그나 사용성 문제는 언제든 알려 주세요. **새 기능은 먼저 issue를 열어** 사용 시나리오를 설명하고, 확인을 받은 뒤 작업해 주세요. 확인 전에 구현 PR을 바로 올리지 마세요. 이 플러그인은 데스크톱 펫과 DSH 자체에 집중하므로, 너무 벗어난 요청은 대개 받아들이지 않습니다. 작업 전에는 [커밋 기록](https://github.com/PC2005-cloud/dsh-pet/commits/main)도 한번 훑어보고 이미 고친 같은 문제가 아닌지 확인해 주세요(일부 문제는 `main`에서 이미 고쳐졌지만 아직 배포되지 않았을 수 있습니다).

- **작은 수정은 따로 배포하지 않습니다**: 사용에 지장이 없는 작은 버그와 개선은 **모아서** 다음 버전에 함께 배포해 버전이 너무 자주 바뀌지 않게 합니다. 그래서 「`main`에서 이미 고쳤다」가 「설치한 버전에 이미 들어 있다」는 뜻은 아닙니다 — `latest`가 갱신되지 않았다면 `main`의 커밋 기록을 기준으로 보세요.
- **배포 전 수정을 바로 쓰고 싶다면**: [INSTALL.ko.md](INSTALL.ko.md)의 「소스에서 설치」대로 플러그인이 로컬 저장소를 가리키게 하면 됩니다. **호스트 쪽** 코드 변경은 **DSH를 다시 열어야** 적용된다는 점에 주의하세요(브라우저 쪽은 페이지 새로 고침이면 충분).
- **버그를 제보할 때 함께 알려 주세요**: 플러그인 버전, `dsh` 버전, 운영체제, 재현 단계(로그나 스크린샷이 있으면 더 좋음).

## 라이선스

- 코드: MIT
- 리소스(애니메이션/프롬프트/원본 영상): 오픈소스 사용을 허용하며, 구체적인 권한은 캐릭터 원형의 이미지 라이선스를 따릅니다(아래 「이미지 라이선스」 참고)
- **2차 창작 약속**: 이 프로젝트를 바탕으로 한 파생 / 개작 / 스킨 교체 작품은 **GitHub 저장소, 제품 공식 사이트 등 공개 채널**에 원작자 GitHub 주소를 함께 표기해야 합니다: <https://github.com/PC2005-cloud/dsh-pet>
- **이미지 출처**: 펫 캐릭터는 커뮤니티 2차 창작인 DeepSeek 「대비어(大肥鱼)」(고래 소녀)이며, **DeepSeek 공식 캐릭터가 아닙니다**. 원형 「밍웨(溟月)」는 bilibili [@上善无形](https://space.bilibili.com/4456176)의 작품이고, DeepSeek 버전(메이드 고래 소녀) 디자인은 bilibili [@ZipZipPipe](https://space.bilibili.com/4168597)의 작품입니다
- **이미지 라이선스**: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ko)(저작자 표시 · 비영리 · 동일조건 변경허락), [원문 성명](https://www.bilibili.com/opus/1247156596114456581) 요지: 대비어는 CC BY-NC-SA 4.0을 따르는 캐릭터이므로 어떤 형태로도 상업화할 수 없으며, 실물로 갖고 싶다면 개인적으로 제작해도 됩니다.
