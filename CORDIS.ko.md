# dsh-pet 외부 Cordis 서비스

> [README](README.ko.md)로 돌아가기 · [中文](CORDIS.md)

같은 이름의 서비스 `petApi7340`이 양쪽에 하나씩 있으며, 서로 다른 컨테이너(호스트 프로세스 / DSH web 페이지)에 속해 서로 보이지 않습니다.

이 문서는 **전체 계약**(파라미터, 반환 필드, 경계와 예제)입니다. 멤버별 한 줄 미리보기만 필요하다면 [`CORDIS-API.ko.md`](CORDIS-API.ko.md)를 참고하세요.

```js
ctx.get('petApi7340')
```

해당 묶음을 얻지 못하면 = 반대쪽에 있거나, dsh-pet이 비활성 / 버전이 너무 오래된 것입니다.

> 아래 예제 출력에 보이는 중국어 문자열(`'DeepSeek 官方'`, `'内置记忆'` 등)은 호스트가 실제로 돌려주는 값이므로 그대로 두었습니다.

## 클라이언트 쪽(DSH web 페이지 안, 그 페이지 안에서만 유효)

진입점은 `{ getState, menuEvents, pose, progress }`를 반환합니다.

### pose

**파라미터**

| 이름 | 타입 | 설명 |
| --- | --- | --- |
| `petId` | string | 펫 id |

**반환**: `{ x, y, facing } \| null`

| 필드 | 타입 | 설명 |
| --- | --- | --- |
| `x` | number | 중심점 가로 좌표, 뷰포트 기준 0–1로 정규화 |
| `y` | number | 중심점 세로 좌표, 뷰포트 기준 0–1로 정규화 |
| `facing` | `left` \| `right` | 방향 |

`null`: 이 페이지에 그 펫이 없음.

```js
ctx.get('petApi7340').pose('main');
// { x: 0.8467, y: 0.2438, facing: 'left' }
```

### progress

**파라미터**

| 이름 | 타입 | 설명 |
| --- | --- | --- |
| `petId` | string | 펫 id |

**반환**: `{ playbackId, anim, currentTime, duration, paused, buffering } \| null`

| 필드 | 타입 | 설명 |
| --- | --- | --- |
| `playbackId` | `string \| null` | 이번 재생 번호. 스스로 재생하는 애니메이션(랜덤 이동 / 클릭 / 혼잣말…)은 `null` |
| `anim` | string | 현재 애니메이션: 풀 안의 동작이면 이름(`walk`), `url`로 재생했으면 그 주소 |
| `currentTime` | number | 현재 재생 위치, 초 |
| `duration` | number | 영상 전체 길이, 초. 메타데이터가 준비되지 않았으면 `0` |
| `paused` | boolean | 일시 정지 여부. 재생이 끝나도 `true` |
| `buffering` | boolean | 버퍼링 중인지(`readyState < 3`이거나 seek 중) |

`null`: 이 페이지에 그 펫이 없음.

```js
ctx.get('petApi7340').progress('main');
// { playbackId: 'pb_1755...', anim: 'walk', currentTime: 3.42, duration: 10.09, paused: false, buffering: false }
```

### getState

**파라미터**: 없음.

**반환**: `PollState | null` —— 이 페이지가 가장 최근에 받은 폴링 상태로, `GET /state`의 응답 본문과 같은 형태입니다. `/state`의 첫 응답이 아직 오지 않았으면 `null`입니다.

| 필드 | 타입 | 설명 |
| --- | --- | --- |
| `counter` | number | 상태 전체의 버전 번호. 어느 리프든 기록되면 증가 |
| `sections` | `Record<SectionName, StateLeaf>` | 전역 구간: `balance` / `workStatus` / `notify` / `config` / `menu` |
| `pets` | `Record<petId, Record<PetLeafName, StateLeaf>>` | 펫마다의 리프: `say` / `anim` / `position` / `throw` / `lock` |

각 리프는 `{ counter, data }`입니다: `counter`가 바뀌었다면 그 항목이 바뀐 것이고, `data`는 현재 값입니다(`null` = 아직 기록된 적 없음).

사용 요점:

