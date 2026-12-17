/**
 * @param {string} lang - fr, en, etc
 * @returns {{ t: Function, polyglot: { has: (key: string) => boolean }, lang: string }}
 */
export declare const getLocalizer: (lang: string) => {
    t: Function;
    polyglot: {
        has: (key: string) => boolean;
    };
    lang: string;
};
