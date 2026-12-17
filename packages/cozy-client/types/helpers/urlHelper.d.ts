export declare const ensureFirstSlash: (path: any) => any;
/**
 * generateWebLink - Construct a link to a web app
 *
 * This function does not get its cozy url from a CozyClient instance so it can
 * be used to build urls that point to other Cozies than the user's own Cozy.
 * This is useful when pointing to the Cozy of the owner of a shared note for
 * example.
 *
 * @param {object} options               Object of options
 * @param {string}   options.cozyUrl       Base URL of the cozy, eg. cozy.tools or test.mycozy.cloud
 * @param {Array}    [options.searchParams]  Array of search parameters as [key, value] arrays, eg. ['username', 'bob']
 * @param {string}   [options.pathname]      Path to a specific part of the app, eg. /public
 * @param {string}   [options.hash]          Path inside the app, eg. /files/test.jpg
 * @param {string}   [options.slug]          Slug of the app
 * @param {string}   [options.subDomainType] Whether the cozy is using flat or nested subdomains. Defaults to flat.
 *
 * @returns {string} Generated URL
 */
export declare const generateWebLink: ({ cozyUrl, searchParams: searchParamsOption, pathname, hash, slug, subDomainType }: {
    cozyUrl: string;
    searchParams?: any[];
    pathname?: string;
    hash?: string;
    slug?: string;
    subDomainType?: string;
}) => string;
/**
 * Deconstruct the given link in order to retrieve useful data like Cozy's name, domain, or slug
 *
 * The given link MUST contain a slug
 *
 * @param {string} webLink - link to deconstruct. It should be a link from a Cozy and containing a slug
 * @param {import("../types").SubdomainType} [subDomainType=flat] - whether the cozy is using flat or nested subdomains.
 * @returns {import("../types").CozyLinkData} Deconstructed link
 */
export declare const deconstructCozyWebLinkWithSlug: (webLink: string, subDomainType?: import("../types").SubdomainType) => import("../types").CozyLinkData;
/**
 * Check that a path taken from a URL (a query parameter, the hash of a
 * redirect link) stays inside the app once given to a router's navigate()
 *
 * The path must start with a single '/', also once dot segments are resolved,
 * and contain no backslash, tab or newline: react-router 6 resolves '//host'
 * and '/\host' to another origin, and URL parsing drops tabs and newlines
 * ('/\t/host') and resolves dot segments ('/..//host', '/%2e%2e//host').
 *
 * @param {any} path - Path to check
 * @returns {boolean} true if the path is a non-empty string that stays inside the app, false otherwise (including an empty or missing path)
 */
export declare const isInAppPath: (path: any) => boolean;
/**
 * Deconstruct the given redirect link in order to retrieve slug, pathname and hash
 *
 * @param {string} redirectLink - redirect link to deconstruct (i.e. 'drive/public/#/folder/SOME_ID')
 * @returns {import("../types").RedirectLinkData} Deconstructed link
 * @throws {InvalidRedirectLinkError} Thrown when the slug is invalid or the hash is not a path inside the app (it must start with a single '/', also once dot segments are resolved, and contain no backslash, tab or newline)
 */
export declare const deconstructRedirectLink: (redirectLink: string) => import("../types").RedirectLinkData;
export declare class InvalidRedirectLinkError extends Error {
    redirectLink: any;
    constructor(redirectLink: any);
}
export declare class InvalidProtocolError extends Error {
    url: any;
    constructor(url: any);
}
export declare class BlockedCozyError extends Error {
    url: any;
    constructor(url: any);
}
export declare class InvalidCozyUrlError extends Error {
    url: any;
    constructor(url: any);
}
/**
 * rootCozyUrl - Get the root URL of a Cozy from more precise ones
 *
 * The goal is to allow users to use any URL copied from their browser as their
 * Cozy URL rather than trying to explain to them what we expect (e.g. when
 * requesting the Cozy URL to connect an app).
 * If we can't get the root URL either because there's no Cozy or the domain
 * does not exist or anything else, we'll throw an InvalidCozyUrlError.
 * Also, since we communicate only via HTTP or HTTPS, we'll throw an
 * InvalidProtocolError if any other protocol is used.
 *
 * This function expects a fully qualified URL thus with a protocol and a valid
 * hostname. If your application accepts Cozy intances as input (e.g. `claude`
 * when the Cozy can be found at `https://claude.mycozy.cloud`), it is your
 * responsibility to add the appropriate domain to the hostname before calling
 * this function.
 *
 * Examples:
 *
 * 1. getting the root URL when your user gives you its instance name
 *
 *   const userInput = 'claude'
 *   const rootUrl = await rootCozyUrl(new URL(`https://${userInput}.mycozy.cloud`))
 *   // → returns new URL('https://claude.mycozy.cloud')
 *
 * 2. getting the root URL when your user gives you a Cozy Drive URL
 *
 *   const userInput = 'https://claude-drive.mycozy.cloud/#/folder/io.cozy.files.root-dir'
 *   const rootUrl = await rootCozyUrl(new URL(userInput))
 *   // → returns new URL('https://claude.mycozy.cloud')
 *
 * 3. getting the root URL when the Cozy uses nested sub-domains
 *
 *   const userInput = 'http://photos.camille.nimbus.com:8080/#/album/1234567890'
 *   const rootCozyUrl = await rootCozyUrl(new URL(userInput))
 *   // → returns new URL('http://camille.nimbus.com:8080')
 *
 * @param {URL} url The URL from which we'll try to get the root Cozy URL
 *
 * @returns {Promise<URL>} The root Cozy URL
 */
