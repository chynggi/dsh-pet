# 처음부터 나만의 펫 만들기(전체 과정)

> [README](README.ko.md)로 돌아가기 · [中文](MAKE-YOUR-OWN-PET.md) ｜ 전체 과정: AI 프롬프트 → 그린스크린 영상 → 투명 애니메이션 → 플러그인 → 배포. 캐릭터, 동작, 스타일을 바꿔도 모두 재현할 수 있습니다.

> 참고: 프롬프트 파일과 리소스 파일 이름은 원본 그대로 중국어입니다(예: `prompts/桌面宠物 10 秒动作提示词.md`). 경로를 바꾸지 마세요.

## ① 프롬프트 → 원본 영상

AI 영상 생성 도구(Kling, Runway, Doubao 등; 이 프로젝트의 리소스는 Doubao로 생성)를 써서 `prompts/桌面宠物 10 秒动作提示词.md`(데스크톱 펫 10초 동작 프롬프트)의 레시피대로, 동작 하나마다 10초짜리 그린스크린 영상을 하나씩 만듭니다.

- 영상 비율 16:9, 배경은 단색 그린스크린(#00FF00)
- 캐릭터 위치/크기 고정(머리 위 ~20% 높이, 발바닥 ~85% 높이)
- 동작은 처음부터 끝까지 화면 안에 있고, 첫 프레임과 마지막 프레임은 표준 정면 서 있기
- 각 애니메이션은 초 단위로 분해(0-10s 구간별 동작)

생성 결과는 동작마다 mp4 하나로 저장해 `video/`에 넣습니다.

> **원본 영상 받기**: 저장소 용량을 줄이기 위해 `video/` 원본 영상은 git에 포함하지 않습니다. Releases에 **압축 패키지**가 있으니 브라우저로 바로 내려받으세요.
>
> - `assets-videos.zip` —— 모든 원본 영상 압축 파일(중국어 이름 mp4, 풀어서 `video/`에 넣음)
>
> 압축 해제: `Expand-Archive assets-videos.zip`(Windows) 또는 `unzip assets-videos.zip`. mp4를 `video/`에 다시 넣으면 리소스 파이프라인을 실행할 수 있습니다.

## ①.5 🌙 여러 구간이 이어지는 동작(잠자기)

잠자기는 동작 하나가 아니라 **세 구간의 릴레이**입니다: 잠들기 → 반복(무한) → 깨어나기. 우클릭 「잠자기」와 클릭으로 깨우기가 구동합니다. 프롬프트는 [`prompts/睡觉动作提示词.md`](prompts/睡觉动作提示词.md)(잠자기 동작 프롬프트)에 따로 있으며, 10초 동작 프롬프트와 다른 점은 반드시 지켜야 합니다.

- 잠들기와 반복 구간은 **끝에서 서 있는 자세로 돌아가면 안 되며**, 깨어나기 구간만 서 있는 자세로 돌아갑니다. 반복 구간은 첫 프레임과 마지막 프레임이 완전히 같아야 하며, 그렇지 않으면 반복 지점에서 튑니다.
- 세 구간은 같은 바닥선과 같은 캐릭터 크기를 씁니다. 생성한 뒤 먼저 「잠들기 마지막 프레임 = 반복 첫 프레임 = 깨어나기 첫 프레임」, 「깨어나기 마지막 프레임 = 잠들기 첫 프레임」을 비교하고 나서 리소스 파이프라인에 넣으세요.
- 리소스 파이프라인의 나머지 단계는 같으며(똑같이 `dsh-pet/assets/webm/`에 저장), 마지막으로 세 이름을 설정의 `animations.sleep`에 씁니다: 한 세트 = `start` / `loop` / `end` 각각 후보 배열 하나이며, 여러 세트(쪼그려 자기, 엎드려 자기…)를 둘 수 있습니다. 구조는 `dsh-pet/assets/config.jsonc`의 `sleep` 주석을 참고하세요.

## ② 원본 영상 → 투명 애니메이션(리소스 파이프라인)

step02(투명 영상)에는 **두 가지 경로가 있으며 필요에 따라 하나를 고릅니다**(기본은 자동이라 누구나 재현 가능; 결과가 좋지 않으면 PR 수작업 키잉으로 덮어쓸 수 있음).

```sh
cd scripts
# 경로 A(기본): 자동 그린스크린 키잉(HSV 색상, 수작업 불필요)
python watermark_step01.py   # 워터마크 마스크 채우기 → step01/
python chroma_step02.py      # 그린스크린 키잉으로 투명 변환 → step02/

# 경로 B(선택): PR 수작업 키잉으로 덮어쓰기(서드파티 물건이 있거나 자동 키잉 결과가 좋지 않은 동작용)
#   1. PR(Premiere Pro)에서 직접 키잉하고 alpha가 있는 투명 .mov로 내보내기(예: ProRes 4444 with Alpha)
#   2. pr/에 넣기. 파일 이름은 동작 이름과 같게(예: 吃白饭.mov)
python pr_import_step02.py   # pr/*.mov → step02/(투명 webm, 해당 동작의 자동 키잉 결과를 덮어씀)

# 이후 단계는 두 경로 공통:
python normalize_step03.py   # 2160×1215로 정규화, 서 있는 자세를 가운데로 통일 → step03/
python encode_thumbs.py      # 640×360 재생용 변형으로 변환 → step04/
```

**의존성**: Python 3 + ffmpeg + numpy + scipy(리소스 파이프라인 스크립트는 작업 공간 `.tools/` 아래의 ffmpeg를 자동으로 씀).

> **이 프로젝트는 모두 경로 B를 씁니다**(모든 동작이 PR 수작업 키잉): 「서드파티 물건이 있거나 투명 가장자리가 복잡한」 동작은 자동 HSV 키잉이 가장자리를 남기거나 잘못 빼기 쉬워서, PR 수동 마스크가 더 정밀합니다. 두 경로 모두 같은 단계의 `step02/`를 만들어 이후 단계가 완전히 같습니다. `chroma_step02.py`는 자동화 대안으로 남겨 두었으므로 어떤 동작이든 한 번에 자동 생성할 수 있습니다.

## ②.5 🍎 Safari/HEVC 호환 리소스(macOS 전용 mov)

플러그인은 기본으로 `.webm`(VP9-alpha)만 배포합니다. Safari/WKWebView는 webm alpha를 인식하지 못하므로(검은 배경), macOS에서는 GitHub Release에서 공식 변환된 **HEVC-with-Alpha `.mov`** 리소스를 내려받아 써야 합니다. 두 단계입니다.

1. **다운로드**: <https://github.com/PC2005-cloud/dsh-pet/releases/tag/assets-mov>(고정 tag, 항상 최신 유지; zip을 풀면 파일 이름이 webm과 일대일로 대응)
2. **넣기**: `.mov` 파일을 `$DSH_HOME/dsh-pet/main-animation/mov/`에 넣습니다(pet pack 펫이라면 `pet/<종류 이름>-animation/mov/`)

## ③ 애니메이션 → 플러그인

```sh
# step04의 재생용 변형을 플러그인 패키지로 동기화(webm은 그대로 cp)
cp step04/*.webm dsh-pet/assets/webm/   # 재생 형식(VP9-alpha)

# 플러그인 로컬 설치(--profile은 실제로 쓰는 것: dsh web → web, 데스크톱 앱 → desktop;
# 자세한 내용은 INSTALL.ko.md의 「소스에서 설치」 참고;
# file:은 플러그인 폴더 dsh-pet/dsh-pet을 가리킴)
dsh plugin --profile web add file:D:/path/to/dsh-pet/dsh-pet
```

> 중간 결과물(step01-04)은 스크립트가 만들며 저장소에 넣지 않습니다. `video/` 원본 영상과 스크립트는 성과물이므로 저장소에서 관리합니다.

## 🎯 배포(webm 단일 형식)

플러그인은 npm 패키지 하나, 리소스 형식 하나(webm)만 배포합니다. `files`는 고정 목록으로 정리됩니다(lib / src / assets/webm / runtime/electron-helper / assets/fonts / assets/pic / assets/config.jsonc / scripts/ensure-electron.mjs / cordis.patch.yml, `prepare.js` 참고; 브라우저와 데스크톱 모드가 공유하므로 패키지 크기가 최소).

```sh
cd dsh-pet
npm publish --tag latest   # prepack이 빌드(완전한 결과물 + files 정리)를 자동 실행하므로 직접 빌드할 필요 없음
```

- client는 런타임에 따라 재생 확장자를 정합니다: macOS WebKit(Safari/WKWebView)은 자동으로 `.mov`, 나머지는 `.webm`
- Safari/HEVC 버전(macOS)이 필요하면: mov 리소스는 GitHub Release `assets-mov`에 공식 배포되어 있으니 내려받아 `main-animation/mov/`에 풀면 됩니다
