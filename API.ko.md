# dsh-pet 외부 HTTP 인터페이스 목록

> [README](README.ko.md)로 돌아가기 · [中文](API.md)

dsh-pet의 호스트 쪽은 DSH 자체 웹 서비스에 **접두사 라우트 하나** `/dsh-pet-7340`을 등록하며, 브라우저, 데스크톱, 설정 페이지, 서드파티 플러그인이 모두 같은 구현에 접근합니다. 이 문서는 **기능 미리보기**(인터페이스 이름 + 한 줄 설명)만 다룹니다. 전체 계약 — 파라미터, 응답 본문, 필드 의미, 오류 코드와 예제 — 은 루트 폴더의 [`openapi.yaml`](openapi.yaml)을 참고하세요.

- **기본 주소**: `http://127.0.0.1:<port>/dsh-pet-7340`. `<port>`는 DSH 웹 서비스가 실제로 수신하는 포트입니다
- **127.0.0.1에서만 수신하며 인증이 없습니다**: 이 PC의 해당 포트에 접근할 수 있는 프로세스라면 누구나 호출할 수 있으므로, 공용 네트워크로 포워딩하지 마세요

---

## 1. 상태 읽기

| 인터페이스 | 기능 |
| --- | --- |
| `GET /dsh-pet-7340/state` | **폴링용 유일한 데이터 출처**: 모든 상태 값이 여기에 있으며 롱 폴링을 지원 |
| `GET /dsh-pet-7340/config` | 병합된 최종 설정 읽기(내장 기본값 + 사용자 계층) |
| `GET /dsh-pet-7340/config/defaults` | **내장 기본** 설정 읽기(사용자 계층 병합 안 함) |
| `GET /dsh-pet-7340/config/meta` | 설정, 로그, 각종 데이터의 저장 위치 |
| `GET /dsh-pet-7340/models` | 사용 가능한 제공자와 모델 목록(DSH 모델 선택기와 같은 출처) |
| `GET /dsh-pet-7340/chat?pet=` | 특정 펫의 최근 대화 기억 창 읽기 |
| `GET /dsh-pet-7340/pose?pet=` | **데스크톱** 펫의 실시간 상태(위치 + 방향) 읽기 |

## 2. 점유 잠금

| 인터페이스 | 기능 |
| --- | --- |
| `POST /dsh-pet-7340/lock?pet=` | **점유 잠금**: 연동 연출 동안 이 펫을 독점 |
| `POST /dsh-pet-7340/lock/release?pet=` | **점유 해제**(사용자가 넘겨받을 때 렌더러가 호출) |

**잠금이 걸린 동안 펫은 완전히 멈춥니다**: 스스로 움직이지도, 말풍선을 띄우지도 않으며 잔액, 혼잣말, 작업 상태 모두 양보합니다.

「(잠금 필요)」 표시가 있는 인터페이스는 서드파티가 호출할 때 **반드시 `?lock=<lockId>`를 붙여야 합니다**. 잠금은 서드파티를 위한 것입니다: 이것을 붙여야 그 시간 동안 내가 제어권을 갖고, 다른 플러그인이나 펫 자체의 이벤트에 방해받지 않습니다. 붙이지 않으면 → `lock-required`, 번호가 틀리면 → `lock-lost`(`cause` 첨부: 만료 / 이미 해제됨 / 사용자가 가져감).

두 가지 경계:

- **잠금이 없을 때**: `?lock=`을 붙이지 않으면 모든 것이 평소대로입니다. `?lock=`을 붙였다는 건 아직 잠금을 갖고 있다고 생각한다는 뜻이므로 → `lock-lost`를 돌려주고, `cause`로 잠금이 어떻게 사라졌는지(만료 / 이미 해제됨 / 사용자가 가져감) 알려 줍니다
- **사용자 우선**: 사용자가 펫을 한 번 끌거나 숨기기 / 닫기를 하면 잠금이 즉시 해제됩니다. `/whisper`, `/balance`, `/chat`은 사용자가 직접 누르는 진입점(우클릭 메뉴 / 슬래시 명령)이므로 점유 중에도 평소대로 쓸 수 있습니다.

## 3. 말하게 하기(말풍선)

