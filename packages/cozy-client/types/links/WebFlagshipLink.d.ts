import CozyLink from './CozyLink';
export default class WebFlagshipLink extends CozyLink {
    webviewIntent: import("cozy-intent").WebviewService;
    /**
     * @param {object} [options] - Options
     * @param  {import('cozy-intent').WebviewService} [options.webviewIntent] - The webview's intent reference
     */
    constructor({ webviewIntent }?: {
        webviewIntent?: import('cozy-intent').WebviewService;
    });
    registerClient(client: any): void;
    reset(): Promise<void>;
    request(operation: any, options: any, result: any, forward: any): Promise<boolean>;
    persistCozyData(data: any, forward: any): Promise<void>;
}
