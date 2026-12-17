import CozyClient from '../CozyClient';
/**
 * Verify app's identity and integrity so the Stack can trust it
 * Verification is done on Stack side by using information from the app's store (Google Play or Apple AppStore)
 *
 * @param {import("./typedefs").CertificationConfig} certificationConfig - the required configuration to access the stores API
 * @param {CozyClient} client - the CozyClient instance
 */
export declare const certifyFlagship: (certificationConfig: import("./typedefs").CertificationConfig, client: CozyClient) => Promise<void>;