- 반환되는 것은 **스냅숏 참조**이며 읽기 전용입니다. 이를 고치면 펫 페이지 자체의 렌더링에 영향을 줍니다.
- 매번 통째로 교체되므로, 손에 든 이전 객체가 이후 기록으로 바뀌지는 않습니다.
- 첫 응답 전에는 `null`이며, 페이지 단위 데이터라 다른 탭에서는 읽을 수 없습니다.
- 요청 없음: 메모리를 읽는 것이므로 렌더링이나 `requestAnimationFrame` 안에서 필요할 때 읽어도 됩니다.

```js
const s = ctx.get('petApi7340').getState();
if (s) {
  console.log('버전', s.counter, '이 펫이 최근에 한 말:', s.pets.main?.say?.data);
}
```

### menuEvents

**파라미터**

| 이름 | 타입 | 설명 |
| --- | --- | --- |
| `owner` | string | 메뉴 항목을 등록할 때 쓴 owner |

**반환**: `GET /menu/events`의 응답 본문과 같은 형태.

| 형태 | 내용 |
| --- | --- |
| 성공 | `{ ok: true, events: Record<label, petId \| null> }` |
| 알 수 없는 owner | `{ ok: false, reason: 'unknown-owner' }` |

`events`는 이 페이지에서 보이는 모든 메뉴 항목을 담습니다: 값이 `petId`이면 그 항목이 눌렸다는 뜻(어느 펫 위에서 눌렸는지), `null`이면 눌리지 않았다는 뜻입니다.

**읽으면 소비됨**: 읽고 나면 모든 표시가 `null`로 돌아가고, 다음에 읽을 때는 그 이후의 새 클릭이 나옵니다. 같은 항목을 연속으로 누르면 마지막 한 번만 남습니다. 이 owner가 이 페이지에 보이는 항목이 없으면(등록하지 않음, 이미 제거됨, 또는 `desktop`에만 등록) `unknown-owner`를 돌려줍니다.

```js
const res = ctx.get('petApi7340').menuEvents('my-plugin');
if (res.ok) {
  for (const [label, petId] of Object.entries(res.events)) {
    if (petId !== null) console.log(label, '이(가) 눌렸습니다. 눌린 펫:', petId);
  }
}
```

## 호스트 쪽(호스트 플러그인 프로세스 안)

진입점은 `{ balance, voice }`를 반환합니다.

### balance.register

서드파티 플러그인이 자신의 잔액 조회를 등록합니다. 호스트는 더 이상 제공자마다 코드를 고치지 않습니다.

**파라미터**

| 이름 | 타입 | 설명 |
| --- | --- | --- |
| `id` | string | 제공자 id. 소문자 kebab-case이며, DSH가 보고하는 provider와 같아야 함 |
| `name` | string | 표시 이름. 설정 페이지 드롭다운의 문구 |
| `credential` | `{ mode: 'ref', ref }` \| `{ mode: 'none' }` | 선택. `ref`를 선언하면 호스트가 이 이름으로 API Key 하나를 찾아 `fetch`에 넘깁니다. `none`을 선언하면 호스트가 `fetch`에 `resolveAccount()`를 넘기고, 그것이 DSH 계정 서비스에 묻습니다. 선언하지 않으면 `fetch`는 `provider`만 받습니다 |
| `timeoutMs` | number | 선택. 1회 조회 시간 제한(ms), 기본 20000 |
| `fetch` | function | 데이터 가져오기. 입력 `{ provider, key, resolveAccount? }`이며, 뒤의 두 개는 위에서 선언한 `credential`에 따라 달라짐 |

**반환**: `() => void`, 등록 해제 함수. `ctx.effect`와 함께 쓰면 플러그인이 내려갈 때 자동으로 등록 해제됩니다.

**예외**: `TypeError` —— `id`가 올바르지 않거나 이미 등록됨, `name`이 비어 있음, `fetch`가 함수가 아님, `credential` 형태가 올바르지 않음, `timeoutMs`가 양수가 아님. 내장 제공자 넷은 플러그인 시작 시 먼저 등록되므로 그 id들은 이미 사용 중입니다.

**`fetch` 반환**: `ok`는 항상 `true`이며, 실패하면 무조건 `throw`합니다(호스트가 일괄 `fetch-error`로 처리).

