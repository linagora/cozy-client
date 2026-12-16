import CozyClient from '../CozyClient';
/**
 * Check whether or not the given date is in YYYY-MM-DD format
 *
 * @param {string} date - The date to check
 * @returns {boolean}
 */
export declare const isCorrectDateFormat: (date: string) => boolean;
/**
 * Throw an errror if a DACC parameter is incorrect.
 *
 * @param { import("../types").DACCMeasure} measure - The DACC measure
 */
export declare const checkMeasureParams: (measure: import("../types").DACCMeasure) => void;
/**
 * Send measures to a DACC through a remote doctype
 *
 * @param {CozyClient} client - The CozyClient instance
 * @param {string} remoteDoctype - The remote doctype to use
 * @param {import("../types").DACCMeasure} measure - The DACC measure
 */
export declare const sendMeasureToDACC: (client: CozyClient, remoteDoctype: string, measure: import("../types").DACCMeasure) => Promise<void>;
export type Params = {
    /**
     * - The measure name
     */
    measureName?: string;
    /**
     * - The measure start date
     */
    startDate?: string;
    /**
     * - The measure end date
     */
    endDate?: string;
};
/**
 * Build parameters to request DACC aggregate
 *
 *
 * @typedef Params - The unformatted DACC aggregate params
 * @property {string} [measureName] - The measure name
 * @property {string} [startDate]   - The measure start date
 * @property {string} [endDate]     - The measure end date
 *
 * @param {Params} params - The unformatted DACC aggregate params
 * @returns {import("../types").DACCAggregatesParams}
 */
export declare const buildAggregateParams: (params: Params) => import("../types").DACCAggregatesParams;
/**
 * Send measures to a DACC through a remote doctype
 *
 * @param {CozyClient} client - The CozyClient instance
 * @param {string} remoteDoctype - The remote doctype to use
 * @param {import("../types").DACCAggregatesParams} params - The request params
 * @returns { Promise<import("../types").DACCAggregatesResponse> }
 */
export declare const fetchAggregatesFromDACC: (client: CozyClient, remoteDoctype: string, params: import("../types").DACCAggregatesParams) => Promise<import("../types").DACCAggregatesResponse>;
