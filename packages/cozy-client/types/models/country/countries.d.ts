/**
 * List of countries with their ISO codes
 *
 * @constant
 * @type {import('../../types').CountryISO[]}
 */
export declare const COUNTRIES_ISO: import('../../types').CountryISO[];
/**
 * Check if a country code translation is valid
 *
 * @param {string} lang - Language of country names
 * @param {string} val - Country code
 * @returns {boolean} - True if the translation is valid, false otherwise
 */
export declare const isValidCountryCodeTranslation: (lang: string, val: string) => boolean;
/**
 * Check if a country code is an ISO 3166-1 alpha-3 code
 *
 * @param {string} code - The country code
 * @returns {boolean} - True if the code is an ISO 3166-1 alpha-3 code, false otherwise
 */
export declare const isCountryCodeAlpha3: (code: string) => boolean;
/**
 * Check if a country code is an ISO 3166-1 alpha-2 code
 *
 * @param {string} code - The country code
 * @returns {boolean} - True if the code is an ISO 3166-1 alpha-2 code, false otherwise
 */
export declare const isCountryCodeAlpha2: (code: string) => boolean;
/**
 * Check if a country code is valid
 *
 * @param {string} code - The country code
 * @returns {boolean} - True if the code is valid, false otherwise
 */
export declare const checkCountryCode: (code: string) => boolean;
/**
 * Get all countries with all their information (ISO codes, names)
 *
 * @param {string} lang - Language of country names
 * @returns {import('../../types').Country[]} - List of countries
 */
export declare const getAllCountries: (lang: string) => import('../../types').Country[];
/**
 * Get country name by its ISO 3166-1 (alpha-2, alpha-3 or numeric code)
 *
 * @param {string|number} code - ISO 3166-1 alpha-2, alpha-3 or numeric code
 * @param {object} options - Options
 * @param {string} options.lang - Language of country names
 * @returns {string|null} - Country name or null if not found
 */
export declare const getCountryNameByCodeISO: (code: string | number, { lang }?: {
    lang: string;
}) => string | null;
/**
 * Get all country names
 *
 * @param {string} lang - Language of country names
 * @returns {string[]} - List of country names
 */
export declare const getAllCountryNames: (lang: string) => string[];
/**
 * @param {string} countryCode - ISO 3166-1 alpha-2 (eg. fr, us, etc)
 * @returns {string} - Emoji of country
 */
export declare const getEmojiByCountry: (countryCode: string) => string;
