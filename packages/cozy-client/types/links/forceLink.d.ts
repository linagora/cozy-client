export declare const _resetForceStackWarning: () => void;
/**
 * Resolves the effective forceLink target, mapping the deprecated forceStack option onto forceLink:'stack'.
 *
 * @internal
 * @param {{ forceLink?: string, forceStack?: boolean }} [options] - Query options
 * @returns {string|undefined}
 */
export declare const resolveForceLink: (options?: {
    forceLink?: string;
    forceStack?: boolean;
}) => string | undefined;
