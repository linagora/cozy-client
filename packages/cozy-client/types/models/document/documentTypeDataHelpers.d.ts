/**
 * @param {import("../../types").QualificationAttributes} item - Qualification item
 * @returns {import("../../types").Theme|undefined}
 */
export declare const getThemeByItem: (item: import("../../types").QualificationAttributes) => import("../../types").Theme | undefined;
/**
 * Check if a qualification is a note
 *
 * @param {import("../../types").QualificationAttributes} item - Qualification item
 * @returns {boolean}
 */
export declare const isQualificationNote: (item: import("../../types").QualificationAttributes) => boolean;