| shape | data |
| --- | --- |
| `windows` | `{ monthly, rolling?, weekly?, *CapUsd?, *ResetsAt?, rollingLabel? }` |
| `money` | `{ wallets: [{ currency, total, granted, toppedUp, fullBalance? }], tier? }` |
| `points` | `{ unit, total, full? }` |
| `custom` | 노드 트리: `{ views: CustomNode[], percent? }` 또는 `{ rows: CustomNode, detailRows?: CustomNode, percent? }`, 아래 참고 |

```js
export const inject = ['petApi7340'];

export function apply(ctx) {
  ctx.effect(() =>
    ctx.get('petApi7340').balance.register({
      id: 'my-gateway',
      name: '내 게이트웨이',
      async fetch({ provider }) {
        const res = await fetch('http://127.0.0.1:8080/v1/credits', { signal: AbortSignal.timeout(20_000) });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const j = await res.json();
        return { ok: true, provider, shape: 'points', data: { unit: '포인트', total: String(j.remaining), full: String(j.limit) } };
      },
    }),
  );
}
```

호스트는 `timeoutMs`(기본 20초)에 따라 조회마다 시간 제한을 한 겹 씌웁니다. 시간이 다 되면 호스트의 대기만 끝날 뿐 요청을 **취소하지는 않습니다**. 직접 재시도할지, 요청 시간 제한을 얼마로 할지는 여전히 여러분이 정합니다(내장 넷의 예산은 각자의 재시도 전략에서 나옴).

#### `custom` 형태: 말풍선 직접 그리기

`data`에 노드 트리를 주면 호스트와 양쪽 클라이언트가 같은 렌더러를 씁니다 — 말풍선 모양은 전적으로 여러분이 정하며, 제공자마다 플러그인 코드를 고칠 필요가 없습니다.

두 가지 작성법(`views` 우선; 둘 다 주면 `rows`는 무시):

| 작성법 | 형태 | 페이지 수 |
| --- | --- | --- |
| 여러 페이지 | `{ views: CustomNode[], percent? }` | 최대 4페이지. 클릭하면 페이지가 순환하며 마지막 페이지 다음은 첫 페이지 |
| 이전 두 페이지 방식 | `{ rows: CustomNode, detailRows?: CustomNode, percent? }` | 1–2페이지로 합성. 한 페이지뿐이면 말풍선을 클릭할 수 없음 |

`percent`는 사용 비율로, 잔액 단계 애니메이션을 구동합니다: 범위를 넘으면 0–100으로 맞추고, 없거나 유한한 수가 아니면 애니메이션을 재생하지 않습니다.

노드 필드:

| 필드 | 타입 | 설명 |
| --- | --- | --- |
| `tag` | `div` \| `span` \| `i` \| `b` \| `strong` \| `em` \| `img` | 화이트리스트 밖의 태그가 있으면 그 페이지 전체가 무효 |
| `text` | string | 텍스트 조각. 자식 노드보다 먼저 렌더링 |
| `src` | string | `img`에서만 유효하며 `http` / `https`만 받음 |
| `style` | `Record<string, string>` | 인라인 스타일. 키는 camelCase이며, 파싱 단계에서 화이트리스트로 걸러짐 |
| `children` | `CustomNode[]` | 자식 노드 |

한도(넘으면 그 페이지 전체가 무효): 깊이 6, 트리 전체 200노드, 노드 하나당 자식 24개, 페이지 4개. 텍스트 한 조각이 120자를 넘으면 **잘라 냅니다**. 스타일 값 하나가 64자를 넘으면 그 속성만 버립니다. `src`가 512자를 넘으면 무효입니다.

실패 기준: `fetch`가 예외를 던지면 → 말풍선에 `fetch-error` 표시. `shape: 'custom'`인데 한 페이지라도 올바르지 않으면 → 그 회차 전체를 건너뛰므로, 「앞 몇 페이지는 정상인데 뒤로 넘기면 깨지는」 반쪽 상태가 생기지 않습니다.

```js
ctx.effect(() =>
  ctx.get('petApi7340').balance.register({
    id: 'my-gateway',
    name: '내 게이트웨이',
    async fetch({ provider }) {
      return {
        ok: true,
        provider,
        shape: 'custom',
        data: {
          percent: 42,
          views: [
            {
              tag: 'div',
              style: { display: 'flex', gap: '6px' },
              children: [
                { tag: 'span', text: '포인트' },
                { tag: 'b', text: '420 / 1000' },
              ],
            },
            { tag: 'div', children: [{ tag: 'span', text: '5분 후 다음 새로 고침' }] },
          ],
        },
      };
    },
  }),
);
```

