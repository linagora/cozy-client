/**
 * @typedef {'primary' | 'primary-light' | 'primary-dark' | 'secondary' | 'secondary-light' | 'secondary-dark' | 'tertiary' | 'tertiary-light' | 'tertiary-dark' | 'error'} MeasureColor
 */
export type MeasureColor = 'primary' | 'primary-light' | 'primary-dark' | 'secondary' | 'secondary-light' | 'secondary-dark' | 'tertiary' | 'tertiary-light' | 'tertiary-dark' | 'error';
export type MeasureOptions = {
    /**
     * - Mark name used as the start point for performance measurement
     */
    markName: string;
    /**
     * - Measure name that will be displayed in the performance graph. If not provided, markName will be used by default
     */
    measureName?: string;
    /**
     * - Category where the measure will be displayed int he performance graph
     */
    category?: string;
    /**
     * - Category where the measure will be displayed int he performance graph
     */
    color?: MeasureColor;
};
export type PerformanceAPI = {
    measure: (options: MeasureOptions) => void;
    mark: (markName: string) => string;
};
/**
 * @typedef {object} MeasureOptions
 * @property {string} markName - Mark name used as the start point for performance measurement
 * @property {string} [measureName] - Measure name that will be displayed in the performance graph. If not provided, markName will be used by default
 * @property {string} [category] - Category where the measure will be displayed int he performance graph
 * @property {MeasureColor} [color] - Category where the measure will be displayed int he performance graph
 */
/**
 * @typedef {object} PerformanceAPI
 * @property {(options: MeasureOptions) => void} measure
 * @property {(markName: string) => string} mark
 */
declare const _default: {};
export default _default;
