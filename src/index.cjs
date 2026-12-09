'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	standardizeAddress: { path: "/rest/geo_standardize", method: "POST" },
	searchAddress: { path: "/rest/geo_address_search", method: "POST" },
	autocompleteAddress: { path: "/rest/geo_address_autocomplete", method: "POST" },
	checkAddressQuality: { path: "/rest/geo_address_quality", method: "POST" },
	compareAddresses: { path: "/rest/geo_compare_address", method: "POST" },
	getAdminCode: { path: "/rest/geo_admin_code", method: "POST" },
	cleanupAddressBook: { path: "/rest/geo_address_cleanup", method: "POST" },
};

/** 주소 표준화·코드 변환 */
function standardizeAddress(input, options) {
	return request(OPS.standardizeAddress, input, options);
}

/** 주소 검색·정규화 */
function searchAddress(input, options) {
	return request(OPS.searchAddress, input, options);
}

/** 주소 자동완성 */
function autocompleteAddress(input, options) {
	return request(OPS.autocompleteAddress, input, options);
}

/** 주소 품질 진단 */
function checkAddressQuality(input, options) {
	return request(OPS.checkAddressQuality, input, options);
}

/** 주소 동일성 판정 */
function compareAddresses(input, options) {
	return request(OPS.compareAddresses, input, options);
}

/** 행정구역 코드 조회 */
function getAdminCode(input, options) {
	return request(OPS.getAdminCode, input, options);
}

/** 주소록 중복·권역 정비 */
function cleanupAddressBook(input, options) {
	return request(OPS.cleanupAddressBook, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		standardizeAddress: bind(standardizeAddress),
		searchAddress: bind(searchAddress),
		autocompleteAddress: bind(autocompleteAddress),
		checkAddressQuality: bind(checkAddressQuality),
		compareAddresses: bind(compareAddresses),
		getAdminCode: bind(getAdminCode),
		cleanupAddressBook: bind(cleanupAddressBook),
	};
}

module.exports = standardizeAddress;
module.exports.default = standardizeAddress;
Object.assign(module.exports, { standardizeAddress, searchAddress, autocompleteAddress, checkAddressQuality, compareAddresses, getAdminCode, cleanupAddressBook, createClient, ApickError });
