# 설치(dsh-pet)

> [README](README.ko.md)로 돌아가기 · [中文](INSTALL.md)

설치 방법은 어떤 DSH를 쓰느냐에 따라 다릅니다. **데스크톱 앱**은 앱 안의 「플러그인 관리」, **`dsh web`** 은 명령줄을 쓰고, 소스 설치는 clone한 뒤 빌드합니다. 어느 방법이든 결국 플러그인을 profile의 `node_modules`에 설치하므로 결과는 같고, 진입점만 다릅니다.

설치한 뒤 **DSH를 다시 열어야**(`dsh web` 사용자는 `dsh web` 재시작) 적용됩니다 — 실행 중인 프로세스는 메모리에 이전 플러그인을 들고 있기 때문입니다. 펫은 화면 오른쪽 위에 나타납니다(기본 설정 모서리이며 설정 페이지에서 바꿀 수 있음).

## 사전 요구 사항

명령줄 설치에는 Node.js와 DSH 런처가 필요합니다. 데스크톱 앱은 CLI와 런타임을 내장하고 있으므로 이 절을 건너뛰어도 됩니다.

```sh
# ① 사전 요구 사항: Node.js가 설치되어 있는지 확인
node -v

# ② DSH 런처와 pnpm 설치(이미 있으면 건너뜀; 설치 후 터미널을 다시 여세요)
npm install -g @deepseek-ai/dsh pnpm
dsh --version   # dsh 명령이 동작하는지 확인
```

## 방법 1: 앱 안의 「플러그인 관리」(데스크톱 앱)

앱 안의 「플러그인 관리」 페이지를 열고 설치 입력란에 `dsh-pet`을 입력하면 됩니다. 터미널을 열 필요가 없습니다. 터미널에서 플러그인을 다뤄야 할 때는 데스크톱 앱에 내장된 CLI를 쓰세요.

## 방법 2: 명령줄(`dsh web`과 데스크톱 앱)

`--profile <profile>`로 어느 profile에 설치할지 정하며, 쓰고 있는 화면에 맞춰 입력합니다.

| 쓰고 있는 화면 | `--profile` 값 |
| --- | --- |
| `dsh web`(브라우저) | `web` |
| 데스크톱 앱(Electron 버전) | `desktop` |

```sh
# dsh web
dsh plugin --profile web add dsh-pet

# 데스크톱 앱(Electron 버전)
dsh plugin --profile desktop add dsh-pet
```

> **호환성**: 이 플러그인은 현재 dsh **`0.2.2-rc.5`** 에서 개발·테스트되었습니다(`dsh --version`으로 버전 확인 가능). 같은 버전을 권장하며, 다른 버전에서 문제가 생기면 알려 주세요.

## 방법 3: 소스에서 설치(이 저장소를 clone한 뒤)

`lib/` 빌드 결과물은 저장소에 포함되지 않으므로, clone한 뒤 먼저 빌드하고 설치해야 합니다.

```sh
# ① 이 저장소를 clone하고 플러그인 폴더로 이동
git clone https://github.com/PC2005-cloud/dsh-pet.git
cd dsh-pet/dsh-pet

# ② 의존성 설치
npm install

# ③ 빌드(완전한 lib: tsdown → lib + 데스크톱 공유 코어 + 타입 선언)
npm run build       # 반드시 한 번 직접 실행(clone 후 npm install이 더 이상 자동 빌드하지 않음)

# ④ DSH에 설치(file:은 **플러그인 폴더**, 즉 위에서 cd로 들어간 단계를 가리키며 빌드된 lib을 사용)
#    --profile은 실제로 쓰는 것을 입력: dsh web → web; 데스크톱 앱 → desktop
dsh plugin --profile web add file:D:/path/to/dsh-pet/dsh-pet
```

> 참고: `npm run build`(즉 `scripts/prepare.js`)만이 **완전히 설치 가능한** lib을 만듭니다 — tsdown 빌드 외에도 데스크톱 공유 코어(`shared-core.js`)를 빌드하고, 타입 선언을 생성하고, 배포용 `files` 목록을 정리합니다. 맨 `tsdown` 빌드만 하면 데스크톱 런타임과 타입이 빠집니다. 배포와 패키징(`npm publish` / `npm pack`) 시에는 `prepack`이 자동으로 호출하지만, 저장소를 clone한 뒤에는 한 번 직접 실행해야 합니다.

## 독립 모드(DSH 불필요)

DSH를 전혀 설치하지 않아도 쓸 수 있습니다. 호스트 쪽이 가짜 ctx 위에서 돌고, 로컬 서비스 하나가 라우팅을 맡으며(**라우팅 테이블은 플러그인의 것 그대로**), 펫은 독립 창에 표시됩니다. Release의 포터블 패키지를 쓰거나 소스에서 직접 빌드하는 두 가지 방법이 있습니다.

### 바로 실행(Release 포터블 버전)

