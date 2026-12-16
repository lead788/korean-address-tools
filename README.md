# korean-address-tools — 주소 표준화·검색·품질 진단 (Korean address standardization and quality tools)

[![npm](https://img.shields.io/npm/v/korean-address-tools.svg)](https://www.npmjs.com/package/korean-address-tools) [![license](https://img.shields.io/npm/l/korean-address-tools.svg)](LICENSE)

[![주소 표준화·검색·품질 진단 — 에이픽 API](https://raw.githubusercontent.com/lead788/korean-address-tools/main/assets/hero.png)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-address-tools)

**주소를 표준 형태로 바꾸고 검색·자동완성·동일성 판정·품질 진단까지 하는 Node.js 라이브러리.**

**Standardize, search, autocomplete, compare and quality-check Korean addresses.**

> **지금 무료로 시작하세요 / Start free now** — [에이픽 회원가입](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-address-tools) 한 번이면 무료 포인트로 바로 호출해 볼 수 있고, 더 쓰고 싶을 때만 충전하면 됩니다. / Sign up at [APICK](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-address-tools) and call the API right away with free points; top up only when you need more.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

Zero dependencies · Node.js 18+ · TypeScript types included · ESM and CommonJS

[에이픽 사이트 Site](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-address-tools) · [인증키 발급 Get a key](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-address-tools) · [개발가이드 Guide](https://apick.app/dev_guide/geo_standardize?utm_source=github&utm_medium=lib&utm_campaign=korean-address-tools) · [REST 연동 가이드 REST guide](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-address-tools) · [전체 API All APIs](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-address-tools)

> 이 기능은 [에이픽(APICK)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-address-tools)의 일부입니다. **인증키 하나로 계좌·신분증·사업자·등기·차량·부동산·택배·OCR·AI 생성까지 에이픽의 모든 API를 그대로 쓸 수 있습니다.**
>
> This is one feature of [APICK](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-address-tools). **One API key gives you every APICK API — account and ID checks, business and corporate data, registry, vehicles, real estate, parcel tracking, OCR and AI generation.**

## 개요 / Overview

`korean-address-tools`는 에이픽(APICK) REST API 중 **주소 표준화·검색·품질 진단** 기능을 Node.js 에서 바로 호출하도록 감싼 의존성 없는 클라이언트입니다. 주소를 표준 형태로 바꾸고 검색·자동완성·동일성 판정·품질 진단까지 하는 Node.js 라이브러리.

- 제공 함수 7개: `standardizeAddress()`, `searchAddress()`, `autocompleteAddress()`, `checkAddressQuality()`, `compareAddresses()`, `getAdminCode()`, `cleanupAddressBook()`.
- 대표 함수 `standardizeAddress()` — 주소 표준화·코드 변환 (필수 입력: -).
- 요청과 응답은 JSON 입니다. 인증키는 `APICK_API_KEY` 환경변수 또는 `{ apiKey }` 옵션으로 넘깁니다.
- 요금이 차감되지 않는 `{ test: true }` 체험 호출과, 요금 없는 오류 응답을 제공합니다.

`korean-address-tools` is a zero-dependency Node.js client for the **Korean address standardization and quality tools** feature of the APICK REST API. Standardize, search, autocomplete, compare and quality-check Korean addresses.

- 7 functions: `standardizeAddress()`, `searchAddress()`, `autocompleteAddress()`, `checkAddressQuality()`, `compareAddresses()`, `getAdminCode()`, `cleanupAddressBook()`.
- Main function `standardizeAddress()` — Address standardization and code conversion (required input: -).
- Requests and responses are JSON. Pass the API key with the `APICK_API_KEY` environment variable or the `{ apiKey }` option.
- A free `{ test: true }` mode returns a fixed sample response without charging points; error responses are never charged.

| 함수 Function | 하는 일 | What it does | 요금 Price |
| --- | --- | --- | --- |
| `standardizeAddress()` | 주소 표준화·코드 변환 | Address standardization and code conversion | 30P |
| `searchAddress()` | 주소 검색·정규화 | Address search and normalization | 30P |
| `autocompleteAddress()` | 주소 자동완성 | Address autocomplete suggestions | 15P |
| `checkAddressQuality()` | 주소 품질 진단 | Address quality diagnosis | 30P |
| `compareAddresses()` | 주소 동일성 판정 | Address sameness determination | 15P |
| `getAdminCode()` | 행정구역 코드 조회 | Administrative district code lookup | 30P |
| `cleanupAddressBook()` | 주소록 중복·권역 정비 | Address book duplicate and zone cleanup | 40P |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. / Points are charged per successful call; error responses are free. 자세한 단가는 [개발가이드](https://apick.app/dev_guide/geo_standardize?utm_source=github&utm_medium=lib&utm_campaign=korean-address-tools)에 있습니다. / Full pricing is in the [developer guide](https://apick.app/dev_guide/geo_standardize?utm_source=github&utm_medium=lib&utm_campaign=korean-address-tools).

## 30초 시작 / Quick start

```bash
npm install korean-address-tools
```

```js
const { standardizeAddress } = require('korean-address-tools');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
// Pass the API key via the APICK_API_KEY environment variable or the { apiKey } option.
const result = await standardizeAddress({ address: 'sample-address', pnu: 'sample-pnu' });
console.log(result.data);
```

[![주소 표준화·코드 변환 호출 코드와 응답 샘플](https://raw.githubusercontent.com/lead788/korean-address-tools/main/assets/sample.png)](https://apick.app/dev_guide/geo_standardize?utm_source=github&utm_medium=lib&utm_campaign=korean-address-tools)

## 에이픽 인증키 발급받기 / Get an APICK API key

[![가입부터 첫 호출까지 4단계](https://raw.githubusercontent.com/lead788/korean-address-tools/main/assets/flow.png)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-address-tools)

1. [에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-address-tools)에서 회원가입합니다. 승인·심사·계약은 없고, 가입하면 무료 포인트가 지급됩니다. / Sign up at [APICK](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-address-tools). No approval or contract is needed, and free points are granted on sign-up.
2. 로그인한 뒤 [마이페이지](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-address-tools)의 내 정보에서 API 인증키를 발급받아 복사합니다. / After logging in, copy your API key from [My page](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-address-tools).
3. 환경변수로 등록합니다. 코드에는 키를 직접 적지 않는 것을 권장합니다. / Store it in an environment variable instead of hard-coding it.

```bash
# macOS / Linux
export APICK_API_KEY=YOUR_API_KEY

# Windows PowerShell
$env:APICK_API_KEY = "YOUR_API_KEY"
```

같은 인증키로 이 패키지뿐 아니라 에이픽의 모든 API를 쓸 수 있습니다. / The same key works for every APICK API. [시작하기 가이드 Getting started](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-address-tools)

## 먼저 요금 없이 체험하기 / Try it for free first

[![무료 포인트와 무료 체험 안내](https://raw.githubusercontent.com/lead788/korean-address-tools/main/assets/free-start.png)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-address-tools)

`{ test: true }` 옵션(또는 REST 주소 끝의 `/test`)을 주면 포인트가 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다. / With `{ test: true }` (or `/test` at the end of a REST path) you get a fixed sample response and no points are charged. The values are format examples, not real lookup results.

```js
await standardizeAddress({ address: 'sample-address', pnu: 'sample-pnu' }, { test: true });
```

```bash
node -e "require('korean-address-tools').standardizeAddress({'address':'sample-address','pnu':'sample-pnu'}, { test: true }).then(console.log)"
```

## REST API 로 직접 호출하기 / Call the REST API directly

라이브러리 없이 어떤 언어에서든 HTTP 로 호출할 수 있습니다. 요청 주소는 `https://apick.app`, 인증은 `Authorization: Bearer <인증키>` 헤더입니다. / You can call it from any language over HTTP. Base URL `https://apick.app`, authentication via the `Authorization: Bearer <API key>` header.

**주소 표준화·코드 변환 / Address standardization and code conversion** — 요금 없이 먼저 확인(`/test`) / free check first (`/test`):

```bash
curl -X POST https://apick.app/rest/geo_standardize/test \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"address":"sample-address","pnu":"sample-pnu"}'
```

실제 호출은 같은 요청에서 주소의 `/test` 만 빼면 됩니다. / For a real call, drop `/test` from the URL:

```bash
curl -X POST https://apick.app/rest/geo_standardize \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"address":"sample-address","pnu":"sample-pnu"}'
```

- 성공하면 JSON(또는 PDF 파일)이 오고, 오류는 HTTP 상태와 `error` 정보로 옵니다. 오류 응답은 요금이 차감되지 않습니다. / Success returns JSON (or a PDF file); errors return an HTTP status and `error` details, and are not charged.
- 모든 입력값·응답 예시·오류 코드는 [주소 표준화·코드 변환 개발가이드](https://apick.app/dev_guide/geo_standardize?utm_source=github&utm_medium=lib&utm_campaign=korean-address-tools)에 있습니다. / Every input, response example and error code is in the [developer guide](https://apick.app/dev_guide/geo_standardize?utm_source=github&utm_medium=lib&utm_campaign=korean-address-tools).

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### `standardizeAddress(input, options?)` — 주소 표준화·코드 변환 / Address standardization and code conversion

- **하는 일 / Purpose**: 주소 표준화·코드 변환 / Address standardization and code conversion. REST `POST /rest/geo_standardize`, 30P / 30 P.
- **필수 입력 / Required input**: -.

호출 예 / Example call:

```js
const { standardizeAddress } = require('korean-address-tools');
const result = await standardizeAddress({ address: 'sample-address', pnu: 'sample-pnu' });
console.log(result);
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `address` | string | 선택 / Optional | 지번 또는 도로명 주소. pnu 와 둘 중 하나는 필요합니다. | Lot number or road name address. Either this or pnu is required. |
| `pnu` | string | 선택 / Optional | 필지번호 19자리. 주면 좌표 조회 없이 코드와 지번만 만듭니다. | Parcel number, 19 digits. If provided, the code and lot number are built without a coordinate query. |
| `addrType` | string | 선택 / Optional | 주소 유형 (기본 auto) (auto, parcel, road) | Address type (default auto) (auto, parcel, road) |
| `includeZipcode` | boolean | 선택 / Optional | 우편번호 포함 여부 (기본 true) | Whether to include the postal code (default true) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "matched": true,
    "input": {
      "address": "서울특별시 강남구 역삼동 808",
      "addrType": "parcel"
    },
    "normalized": {
      "full": "서울특별시 강남구 역삼동 808",
      "jibunAddress": "서울특별시 강남구 역삼동 808",
      "roadAddress": "",
      "sido": "서울특별시",
      "sigungu": "강남구",
      "eupmyeondong": "역삼동",
      "ri": "",
      "adminDong": "역삼1동",
      "jibun": "808",
      "detail": ""
    },
    "codes": {
      "pnu": "1168010100108080000",
      "bjdongCode": "1168010100",
      "lawdCd": "11680",
      "adminDongCode": "1168064000",
      "sidoCode": "11",
      "sigunguCode": "11680"
    },
    "point": {
      "x": 127.0250516,
      "y": 37.5043681,
      "crs": "EPSG:4326"
    },
    "zipcode": "06123",
    "confidence": "exact",
    "warnings": []
  },
  "api": {
    "cost": 30,
    "success": true,
    "ms": 140
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.matched` | boolean | 주소를 찾았으면 true입니다. 정상 조회인데 찾지 못하면 false이고 나머지 항목은 빈 값입니다. 실패하면 이 필드 대신 data.error가 옵니다. | true if the address was found. If a normal lookup finds nothing it is false and the remaining fields are empty. On failure, data.error is returned instead of this field. |
| `data.input.address` | string | 공백을 정리한 입력 주소입니다. pnu로 요청했으면 없습니다. | Input address with whitespace cleaned up. Absent if requested by pnu. |
| `data.input.addrType` | string | 적용한 주소 유형(auto·parcel·road)입니다. | Address type applied (auto·parcel·road). |
| `data.input.pnu` | string | pnu로 요청했을 때만 있는 입력 필지번호입니다. | Input parcel number, present only when requested by pnu. |
| `data.normalized.full` | string | 정제된 표준 주소입니다. pnu로 요청했으면 빈 문자열입니다. | Cleaned standard address. Empty string if requested by pnu. |
| `data.normalized.jibunAddress` | string | 지번 형식으로 다시 만든 주소입니다. | Address rebuilt in lot-number format. |
| `data.normalized.roadAddress` | string | 도로명 주소입니다. 지번으로 찾았으면 빈 문자열입니다. | Road name address. Empty string if found by lot number. |
| `data.normalized.sido` | string | 시도 이름입니다. | Province/city name. |
| `data.normalized.sigungu` | string | 시군구 이름입니다. | City/district name. |
| `data.normalized.eupmyeondong` | string | 읍면동 이름입니다. | Town/township/neighborhood (eup·myeon·dong) name. |
| `data.normalized.ri` | string | 리 이름입니다. 없으면 빈 문자열입니다. | Ri (village) name. Empty string if none. |
| `data.normalized.adminDong` | string | 행정동 이름입니다. | Administrative dong name. |
| `data.normalized.jibun` | string | 지번입니다. 예: 808, 12-3 | Lot number. e.g. 808, 12-3 |
| `data.normalized.detail` | string | 건물명 등 상세 표기입니다. 없으면 빈 문자열입니다. | Detailed notation such as a building name. Empty string if none. |
| `data.codes.pnu` | string | 필지번호 19자리입니다. 확인하지 못하면 빈 문자열입니다. | 19-digit parcel ID. Empty string if it could not be confirmed. |
| `data.codes.bjdongCode` | string | 법정동코드 10자리입니다. | 10-digit legal-dong code. |
| `data.codes.lawdCd` | string | 시군구 단위 지역코드 5자리(법정동코드 앞 5자리)입니다. | 5-digit district-level region code (first 5 digits of the legal-dong code). |
| `data.codes.adminDongCode` | string | 행정동코드 10자리입니다. pnu로 요청했으면 빈 문자열입니다. | 10-digit administrative dong code. Empty string if requested by pnu. |
| `data.codes.sidoCode` | string | 시도 코드 2자리입니다. | 2-digit province/city code. |
| `data.codes.sigunguCode` | string | 시군구 코드 5자리입니다. | 5-digit city/district code. |
| `data.codes.jibun` | string | pnu로 요청했을 때만 있는 지번입니다. 예: 808 | Lot number, present only when requested by pnu. e.g. 808 |
| `data.codes.san` | string | pnu로 요청했을 때만 있는 산 구분(필지번호 11번째 자리)입니다. 1은 일반, 2는 산입니다. | Mountain flag (11th digit of the parcel ID), present only when requested by pnu. 1 is regular land, 2 is mountain. |
| `data.point` | object | 좌표입니다. pnu로 요청했으면 null입니다. | Coordinates. null if requested by pnu. |
| `data.point.x` | number | 경도입니다. | Longitude. |

### `searchAddress(input, options?)` — 주소 검색·정규화 / Address search and normalization

- **하는 일 / Purpose**: 주소 검색·정규화 / Address search and normalization. REST `POST /rest/geo_address_search`, 30P / 30 P.
- **필수 입력 / Required input**: `query`.

호출 예 / Example call:

```js
const { searchAddress } = require('korean-address-tools');
const result = await searchAddress({ query: 'sample-query' });
console.log(result);
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `query` | string | 필수 / Required | 검색어 (예: 테헤란로 152) | Search query (e.g., 테헤란로 152) |
| `category` | string | 선택 / Optional | 검색 범위 (기본 auto) (auto, road, parcel) | Search scope (default auto) (auto, road, parcel) |
| `page` | integer | 선택 / Optional | 페이지 번호 (기본 1) | Page number (default 1) |
| `size` | integer | 선택 / Optional | 페이지당 결과 수 (기본 10, 최대 20) | Results per page (default 10, max 20) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "query": "강남대로 396",
    "category": "road",
    "page": {
      "current": 1,
      "size": 5,
      "total": 1
    },
    "count": 1,
    "items": [
      {
        "index": 0,
        "pnu": "1168010100108580000",
        "roadAddress": "서울특별시 강남구 강남대로 396",
        "parcelAddress": "서울특별시 강남구 역삼동 858",
        "jibun": "858",
        "buildingName": "강남역",
        "zipcode": "06232",
        "category": "road",
        "point": {
          "x": 127.0283226,
          "y": 37.4981701,
          "crs": "EPSG:4326"
        },
        "codes": {
          "pnu": "1168010100108580000",
          "bjdongCode": "1168010100",
          "lawdCd": "11680"
        }
      }
    ]
  },
  "api": {
    "cost": 30,
    "success": true,
    "ms": 70
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.query` | string | 공백을 정리한 검색어입니다. | Search term with whitespace cleaned up. |
| `data.category` | string | 적용한 검색 범위입니다. | Search scope applied. |
| `data.page.current` | integer | 현재 페이지입니다. | Current page. |
| `data.page.size` | integer | 페이지당 결과 수입니다. | Number of results per page. |
| `data.page.total` | integer | 전체 결과 수입니다. 알 수 없으면 null입니다. | Total number of results. null if unknown. |
| `data.count` | integer | 이번 응답의 결과 수입니다. | Number of results in this response. |
| `data.items[].index` | integer | 이번 응답 안에서의 순서(0부터)입니다. | Order within this response (zero-based). |
| `data.items[].pnu` | string | 필지번호 19자리입니다. 없으면 빈 문자열입니다. | 19-digit parcel ID. Empty string if none. |
| `data.items[].roadAddress` | string | 도로명 주소입니다. | Road name address. |
| `data.items[].parcelAddress` | string | 지번 주소입니다. | Lot number address. |
| `data.items[].jibun` | string | 지번 주소의 마지막 번지입니다. 예: 858 | Last lot number of the lot-number address. e.g. 858 |
| `data.items[].buildingName` | string | 건물명입니다. 없으면 빈 문자열입니다. | Building name. Empty string if none. |
| `data.items[].zipcode` | string | 우편번호입니다. | Postal code. |
| `data.items[].category` | string | 이 결과의 주소 유형(road·parcel)입니다. | Address type of this result (road·parcel). |
| `api.cost` | integer | 차감된 포인트입니다. 실패한 응답은 0입니다. | Points charged. 0 for failed responses. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |

### `autocompleteAddress(input, options?)` — 주소 자동완성 / Address autocomplete suggestions

- **하는 일 / Purpose**: 주소 자동완성 / Address autocomplete suggestions. REST `POST /rest/geo_address_autocomplete`, 15P / 15 P.
- **필수 입력 / Required input**: `query`.

호출 예 / Example call:

```js
const { autocompleteAddress } = require('korean-address-tools');
const result = await autocompleteAddress({ query: 'sample-query' });
console.log(result);
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `query` | string | 필수 / Required | 입력 중인 주소 (예: 테헤란로) | Address being typed (e.g., 테헤란로) |
| `category` | string | 선택 / Optional | 검색 범위 (기본 auto) (auto, road, parcel) | Search scope (default auto) (auto, road, parcel) |
| `size` | integer | 선택 / Optional | 후보 수 (기본 5, 최대 10) | Number of candidates (default 5, max 10) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "query": "강남대로",
    "count": 1,
    "items": [
      {
        "index": 0,
        "pnu": "1168010100108580000",
        "roadAddress": "서울특별시 강남구 강남대로 396",
        "parcelAddress": "서울특별시 강남구 역삼동 858",
        "buildingName": "강남역",
        "zipcode": "06232",
        "point": {
          "x": 127.0283226,
          "y": 37.4981701,
          "crs": "EPSG:4326"
        },
        "rank": 2
      }
    ],
    "suggestions": [
      "서울특별시 강남구 강남대로 396"
    ]
  },
  "api": {
    "cost": 15,
    "success": true,
    "ms": 55
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.query` | string | 공백을 정리한 입력값입니다. | Input value with whitespace cleaned up. |
| `data.count` | integer | 제안 수입니다. | Number of suggestions. |
| `data.items[].index` | integer | 정렬된 순서(0부터)입니다. suggestions의 순서와 같습니다. | Sorted order (zero-based). Same as the order in suggestions. |
| `data.items[].pnu` | string | 필지번호 19자리입니다. 없으면 빈 문자열입니다. | 19-digit parcel ID. Empty string if none. |
| `data.items[].roadAddress` | string | 도로명 주소 후보입니다. | Road name address candidate. |
| `data.items[].parcelAddress` | string | 지번 주소 후보입니다. | Lot-number address candidate. |
| `data.items[].buildingName` | string | 건물명입니다. 없으면 빈 문자열입니다. | Building name. Empty string if none. |
| `data.items[].zipcode` | string | 우편번호입니다. | Postal code. |
| `data.items[].rank` | integer | 입력과 얼마나 일치하는지 나타내는 값(0~3)입니다. 클수록 잘 맞습니다. | Value (0~3) indicating how well it matches the input. Higher is a better match. |
| `data.suggestions[]` | array | 화면에 그대로 보여줄 주소 문자열 목록입니다. 도로명 주소가 있으면 도로명, 없으면 지번 주소입니다. | List of address strings to display as-is. Uses the road name address if available, otherwise the lot-number address. |
| `api.cost` | integer | 차감된 포인트입니다. 실패한 응답은 0입니다. | Points charged. 0 for failed responses. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |

### `checkAddressQuality(input, options?)` — 주소 품질 진단 / Address quality diagnosis

- **하는 일 / Purpose**: 주소 품질 진단 / Address quality diagnosis. REST `POST /rest/geo_address_quality`, 30P / 30 P.
- **필수 입력 / Required input**: `addresses`.

호출 예 / Example call:

```js
const { checkAddressQuality } = require('korean-address-tools');
const result = await checkAddressQuality({ addresses: 'sample-addresses' });
console.log(result);
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `addresses` | string | 필수 / Required | 진단할 주소 목록 (최대 20건) | List of addresses to diagnose (up to 20) |
| `addrType` | string | 선택 / Optional | 주소 유형 (기본 auto) (auto, parcel, road) | Address type (default auto) (auto, parcel, road) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "summary": {
      "total": 2,
      "valid": 1,
      "invalid": 1,
      "averageScore": 50,
      "partial": false,
      "elapsedMs": 210
    },
    "items": [
      {
        "input": "서울특별시 강남구 역삼동 808",
        "valid": true,
        "score": 100,
        "grade": "A",
        "issues": [],
        "normalized": {
          "full": "서울특별시 강남구 역삼동 808",
          "jibunAddress": "서울특별시 강남구 역삼동 808",
          "roadAddress": "",
          "sido": "서울특별시",
          "sigungu": "강남구",
          "eupmyeondong": "역삼동",
          "ri": "",
          "adminDong": "역삼1동",
          "jibun": "808",
          "detail": ""
        },
        "codes": {
          "pnu": "1168010100108080000",
          "bjdongCode": "1168010100",
          "lawdCd": "11680",
          "adminDongCode": "1168064000",
          "sidoCode": "11",
          "sigunguCode": "11680"
        },
        "point": {
          "x": 127.0250516,
          "y": 37.5043681,
          "crs": "EPSG:4326"
        },
        "suggestions": []
      },
      {
        "input": "서울 강남구 없는동 999",
        "valid": false,
        "score": 0,
        "grade": "F",
        "issues": [
          "주소를 찾지 못했습니다."
        ],
        "suggestions": []
      }
    ]
  },
  "api": {
    "cost": 30,
    "success": true,
    "ms": 220
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.summary.total` | integer | 진단한 주소 수입니다. | Number of addresses diagnosed. |
| `data.summary.valid` | integer | 찾은 주소 수입니다. | Number of addresses found. |
| `data.summary.invalid` | integer | 찾지 못하거나 시간이 초과된 주소 수입니다. | Number of addresses not found or timed out. |
| `data.summary.averageScore` | number | 모든 주소(찾지 못한 주소는 0점)의 평균 점수(소수 1자리)입니다. | Average score (1 decimal place) across all addresses (addresses not found score 0). |
| `data.summary.partial` | boolean | 시간 초과로 일부를 진단하지 못했으면 true입니다. | true if some addresses could not be diagnosed because of a timeout. |
| `data.summary.elapsedMs` | integer | 처리에 걸린 시간(밀리초)입니다. | Processing time (milliseconds). |
| `data.items[].input` | string | 공백을 정리한 입력 주소입니다. 입력 순서와 같습니다. | Input address with whitespace cleaned up. Same order as the input. |
| `data.items[].valid` | boolean | 주소를 찾았으면 true입니다. | true if the address was found. |
| `data.items[].score` | integer | 0~100 점수입니다. | Score from 0 to 100. |
| `data.items[].grade` | string | A·B·C·D·F 등급입니다. | Grade A·B·C·D·F. |
| `data.items[].issues[]` | array | 보완할 점입니다. 감점이 없으면 빈 배열입니다. | Points to improve. Empty array if there are no deductions. |
| `data.items[].normalized` | object | 찾은 주소의 정제 결과입니다. 항목 구성은 주소 표준화 API의 normalized와 같습니다. 찾은 주소에만 있습니다. | Cleaned result of the found address. The item structure is the same as normalized in the address standardization API. Present only for found addresses. |
| `data.items[].codes` | object | 찾은 주소의 코드입니다. 항목 구성은 주소 표준화 API의 codes와 같습니다. 찾은 주소에만 있습니다. | Codes of the found address. The item structure is the same as codes in the address standardization API. Present only for found addresses. |
| `data.items[].point` | object | 찾은 주소의 좌표입니다. 찾은 주소에만 있습니다. | Coordinates of the found address. Present only for found addresses. |
| `data.items[].suggestions[]` | array | 찾지 못한 주소의 대안 후보(최대 3건)입니다. 후보가 없으면 빈 배열입니다. | Alternative candidates (up to 3) for an address that was not found. Empty array if there are no candidates. |
| `api.cost` | integer | 차감된 포인트입니다. 실패한 응답은 0입니다. | Points charged. 0 for failed responses. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |

### `compareAddresses(input, options?)` — 주소 동일성 판정 / Address sameness determination

- **하는 일 / Purpose**: 주소 동일성 판정 / Address sameness determination. REST `POST /rest/geo_compare_address`, 15P / 15 P.
- **필수 입력 / Required input**: `addressA`, `addressB`.

호출 예 / Example call:

```js
const { compareAddresses } = require('korean-address-tools');
const result = await compareAddresses({ addressA: 'sample-addressA', addressB: 'sample-addressB' });
console.log(result);
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `addressA` | string | 필수 / Required | 첫 번째 주소 | First address |
| `addressB` | string | 필수 / Required | 두 번째 주소 | Second address |
| `addrType` | string | 선택 / Optional | 주소 유형 (기본 auto) (auto, parcel, road) | Address type (default auto) (auto, parcel, road) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "verdict": "same_parcel",
    "sameParcel": true,
    "sameBuilding": false,
    "distanceM": 0,
    "similarity": 1,
    "a": {
      "input": "서울특별시 강남구 역삼동 808",
      "normalized": {
        "full": "서울특별시 강남구 역삼동 808",
        "jibunAddress": "서울특별시 강남구 역삼동 808",
        "roadAddress": "",
        "sido": "서울특별시",
        "sigungu": "강남구",
        "eupmyeondong": "역삼동",
        "ri": "",
        "adminDong": "역삼1동",
        "jibun": "808",
        "detail": ""
      },
      "codes": {
        "pnu": "1168010100108080000",
        "bjdongCode": "1168010100",
        "lawdCd": "11680",
        "adminDongCode": "1168064000",
        "sidoCode": "11",
        "sigunguCode": "11680"
      },
      "point": {
        "x": 127.0250516,
        "y": 37.5043681,
        "crs": "EPSG:4326"
      }
    },
    "b": {
      "input": "서울특별시 강남구 테헤란로 152",
      "normalized": {
        "full": "서울특별시 강남구 역삼동 808",
        "jibunAddress": "서울특별시 강남구 역삼동 808",
        "roadAddress": "",
        "sido": "서울특별시",
        "sigungu": "강남구",
        "eupmyeondong": "역삼동",
        "ri": "",
        "adminDong": "역삼1동",
        "jibun": "808",
        "detail": ""
      },
      "codes": {
        "pnu": "1168010100108080000",
        "bjdongCode": "1168010100",
        "lawdCd": "11680",
        "adminDongCode": "1168064000",
        "sidoCode": "11",
        "sigunguCode": "11680"
      },
      "point": {
        "x": 127.0250516,
        "y": 37.5043681,
        "crs": "EPSG:4326"
      }
    },
    "reasons": [
      "필지번호가 같습니다.",
      "두 지점 거리는 0m 입니다."
    ]
  },
  "api": {
    "cost": 15,
    "success": true,
    "ms": 160
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.verdict` | string | 판정 결과입니다. 아래 verdict 값 표를 보세요. | Verdict result. See the verdict value table below. |
| `data.sameParcel` | boolean | 두 주소의 필지번호가 같으면 true입니다. 한쪽이라도 필지번호를 확인하지 못하면 false입니다. | true if the two addresses have the same parcel ID. false if the parcel ID could not be confirmed for either one. |
| `data.sameBuilding` | boolean | 같은 필지이면서 건물명 등 상세 표기가 같으면 true입니다. | true if they are the same parcel and the detailed notation such as the building name is also the same. |
| `data.distanceM` | number | 두 지점의 거리(m, 소수 1자리)입니다. | Distance between the two points (m, 1 decimal place). |
| `data.similarity` | number | 두 주소 표준 표기의 유사도(0~1, 소수 3자리)입니다. | Similarity (0~1, 3 decimal places) of the standard notations of the two addresses. |
| `data.a.input` | string | 첫 주소의 입력값입니다. | Input value of the first address. |
| `data.a.normalized` | object | 첫 주소의 정제 결과입니다. 항목 구성은 주소 표준화 API의 normalized와 같습니다. | Cleaned result of the first address. The item structure is the same as normalized in the address standardization API. |
| `data.a.codes` | object | 첫 주소의 코드입니다. 항목 구성은 주소 표준화 API의 codes와 같습니다. | Codes of the first address. The item structure is the same as codes in the address standardization API. |
| `data.a.point` | object | 첫 주소의 좌표입니다. | Coordinates of the first address. |
| `data.b` | object | 두 번째 주소의 결과입니다. 구성은 data.a와 같습니다. | Result of the second address. Same structure as data.a. |
| `data.reasons[]` | array | 판정 근거 문장입니다. 화면에 그대로 보여 줄 수 있습니다. | Sentence explaining the basis of the verdict. It can be shown on screen as-is. |
| `api.cost` | integer | 차감된 포인트입니다. 실패한 응답은 0입니다. | Points charged. 0 for failed responses. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |

### `getAdminCode(input, options?)` — 행정구역 코드 조회 / Administrative district code lookup

- **하는 일 / Purpose**: 행정구역 코드 조회 / Administrative district code lookup. REST `POST /rest/geo_admin_code`, 30P / 30 P.
- **필수 입력 / Required input**: -.

호출 예 / Example call:

```js
const { getAdminCode } = require('korean-address-tools');
const result = await getAdminCode({ address: 'sample-address', x: 1 });
console.log(result);
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `address` | string | 선택 / Optional | 주소. 좌표와 둘 중 하나는 필요합니다. | Address. Either this or coordinates is required. |
| `x` | number | 선택 / Optional | 경도 | Longitude |
| `y` | number | 선택 / Optional | 위도 | Latitude |
| `point` | string | 선택 / Optional | 좌표 문자열 "경도,위도" | Coordinate string "longitude,latitude" |
| `addrType` | string | 선택 / Optional | 주소 유형 (기본 auto) (auto, parcel, road) | Address type (default auto) (auto, parcel, road) |
| `includeZipcode` | boolean | 선택 / Optional | 우편번호 포함 여부 (기본 true) | Whether to include the postal code (default true) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "point": {
      "x": 127.0250516,
      "y": 37.5043681,
      "crs": "EPSG:4326"
    },
    "zipcode": "06123",
    "hierarchy": {
      "sido": "서울특별시",
      "sigungu": "강남구",
      "eupmyeondong": "역삼동",
      "ri": "",
      "adminDong": "역삼1동"
    },
    "codes": {
      "pnu": "1168010100108080000",
      "bjdongCode": "1168010100",
      "lawdCd": "11680",
      "adminDongCode": "1168064000",
      "sidoCode": "11",
      "sigunguCode": "11680"
    }
  },
  "api": {
    "cost": 30,
    "success": true,
    "ms": 80
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.point` | object | 주소의 좌표 또는 입력한 좌표입니다. | Coordinates of the address, or the coordinates you entered. |
| `data.zipcode` | string | 우편번호입니다. 확인하지 못했거나 includeZipcode=false면 빈 문자열입니다. | Postal code. Empty string if it could not be confirmed or includeZipcode=false. |
| `data.hierarchy.sido` | string | 시도 이름입니다. | Province/city name. |
| `data.hierarchy.sigungu` | string | 시군구 이름입니다. | City/district name. |
| `data.hierarchy.eupmyeondong` | string | 읍면동(법정동) 이름입니다. | Town/township/neighborhood (legal-dong) name. |
| `data.hierarchy.ri` | string | 리 이름입니다. 없으면 빈 문자열입니다. | Ri (village) name. Empty string if none. |
| `data.hierarchy.adminDong` | string | 행정동 이름입니다. | Administrative dong name. |
| `data.codes.sidoCode` | string | 시도 코드 2자리입니다. | 2-digit province/city code. |
| `data.codes.sigunguCode` | string | 시군구 코드 5자리입니다. | 5-digit city/district code. |
| `data.codes.bjdongCode` | string | 법정동코드 10자리입니다. | 10-digit legal-dong code. |
| `data.codes.lawdCd` | string | 시군구 단위 지역코드 5자리입니다. | 5-digit district-level region code. |
| `data.codes.adminDongCode` | string | 행정동코드 10자리입니다. | 10-digit administrative dong code. |
| `data.codes.pnu` | string | 필지번호 19자리입니다. 좌표로 조회했거나 주소를 찾지 못하면 빈 문자열입니다. | 19-digit parcel ID. Empty string if looked up by coordinates or the address was not found. |
| `api.cost` | integer | 차감된 포인트입니다. 실패한 응답은 0입니다. | Points charged. 0 for failed responses. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |

### `cleanupAddressBook(input, options?)` — 주소록 중복·권역 정비 / Address book duplicate and zone cleanup

- **하는 일 / Purpose**: 주소록 중복·권역 정비 / Address book duplicate and zone cleanup. REST `POST /rest/geo_address_cleanup`, 40P / 40 P.
- **필수 입력 / Required input**: `addresses`.

호출 예 / Example call:

```js
const { cleanupAddressBook } = require('korean-address-tools');
const result = await cleanupAddressBook({ addresses: 'sample-addresses' });
console.log(result);
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `addresses` | string | 필수 / Required | 정리할 주소 목록 (최대 50건). 줄바꿈 문자열 또는 JSON 배열 | List of addresses to clean up (up to 50). Newline-separated string or JSON array |
| `addrType` | string | 선택 / Optional | 주소 유형. 기본 auto (auto, parcel, road) | Address type. Default auto (auto, parcel, road) |
| `includeSuggestions` | boolean | 선택 / Optional | 찾지 못한 주소의 대안 후보 포함 여부 (기본 true, 최대 10건 조회) | Whether to include alternative candidates for addresses not found (default true, up to 10 looked up) |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "summary": {
      "requested": 3,
      "unique": 3,
      "matched": 2,
      "unmatched": 1,
      "sites": 1,
      "duplicateGroups": 1,
      "mergedInputs": 1,
      "duplicateRatePct": 50,
      "districts": 1,
      "partial": false,
      "elapsedMs": 320
    },
    "districts": [
      {
        "sigungu": "서울특별시 강남구",
        "eupmyeondong": "역삼동",
        "adminDong": "역삼1동",
        "sites": 1,
        "members": 2
      }
    ],
    "sites": [
      {
        "siteId": 1,
        "address": "서울특별시 강남구 역삼동 808",
        "roadAddress": "",
        "jibunAddress": "서울특별시 강남구 역삼동 808",
        "sigungu": "서울특별시 강남구",
        "eupmyeondong": "역삼동",
        "adminDong": "역삼1동",
        "codes": {
          "pnu": "1168010100108080000",
          "bjdongCode": "1168010100",
          "lawdCd": "11680",
          "adminDongCode": "1168064000",
          "sidoCode": "11",
          "sigunguCode": "11680"
        },
        "point": {
          "x": 127.0250516,
          "y": 37.5043681,
          "crs": "EPSG:4326"
        },
        "memberCount": 2,
        "variants": [
          "서울특별시 강남구 역삼동 808",
          "서울 강남구 역삼동 808"
        ],
        "indexes": [
          0,
          1
        ]
      }
    ],
    "unmatched": [
      {
        "input": "서울 강남구 없는동 999",
        "error": "주소를 찾지 못했습니다.",
        "suggestions": []
      }
    ]
  },
  "api": {
    "cost": 40,
    "success": true,
    "ms": 330
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.summary.requested` | integer | 입력한 주소 수입니다. | Number of addresses entered. |
| `data.summary.unique` | integer | 같은 문자열을 합친 뒤 확인한 주소 수입니다. | Number of addresses checked after merging identical strings. |
| `data.summary.matched` | integer | 찾은 고유 주소 수입니다. | Number of unique addresses found. |
| `data.summary.unmatched` | integer | 찾지 못한 고유 주소 수입니다. | Number of unique addresses not found. |
| `data.summary.sites` | integer | 같은 지점끼리 묶은 실제 지점 수입니다. | Number of actual points after grouping identical points. |
| `data.summary.duplicateGroups` | integer | 입력이 2건 이상인 지점 수입니다. | Number of points with 2 or more inputs. |
| `data.summary.mergedInputs` | integer | 같은 지점으로 합쳐진 입력 수입니다. | Number of inputs merged into the same point. |
| `data.summary.duplicateRatePct` | number | 찾은 입력 중 합쳐진 비율(%)입니다. | Share (%) of found inputs that were merged. |
| `data.summary.districts` | integer | 시군구·읍면동 묶음 수입니다. | Number of city/district and town/neighborhood groups. |
| `data.summary.partial` | boolean | 시간 초과로 일부를 확인하지 못했으면 true입니다. | true if some could not be checked because of a timeout. |
| `data.districts[].sigungu` | string | 시군구입니다. | City/district. |
| `data.districts[].eupmyeondong` | string | 읍면동입니다. | Town/township/neighborhood. |
| `data.districts[].sites` | integer | 이 권역의 지점 수입니다. | Number of points in this area. |
| `data.districts[].members` | integer | 이 권역의 입력 수입니다. | Number of inputs in this area. |
| `data.sites[].siteId` | integer | 1부터 붙인 지점 번호입니다. 입력이 많은 지점부터 정렬됩니다. | Point number starting from 1. Sorted starting with the point with the most inputs. |
| `data.sites[].address` | string | 대표 주소입니다. 도로명 주소가 있는 입력을 우선합니다. | Representative address. Inputs that have a road name address take priority. |
| `data.sites[].roadAddress` | string | 대표 도로명 주소입니다. 없으면 빈 문자열입니다. | Representative road name address. Empty string if none. |
| `data.sites[].jibunAddress` | string | 대표 지번 주소입니다. | Representative lot-number address. |
| `data.sites[].codes` | object | 대표 주소의 코드입니다. 항목 구성은 주소 표준화 API의 codes와 같습니다. | Codes of the representative address. The item structure is the same as codes in the address standardization API. |
| `data.sites[].point` | object | 대표 주소의 좌표입니다. | Coordinates of the representative address. |
| `data.sites[].memberCount` | integer | 이 지점으로 묶인 입력 수입니다. | Number of inputs grouped into this point. |
| `data.sites[].variants[]` | array | 이 지점을 가리킨 서로 다른 표기입니다. | Distinct notations that pointed to this point. |
| `data.sites[].indexes[]` | array | 입력 목록에서의 위치(0부터)입니다. | Position in the input list (zero-based). |
| `data.unmatched[].input` | string | 찾지 못한 입력입니다. | Input that was not found. |

## 옵션 / Options

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다. / Falls back to the `APICK_API_KEY` environment variable.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다. / `true` uses the free fixed-response test mode.
- `baseUrl`, `timeoutMs` — 주소와 제한 시간(밀리초)을 바꿉니다. / Override the base URL and the timeout in milliseconds.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다. / Failures throw `ApickError` (`status`, `code`, `message`, `response`).

## AI 에이전트로 쓰기 / Use from AI agents

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다. / MCP clients such as Claude or Cursor can use APICK tools directly through [`apick-mcp`](https://www.npmjs.com/package/apick-mcp).

## 에이픽 하나로 모든 API / One key, every API

[![에이픽이 제공하는 API 분야](https://raw.githubusercontent.com/lead788/korean-address-tools/main/assets/all-apis.png)](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-address-tools)

이 패키지는 에이픽이 제공하는 수많은 API 중 하나입니다. 같은 인증키로 다른 기능을 추가해도 새 계약·새 심사·새 연동 방식이 필요 없습니다. / This package is one of many APICK APIs. Adding another feature needs no new contract, review or integration style.

- **가입 한 번으로 시작 / Start with one sign-up** — 승인·심사·계약 없이 회원가입만으로 바로 연동합니다. / No approval or contract.
- **필요한 기능을 그때그때 추가 / Add features as you need** — 계좌·본인 확인, 사업자·기업 정보, 등기부등본, 차량·부동산, 택배, 주소, 문서 OCR, 음성·이미지·영상 생성까지 같은 인증키와 같은 요청 형식입니다. / Account and identity checks, business data, registry, vehicles, real estate, parcels, addresses, document OCR and voice/image/video generation share one key and one request style.
- **쓴 만큼만, 가격은 모두 공개 / Pay for what you use** — 월 고정비 없이 건당 판매가를 먼저 확인하고, 정상 처리된 요청에만 포인트가 차감됩니다. / No monthly fee; per-call prices are public and only successful requests are charged.
- **체험부터 무료로 / Free to try** — `test: true` 옵션은 요금 없이 응답 형식을 확인합니다. / `test: true` shows the response format at no cost.
- **개발자도, 비개발자도 / For developers and non-developers** — REST·npm 라이브러리·AI 도구(MCP)로 같은 요금에 연결하고, 개발 없이 사이트에서 바로 쓰는 업무도 있습니다. / Connect through REST, npm or MCP at the same price, or use many tasks on the website without coding.

[에이픽에서 전체 API 보기 / Browse all APIs](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-address-tools) · [다른 기능별 패키지 모음 / More packages](https://github.com/lead788/awesome-korean-api)

## 지금 시작하기 / Get started now

1. **[무료 회원가입](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-address-tools)** — 승인·계약 없이 1분이면 끝나고 무료 포인트가 지급됩니다. / Sign up in a minute — no approval or contract, free points included.
2. **[인증키 발급](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-address-tools)** 후 `test: true` 로 무료 체험 → 실제 호출로 전환. / Get your key, try `test: true` for free, then switch to real calls.
3. **필요한 만큼 충전** — 로그인 후 사이트에서 포인트를 충전하면 같은 인증키로 에이픽의 모든 API를 쓸 수 있습니다. 월 고정비 없이 쓴 만큼만 차감됩니다. / Top up points on the site when you need more; one key works for every APICK API, with no monthly fee.

**[→ 에이픽에서 무료로 시작하기 / Start free at APICK](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-address-tools)**

## 에이픽이 지원하는 전체 상품 (435개)

에이픽의 모든 상품은 **같은 인증키 하나**로 쓸 수 있습니다. 상품마다 이용 방법은 세 가지입니다.

| 이용 방법 | 안내 |
| --- | --- |
| 기능별 패키지 | 아래 표의 "기능별 패키지"에 있는 상품은 `npm install <패키지>` 로 설치해 바로 씁니다. 저장소는 `https://github.com/lead788/<패키지>` 입니다. |
| 통합 SDK [`apick-api`](https://www.npmjs.com/package/apick-api) · AI 도구 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) | 별도 패키지가 없는 상품을 포함해 **모든 상품**을 쓸 수 있습니다. 코드에서는 `apick-api`, Claude·Cursor 같은 AI 에이전트에서는 `apick-mcp` 를 쓰세요. |
| REST API | 어떤 언어에서든 HTTP 로 **모든 상품**을 호출합니다. [REST 연동 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=readme&utm_campaign=korean-address-tools)와 [전체 상품 목록](https://apick.app/all_products_list?utm_source=github&utm_medium=readme&utm_campaign=korean-address-tools)에서 입력값과 응답을 확인하세요. |

기능별 패키지 116종을 한곳에 모은 목록은 [awesome-korean-api](https://github.com/lead788/awesome-korean-api) 에서도 볼 수 있습니다. 패키지가 없는 상품도 `apick-api`·`apick-mcp`·REST API 로 같은 요금에 쓸 수 있습니다.

<details>
<summary><b>계좌·본인 확인 (26개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 진위 확인 | [`korean-tax-verify`](https://www.npmjs.com/package/korean-tax-verify) — 전자세금계산서 발급사실 확인<br>[`korean-id-verify`](https://www.npmjs.com/package/korean-id-verify) — (텍스트) 주민등록증 진위 확인, (텍스트) 운전면허증 진위 확인, (텍스트) 여권 진위 확인, (텍스트) 주민등록등본 진위 확인, (텍스트) 외국인등록증 진위 확인<br>[`korean-id-image-verify`](https://www.npmjs.com/package/korean-id-image-verify) — (이미지·PDF) 주민등록증 진위 확인, (이미지·PDF) 운전면허증 진위 확인, (이미지·PDF) 여권 진위 확인<br>[`korean-document-authenticity`](https://www.npmjs.com/package/korean-document-authenticity) — (이미지·PDF) 주민등록등본 진위 확인, (이미지·PDF) 외국인등록증 진위 확인<br>[`korean-name-rrn-verify`](https://www.npmjs.com/package/korean-name-rrn-verify) — 성명/주민등록번호 실명확인 | - |
| 금융 | [`korean-transfer-1won`](https://www.npmjs.com/package/korean-transfer-1won) — 1원 인증<br>[`korean-interest-rate`](https://www.npmjs.com/package/korean-interest-rate) — 대출금리 조회, 국제금리 조회<br>[`korean-account-holder`](https://www.npmjs.com/package/korean-account-holder) — 계좌 예금주 실명 조회, 은행코드 조회 | - |
| 정보 조회 | [`korean-pccc`](https://www.npmjs.com/package/korean-pccc) — 개인통관고유부호, 개인통관고유부호 조회 | - |
| 유효성 검사 | [`korean-email-validator`](https://www.npmjs.com/package/korean-email-validator) — 이메일 유효성 검사, 이메일 위험도 일괄 검사<br>[`korean-phone-validator`](https://www.npmjs.com/package/korean-phone-validator) — 전화번호 유효성 검사, 스팸/광고/범죄 전화번호 조회 | - |
| 자격·진위확인 | [`korean-qualification-verify`](https://www.npmjs.com/package/korean-qualification-verify) — 자격 확인서 진위확인 조회 | - |
| 개인 검증·채용 | [`korean-verification-packages`](https://www.npmjs.com/package/korean-verification-packages) — 운전직 채용 패키지 조회, 경력 검증 패키지 조회 | - |

</details>

<details>
<summary><b>사업자·기업·입찰 (104개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 입찰·조달 | [`korean-bid-notice`](https://www.npmjs.com/package/korean-bid-notice) — 입찰 기회 분석, 낙찰 경쟁 분석<br>[`korean-debarred-company`](https://www.npmjs.com/package/korean-debarred-company) — 부정당제재 업체 조회 | - |
| 기업·공시 | [`korean-corp-disclosure`](https://www.npmjs.com/package/korean-corp-disclosure) — 공시 이벤트 분석, 기업 스냅샷, 재무 건전성 분석<br>[`korean-corp-finance`](https://www.npmjs.com/package/korean-corp-finance) — 기업 재무정보 | 재무 추이 분석 · 주주·임원·자사주 현황 · 기업 종합 리포트 |
| 부동산 | [`korean-real-estate-trade`](https://www.npmjs.com/package/korean-real-estate-trade) — 매매 시장 분석, 전월세 시장 분석<br>[`korean-public-price`](https://www.npmjs.com/package/korean-public-price) — 공시가격 추이 분석, 상가·오피스텔 기준시가<br>[`korean-land-analysis`](https://www.npmjs.com/package/korean-land-analysis) — 토지 종합 분석, 주소·필지 입지 분석<br>[`korean-building-register`](https://www.npmjs.com/package/korean-building-register) — 건축물대장 조회, 건축물대장 등본 발급 접수<br>[`korean-tax-verify`](https://www.npmjs.com/package/korean-tax-verify) — 등기·증명서 발급확인, 국세 증명서 원본 확인<br>[`korean-court-auction`](https://www.npmjs.com/package/korean-court-auction) — 법원 경매 사건 조회, 법원 경매 목록 검색, 법원 경매 물건 사진, 법원 경매 신규·변경 피드<br>[`korean-court-auction-analysis`](https://www.npmjs.com/package/korean-court-auction-analysis) — 법원 경매 주소 역조회, 법원 경매 예상 낙찰가, 법원 경매 지역·용도 통계, 법원 경매 시세 비교, 법원 경매 권리관계 요약, 법원 경매 종합 보고서<br>[`korean-court-auction-docs`](https://www.npmjs.com/package/korean-court-auction-docs) — 법원 경매 문서<br>[`korean-building-register-issue`](https://www.npmjs.com/package/korean-building-register-issue) — 건축물대장 초본 발급 접수<br>[`korean-land-register`](https://www.npmjs.com/package/korean-land-register) — 토지(임야)대장 등본 발급 접수<br>[`korean-realestate-registry`](https://www.npmjs.com/package/korean-realestate-registry) — 부동산 등기 검색, 부동산 등기 열람·발급<br>[`korean-corp-registry`](https://www.npmjs.com/package/korean-corp-registry) — 법인 등기 검색, 법인 등기 열람·발급<br>[`korean-registry-watch`](https://www.npmjs.com/package/korean-registry-watch) — 등기 변동 모니터링<br>[`korean-realestate-report`](https://www.npmjs.com/package/korean-realestate-report) — 부동산종합보고서 | 법원 경매 AI 분석 · 법원 경매 입찰가 계산 · 법원 경매 대량 일괄 분석 · 법원 경매 고객 브리핑 · 법원 경매 조건 맞춤 추천 · 법원 경매 물건 비교 분석 · 법원 경매 수익형 투자·대출 분석 · 법원 경매 시장 리포트 · 법원 경매 감정평가서 · 경매 물건 권리분석(등기 직접 입력) · 경매 물건 토탈 권리분석(등기 발급 포함) · 등기부등본 AI 권리분석 · 부동산 등기 열람 + AI 권리분석 · 등기부등본 위험 분석 · 전세·임대차 안전 점검 · 건물 용도 확인(주거용·근생 여부) · 등기부 현재 소유자 일치 확인 · 근저당·전세권 잔존 확인(금액 합계) · 압류·가압류·경매 잔존 확인 · 전세 계약 전 등기부 점검 묶음 · 신탁 등기 여부 확인 · 공유(지분) 소유 여부 확인 · 건물 노후 여부 확인(사용승인 경과 연수) · 매매 계약 전 등기부 점검 묶음 |
| 정보 조회 | [`korean-real-estate-trade`](https://www.npmjs.com/package/korean-real-estate-trade) — 부동산 실거래가 조회 | - |
| 사업자 | [`korean-biz-detail`](https://www.npmjs.com/package/korean-biz-detail) — 사업자 정보 조회<br>[`korean-biz-search`](https://www.npmjs.com/package/korean-biz-search) — 사업자 통합 검색<br>[`korean-business-leads`](https://www.npmjs.com/package/korean-business-leads) — 마케팅 채널 사업자 검색, 휴대폰 번호 보유 사업자 검색, 이메일 보유 사업자 검색<br>[`korean-online-seller-search`](https://www.npmjs.com/package/korean-online-seller-search) — 온라인 셀러·쇼핑몰 사업자 검색<br>[`korean-new-closed-business`](https://www.npmjs.com/package/korean-new-closed-business) — 신설 사업자·법인 검색, 휴·폐업 변동 사업자 검색<br>[`korean-industry-business-search`](https://www.npmjs.com/package/korean-industry-business-search) — 외식·요식업 사업자 검색, 카페·디저트 사업자 검색, 병원·약국·의료기관 검색, 뷰티·미용·헬스 사업자 검색, 교육·학원·교습소 검색, 전국 등록공장·제조업 검색, IT·소프트웨어·스타트업 검색, 건설·건축·인테리어 사업자 검색, 부동산·공인중개사 검색<br>[`korean-business-by-area`](https://www.npmjs.com/package/korean-business-by-area) — 지역별 사업자 검색, 위치 반경 기반 사업자 검색, 근로자수·기업 규모별 검색<br>[`korean-business-search-pro`](https://www.npmjs.com/package/korean-business-search-pro) — 기업 재무·상장사 검색, 벤처기업·투자유치 기업 검색, 공공 입찰 참여 기업 검색, 사업자 통계·시장 분석 API<br>[`korean-venture-check`](https://www.npmjs.com/package/korean-venture-check) — 벤처기업 정보조회<br>[`korean-ecommerce-registration`](https://www.npmjs.com/package/korean-ecommerce-registration) — 통신판매업 신고 조회 | B2B 영업 리드 패키지 API · 기업 종합 분석 패키지 API · 상권·지역 분석 패키지 API · 거래처 컴플라이언스 리포트 · 부정당 제재 여부 확인(예/아니오) · 사업자 정상 영업 확인(예/아니오) · 사업자 대표자 일치 확인(예/아니오) · 거래처 온보딩 점검 묶음(영업·대표자·제재) |
| 라이선스 정보 | - | 라이선스 정보 조회 |
| 기업·B2B | [`korean-verification-packages`](https://www.npmjs.com/package/korean-verification-packages) — 폐업 정리 패키지 조회 | - |
| 부동산·자동차 | - | 학교 기본정보·위치 조회 · 상권 업종 분석 · 경매 수익성 분석 · 지역 부동산 뉴스 |

</details>

<details>
<summary><b>차량 (27개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 자동차 | [`korean-car-flooding-check`](https://www.npmjs.com/package/korean-car-flooding-check) — 차량 침수차 여부 조회, 차량 폐차사고처리 여부 조회<br>[`korean-vehicle-data`](https://www.npmjs.com/package/korean-vehicle-data) — 차종별 차량정보 조회, 차량목록 조회, 배출가스 인증정보 조회, 차량 부품정보 조회, 차량 부품 품번 조회<br>[`korean-vehicle-history`](https://www.npmjs.com/package/korean-vehicle-history) — 자동차등록원부 발급 접수, 차량 통합이력 조회<br>[`korean-driver-license-check`](https://www.npmjs.com/package/korean-driver-license-check) — 운전경력증명서 조회, 대여 자격 확인 패키지 조회, 교통사고 처리 패키지 조회<br>[`korean-vehicle-recall`](https://www.npmjs.com/package/korean-vehicle-recall) — 자동차 리콜 여부<br>[`korean-hipass-unpaid`](https://www.npmjs.com/package/korean-hipass-unpaid) — 하이패스 미납 여부<br>[`korean-vehicle-tax-calc`](https://www.npmjs.com/package/korean-vehicle-tax-calc) — 자동차세 계산 | 차량 차대번호 해석 · 차량 정비 소모품 키트 · 차량 부품 적용성 확인 · 운전면허 벌점 조회 · 무인단속내역 조회 · 차량 소유자 확인 발급 접수 · 운전면허 유효 확인 조회 · 침수 이력 확인(예/아니오) · 리콜·무상점검 대상 확인(예/아니오) · 중고차 매입 점검 묶음(침수·리콜) |
| 부동산·자동차 | - | 중고차 시세 · 차종별 시세 추이 |

</details>

<details>
<summary><b>문서·서식·변환 (63개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 진위 확인 | [`korean-id-masking`](https://www.npmjs.com/package/korean-id-masking) — 개인정보 마스킹(주민등록번호), 외국인등록증 개인정보 마스킹, 여권 개인정보 마스킹, 주민등록증 개인정보 마스킹, 운전면허증 개인정보 마스킹 | - |
| OCR | [`korean-ocr`](https://www.npmjs.com/package/korean-ocr) — 이미지 텍스트 추출(OCR)<br>[`korean-card-ocr`](https://www.npmjs.com/package/korean-card-ocr) — 사업자 서류 판독(OCR), 결제카드 판독(OCR)<br>[`korean-id-ocr`](https://www.npmjs.com/package/korean-id-ocr) — 주민등록증 텍스트 추출(OCR), 운전면허증 텍스트 추출(OCR)<br>[`korean-passport-ocr`](https://www.npmjs.com/package/korean-passport-ocr) — 여권 텍스트 추출(OCR)<br>[`korean-resident-register-ocr`](https://www.npmjs.com/package/korean-resident-register-ocr) — 주민등록등본 텍스트 추출(OCR)<br>[`korean-foreigner-id-ocr`](https://www.npmjs.com/package/korean-foreigner-id-ocr) — 외국인등록증 텍스트 추출(OCR) | - |
| 파일 변환 | [`korean-face-compare`](https://www.npmjs.com/package/korean-face-compare) — 얼굴 모자이크 처리<br>[`korean-pdf-tools`](https://www.npmjs.com/package/korean-pdf-tools) — PDF 파일 DOCX 변환, PDF 파일 이미지 변환, PDF 파일 합치기, HTML PDF 변환, DOCX 파일을 PDF 파일로 변환<br>[`korean-excel-converter`](https://www.npmjs.com/package/korean-excel-converter) — JSON 데이터 EXCEL 파일 변환, base64 이미지 변환 | - |
| 파일 추출 | [`korean-image-moderation`](https://www.npmjs.com/package/korean-image-moderation) — 선정적인 컨텐츠(NSFW) 탐지, 이미지 유사도 비교<br>[`korean-video-tools`](https://www.npmjs.com/package/korean-video-tools) — 동영상 MP3 추출, 동영상 미리보기 이미지 추출, 워드클라우드 생성 | - |
| 워터마크 | [`korean-watermark`](https://www.npmjs.com/package/korean-watermark) — 비가시성 워터마크 삽입, 비가시성 워터마크 조회, PDF 워터마크 삽입, Image 워터마크 삽입 | - |
| 물체 인식 AI | [`korean-face-compare`](https://www.npmjs.com/package/korean-face-compare) — 이미지 얼굴 인식, 얼굴 유사도 비교<br>[`korean-ekyc`](https://www.npmjs.com/package/korean-ekyc) — eKYC 본인확인 | eKYC 촬영 세션 · eKYC 촬영 서명 |
| 문서 | [`korean-form-document`](https://www.npmjs.com/package/korean-form-document) — 서식 자동작성, 서식 AI 채우기 | 문서 만들기 · 내 문서 목록 · 내 문서 열기 · 문서 수정 · 문서 삭제 · AI 문서 작성 · 문서 다운로드 견적 · 문서 DOCX 다운로드 · 문서 AI 이용 기준 · 서식·판본 불러오기 · 핵심 문서 작성 기준 · 문서 작성 보조 · 문서 검토 · 문서 첨부 목록 · 문서 첨부 추가 · 문서 첨부 삭제 · 문서·첨부 ZIP 다운로드 · 문서 PDF 다운로드 · 문서 작성 단계 견적 · 대화 문서 작성 시작 · 문서 작성 상태 · 문서 작성 추가 답변 · 문서 초안 저장 · 문서 작성 취소 · 문서 자료·규칙 검증 · 문서 완성본 확정 |

</details>

<details>
<summary><b>생활·행정·세금·보험 증명서 (109개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 금융 | [`korean-crypto-market`](https://www.npmjs.com/package/korean-crypto-market) — 암호화폐 통합 시세·김치프리미엄<br>[`korean-exchange-rate`](https://www.npmjs.com/package/korean-exchange-rate) — 환율 조회(월평균·연평균·일별) | - |
| 사회보험 | [`korean-employment-cert`](https://www.npmjs.com/package/korean-employment-cert) — 재직·보험료 확인 조회<br>[`korean-pension-history`](https://www.npmjs.com/package/korean-pension-history) — 국민연금 가입내역 조회, 국민연금 경력 이력 조회, 국민연금 연금산정용 가입내역 확인서 조회, 국민연금 일시금 지급내역 조회, 국민연금 개인회생 신청용 확인서 조회, 국민연금 연금소득 원천징수영수증 조회, 국민연금 수급증명서 재 조회<br>[`korean-pension-cert`](https://www.npmjs.com/package/korean-pension-cert) — 국민연금 소득공제용 납부확인서 조회, 국민연금 가입자 가입증명 조회, 국민연금 가입자증명서 조회, 국민연금보험료 납부확인서 조회, 국민연금보험료 미납증명 조회, 국민연금 통합 조회<br>[`korean-insurance-premium-cert`](https://www.npmjs.com/package/korean-insurance-premium-cert) — 국가 건강검진 결과 조회, 사업장 4대 사회보험료 조회, 건강·연금보험료 납부 현황 조회, 건강보험 통합조회· 조회<br>[`korean-pension-certificates`](https://www.npmjs.com/package/korean-pension-certificates) — 국민연금 증명서 통합 조회, 개인회생 국민연금 증빙 통합 조회 | - |
| 국세 | [`korean-personal-tax-records`](https://www.npmjs.com/package/korean-personal-tax-records) — 금융소득(이자·배당) 조회, 소득자료 확인 조회, 국세 신고내역 조회, 지급명세서 제출내역 조회, 근로소득지급명세서 조회, 국세 신고서 원본 PDF 조회, 소득 통합 조회, 국세 신고·납부 통합 조회<br>[`korean-cash-receipt`](https://www.npmjs.com/package/korean-cash-receipt) — 현금영수증 소득공제 내역 조회, 현금영수증 조회, 현금영수증 취소 조회, 현금영수증 정정 조회, 현금영수증 발급내역 조회<br>[`korean-income-cert`](https://www.npmjs.com/package/korean-income-cert) — 일용·간이·용역 소득내역 조회<br>[`korean-tax-cert`](https://www.npmjs.com/package/korean-tax-cert) — 국세 납부·환급·체납 조회<br>[`korean-business-sales-purchase`](https://www.npmjs.com/package/korean-business-sales-purchase) — 가맹점 매출내역 누계 조회, 사업자 매입내역 누계 조회, 소비자 사용내역 누계 조회, 사업자 매출 조회, 사업자 매입 조회, 사업자 증빙서류 통합 조회<br>[`korean-tax-clearance-cert`](https://www.npmjs.com/package/korean-tax-clearance-cert) — 소득금액증명 조회, 부가가치세 과세표준증명 조회, 표준재무제표증명 조회, 납부내역증명(납세사실증명) 조회, 납세증명서 조회, 폐업사실증명 조회<br>[`korean-pension-certificates`](https://www.npmjs.com/package/korean-pension-certificates) — 연금보험료등 소득세액 공제확인서 조회<br>[`korean-biz-registration-cert`](https://www.npmjs.com/package/korean-biz-registration-cert) — 사업자등록증명 조회<br>[`korean-etax-invoice`](https://www.npmjs.com/package/korean-etax-invoice) — 전자세금계산서 매출내역 조회, 전자세금계산서 매입내역 조회, 전자세금계산서 매출 합계표 조회, 전자세금계산서 매입 합계표 조회, 전자세금계산서 매입·매출 통계 조회, 전자세금계산서 조회, 수정세금계산서 조회, 전자세금계산서 전송 상태 조회<br>[`korean-tax-invoice-partners`](https://www.npmjs.com/package/korean-tax-invoice-partners) — 전자세금계산서 거래처 목록 조회, 전자세금계산서 내품목 목록 조회 | 소득 증빙서류 통합 조회 · 개인 국세 통합 조회 · 사업자 국세 통합 조회 |
| 증명서 | [`korean-family-cert`](https://www.npmjs.com/package/korean-family-cert) — 기본증명서 조회, 가족관계증명서 조회, 혼인관계증명서 조회, 가족관계 증명서 통합 조회<br>[`korean-insurance-premium-cert`](https://www.npmjs.com/package/korean-insurance-premium-cert) — 건강보험료 납부확인서 조회 | 기본증명서 상세 조회 · 가족관계증명서 상세 조회 · 혼인관계증명서 상세 조회 · 입양관계증명서 조회 · 입양관계증명서 상세 조회 · 친양자입양관계증명서 조회 · 친양자입양관계증명서 상세 조회 |
| 운전면허·범칙금 | [`korean-driver-license-check`](https://www.npmjs.com/package/korean-driver-license-check) — 운전면허 조회, 기납 과태료·범칙금 조회, 7년 무사고 조회, 운전·차량 행정 통합 조회 | 운전면허 보유·상태 조회 · 운전면허 정지기간 조회 · 운전면허 결격기간 조회 · 국제운전면허 발급 조회 · 교통 미납과태료 조회 · 교통 기납과태료 조회 · 교통 미납범칙금 조회 · 교통 기납범칙금 조회 · 교통법규 위반 사실확인 요청 조회 · 교통사고 사실확인원 대상 조회 · 교통민원 통합 조회 |
| 지방세 | [`korean-life-records`](https://www.npmjs.com/package/korean-life-records) — 지방세 납부·환급 조회 | - |
| 주택금융 | [`korean-housing-finance`](https://www.npmjs.com/package/korean-housing-finance) — 주택담보대출 조회, 주택자금대출 보증료 미환급금 조회, 주택연금 보증잔액 조회, 주택금융 대출진행단계 조회, 모기지론 신청결과 조회, 주택금융 통합 조회 | - |
| 행정·과태료 | [`korean-life-records`](https://www.npmjs.com/package/korean-life-records) — 주정차 과태료 납부 대상 확인 조회, 국가기술자격증 진위확인 조회<br>[`korean-resident-registration`](https://www.npmjs.com/package/korean-resident-registration) — 주민등록표등본 조회, 주민등록표초본 조회 | - |
| 전력요금 | [`korean-life-records`](https://www.npmjs.com/package/korean-life-records) — 전기요금 납부내역 조회 | - |
| 세금 | [`korean-tax-clearance-cert`](https://www.npmjs.com/package/korean-tax-clearance-cert) — 지방세 납세증명서 조회 | - |
| 출입국 | [`korean-life-records`](https://www.npmjs.com/package/korean-life-records) — 출입국에 관한 사실증명 조회 | - |
| 민원서류 | - | 민원서류 통합 조회 |
| 금융·대출·보험·세무 | [`korean-verification-packages`](https://www.npmjs.com/package/korean-verification-packages) — 연말정산·종소세 패키지 조회, 개인회생·파산 신청 패키지 조회, 사업자 대출·정책자금 패키지 조회 | - |

</details>

<details>
<summary><b>AI·LLM·생성 (19개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 파일 변환 | [`korean-stt`](https://www.npmjs.com/package/korean-stt) — 오디오 텍스트 변환(STT)<br>[`korean-voice-change`](https://www.npmjs.com/package/korean-voice-change) — 음성 변조 | - |
| AI | [`korean-llm-chat`](https://www.npmjs.com/package/korean-llm-chat) — LLM 모델 카탈로그·가격·컨텍스트, LLM 채팅 API 레퍼런스<br>[`korean-chat-session`](https://www.npmjs.com/package/korean-chat-session) — LLM 대화 세션 관리 API<br>[`korean-text-summary`](https://www.npmjs.com/package/korean-text-summary) — 텍스트 요약 AI, 텍스트 다듬기 AI<br>[`korean-text-normalize`](https://www.npmjs.com/package/korean-text-normalize) — 한글 표기 정규화 AI | LLM 단발 호출 가이드 · LLM 멀티챗 가이드 · LLM 챗봇 구축 가이드 · AI 에이전트(비서) 구축 가이드 · DeepSeek Flash·Pro 대화 API |
| AI•LLM | [`korean-ai-narration`](https://www.npmjs.com/package/korean-ai-narration) — 한국어 AI 내레이션 TTS<br>[`korean-image-ai`](https://www.npmjs.com/package/korean-image-ai) — 에이픽 이미지 AI<br>[`korean-ai-video`](https://www.npmjs.com/package/korean-ai-video) — Seedance 영상 생성 AI, Veo 영상 생성 AI, Kling 영상 생성 AI | Gemini Omni 영상 생성 AI |

</details>

<details>
<summary><b>업무 유틸리티 (37개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 배송 | [`korean-parcel-tracking`](https://www.npmjs.com/package/korean-parcel-tracking) — 택배 배송조회<br>[`korean-parcel-auto-tracking`](https://www.npmjs.com/package/korean-parcel-auto-tracking) — 택배 배송조회(자동) | - |
| 도메인·IP 정보 조회 | [`korean-domain-whois`](https://www.npmjs.com/package/korean-domain-whois) — 도메인으로 IP 조회, IP로 도메인 조회, IP 변경 이력 조회, WHOIS 조회<br>[`korean-geocode`](https://www.npmjs.com/package/korean-geocode) — 도메인/IP 위치 조회<br>[`korean-ip-intel`](https://www.npmjs.com/package/korean-ip-intel) — IP 평판 통합 조회 | - |
| 사이트 정보 | [`korean-url-screenshot`](https://www.npmjs.com/package/korean-url-screenshot) — URL HTML 추출, URL 화면캡처<br>[`korean-url-to-markdown`](https://www.npmjs.com/package/korean-url-to-markdown) — URL을 Markdown·JSON으로 변환<br>[`korean-url-tools`](https://www.npmjs.com/package/korean-url-tools) — 웹페이지 캡처+텍스트 좌표, URL 유사도 비교 | - |
| 기타 | [`korean-holiday`](https://www.npmjs.com/package/korean-holiday) — 공휴일 조회<br>[`korean-address-search`](https://www.npmjs.com/package/korean-address-search) — 도로명주소 조회 | - |
| 공간정보 | **[`korean-address-tools`](https://www.npmjs.com/package/korean-address-tools) (이 패키지)** — 주소 표준화·코드 변환, 주소 검색·정규화, 행정구역 코드 조회, 주소 동일성 판정, 주소 품질 진단, 주소 자동완성, 주소록 중복·권역 정비<br>[`korean-geocode-batch`](https://www.npmjs.com/package/korean-geocode-batch) — 대량 주소 좌표 변환, 좌표→주소·행정구역, 장소 검색·거리 정렬<br>[`korean-geo-measure`](https://www.npmjs.com/package/korean-geo-measure) — 좌표 거리·면적 측량, GeoJSON 면적·포함 분석, 행정구역 경계·면적 분석<br>[`korean-location-score`](https://www.npmjs.com/package/korean-location-score) — 주변 생활시설 분석, 입지 종합 점수 | - |
| 정보 조회 | [`korean-insurance-premium-cert`](https://www.npmjs.com/package/korean-insurance-premium-cert) — 고용·산재보험 사업장 부과내역 조회, 중소기업사업주 기준보수이력 조회<br>[`korean-life-records`](https://www.npmjs.com/package/korean-life-records) — 여권 발급 상태 조회, 여권 발급 이력 조회, 병적증명서 조회 | 광주 상수도요금 전자고지 신청 결과 조회 · 조회 API 공통 가이드 |

</details>

<details>
<summary><b>웹·검색·SNS (50개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 커머스 | [`korean-app-reviews`](https://www.npmjs.com/package/korean-app-reviews) — 앱 리뷰 조회<br>[`korean-amazon-product`](https://www.npmjs.com/package/korean-amazon-product) — 아마존 상품 정보 조회<br>[`korean-commerce-watch`](https://www.npmjs.com/package/korean-commerce-watch) — 가격 변동 감지, 네이버 검색 순위 | 쿠팡 상품 조회 · 네이버 브랜드스토어 상품 조회 |
| SNS 조회 | [`korean-youtube-account`](https://www.npmjs.com/package/korean-youtube-account) — 유튜브 계정 정보 조회<br>[`korean-youtube-data`](https://www.npmjs.com/package/korean-youtube-data) — 유튜브 검색, 유튜브 재생목록 조회, 유튜브 채널 조회, 유튜브 해시태그 영상 조회, 유튜브 댓글 조회, 유튜브 영상 정보 조회, 유튜브 썸네일 다운로드, 유튜브 자막 목록 조회, 유튜브 자막 다운로드<br>[`korean-instagram-profile`](https://www.npmjs.com/package/korean-instagram-profile) — 인스타그램 프로필 조회, 인스타그램 게시물·릴스 조회<br>[`korean-x-profile`](https://www.npmjs.com/package/korean-x-profile) — X 프로필 조회, X 게시물 조회<br>[`korean-linkedin-company`](https://www.npmjs.com/package/korean-linkedin-company) — 링크드인 회사 조회, 링크드인 채용공고 조회 | 틱톡 프로필 조회 · 링크드인 프로필 조회 |
| 구글 검색 | [`korean-google-search`](https://www.npmjs.com/package/korean-google-search) — 구글 키워드 검색<br>[`korean-google-media-search`](https://www.npmjs.com/package/korean-google-media-search) — 구글 이미지 검색(키워드로 검색), 구글 뉴스 검색, 구글 쇼핑 검색, 구글 지도 장소 검색, 구글 검색 순위 확인<br>[`korean-reverse-image-search`](https://www.npmjs.com/package/korean-reverse-image-search) — 구글 렌즈 검색(이미지로 검색) | - |
| 사이트 정보 | - | 웹페이지 본문 추출(Markdown·JSON) · URL 리더(Jina 호환) · 사이트 URL 지도 · 페이지 링크 추출 · 페이지 메타데이터 · 사이트맵 URL 목록 · PDF 텍스트 추출 · 페이지 변경 감지 · 구조화 데이터 추출 · 사이트 내 검색 · 한국형 웹 검색 · 사이트 전체 페이지 탐색 · 여러 URL 한 번에 · llms.txt 생성 · 딥 리서치(근거 링크 포함 종합 답변) |
| B2B 리드 | - | 채용공고 검색 · 채용 증가 신호 · 정부 지원사업 공고 · 기업 뉴스 조회 |

</details>

## 자주 묻는 질문 / FAQ

**어떻게 동작하나요?**

주소 문자열을 보내 표준 주소와 행정구역 코드를 받고, 두 주소가 같은지 비교하거나 주소록의 중복을 정리합니다.

**How does it work?**

Send an address string to get the standardized address and administrative district code, compare whether two addresses are the same, or clean up duplicates in an address book.

**어떤 상황에 쓰나요?**

배송·고객 DB 정제, 주소 입력 UX, 지역 코드 매핑에 씁니다.

**When is it used?**

Used for delivery and customer DB cleansing, address input UX, and region code mapping.

**오류 응답은 요금이 차감되나요?**

아니요. 오류 응답은 요금이 차감되지 않고, 정상 처리된 요청에만 포인트가 차감됩니다.

**Are error responses charged?**

No. Error responses are not charged; points are deducted only for successfully processed requests.

**먼저 요금 없이 연동을 확인할 수 있나요?**

`{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 요청·응답 형식을 확인할 수 있습니다.

**Can I check the integration first without being charged?**

With the `{ test: true }` option, you can check the request and response format using a fixed response that is not charged.

## 함께 쓰는 라이브러리 / Related packages

| 패키지 Package | npm | GitHub |
| --- | --- | --- |
| korean-address-search | [npm](https://www.npmjs.com/package/korean-address-search) | [GitHub](https://github.com/lead788/korean-address-search) |
| korean-geocode-batch | [npm](https://www.npmjs.com/package/korean-geocode-batch) | [GitHub](https://github.com/lead788/korean-geocode-batch) |

## 링크 / Links

- [개발가이드 Developer guide](https://apick.app/dev_guide/geo_standardize?utm_source=github&utm_medium=lib&utm_campaign=korean-address-tools)
- [에이픽 APICK](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-address-tools)
- 통합 SDK(모든 상품) / Unified SDK: [`apick-api`](https://www.npmjs.com/package/apick-api) · [GitHub](https://github.com/lead788/apick-api)
- AI 도구(MCP, 모든 상품) / MCP tools: [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) · [GitHub](https://github.com/lead788/apick-mcp)
- 기능별 패키지 전체 모음 / All feature packages: [awesome-korean-api](https://github.com/lead788/awesome-korean-api)

## 라이선스 / License

MIT
