import CozyClient from '../CozyClient';
export type Assistant = {
    /**
     * - Name of the assistant
     */
    name: string;
    /**
     * - Prompt for the assistant
     */
    prompt: string;
    /**
     * - Optional icon for the assistant
     */
    icon?: string;
    /**
     * - Model identifier
     */
    model: string;
    /**
     * - Provider's base URL
     */
    baseUrl: string;
    /**
     * - API key for authentication
     */
    apiKey?: string;
    /**
     * - ID of the provider
     */
    providerId: string;
    /**
     * - Display name of the provider, used to
     * name the account. Defaults to the provider id.
     */
    providerName?: string;
};
/**
 * Creates a new assistant with the provided data.
 *
 * @param {CozyClient} client - An instance of CozyClient
 * @param {Assistant} assistantData - Data for the new assistant
 * @returns {Promise<Assistant>} - A promise that resolves with the created assistant document
 * @throws {Error} - Throws an error if the creation fails
 */
export declare const createAssistant: (client: CozyClient, assistantData: Assistant) => Promise<Assistant>;
/**
 * Deletes an assistant by its ID.
 *
 * @param {CozyClient} client - An instance of CozyClient
 * @param {string} assistantId - The ID of the assistant to delete
 * @returns {Promise<void>} - A promise that resolves when the assistant is deleted
 * @throws {Error} - Throws an error if the deletion fails
 */
export declare const deleteAssistant: (client: CozyClient, assistantId: string) => Promise<void>;
/**
 * Edit assistant with the provided data.
 *
 * @param {CozyClient} client - An instance of CozyClient
 * @param {string} assistantId - ID of existed assistant
 * @param {Assistant} assistantData - Data for the editted assistant
 * @returns {Promise<void>} - A promise that resolves when the assistant is edited
 * @throws {Error} - Throws an error if the edition fails
 */
export declare const editAssistant: (client: CozyClient, assistantId: string, assistantData: Assistant) => Promise<void>;