4페이지와 3페이지의 전체 예제는 [`tools/cordis-probe`](tools/cordis-probe/README.md)의 `lib/mock-balance.js`(`mock-custom-kinds` / `mock-custom-fancy`)를 참고하세요.

### balance.list

**파라미터**: 없음.

**반환**: `{ providers: [{ id, name }] }`. `GET /balance/providers`와 같은 데이터입니다.

내장 넷은 플러그인 시작 시 먼저 등록되므로 앞에 오고, 서드파티는 등록 순서대로 뒤에 붙습니다. 목록은 내장과 서드파티를 **구분하지 않습니다** — 「지금 누가 잔액을 조회할 수 있는가」에만 답하며, `id` 외에는 사람이 볼 `name` 하나만 담습니다.

```js
ctx.get('petApi7340').balance.list();
// { providers: [
//   { id: 'opencode-go', name: 'opencode Go' },
//   { id: 'commandcode', name: 'commandcode' },
//   { id: 'deepseek-official', name: 'DeepSeek 官方' },
//   { id: 'deepseek-account', name: 'DSH 账号' },
//   { id: 'my-gateway', name: '내 게이트웨이' },
// ] }
```

### voice.register

서드파티 플러그인이 자신의 음성 합성 구현을 등록합니다. 여러 개를 등록할 수 있으며, 각각 `GET /voice/voices` 목록에 나타납니다. 사용자가 고른 음색이 어느 구현을 쓸지 결정합니다.

**파라미터**

| 이름 | 타입 | 설명 |
| --- | --- | --- |
| `id` | string | 고유 식별자, kebab-case. 캐시 키에 쓰이며, 중복 등록하면 예외를 던지고 덮어쓰지 않음 |
| `name` | string | 표시 이름. 설정 페이지에서 그룹 제목으로 쓰임 |
| `voices` | array | 이 구현이 지원하는 음색, 최소 하나: `{ id, name, tag? }`. `id`는 구현 안에서만 고유하면 됨 |
| `format` | string? | 출력 형식 `mp3` / `wav`, 기본 `mp3`. 캐시 확장자와 응답 `Content-Type`을 결정 |
| `timeoutMs` | number? | 1회 합성 시간 제한(ms), 기본 15000 |
| `synthesize` | function | 입력 `{ text, voice, rate, signal }`, 오디오 바이트(`Uint8Array`) 반환 |

`synthesize`가 받는 `voice`는 **provider 접두사를 뗀** 음색 id이며, 반드시 이 구현의 `voices` 안에 있습니다. `rate`는 숫자 백분율입니다(`0`은 원래 속도, `-10`은 10% 느리게, 범위 -50..100).

**반환**: `() => void`, 등록 해제 함수. `ctx.effect`와 함께 쓰면 플러그인이 내려갈 때 자동으로 등록 해제됩니다.

**예외**: 정의가 객체가 아님, `id`가 kebab-case가 아님, `name`이 비어 있음, `voices`가 비어 있거나 안에 중복 id가 있음, `format`이 mp3/wav가 아님, `timeoutMs`가 양수가 아님, `synthesize`가 함수가 아님, `id`가 이미 등록됨.

**동작**

- **여러 구현 공존**: `id`마다 하나씩이며 서로 덮어쓰지 않습니다. 등록 해제는 「여전히 자기 것」인 경우에만 지우므로, 늦게 온 해제가 나중에 등록한 쪽을 밀어내지 않습니다.
- 설정에는 `providerId/음색` 한정 id가 저장됩니다. 찾지 못하면 `bad-request`로 거부하며 다른 음색으로 바꾸지 않습니다.
- 캐시 키는 「한정 음색 + 속도 + 텍스트」이므로, 구현이나 음색을 바꾸면 이전 오디오가 적중하지 않습니다.
- 실패하면 반드시 `throw`해야 합니다: 호스트가 `generate-error`로 통일하고 로그를 남깁니다. 빈 바이트를 반환해도 실패로 처리합니다.
- `timeoutMs`를 넘으면 실패로 처리하고 `signal`을 abort합니다.

