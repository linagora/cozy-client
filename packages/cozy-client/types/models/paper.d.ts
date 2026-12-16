export type IOCozyFile = import("../types").IOCozyFile;
export declare const KNOWN_DATE_METADATA_NAMES: string[];
export declare const KNOWN_INFORMATION_METADATA_NAMES: string[];
export declare const KNOWN_OTHER_METADATA_NAMES: string[];
export declare const KNOWN_BILLS_ATTRIBUTES_NAMES: string[];
/**
 * @param {IOCozyFile} file - io.cozy.files document
 * @returns {boolean}
 * @description Tells if a given file matches one of the known types of expiring papers
 */
export declare const isExpiring: (file: IOCozyFile) => boolean;
/**
 * @param {IOCozyFile} file - io.cozy.files document
 * @returns {Date | null} Expiration date
 * @description Computes et returns the expiration date of the given file, or null if it is not expiring
 */
export declare const computeExpirationDate: (file: IOCozyFile) => Date | null;
/**
 * @param {IOCozyFile} file - io.cozy.files document
 * @returns {Date | null} Expiration notice date
 * @description Computes et returns the expiration notice date of the given file, or null if it is not expiring
 */
export declare const computeExpirationNoticeDate: (file: IOCozyFile) => Date | null;
/**
 * @param {IOCozyFile} file - io.cozy.files document
 * @returns {string | null} Expiration notice link
 * @description Computes and returns the expiration notice link of the given file, or null if it has none
 */
export declare const computeExpirationNoticeLink: (file: IOCozyFile) => string | null;
/**
 * @param {IOCozyFile} file - io.cozy.files document
 * @returns {boolean}
 * @description Tells if the given file is expiring and if today is after its expiration date
 */
export declare const isExpired: (file: IOCozyFile) => boolean;
/**
 * @param {IOCozyFile} file - io.cozy.files document
 * @returns {boolean}
 * @description Tells if the given file is expiring and if today is between its expiration notice date and its expiration date
 */
export declare const isExpiringSoon: (file: IOCozyFile) => boolean;
/**
 * @param {Object} params -
 * @param {Object} params.metadata - An io.cozy.files metadata object
 * @param {string} params.knownMetadataPath - Path of the metadata
 * @param {string | null} [params.value] - Value of the metadata
 * @returns {{ name: string, value: string | null }} displayable metadata
 */
export declare const makeMetadataQualification: ({ metadata, knownMetadataPath, value }: {
    metadata: any;
    knownMetadataPath: string;
    value?: string | null;
}) => {
    name: string;
    value: string | null;
};
/**
 * @param {Object} metadata - An io.cozy.files metadata object
 * @returns {{ name: string, value: string | null }[]} Array of displayable metadata
 * @description Select and format displayable metadata of a paper
 */
export declare const formatMetadataQualification: (metadata: any) => {
    name: string;
    value: string | null;
}[];
export type MetadataQualificationType = ('date' | 'information' | 'contact' | 'other' | 'bills');
/**
 * @typedef {('date' | 'information' | 'contact' | 'other' | 'bills')} MetadataQualificationType
 */
/**
 * @param {string} metadataName - A metadata name
 * @returns {MetadataQualificationType | null} The type of the metadata
 * @description Returns the type of the metatada from a metadata name
 */
export declare const getMetadataQualificationType: (metadataName: string) => MetadataQualificationType | null;
/**
 * @param {string} name - The name of a metadata of type date like 'expirationDate' or 'shootingDate'
 * @param {Object} options - Options
 * @param {string} options.lang - Lang requested for the translation like 'fr' or 'en'
 * @returns {string} Translated name for the metadata
 */
export declare const getTranslatedNameForDateMetadata: (name: string, { lang }: {
    lang: string;
}) => string;
/**
 * @param {string} value - The value of a metadata of type date
 * @param {Object} options - Options
 * @param {string} options.lang - Lang requested for the translation
 * @param {function} options.f - Date formatting function
 * @returns {string} Formatted and translated value for the metadata
 */
export declare const formatDateMetadataValue: (value: string, { lang, f }: {
    lang: string;
    f: Function;
}) => string;
/**
 * @param {string} name - The name of a metadata of type information like 'national_id_card' or 'fine'
 * @param {Object} options - Options
 * @param {string} options.lang - Lang requested for the translation
 * @param {string} options.qualificationLabel - The qualification label of the metadata
 * @returns {string} Translated name for the metadata
 */
export declare const getTranslatedNameForInformationMetadata: (name: string, { lang, qualificationLabel }: {
    lang: string;
    qualificationLabel: string;
}) => string;
/**
 * @param {string} value - The value of a metadata of type information
 * @param {Object} options - Options
 * @param {string} options.lang - Lang requested for the translation
 * @param {string} options.name - The name of the metadata
 * @param {string} options.qualificationLabel - The qualification label of the metadata
 * @returns {string} Formatted and translated value for the metadata
 */
export declare const formatInformationMetadataValue: (value: string, { lang, name, qualificationLabel }: {
    lang: string;
    name: string;
    qualificationLabel: string;
}) => string;
/**
 * @param {string} name - The name of a metadata of type other like 'page' or 'qualification'
 * @param {Object} options - Options
 * @param {string} options.lang - Lang requested for the translation
 * @returns {string} Translated name for the metadata
 */
export declare const getTranslatedNameForOtherMetadata: (name: string, { lang }: {
    lang: string;
}) => string;
/**
 * @param {string} value - The value of a metadata of type other
 * @param {Object} options - Options
 * @param {string} options.lang - Lang requested for the translation
 * @param {string} options.name - The name of the metadata
 * @returns {string} Formatted and translated value for the metadata
 */
export declare const formatOtherMetadataValue: (value: string, { lang, name }: {
    lang: string;
    name: string;
}) => string;
/**
 * @param {Object} options - Options
 * @param {string} options.lang - Lang requested for the translation
 * @returns {string} Translated name for contact
 */
export declare const getTranslatedNameForContact: ({ lang }: {
    lang: string;
}) => string;
/**
 * @param {import("../types").IOCozyContact[]} contacts - An array of contact
 * @returns {string} Formatted and translated value of an array of contact
 */
export declare const formatContactValue: (contacts: import("../types").IOCozyContact[]) => string;
/**
 * @param {Object} options - Options
 * @param {string} options.lang - Lang requested for the translation
 * @returns {string}
 */
export declare const makeExpiredMessage: ({ lang }: {
    lang: string;
}) => string;
/**
 * @param {string} expirationDate - Expiration date
 * @param {Object} options - Options
 * @param {string} options.lang - Lang requested for the translation
 * @returns {string}
 */
export declare const makeExpiresInMessage: (expirationDate: string, { lang }: {
    lang: string;
}) => string;
/**
 * @param {string} expirationDate - Expiration date
 * @param {Object} options - Options
 * @param {string} options.lang - Lang requested for the translation
 * @returns {string}
 */
export declare const makeExpirationDescription: (expirationDate: string, { lang }: {
    lang: string;
}) => string;
/**
 * @param {IOCozyFile} file - io.cozy.files document
 * @returns {boolean}
 */
export declare const isForeignPaper: (file: IOCozyFile) => boolean;
