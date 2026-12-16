/**
 * @param {string} lang - fr, en, etc
 * @returns {(label: string, opts?: {smart_count?: number}) => string}
 */
declare const getBoundT: (lang: string) => (label: string, opts?: {
    smart_count?: number;
}) => string;
/**
 * @param {string} lang - fr, en, etc
 * @returns {Function} - localization function
 */
declare const getLocalizer: (lang: string) => Function;
export { getBoundT, getLocalizer };
