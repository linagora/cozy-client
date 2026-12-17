export type InstanceInfo = Record<string, any>;
export type ContextInfo = Record<string, any>;
export type DiskUsageInfo = Record<string, any>;
export type SettingsInfo = {
    /**
     * - Object returned by /settings/context
     */
    context: ContextInfo;
    /**
     * - Object returned by /settings/instance
     */
    instance: InstanceInfo;
    /**
     * - Object returned by /settings/disk-usage
     */
    diskUsage: DiskUsageInfo;
};
/**
 * @typedef {Record<string, any>} InstanceInfo
 * @typedef {Record<string, any>} ContextInfo
 * @typedef {Record<string, any>} DiskUsageInfo
 */
/**
 * @typedef SettingsInfo
 * @property {ContextInfo} context - Object returned by /settings/context
 * @property {InstanceInfo} instance - Object returned by /settings/instance
 * @property {DiskUsageInfo} diskUsage - Object returned by /settings/disk-usage
 */
export declare const isSelfHosted: (instanceInfo: any) => boolean;
export declare const arePremiumLinksEnabled: (instanceInfo: any) => boolean;
export declare const isFreemiumUser: (instanceInfo: any) => boolean;
export declare const getUuid: (instanceInfo: any) => any;
/**
 * Returns whether an instance is concerned by our offers
 *
 * @param {SettingsInfo} data Object containing all the results from /settings/*
 * @returns {boolean} Should we display offers
 */
export declare const shouldDisplayOffers: (data: SettingsInfo) => boolean;
/**
 * Returns if an instance has subscribed to one of our offers
 *
 * @param {SettingsInfo} data Object containing all the results from /settings/*
 * @returns {boolean} Does the cozy have offers
 */
export declare const hasAnOffer: (data: SettingsInfo) => boolean;
/**
 * Returns the link to the Premium page on the Cozy's Manager
 *
 * @param {InstanceInfo} instanceInfo - Instance information
 */
export declare const buildPremiumLink: (instanceInfo: InstanceInfo) => string;
/**
 * Checks the value of the password_defined attribute
 *
 * @param {import("../CozyClient").default} client - The CozyClient instance
 * @returns {Promise<boolean>} - Returns the value of the password_defined attribute
 */
export declare const hasPasswordDefinedAttribute: (client: import("../CozyClient").default) => Promise<boolean>;
export type DiskInfosRaw = {
    /**
     * - Space used in GB
     */
    diskQuota: number;
    /**
     * -  Maximum space available in GB
     */
    diskUsage: number;
    /**
     * - Usage percent of the disk
     */
    percentUsage: number;
};
export type DiskInfos = {
    /**
     * - Space used in GB rounded
     */
    humanDiskQuota: string;
    /**
     * - Maximum space available in GB rounded
     */
    humanDiskUsage: string;
    /**
     * - Usage percent of the disk rounded
     */
    percentUsage: string;
};
/**
 * Make human readable information from disk information (usage, quota)
 *
 * @param {number|string} usage - Value in bytes representing the space used
 * @param {number|string} [quota] - Value in bytes representing the maximum space available
 * @returns {DiskInfos} - Return a set of human readable information about disk
 */
export declare const makeDiskInfos: (usage: number | string, quota?: number | string) => DiskInfos;
