/**
 * Opens a ReactNative InAppBrowser
 * and resolves with the URL containing
 * the token
 *
 * When the user close the InAppBrowser, the promise
 * rejects with USER_CANCELED message
 *
 * When the redirection URL contains `error=access_denied`
 * the promise rejects with USER_CANCELED message. This means
 * that the user closed the authorization popup
 *
 * @param {string} url
 * @returns {Promise}
 * @throws Will throw an "USER_CANCELED" message when the user cancel the authorization process
 */
export declare const authenticateWithReactNativeInAppBrowser: (url: string) => Promise<any>;
export declare const authFunction: typeof authenticateWithReactNativeInAppBrowser;
