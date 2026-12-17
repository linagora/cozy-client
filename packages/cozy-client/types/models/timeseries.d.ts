export type TimeSeries = {
    /**
     * - The type of time series, e.g. 'electricity'
     */
    dataType: string;
    /**
     * - The starting date of the series
     */
    startDate: Date;
    /**
     * - The end date of the series
     */
    endDate: Date;
    /**
     * - The starting date of the series
     */
    endType: Date;
    /**
     * - The data source, e.g. 'enedis.fr'
     */
    source: string;
    /**
     * - The theme used to group time series, e.g. 'energy'
     */
    theme: string;
    /**
     * - An array of objects representing the time series
     */
    series: any[];
};
/**
 * @typedef TimeSeries
 * @property dataType {String} - The type of time series, e.g. 'electricity'
 * @property startDate {Date} - The starting date of the series
 * @property endDate {Date} - The end date of the series
 * @property endType {Date} - The starting date of the series
 * @property source {String} - The data source, e.g. 'enedis.fr'
 * @property theme {String} - The theme used to group time series, e.g. 'energy'
 * @property series {Array} - An array of objects representing the time series
 */
/**
 * Helper to save a time series document.
 *
 * @param {import('../CozyClient').default} client - The CozyClient instance
 *
 
 * @param {TimeSeries} timeseriesOption - The time series to save
 */
export declare const saveTimeSeries: (client: import('../CozyClient').default, timeseriesOption: TimeSeries) => Promise<any>;
export type TimeSeriesJSONAPI = {
    /**
     * - The JSON-API data response
     */
    data: Array<TimeSeries>;
};
/**
 * Helper to retrieve time series by their date interval and source.
 *
 * @param {import('../CozyClient').default} client - The CozyClient instance
 * @param {object} params - The query params
 * @param {Date} params.startDate - The starting date of the series
 * @param {Date} params.endDate - The end date of the series
 * @param {String} params.dataType - The type of time series, e.g. 'electricity'
 * @param {String} params.source - The data source, e.g. 'enedis.fr'
 * @param {number} params.limit - Number of serie items to retrieve
 *
 * @typedef TimeSeriesJSONAPI
 * @property data {Array<TimeSeries>} - The JSON-API data response
 * @returns {Promise<TimeSeriesJSONAPI>} The TimeSeries found by the query in JSON-API format
 */
export declare const fetchTimeSeriesByIntervalAndSource: (client: import('../CozyClient').default, { startDate, endDate, dataType, source, limit }: {
    startDate: Date;
    endDate: Date;
    dataType: string;
    source: string;
    limit: number;
}) => Promise<TimeSeriesJSONAPI>;
