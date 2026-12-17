/**
 * Checks if the instance can auth with OIDC
 *
 * @param {import("../CozyClient").default} client - The CozyClient instance
 * @returns {boolean} - Returns true if the instance can auth with OIDC
 */
export declare const isOIDC: (client: import("../CozyClient").default) => boolean;
/**
 * Checks if the instance can auth with magic link
 *
 * @param {import("../CozyClient").default} client - The CozyClient instance
 * @returns {boolean} - Returns true if the instance can auth with magic link
 */
export declare const isMagicLink: (client: import("../CozyClient").default) => boolean;