| 인터페이스 | 기능 |
| --- | --- |
| `POST /dsh-pet-7340/whisper?pet=` | 펫이 혼잣말을 **생성**해 말풍선에 쓰게 함 |
| `POST /dsh-pet-7340/broadcast?pet=` | **서드파티 전달**(잠금 필요): 주어진 텍스트를 말풍선에 씀 |
| `POST /dsh-pet-7340/bubble/clear?pet=` | **말풍선 비우기**(잠금 필요) |
| `POST /dsh-pet-7340/chat?pet=` | 펫에게 한 마디 하고 답변을 생성하며, 대화 기억에도 기록 |
| `DELETE /dsh-pet-7340/chat?pet=` | **대화 기억 삭제** |
| `GET /dsh-pet-7340/chat/memory` | **삭제된 펫**이 남긴 대화 기록 목록 |
| `DELETE /dsh-pet-7340/chat/memory` | 남은 기록 비우기 |
| `GET /dsh-pet-7340/memory/providers` | 기억 구현 목록(설정 항목 `main.memoryProvider`의 값 출처) |
| `GET /dsh-pet-7340/balance/providers` | 잔액 제공자 목록(설정 항목 `main.balanceProvider`의 값 출처) |
| `POST /dsh-pet-7340/balance` | 잔액을 즉시 한 번 새로 고치고 말풍선 표시 |
| `POST /dsh-pet-7340/environment` | **환경 조회**: 도시 + 날씨 |
| `POST /dsh-pet-7340/page-visible` | 렌더러가 페이지 표시 여부를 보고(**내부 채널**) |
| `POST /dsh-pet-7340/locale` | 렌더러가 DSH 화면 언어를 보고(**내부 채널**) |

## 4. 동작하게 하기

| 인터페이스 | 기능 |
| --- | --- |
| `POST /dsh-pet-7340/anim?pet=` | **애니메이션 재생**(잠금 필요) |
| `GET /dsh-pet-7340/playback/{id}` | **재생 영수증**: 그 재생 요청의 실제 상태 조회 |
| `POST /dsh-pet-7340/playback/{id}/report` | 렌더러가 재생 상태를 보고(**내부 채널**) |
| `POST /dsh-pet-7340/pose/report?pet=` | 데스크톱 렌더러가 실시간 상태를 보고(**내부 채널**) |
| `POST /dsh-pet-7340/position?pet=` | **위치 제어**(잠금 필요, 애니메이션은 건드리지 않음) |
| `POST /dsh-pet-7340/throw?pet=` | **기본 던지기**(잠금 필요) |
| `POST /dsh-pet-7340/sleep?pet=` | **재우기**(자는 동안 방해 거부) |
| `POST /dsh-pet-7340/wake?pet=` | **깨우기**(멱등) |
| `POST /dsh-pet-7340/focus-session` | **세션 이동**: 페이지를 지정한 세션으로 전환 |
| `POST /dsh-pet-7340/reveal` | **DSH 창을 앞으로 불러오기**(**내부 채널**) |

## 5. 설정 변경과 다시 불러오기

| 인터페이스 | 기능 |
| --- | --- |
| `PUT /dsh-pet-7340/config` | 사용자 계층 설정 저장(화이트리스트로 재구성, 직접 쓴 세부 조정 필드는 유지) |
| `POST /dsh-pet-7340/config` | 내장 기본값으로 통째로 덮어씀, 즉 「기본값 복원」 |
| `POST /dsh-pet-7340/pet-display` | **펫 한 마리의 표시 위치 변경** |
| `POST /dsh-pet-7340/pet-config` | **종류 단위로 모든 인스턴스를 다시 씀**(화이트리스트로 재구성) |
| `POST /dsh-pet-7340/reload` | 데스크톱 다시 불러오기(최신 설정으로 창 재구성) |

## 6. 서드파티 메뉴 항목

| 인터페이스 | 기능 |
| --- | --- |
| `POST /dsh-pet-7340/menu/item` | **메뉴 항목 등록**(해당 `owner`의 항목을 통째로 덮어씀) |
| `DELETE /dsh-pet-7340/menu/item?owner=` | **메뉴 항목 제거**(멱등) |
| `GET /dsh-pet-7340/menu/events?owner=&wait=` | **실행 조회**(읽으면 비워짐, 롱 폴링 가능) |
| `POST /dsh-pet-7340/menu/click` | 렌더러가 클릭을 보고(**내부 채널**) |

서드파티 메뉴 항목은 모두 우클릭 메뉴의 **「더 보기」** 아래에 모입니다. `label`이 모든 서드파티 항목 중에서 유일하면 바로 펼쳐 놓고(`더 보기 / 새총`), `label`이 겹치면 `owner`마다 「더 보기」 아래에 하위 메뉴를 하나씩 차지해(`더 보기 / owner / label`) 같은 이름의 항목을 구분합니다. 호스트 자체 메뉴 항목은 고정이며 이름 중복 판정에 참여하지 않습니다.

## 7. 리소스

| 인터페이스 | 기능 |
| --- | --- |
| `GET /dsh-pet-7340/thumb/{petId}/{file}` | 애니메이션 리소스(펫 소속별) |
| `GET /dsh-pet-7340/font/{file}` | 글꼴 파일 |
| `GET /dsh-pet-7340/pic/{file}` | 알림 아이콘과 밈 |
| `GET /dsh-pet-7340/attachment?id=` | **이미지 가져오기**: 대화 기억 속 첨부 파일을 이미지로 되돌림 |
| `GET /dsh-pet-7340/logo?root=` | 펫 아바타(없으면 플러그인 logo) |
| `GET /dsh-pet-7340/character?root=` | **캐릭터 참고 이미지**: 리소스 루트에 따라 공식 설정화 한 장 반환 |
| `POST /dsh-pet-7340/pet-avatar?root=` | **아바타 업로드**(내장 `main`은 거부) |

