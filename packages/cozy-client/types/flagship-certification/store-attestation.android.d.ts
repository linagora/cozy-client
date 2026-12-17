/**
 * Retrieve the app's attestation from the Google Play store
 *
 * @param {string} nonce - the Nonce string retrieved from the stack
 * @param {import("./typedefs").CertificationConfig} certificationConfig - Configuration to access the stores certification API
 * @returns {Promise<import("./typedefs").AttestationResult>} the app's attestation
 */
export declare const getAppAttestationFromStore: (nonce: string, certificationConfig: import("./typedefs").CertificationConfig) => Promise<import("./typedefs").AttestationResult>;
