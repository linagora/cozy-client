export declare const withIgnoreConsoleWarn: (callback: any) => Promise<void>;
export declare const withIgnoreConsoleError: (callback: any) => Promise<void>;
/**
 * Override console.warn and error to throw
 */
export declare const setupConsoleToThrow: () => void;