## 8. 작업 상태(외부 기록)

| 인터페이스 | 기능 |
| --- | --- |
| `POST /dsh-pet-7340/work-status` | **외부에서 작업 상태 기록**(마지막에 쓴 쪽이 적용) |
| `DELETE /dsh-pet-7340/work-status` | **외부 슬롯 비우기**, 유휴 상태로 복귀(멱등) |

## 9. 음성

| 인터페이스 | 기능 |
| --- | --- |
| `POST /dsh-pet-7340/voice/speak` | 합성해 오디오 반환(캐시에 있으면 다시 합성하지 않음) |
| `POST /dsh-pet-7340/voice/hear` | 오디오를 인식해 텍스트 반환 |
| `GET /dsh-pet-7340/voice/voices` | 음색 목록(provider별로 묶음) |
| `GET /dsh-pet-7340/voice/hear-providers` | 인식 구현 목록 |

## 10. 할 일

| 인터페이스 | 기능 |
| --- | --- |
| `GET /dsh-pet-7340/todos` | 할 일 목록 읽기(미완료가 앞) |
| `POST /dsh-pet-7340/todos` | 새로 하나 만들기 |
| `PATCH /dsh-pet-7340/todos/{id}` | 하나 수정하기(최소 한 필드 필요) |
| `DELETE /dsh-pet-7340/todos/{id}` | 하나 삭제하기(멱등) |

---

## state 상세

`GET /state`는 모든 상태 값의 유일한 출구이며, 구조는 고정되어 있습니다.

```jsonc
{
  "counter": 1755000000007,   // S 전체의 버전 번호 = 마지막 기록의 번호(최상위, 리프가 아님)
  "sections": {               // 전역 구간: 모든 클라이언트가 하나를 공유
    "balance": {…}, "workStatus": {…}, "notify": {…}, "config": {…}, "menu": {…}, "focusSession": {…}, "env": {…}
  },
  "pets": {                   // 펫마다 하나씩; 키는 펫 id(점을 포함할 수 있으니 나누지 말 것)
    "main": { "say": {…}, "anim": {…}, "position": {…}, "throw": {…}, "lock": {…}, "sleep": {…} }
  }
}
```

각 `{…}`는 리프 `{ counter, data }`입니다: **`counter`가 바뀌었다면 갱신되었다는 뜻**입니다(유일한 판단 기준).

**롱 폴링**: `?since=<지난번 최상위 counter>&timeout=<ms>`(둘 다 필수, 상한 10s). 바뀐 필드가 있으면 **즉시 반환**하고, 없으면 `timeout`까지 기다립니다. 반환 본문은 파라미터가 없을 때와 같습니다.

**프런트엔드는 필요한 곳마다 `counter`를 하나씩 저장합니다**: 처음 가져올 때는 기준값만 기록하고 렌더링하지 않으며, 이후 같으면 렌더링하지 않고 다르면 렌더링하고 갱신합니다 — 이것으로 바뀌었는지, 실행해야 하는지 판단합니다.

## 독립 모드(DSH를 열지 않음)

DSH를 시작하지 않으면 같은 `/dsh-pet-7340` 계약을 로컬 서비스가 제공하며, **서비스 루트에 붙은** 엔드포인트 세 개가 추가됩니다(**`/dsh-pet-7340` 접두사 아래가 아님**).

| 인터페이스 | 기능 |
| --- | --- |
| `GET /`, `GET /health` | 서비스와 플러그인 정보 |
| `POST /shutdown` | 정상 종료 |

`/dsh-pet-7340` 아래 엔드포인트의 형태는 그대로이며, DSH 세션과 계정에 의존하는 인터페이스는 **명확하게 기능을 줄입니다**(구조화된 실패, 성공한 척하지 않음): `POST /whisper`, `POST /chat`은 `reason: 'provider-missing'`을 반환하고, `POST /balance`는 설정 `main.balanceProvider`로 조회하며(비어 있으면 대화 제공자를 따름), 쓸 수 없으면 이유를 설명합니다.

## 관련 문서

- [`CORDIS.ko.md`](CORDIS.ko.md) —— 외부용 Cordis 서비스(클라이언트 쪽, 페이지 안의 `ctx.get()`, 네트워크를 거치지 않음)
- [`openapi.yaml`](openapi.yaml) —— 전체 계약(OpenAPI 3.1, Swagger UI / Postman에 바로 가져오기 가능)
- [`tools/api-tester.html`](tools/api-tester.html) —— 데스크톱 펫 콘솔: 서드파티 소비자 역할을 하는 예제 페이지로, 위 인터페이스를 직관적으로 시험해 볼 수 있습니다(`node tools/api-tester.cjs`로 실행하면 로컬 프록시로 CORS를 해결)
