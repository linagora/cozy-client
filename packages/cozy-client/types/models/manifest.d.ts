export declare const ROLE_IDENTIFIER = "identifier";
/**
 * Legacy login fields declared by some konnectors
 */
export declare const legacyLoginFields: string[];
/**
 * Filters unauthorized categories. Defaults to ['others'] if no suitable category.
 *
 * @param {Array<Object>} categories - Array of categories
 * @returns {Array<Object>} sanitized categories
 */
export declare function sanitizeCategories(categories: Array<any>): Array<any>;
export declare function areTermsValid(terms: any): boolean;
export declare function isPartnershipValid(partnership: any): boolean;
/**
 * Normalize app manifest, retro-compatibility for old manifests
 *
 * @param  {import('../types').Manifest} manifest - app manifest to normalize
 * @returns {import('../types').SanitizedManifest}
 */
export declare function sanitize(manifest: import('../types').Manifest): import('../types').SanitizedManifest;
/**
 * Ensures that fields has at least one field with the role 'identifier'
 *
 * @param  {import('../types').ManifestFields} fields - Manifest fields
 * @returns {import('../types').ManifestFields} - Sanitized manifest fields
 */
export declare const sanitizeIdentifier: (fields: import('../types').ManifestFields) => import('../types').ManifestFields;
/**
 * Returns the key for the field having the role=identifier attribute
 *
 * @param  {import('../types').ManifestFields} fields Konnector fields
 * @returns {String|null}  The key for the identifier field, example 'login'
 */
export declare const getIdentifier: (fields?: import('../types').ManifestFields) => string | null;
