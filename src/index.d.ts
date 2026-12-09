export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface StandardizeAddressInput {
	/** 지번 또는 도로명 주소. pnu 와 둘 중 하나는 필요합니다. */
	address?: string;
	/** 필지번호 19자리. 주면 좌표 조회 없이 코드와 지번만 만듭니다. */
	pnu?: string;
	/** 주소 유형 (기본 auto) (auto, parcel, road) */
	addrType?: string;
	/** 우편번호 포함 여부 (기본 true) */
	includeZipcode?: boolean;
}
/** 주소 표준화·코드 변환 */
export function standardizeAddress(input: StandardizeAddressInput, options?: ApickOptions): Promise<ApickResponse>;

export interface SearchAddressInput {
	/** 검색어 (예: 테헤란로 152) */
	query: string;
	/** 검색 범위 (기본 auto) (auto, road, parcel) */
	category?: string;
	/** 페이지 번호 (기본 1) */
	page?: number;
	/** 페이지당 결과 수 (기본 10, 최대 20) */
	size?: number;
}
/** 주소 검색·정규화 */
export function searchAddress(input: SearchAddressInput, options?: ApickOptions): Promise<ApickResponse>;

export interface AutocompleteAddressInput {
	/** 입력 중인 주소 (예: 테헤란로) */
	query: string;
	/** 검색 범위 (기본 auto) (auto, road, parcel) */
	category?: string;
	/** 후보 수 (기본 5, 최대 10) */
	size?: number;
}
/** 주소 자동완성 */
export function autocompleteAddress(input: AutocompleteAddressInput, options?: ApickOptions): Promise<ApickResponse>;

export interface CheckAddressQualityInput {
	/** 진단할 주소 목록 (최대 20건) */
	addresses: string;
	/** 주소 유형 (기본 auto) (auto, parcel, road) */
	addrType?: string;
}
/** 주소 품질 진단 */
export function checkAddressQuality(input: CheckAddressQualityInput, options?: ApickOptions): Promise<ApickResponse>;

export interface CompareAddressesInput {
	/** 첫 번째 주소 */
	addressA: string;
	/** 두 번째 주소 */
	addressB: string;
	/** 주소 유형 (기본 auto) (auto, parcel, road) */
	addrType?: string;
}
/** 주소 동일성 판정 */
export function compareAddresses(input: CompareAddressesInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetAdminCodeInput {
	/** 주소. 좌표와 둘 중 하나는 필요합니다. */
	address?: string;
	/** 경도 */
	x?: number;
	/** 위도 */
	y?: number;
	/** 좌표 문자열 "경도,위도" */
	point?: string;
	/** 주소 유형 (기본 auto) (auto, parcel, road) */
	addrType?: string;
	/** 우편번호 포함 여부 (기본 true) */
	includeZipcode?: boolean;
}
/** 행정구역 코드 조회 */
export function getAdminCode(input: GetAdminCodeInput, options?: ApickOptions): Promise<ApickResponse>;

export interface CleanupAddressBookInput {
	/** 정리할 주소 목록 (최대 50건). 줄바꿈 문자열 또는 JSON 배열 */
	addresses: string;
	/** 주소 유형. 기본 auto (auto, parcel, road) */
	addrType?: string;
	/** 찾지 못한 주소의 대안 후보 포함 여부 (기본 true, 최대 10건 조회) */
	includeSuggestions?: boolean;
}
/** 주소록 중복·권역 정비 */
export function cleanupAddressBook(input: CleanupAddressBookInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	standardizeAddress(input: StandardizeAddressInput, options?: ApickOptions): Promise<ApickResponse>;
	searchAddress(input: SearchAddressInput, options?: ApickOptions): Promise<ApickResponse>;
	autocompleteAddress(input: AutocompleteAddressInput, options?: ApickOptions): Promise<ApickResponse>;
	checkAddressQuality(input: CheckAddressQualityInput, options?: ApickOptions): Promise<ApickResponse>;
	compareAddresses(input: CompareAddressesInput, options?: ApickOptions): Promise<ApickResponse>;
	getAdminCode(input: GetAdminCodeInput, options?: ApickOptions): Promise<ApickResponse>;
	cleanupAddressBook(input: CleanupAddressBookInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof standardizeAddress;
export default main;
