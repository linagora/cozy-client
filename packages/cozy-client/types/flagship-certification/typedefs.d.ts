/**
 * @typedef {string} jws - A JSON Web Signature
 */
export type jws = string;
export type base64string = string;
export type AttestationResult = {
    platform: string;
    attestation: jws | base64string;
    keyId?: string;
    issuer?: string;
};
export type CertificationConfig = {
    cloudProjectNumber: string;
};
/**
 * @typedef {string} base64string - A JSON Web Signature
 */
/**
 * @typedef {object} AttestationResult - An app attestation from the app store
 * @property {string} platform
 * @property {jws|base64string} attestation
 * @property {string} [keyId]
 * @property {string} [issuer]
 */
/**
 * @typedef {object} CertificationConfig - Configuration to access the stores certification API
 * @property {string} cloudProjectNumber
 */
declare const _default: {};
export default _default;
