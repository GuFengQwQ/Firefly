import { g as siteConfig } from "./url-utils_CD7rVBVm.mjs";
// src/utils/date-utils.ts
/**
* 判断日期是否为纯日期输入（如 YAML 中仅填写 YYYY-MM-DD，解析为 UTC 午夜）。
* 对于此类纯日历日期，应保留原日期，避免在 UTC 以西时区（如美西/美东）转换后倒退一天。
*/
function isDateOnly(dateInput) {
	if (typeof dateInput === "string") return /^\d{4}-\d{2}-\d{2}$/.test(dateInput.trim());
	return dateInput.getUTCHours() === 0 && dateInput.getUTCMinutes() === 0 && dateInput.getUTCSeconds() === 0 && dateInput.getUTCMilliseconds() === 0;
}
function formatDateToYYYYMMDD(dateInput) {
	if (!dateInput) return "";
	if (typeof dateInput === "string") {
		const trimmed = dateInput.trim();
		if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return trimmed;
	}
	const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
	if (Number.isNaN(date.getTime())) return "";
	if (isDateOnly(date)) return date.toISOString().substring(0, 10);
	const options = {
		year: "numeric",
		month: "2-digit",
		day: "2-digit"
	};
	if (siteConfig.timezone) options.timeZone = siteConfig.timezone;
	const parts = new Intl.DateTimeFormat("en-CA", options).formatToParts(date);
	const get = (type) => parts.find((p) => p.type === type)?.value || "";
	return `${get("year")}-${get("month")}-${get("day")}`;
}
function formatDateI18n(dateInput, includeTime) {
	const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
	const lang = siteConfig.lang || "en";
	const options = {
		year: "numeric",
		month: "long",
		day: "numeric"
	};
	if (includeTime) {
		options.hour = "2-digit";
		options.minute = "2-digit";
		options.second = "2-digit";
	}
	if (siteConfig.timezone) options.timeZone = siteConfig.timezone;
	const locale = {
		zh_CN: "zh-CN",
		zh_TW: "zh-TW",
		en: "en-US",
		ja: "ja-JP",
		ko: "ko-KR",
		es: "es-ES",
		th: "th-TH",
		vi: "vi-VN",
		tr: "tr-TR",
		id: "id-ID",
		fr: "fr-FR",
		de: "de-DE",
		ru: "ru-RU",
		ar: "ar-SA"
	}[lang] || "en-US";
	return includeTime ? date.toLocaleString(locale, options) : date.toLocaleDateString(locale, options);
}
function formatDateI18nWithTime(dateInput) {
	return formatDateI18n(dateInput, true);
}
function formatDynamicDate(dateInput) {
	if (!dateInput) return "";
	if (typeof dateInput === "string") {
		const trimmed = dateInput.trim();
		if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return `${trimmed} 00:00:00`;
	}
	const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
	if (Number.isNaN(date.getTime())) return "";
	if (isDateOnly(date)) return `${date.toISOString().substring(0, 10)} 00:00:00`;
	const parts = new Intl.DateTimeFormat("en-CA", {
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit",
		hourCycle: "h23",
		timeZone: "UTC"
	}).formatToParts(date);
	const get = (type) => parts.find((part) => part.type === type)?.value || "";
	return `${get("year")}-${get("month")}-${get("day")} ${get("hour")}:${get("minute")}:${get("second")}`;
}
export { isDateOnly as a, formatDynamicDate as i, formatDateI18nWithTime as n, formatDateToYYYYMMDD as r, formatDateI18n as t };