```js
export const inject = ['petApi7340'];

export function apply(ctx) {
  ctx.effect(() =>
    ctx.get('petApi7340').voice.register({
      id: 'my-tts',
      name: '내 음성',
      voices: [
        { id: 'female', name: '여성 목소리', tag: '부드러움' },
        { id: 'male', name: '남성 목소리' },
      ],
      timeoutMs: 20_000,
      async synthesize({ text, voice, rate, signal }) {
        const res = await fetch('http://127.0.0.1:9000/speak', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ text, voice, rate }),
          signal,
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return new Uint8Array(await res.arrayBuffer());
      },
    }),
  );
}
```

### voice.list

**파라미터**: 없음.

**반환**: `{ providers: [{ id, name, voices }] }`. `GET /voice/voices`와 같은 데이터이며, `voices[].id`는 한정 형태(`providerId/음색`)입니다.

```js
ctx.get('petApi7340').voice.list();
// { providers: [{ id: 'edge', name: 'Edge', voices: [{ id: 'edge/zh-CN-XiaoyiNeural', name: '晓伊', tag: '女 · 活泼' }] }] }
```

### speech.register

서드파티 플러그인이 자신의 음성 인식 구현을 등록합니다. 여러 개를 등록할 수 있으며, 각각 `GET /voice/hear-providers`에 나타납니다. 사용자가 고른 것을 씁니다. 내장 `dsh`도 평범한 구현 하나일 뿐 특권이 없습니다.

**파라미터**

| 이름 | 타입 | 설명 |
| --- | --- | --- |
| `id` | string | 고유 식별자, kebab-case. 중복 등록하면 예외를 던지고 덮어쓰지 않음 |
| `name` | string | 표시 이름. 설정 페이지 드롭다운의 문구 |
| `timeoutMs` | number? | 1회 인식 시간 제한(ms), 기본 30000 |
| `transcribe` | function | 입력 `{ audio, signal }`, 인식한 텍스트 반환 |

**반환**: `() => void`, 등록 해제 함수. `ctx.effect`와 함께 쓰면 플러그인이 내려갈 때 자동으로 등록 해제됩니다.

**예외**: 정의가 객체가 아님, `id`가 kebab-case가 아님, `name`이 비어 있음, `transcribe`가 함수가 아님, `timeoutMs`가 양수가 아님, `id`가 이미 등록됨.

**동작**

- **여러 구현 공존**: `id`마다 하나씩이며 서로 덮어쓰지 않습니다. 등록 해제는 「여전히 자기 것」인 경우에만 지우므로, 늦게 온 해제가 나중에 등록한 쪽을 밀어내지 않습니다.
- 설정에는 provider id(예: `dsh`)가 저장됩니다. 찾지 못하면 `bad-request`로 거부하며 다른 구현으로 대체하지 않습니다.
- `audio`는 **원시 WAV 바이트**(16kHz / 모노 / PCM16)입니다. 호스트는 명백히 잘못된 입력과 7 MiB 상한만 막고, 형식은 구현이 직접 검증합니다.
- **빈 문자열 반환은 이 구간에 아무도 말하지 않았다는 뜻**이며, 실패가 아니라 성공입니다 — 합성의 「빈 바이트 = 실패」와 반대입니다.
- 실패하면 반드시 `throw`해야 합니다: 호스트가 `generate-error`로 통일하고, 원래 message를 호출자에게 돌려줍니다. `unsupported`는 호스트 자체의 기능 부족(예: 내장 `dsh`에 인식 플러그인이 없음)으로만 생기며, 서드파티 구현이 직접 반환할 수는 없습니다.
- `timeoutMs`를 넘으면 실패로 처리하고 `signal`을 abort합니다.
- 언어는 구현이 직접 감지하며, 요청에는 언어 파라미터가 없습니다.
- **호스트는 줄 세우지도 캐시하지도 않습니다**: 동시 실행은 구현이 정하며, 같은 오디오라도 매번 구현을 다시 거칩니다.

