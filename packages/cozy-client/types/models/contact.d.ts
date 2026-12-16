export declare const CONTACTS_DOCTYPE = "io.cozy.contacts";
export type FullnameAttributes = 'namePrefix' | 'givenName' | 'additionalName' | 'familyName' | 'nameSuffix';
/**
 * @typedef {'namePrefix'|'givenName'|'additionalName'|'familyName'|'nameSuffix'} FullnameAttributes
 */
export declare const getPrimaryOrFirst: (property: any) => (obj: any) => any;
/**
 * Returns the initials of the contact.
 *
 * @param {import('../types').IOCozyContact} contact - A contact
 * @returns {string} - the contact's initials
 */
export declare const getInitials: (contact: import('../types').IOCozyContact) => string;
/**
 * Returns the contact's main email
 *
 * @param {Partial<import('../types').IOCozyContact>} contact - A contact
 * @returns {string} - The contact's main email
 */
export declare const getPrimaryEmail: (contact: Partial<import('../types').IOCozyContact>) => string;
/**
 * Returns the contact's main cozy
 *
 * @param {Partial<import('../types').IOCozyContact>} contact - A contact
 * @returns {string} - The contact's main cozy
 */
export declare const getPrimaryCozy: (contact: Partial<import('../types').IOCozyContact>) => string;
/**
 * Returns the contact's main cozy url without protocol
 *
 * @param {Partial<import('../types').IOCozyContact>} contact - A contact
 * @returns {string} - The contact's main cozy url
 */
export declare const getPrimaryCozyDomain: (contact: Partial<import('../types').IOCozyContact>) => string;
/**
 * Returns the contact's main phone number
 *
 * @param {import('../types').IOCozyContact} contact - A contact
 * @returns {string} - The contact's main phone number
 */
export declare const getPrimaryPhone: (contact: import('../types').IOCozyContact) => string;
/**
 * Returns the contact's main address
 *
 * @param {import('../types').IOCozyContact} contact - A contact
 * @returns {string} - The contact's main address
 */
export declare const getPrimaryAddress: (contact: import('../types').IOCozyContact) => string;
/**
 * Makes fullname from contact name
 *
 * @param {Partial<import('../types').IOCozyContact>} contact - A contact
 * @param {{ attributesFullname: FullnameAttributes[] }} [opts] - Options
 * @returns {string} - The contact's fullname
 */
export declare const makeFullname: (contact: Partial<import('../types').IOCozyContact>, opts?: {
    attributesFullname: FullnameAttributes[];
}) => string;
/**
 * Returns the contact's fullname
 *
 * @param {import('../types').IOCozyContact} contact - A contact
 * @returns {string} - The contact's fullname
 */
export declare const getFullname: (contact: import('../types').IOCozyContact) => string;
/**
 * Makes displayName from contact data
 *
 * @param {Partial<import('../types').IOCozyContact>} contact - A contact
 * @param {{ attributesFullname: FullnameAttributes[] }} [opts] - Options
 * @returns {string} - The contact's displayName
 */
export declare const makeDisplayName: (contact: Partial<import('../types').IOCozyContact>, opts?: {
    attributesFullname: FullnameAttributes[];
}) => string;
/**
 * Returns a display name for the contact
 *
 * @param {import('../types').IOCozyContact} contact - A contact
 * @returns {string} - the contact's display name
 **/
export declare const getDisplayName: (contact: import('../types').IOCozyContact) => string;
/**
 * Makes 'byFamilyNameGivenNameEmailCozyUrl' index of a contact
 *
 * @param {Partial<import('../types').IOCozyContact>} contact - A contact
 * @returns {string} - the contact's 'byFamilyNameGivenNameEmailCozyUrl' index
 */
export declare const makeDefaultSortIndexValue: (contact: Partial<import('../types').IOCozyContact>) => string;
/**
 * Returns 'byFamilyNameGivenNameEmailCozyUrl' index of a contact
 *
 * @param {import('../types').IOCozyContact} contact - A contact
 * @returns {string} - the contact's 'byFamilyNameGivenNameEmailCozyUrl' index
 */
export declare const getDefaultSortIndexValue: (contact: import('../types').IOCozyContact) => string;
/**
 * Returns 'byFamilyNameGivenNameEmailCozyUrl' index of a contact
 *
 * @deprecated Prefer to use getDefaultSortIndexValue.
 * @param {import('../types').IOCozyContact} contact - A contact
 * @returns {string} - the contact's 'byFamilyNameGivenNameEmailCozyUrl' index
 */
export declare const getIndexByFamilyNameGivenNameEmailCozyUrl: (contact: import('../types').IOCozyContact) => string;
/**
 * Whether the document is a contact
 *
 * @param {import('../types').CozyClientDocument} doc - A document (from io.cozy.something, or com.bitwarden or anything else)
 * @returns {boolean}
 */
export declare const isContact: (doc: import('../types').CozyClientDocument) => boolean;
/**
 * Removed unwanted characters on contact's formatted address
 *
 * @param {string} formattedAddress - The contact's formatted address
 * @returns {string}
 */
export declare const cleanFormattedAddress: (formattedAddress: string) => string;
/**
 * Returns the contact's formatted address
 *
 * @param {import('../types').ContactAddress} address - A contact address
 * @param {function} t - Translate function
 * @returns {string} - The contact's formatted address
 */
export declare const getFormattedAddress: (address: import('../types').ContactAddress, t: Function) => string;
/**
 * Update fullname, displayName and Index values of a contact
 *
 * @param {Partial<import('../types').IOCozyContact>} contact - an io.cozy.contact document
 * @returns {object} an io.cozy.contact document
 */
export declare const updateIndexFullNameAndDisplayName: (contact: Partial<import('../types').IOCozyContact>) => object;
