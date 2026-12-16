export type QualificationAttributes = {
    /**
     * - The qualification icon.
     */
    icon?: string;
    /**
     * - The qualification label.
     */
    label?: string;
    /**
     * - The document purpose.
     */
    purpose?: string;
    /**
     * - The activity field of the document source.
     */
    sourceCategory?: string;
    /**
     * - The sub-activity field of the document source.
     */
    sourceSubCategory?: string;
    /**
     * - On what is about the document.
     */
    subjects?: Array<string>;
};
/**
 * @typedef {object} QualificationAttributes
 * @property {string} [icon] - The qualification icon.
 * @property {string} [label] - The qualification label.
 * @property {string} [purpose] - The document purpose.
 * @property {string} [sourceCategory] - The activity field of the document source.
 * @property {string} [sourceSubCategory] - The sub-activity field of the document source.
 * @property {Array<string>} [subjects] - On what is about the document.
 */
/**
 * This class is used to create document Qualification, i.e. metadata
 * attributes used to describe the document.
 * The qualifications model is stored in the assets, associating
 * labels to attributes, namely: purpose, sourceCategory, sourceSubCategory
 * and subjects.
 * A qualification can be customized accordingly to rules detailed in
 * the checkValueAttributes method.
 */
export declare class Qualification {
    /**
     * @type {string}
     */
    icon: string;
    /**
     * @type {string?}
     */
    label: string | null;
    /**
     * @type {string?}
     */
    purpose: string | null;
    /**
     * @type {string?}
     */
    sourceCategory: string | null;
    /**
     * @type {string?}
     */
    sourceSubCategory: string | null;
    /**
     * @type {Array<string>?}
     */
    subjects: Array<string> | null;
    /**
     * @param {string} label - The qualification label
     * @param {QualificationAttributes} attributes - Qualification's attributes
     */
    constructor(label: string, attributes?: QualificationAttributes);
    /**
     * Check the given qualification attributes respects the following rules:
     *   - For the given label, if a purpose, sourceCategory or sourceSubCategory
     *     attribute is defined in the model, it must match the given qualification.
     *   - If not defined in the model for the label, a custom purpose, sourceCategory or
     *     sourceSubCategory value can be defined, if it exist in their respective
     *     known values list.
     *   - For the given label, if subjects are defined in the model, they must be included
     *     in the given qualification.
     *   - If extra subjects are set, they should exist in the known values.
     *
     * @param {QualificationAttributes} attributes - The qualification attributes to check
     */
    checkAttributes(attributes: QualificationAttributes): void;
    /**
     * Set purpose to the qualification.
     *
     * @param {string} purpose - The purpose to set.
     * @returns {Qualification} The Qualification object.
     */
    setPurpose(purpose: string): Qualification;
    /**
     * Set sourceCategory to the qualification.
     *
     * @param {string} sourceCategory - The sourceCategory to set.
     * @returns {Qualification} The Qualification object.
     */
    setSourceCategory(sourceCategory: string): Qualification;
    /**
     * Set sourceSubCategory to the qualification.
     *
     * @param {string} sourceSubCategory - The sourceSubCategory to set.
     * @returns {Qualification} The Qualification object.
     */
    setSourceSubCategory(sourceSubCategory: string): Qualification;
    /**
     * Set subjects to the qualification.
     *
     * @param {Array} subjects - The subjects to set.
     * @returns {Qualification} The Qualification object.
     */
    setSubjects(subjects: any[]): Qualification;
    /**
     * Set icon to the qualification.
     *
     * @param {string} icon - The icon to set.
     * @returns {Qualification} The Qualification object.
     */
    setIcon(icon: string): Qualification;
    /**
     * Returns the qualification attributes
     *
     * @returns {QualificationAttributes} The qualification attributes
     */
    toQualification(): QualificationAttributes;
}
export declare namespace Qualification {
    var getByLabel: (label: string) => Qualification;
}
/**
 * Set the qualification to the document metadata
 *
 * @template T
 * @param {T & object} document - The document to set the qualification
 * @param {Qualification|QualificationAttributes} qualification - The qualification to set
 * @returns {T & object} - The qualified document
 */
export declare const setQualification: <T>(document: T & object, qualification: Qualification | QualificationAttributes) => T & object;
/**
 * Helper to get the qualification from a document
 *
 * @param {{ metadata?: { qualification?: Qualification|QualificationAttributes }, [key: string]: any }} document - The document
 * @returns {QualificationAttributes|null} - The document qualification
 */
export declare const getQualification: (document: {
    metadata?: {
        qualification?: Qualification | QualificationAttributes;
    };
    [key: string]: any;
}) => QualificationAttributes | null;
/**
 * Helper to get the icon name from a qualification label
 *
 * @param {string} label - The qualification label
 * @returns {import('../../types').IconQualificationLabels|string} - The icon name
 */
export declare const getIconByLabel: (label: string) => import('../../types').IconQualificationLabels | string;
/**
 * @param {string} label - The qualification label
 * @returns {boolean}
 */
export declare const isSupportedQualification: (label: string) => boolean;
/**
 * @param {{ metadata?: { qualification?: Qualification|QualificationAttributes }, [key: string]: any }} document - The document
 * @returns {boolean}
 */
export declare const hasSupportedQualification: (document: {
    metadata?: {
        qualification?: Qualification | QualificationAttributes;
    };
    [key: string]: any;
}) => boolean;