```js
export const inject = ['petApi7340'];

export function apply(ctx) {
  ctx.effect(() =>
    ctx.get('petApi7340').speech.register({
      id: 'my-asr',
      name: '내 음성 인식',
      async transcribe({ audio, signal }) {
        const res = await fetch('http://127.0.0.1:9001/asr', {
          method: 'POST',
          headers: { 'content-type': 'application/octet-stream' },
          body: audio,
          signal,
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return (await res.json()).text;
      },
    }),
  );
}
```

### speech.list

**파라미터**: 없음.

**반환**: `{ providers: [{ id, name }] }`. `GET /voice/hear-providers`와 같은 데이터입니다.

```js
ctx.get('petApi7340').speech.list();
// { providers: [{ id: 'dsh', name: 'DSH 语音插件' }] }
```

### memory.register

서드파티 플러그인이 자신의 대화 구현을 등록합니다: 회상(recall), 생성(generate), 수신(capture) 세 단계가 각각 선택 사항입니다. 여러 개를 등록할 수 있으며, 설정에 쓴 `id`의 구현을 씁니다. 내장 `native`도 평범한 구현 하나일 뿐 특권이 없습니다.

**파라미터**

| 이름 | 타입 | 설명 |
| --- | --- | --- |
| `id` | string | 고유 식별자, kebab-case. 중복 등록하면 예외를 던지고 덮어쓰지 않음. `native`는 쓸 수 없음 |
| `name` | string | 표시 이름. 설정 페이지 드롭다운의 문구 |
| `timeoutMs` | number? | 1회 회상 시간 제한(ms), 기본 15000 |
| `recall` | function? | 입력 `{ petId, userText, prepared, raw }`와 `signal`. 요청 본문 전체를 반환하거나, `undefined`를 반환해 개입하지 않음 |
| `capture` | function? | 입력 `{ petId, userText, replyText, action?, image?, ts }`. 반환값은 무시됨 |
| `generate` | function? | 입력 `{ ctx, system, history, userText, pool, actions, preferred, image }`와 `signal`. `{ ok: true, text, image?, action? }` 또는 `{ ok: false, reason, message? }` 반환 |

`recall` / `capture` / `generate` 중 최소 하나는 있어야 합니다.

**반환**: `() => void`, 등록 해제 함수. `ctx.effect`와 함께 쓰면 플러그인이 내려갈 때 자동으로 등록 해제됩니다.

**예외**: 정의가 객체가 아님, `id`가 kebab-case가 아님, `id`가 `native`를 차지함, `name`이 비어 있음, 세 메서드가 모두 없음, `timeoutMs`가 양수가 아님, `id`가 이미 등록됨.

**동작**

- **여러 구현 공존**: `id`마다 하나씩이며 서로 덮어쓰지 않습니다. 등록 해제는 「여전히 자기 것」인 경우에만 지우므로, 늦게 온 해제가 나중에 등록한 쪽을 밀어내지 않습니다.
- 설정 항목은 `memoryProvider`이며 provider id를 저장합니다. 찾지 못하면 `native`로 대체하고 로그를 남깁니다 — 설정을 잘못 써도 대화가 끊기지 않습니다(생성도 함께 내장으로 돌아감).
- `recall`은 **요청 본문 전체** `{ system, history, userText }`를 반환하며, 코어는 이를 그대로 써서 생성하고 다시 조립하지 않습니다. `undefined`를 반환하면 이번 회차에는 개입하지 않으므로 코어가 조립한 것을 씁니다.
- 반환값은 형태 검증을 거칩니다: 세 필드 중 하나라도 빠지면 통째로 버리고 로그를 남기며 개입하지 않은 것으로 처리합니다.
- `prepared`는 코어가 조립한 것(페르소나 + 시간·환경 + 최근 N 라운드)이고, `raw`는 원시 사실(페르소나 본문, 현재 시각, 도시 날씨, 명절, 이미지 풀, 동작 이름, 펫 정보)입니다. 직접 조립하고 싶다면 뒤의 것을 쓰세요.
- `timeoutMs`를 넘으면 개입하지 않은 것으로 처리하고 `signal`을 abort합니다. 구현이 `signal`을 무시해도 답변이 늦어지지 않습니다.
- `capture`는 로컬 기억이 디스크에 기록된 뒤 호출되며, 코어는 기다리지 않고 예외는 로그만 남깁니다.
- `generate`를 주면 그것이 답변을 생성하고, 주지 않으면 내장 생성을 씁니다. `pool` / `actions` / `image`는 그대로 넘기며, 반환된 `image` / `action`은 그대로 저장하고 재생합니다.
- `generate`가 예외를 던지거나, 시간이 초과되거나, 반환값 형태가 올바르지 않으면 모두 생성 실패로 처리하며 **내장으로 대체하지 않습니다** — 고른 구현만 씁니다.
- **기록은 항상 코어가 합니다**: 어느 구현을 고르든 `memory.json`의 읽기·쓰기에는 영향이 없으므로, 서드파티로 바꿔도 대화 기록이 사라지지 않습니다.

