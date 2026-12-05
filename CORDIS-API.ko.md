# dsh-pet 외부 Cordis 인터페이스 목록

> [README](README.ko.md)로 돌아가기 · [中文](CORDIS-API.md)

dsh-pet은 Cordis 서비스 두 개를 제공합니다: 페이지 안의 `petApi7340`(브라우저 쪽)과 호스트 프로세스 안의 같은 이름 서비스(호스트 쪽)입니다. 이름은 같지만 서로 다른 컨테이너에 속해 서로 보이지 않습니다 — 페이지에서 `ctx.get()`을 하면 클라이언트 쪽 묶음만, 호스트 플러그인에서는 호스트 쪽 묶음만 얻습니다. 이 문서는 **기능 미리보기**(멤버 + 한 줄 설명)만 다룹니다. 전체 계약 — 파라미터, 반환 필드, 경계와 예제 — 은 [`CORDIS.ko.md`](CORDIS.ko.md)를 참고하세요.

- **가져오는 법**: `ctx.get('petApi7340')`. 해당 묶음을 얻지 못하면 = 반대쪽에 있거나, dsh-pet이 비활성 / 버전이 너무 오래됨
- **읽기 전용**: 두 서비스 모두 제어 채널을 제공하지 않습니다. 말하게 하기, 동작하기, 설정 변경은 여전히 HTTP를 씁니다([`API.ko.md`](API.ko.md) 참고)
- **네트워크 없음**: 서비스 호출은 프로세스 내 함수 호출이며, 연결을 차지하지도 포트를 거치지도 않습니다

---

## 1. 클라이언트 쪽(DSH web 페이지 안, 그 페이지 인스턴스 안에서만 유효)

| 멤버 | 기능 |
| --- | --- |
| `pose(petId)` | 펫 한 마리의 현재 위치와 방향 읽기 |
| `progress(petId)` | 펫 한 마리의 현재 재생 진행(애니메이션 이름, 진행도, 일시 정지 여부) 읽기 |
| `getState()` | 이 페이지가 가장 최근에 받은 `/state` 전체 스냅숏 읽기 |
| `menuEvents(owner)` | 이 페이지의 서드파티 메뉴 클릭 결과 가져오기(읽으면 소비됨) |

## 2. 호스트 쪽(호스트 플러그인 프로세스 안)

| 멤버 | 기능 |
| --- | --- |
| `balance.register(def)` | 잔액 제공자 등록 |
| `balance.list()` | 모든 잔액 제공자 나열 |
| `voice.register(def)` | 음성 합성 구현 등록 |
| `voice.list()` | 모든 합성 구현과 음색 나열 |
| `speech.register(def)` | 음성 인식 구현 등록 |
| `speech.list()` | 모든 인식 구현 나열 |
| `memory.register(def)` | 장기 기억 구현 등록 |
| `memory.list()` | 모든 기억 구현 나열 |
| `memory.resolve(id)` | id로 등록된 구현 인스턴스 가져오기(등록되지 않았으면 내장 구현으로 대체) |

---

## 관련 문서

- [`CORDIS.ko.md`](CORDIS.ko.md) —— 전체 계약: 파라미터, 반환 필드, 경계와 예제
- [`API.ko.md`](API.ko.md) / [`openapi.yaml`](openapi.yaml) —— 같은 플러그인의 HTTP 쪽
- [`tools/cordis-probe`](tools/cordis-probe/README.md) —— 같은 페이지 서드파티 플러그인 예제: dsh-pet의 서비스와 멤버를 자동으로 나열하고 바로 호출할 수 있음