export declare const rootCozyUrl: (url: URL) => Promise<URL>;
/**
 * Check if the given value is an absolute URL using the http or https protocol
 *
 * @param {any} value - Value to check
 * @returns {boolean} true if the value is an absolute http(s) URL
 */
export declare const isHttpUrl: (value: any) => boolean;
export type RegistrationDetails = {
    /**
     * - The Cozy's root URL
     */
    rootUrl: URL;
    /**
     * - True if the Cozy's uses OIDC for login
     */
    isOIDC: boolean;
};
/**
 * @typedef {object} RegistrationDetails
 * @property {URL} rootUrl - The Cozy's root URL
 * @property {boolean} isOIDC - True if the Cozy's uses OIDC for login
 */
/**
 * registrationDetails - Get the root URL and prelogin info of a Cozy from more
 * precise ones
 *
 * The goal is to allow users to use any URL copied from their browser as their
 * Cozy URL rather than trying to explain to them what we expect (e.g. when
 * requesting the Cozy URL to connect an app).
 * If we can't get the root URL either because there's no Cozy or the domain
 * does not exist or anything else, we'll throw an InvalidCozyUrlError.
 * Also, since we communicate only via HTTP or HTTPS, we'll throw an
 * InvalidProtocolError if any other protocol is used.
 *
 * This function expects a fully qualified URL thus with a protocol and a valid
 * hostname. If your application accepts Cozy intances as input (e.g. `claude`
 * when the Cozy can be found at `https://claude.mycozy.cloud`), it is your
 * responsibility to add the appropriate domain to the hostname before calling
 * this function.
 *
 * Examples:
 *
 * 1. getting the root URL when your user gives you its instance name
 *
 *   const userInput = 'claude'
 *   const details = await fetchRegistrationDetails(new URL(`https://${userInput}.mycozy.cloud`))
 *   // → returns { rootUrl: new URL('https://claude.mycozy.cloud'), isOIDC: false }
 *
 * 2. getting the root URL when your user gives you a Cozy Drive URL
 *
 *   const userInput = 'https://claude-drive.mycozy.cloud/#/folder/io.cozy.files.root-dir'
 *   const rootUrl = await fetchRegistrationDetails(new URL(userInput))
 *   // → returns { rootUrl: new URL('https://claude.mycozy.cloud'), isOIDC: false }
 *
 * 3. getting the root URL when the Cozy uses nested sub-domains
 *
 *   const userInput = 'http://photos.camille.nimbus.com:8080/#/album/1234567890'
 *   const rootCozyUrl = await fetchRegistrationDetails(new URL(userInput))
 *   // → returns { rootUrl: new URL('http://camille.nimbus.com:8080'), isOIDC: false }
 *
 * 4. getting the root URL when your user gives you an instance from OIDC partners
 *
 *   const details = await fetchRegistrationDetails(new URL(`https://alice.someoidcpartener.com`))
 *   // → returns { rootUrl: new URL('https://alice.someoidcpartener.com'), isOIDC: true }
 *
 * @param {URL} url The URL from which we'll try to get the root Cozy URL
 *
 * @returns {Promise<RegistrationDetails>} The root Cozy URL
 */
export declare const fetchRegistrationDetails: (url: URL) => Promise<RegistrationDetails>;