[Releases](https://github.com/PC2005-cloud/dsh-pet/releases) 페이지에서 버전을 고르고, 플랫폼에 맞는 에셋(고정 이름)을 내려받습니다.

**Windows x64**: `dsh-pet-win-x64.zip` 다운로드 → 아무 폴더에 압축 해제(예: `D:\dsh-pet`) → 폴더 안의 `dsh-pet.exe` 더블클릭.

**Linux x64**: `dsh-pet-linux-x64.tar.gz` 다운로드 → `tar -xzf dsh-pet-linux-x64.tar.gz` → 파일 관리자에서 풀린 폴더 안의 `dsh-pet.desktop` 더블클릭(처음에는 이 런처를 신뢰할지 묻는데, 신뢰/실행을 고르면 됩니다. 바탕화면이나 작업 표시줄로 끌어다 놓아도 됩니다). 그래픽 환경이 없으면 터미널에서 `./dsh-pet.sh`를 실행하세요.

Node.js도 DSH도 필요 없으며, Electron 런타임이 이미 패키지에 들어 있습니다. 창을 닫으면 종료됩니다.

> Release는 **Windows x64**와 **Linux x64**를 제공합니다. macOS는 아래의 npm 형태를 쓰세요.
> Linux 패키지가 zip이 아닌 tar.gz인 이유: zip은 Unix 권한 비트를 보존하지 않아, 풀면 실행 파일의 실행 권한이 사라집니다.
> `dsh-pet.sh`는 먼저 정상적으로 시작하고, 샌드박스 초기화에 실패하면 자동으로 `--no-sandbox`로 한 번 재시도합니다(Ubuntu 24.04+는 기본적으로 비특권 user namespace를 제한하므로, 압축을 푼 Electron을 바로 실행하면 이 단계에서 자주 종료됩니다).
> Linux 트레이 아이콘에는 StatusNotifier/AppIndicator가 필요하며, 기본 GNOME에서는 표시되지 않습니다 — 트레이가 없어도 펫 본체와 우클릭 메뉴에는 영향이 없고 진입점 하나가 줄어들 뿐입니다.
> Wayland 세션에서는 독립 패키지가 자동으로 `--ozone-platform=x11`을 붙여 한 번 재시작한 뒤 실행합니다: 최상위 고정, 클릭 통과, 작업 표시줄 숨기기는 Linux에서 모두 X11 EWMH를 거치므로 순수 Wayland에서는 쓸 수 없습니다. 순수 Wayland(XWayland 없음)에서는 이 세 기능이 제한됩니다.

### npm 전역 설치(Node 형태)

Node.js가 필요하며 플랫폼에 관계없이 쓸 수 있습니다.

```sh
npm install -g dsh-pet        # 반드시 npm으로 설치; dsh plugin add는 profile에 설치하므로 bin이 PATH에 없음
dsh-pet-standalone            # http://127.0.0.1:3080/dsh-pet-7340/ (포트가 사용 중이면 다음 포트로)
dsh-pet-standalone --check    # 점검만 하고 실행하지 않음
dsh-pet-standalone --port 3100
```

`Ctrl+C` 또는 `POST /shutdown`으로 종료합니다.

### 소스에서 빌드하고 실행

```sh
npm install
npm run build          # 완전한 lib: tsdown + 데스크톱 공유 코어 + 타입 선언
npm run standalone     # Node 형태로 실행, dsh-pet-standalone과 같음
```

### 포터블 패키지로 패키징(Windows / Linux)

```sh
npm run ensure:electron   # 최초 1회: 로컬 Electron 압축 해제 폴더를 찾음(없으면 ~/.dsh/electron에 다운로드)
npm run dist              # electron-builder로 현재 플랫폼 패키징
npm run dist -- linux     # 플랫폼 명시(win32 / linux, 생략 시 현재 플랫폼)
```

결과물은 `dist-app/win-unpacked/`(Windows, `dsh-pet.exe` 더블클릭) 또는 `dist-app/linux-unpacked/`(Linux, `./dsh-pet.sh` 실행)에 생깁니다. **「압축 해제 폴더」 한 가지 형태만** 만들며(포터블 버전), nsis/deb 설치 파일은 만들지 않습니다 — 배포하려면 폴더 전체를 zip(Windows) 또는 tar.gz(Linux, 실행 권한을 보존하려면 반드시 tar 사용)로 압축하세요.

- 로컬에서 Electron 압축 해제 폴더를 찾지 못하면 `dist`는 바로 실패하며 먼저 `ensure:electron`을 실행하라고 안내합니다(`DSH_PET_ELECTRON_DIST`로 기존 폴더를 지정할 수 있음). CI에서는 `DSH_PET_ALLOW_ELECTRON_DOWNLOAD=1`을 설정해 직접 내려받게 합니다.
- Linux 패키지에는 파일 두 개가 더 들어 있습니다: `dsh-pet.sh` 실행 스크립트(원본 `scripts/packaging/linux-launcher.sh`)와 `dsh-pet.desktop` 런처(원본 `scripts/packaging/dsh-pet.desktop`). 앞의 것은 샌드박스가 뜨지 않으면 호스트와 같은 전략으로 `--no-sandbox`를 붙여 한 번 재시도하고, 뒤의 것은 `%k`로 자기 위치를 찾아 더블클릭하면 바로 열리며 시스템 폴더에 아무것도 쓰지 않습니다. 두 파일의 실행 권한은 패키징 후 `dist.mjs`가 붙여 줍니다.
- 배포는 `v*` tag가 `.github/workflows/release-app.yml`을 실행해 이루어집니다: Windows job은 `dsh-pet-win-x64.zip`, Linux job은 `dsh-pet-linux-x64.tar.gz`를 해당 tag의 Release에 올립니다(Release를 새로 만들거나 변경 기록을 고치지는 않음).

### 기능 범위

- **사용 가능**: 애니메이션 체인, 클릭/드래그/던지기, 우클릭 메뉴, 여러 마리, 사용자 애니메이션과 밈, pet pack.
- **사용 불가**: 잔액, 혼잣말, 대화, 시스템 알림 — DSH의 자격 증명과 모델 연결이 없으므로, 인터페이스는 `reason`이 담긴 구조화된 실패를 반환합니다([API.ko.md](API.ko.md) 참고).
- **설정**: DSH와 같은 파일을 씁니다(`$DSH_HOME/dsh-pet/main-config.jsonc` → 패키지 내 기본값).
- `display`에 `desktop` / `both`가 포함된 인스턴스**만 표시**합니다. 포트는 기본 3080(사용 중이면 다음 포트로).
- **DSH 안에서 실행 중인 것과 동시에 켤 수 있지만**, `%APPDATA%\dsh-pet-electron-helper`를 공유하므로 서로 캐시를 덮어쓸 수 있습니다(경고만 남김).

## 설치 후 보게 될 화면

기본 설정은 `display: "both"`(브라우저와 데스크톱 모두 표시)이므로, DSH를 다시 열면 두 곳에 차례로 나타납니다. 따로 켤 필요가 없습니다.

1. **브라우저 쪽이 먼저 나타납니다.** 펫은 화면 오른쪽 위(기본 모서리, 설정 페이지에서 변경 가능)에 나타나며, 이때 데스크톱은 아직 비어 있습니다.
2. **호스트가 데스크톱 런타임을 자동으로 준비합니다.** 로컬에 Electron이 없으면 플러그인이 직접 내려받습니다(`~/.dsh/electron`에 저장, 같은 버전은 한 번만 다운로드; 기본으로 npmmirror 미러 사용). 진행 상황은 DSH 콘솔에 바로 출력되며 다음과 같습니다.

   ```
   [dsh-pet] Electron not found, downloading to <사용자 폴더>/.dsh/electron/electron.exe ...
   [dsh-pet] Electron not found, downloading v43.3.0 (win32-x64) ...
   [dsh-pet] downloading 42.3MB / 104.1MB
   [dsh-pet] download complete (37.5s), extracting to <사용자 폴더>/.dsh/electron ...
   ```

   이 단계는 **백그라운드**에서 진행되므로 브라우저의 펫은 평소처럼 쓸 수 있습니다. 걸리는 시간은 네트워크 속도에 따라(수십 초에서 몇 분) 다르며, 그동안 신경 쓸 필요가 없습니다.

3. **데스크톱 쪽이 이어서 나타납니다.** 압축 해제가 끝나면 데스크톱 Helper가 자동으로 실행되어, 같은 펫이 투명 창 형태로 데스크톱에 나타납니다 — **이때 화면에는 모두 두 마리가 있습니다**: 브라우저에 한 마리, 데스크톱에 한 마리. 같은 설정과 같은 애니메이션을 공유합니다.
4. **한 마리만 남기고 싶다면.** 두 방법 모두 가능하며 바꾸면 즉시 적용됩니다.
   - **설정 페이지**: 해당 펫 선택 → 「표시 위치」 드롭다운 → 브라우저만 / 데스크톱만 / 둘 다 표시 / 표시 안 함
   - **펫 우클릭**: 메뉴의 「표시 위치」 하위 메뉴 → 웹만 / 데스크톱만 / 둘 다 / 표시 안 함(설정 페이지로 돌아갈 필요 없음)

> 로컬에 이미 `~/.dsh/electron`이 있거나(예전에 내려받았거나 `npm run ensure:electron`을 실행한 경우) `DSH_PET_ELECTRON_PATH`로 기존 실행 파일을 지정했다면 2단계를 건너뛰어 데스크톱 쪽이 거의 바로 나타납니다. 다운로드 실패는 **데스크톱 모드에만 영향을 줍니다**: 콘솔에 안내가 나오고 브라우저의 펫은 영향을 받지 않습니다. 네트워크가 제한된 환경에서는 `DSH_PET_ELECTRON_MIRROR`로 미러를 바꾸거나 `DSH_PET_ELECTRON_VERSION`으로 버전을 지정한 뒤 재시작해 다시 시도하세요.

## 다음 단계

- 크기, 위치, 여러 마리, 물리 파라미터 등 설정: [CONFIG.ko.md](CONFIG.ko.md) 참고
- 직접 펫을 만들고 싶다면: [MAKE-YOUR-OWN-PET.ko.md](MAKE-YOUR-OWN-PET.ko.md) 참고