```js
export const inject = ['petApi7340'];

export function apply(ctx) {
  ctx.effect(() =>
    ctx.get('petApi7340').memory.register({
      id: 'my-memory',
      name: '내 기억',
      timeoutMs: 8000,
      async recall({ userText, prepared }, signal) {
        const res = await fetch('http://127.0.0.1:9002/search?q=' + encodeURIComponent(userText), { signal });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const hits = await res.json();
        if (hits.length === 0) return undefined;
        return { ...prepared, userText: '[기억] ' + hits.join('; ') + '\n\n' + prepared.userText };
      },
      async capture({ userText, replyText }) {
        await fetch('http://127.0.0.1:9002/remember', {
          method: 'POST',
          body: JSON.stringify({ userText, replyText }),
        });
      },
    }),
  );
}
```

### memory.list

**파라미터**: 없음.

**반환**: `{ providers: [{ id, name }] }`. 내장 `native`가 항상 맨 앞이고, 서드파티는 등록 순서대로 뒤에 붙습니다.

```js
ctx.get('petApi7340').memory.list();
// { providers: [{ id: 'native', name: '内置记忆' }, { id: 'my-memory', name: '내 기억' }] }
```

### memory.resolve

id로 **등록된 구현 인스턴스**를 꺼내, 자신의 구현에서 다른 구현의 기능을 재사용합니다 — 전형적인 경우는 대화 전에 내장 `powercontext`로 먼저 한 번 회상한 뒤 자신의 내용을 덧붙이는 것입니다.

**파라미터**

| 이름 | 타입 | 설명 |
| --- | --- | --- |
| `id` | string | 가져올 구현 id. 빈 문자열은 `native`와 같음 |

**반환**: `ChatMemoryProvider`, 즉 등록할 때 넘긴 **같은 인스턴스**(복사본이 아님)입니다. `recall` / `generate` / `capture`를 바로 호출할 수 있으며, 세 메서드 모두 선택 사항입니다.

**동작**

- 등록되지 않은 id는 `native`로 대체되며 **`undefined`를 반환하지 않습니다** — 쓴 뒤 반드시 `provider.id`를 비교해야 제대로 가져왔는지 확인할 수 있습니다. 그렇지 않으면 `native`의 「그대로 돌려줌」을 강화가 적용된 것으로 착각하게 됩니다.
- 가져온 것은 살아 있는 인스턴스입니다: 호출하면 그 구현을 직접 한 번 거치는 것과 같으며, 시간 제한·HTTP·오류는 그 구현이 직접 처리합니다.
- 시간 제한 두 개가 겹칩니다: 여러분이 받는 `signal`은 여러분의 `timeoutMs`(기본 15000)에 묶여 있고, powercontext 자체의 회상 시간 제한은 6000이므로 기본 설정에서는 감쌀 수 있습니다. 자신의 값을 6000 아래로 낮추면 그쪽을 먼저 끊게 됩니다.

```js
export const inject = ['petApi7340'];

export function apply(ctx) {
  const api = ctx.get('petApi7340');
  ctx.effect(() =>
    api.memory.register({
      id: 'my-chat',
      name: '내 대화',
      async recall(req, signal) {
        const builtin = api.memory.resolve('powercontext');
        // 등록되지 않았으면 native를 받음: id를 비교하지 않으면 강화가 적용된 줄 알게 됨
        if (builtin.id !== 'powercontext') return undefined;
        const base = await builtin.recall?.(req, signal);
        const body = base ?? req.prepared;
        return { ...body, userText: '[내 보충]\n' + body.userText };
      },
    }),
  );
}
```
