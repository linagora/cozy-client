import CozyClient from '../CozyClient';
export type FileMetadata = {
    /**
     * - File name
     */
    name: string;
    /**
     * - File MIME type
     */
    mime: string;
};
export type ChatMessage = {
    /**
     * - Role of the message sender (e.g., 'system', 'user', 'assistant')
     */
    role: string;
    /**
     * - Content of the message
     */
    content: string;
};
export type ChatCompletionMessage = {
    /**
     * - Message content
     */
    content: string;
    /**
     * - Message role
     */
    role: string;
    /**
     * - Tool calls (if any)
     */
    tool_calls?: any;
    /**
     * - Function call (if any)
     */
    function_call?: any;
};
export type ChatCompletionChoice = {
    /**
     * - Reason for finishing
     */
    finish_reason: string;
    /**
     * - Choice index
     */
    index: number;
    /**
     * - Message content
     */
    message: ChatCompletionMessage;
};
export type ChatCompletionUsage = {
    /**
     * - Number of tokens in completion
     */
    completion_tokens: number;
    /**
     * - Number of tokens in prompt
     */
    prompt_tokens: number;
    /**
     * - Total tokens used
     */
    total_tokens: number;
    /**
     * - Completion tokens details
     */
    completion_tokens_details?: any;
    /**
     * - Prompt tokens details
     */
    prompt_tokens_details?: any;
};
export type ChatCompletionResponse = {
    /**
     * - Completion ID
     */
    id: string;
    /**
     * - Creation timestamp
     */
    created: number;
    /**
     * - Model used (may be null)
     */
    model: string | null;
    /**
     * - Object type
     */
    object: string;
    /**
     * - System fingerprint
     */
    system_fingerprint: string | null;
    /**
     * - Array of completion choices
     */
    choices: ChatCompletionChoice[];
    /**
     * - Token usage statistics
     */
    usage: ChatCompletionUsage;
    /**
     * - Service tier
     */
    service_tier?: string | null;
    /**
     * - Prompt log probabilities
     */
    prompt_logprobs?: any;
    /**
     * - Extra data (e.g., sources)
     */
    extra?: string;
};
export type ChatCompletionOptions = {
    /**
     * - Whether to stream the response
     */
    stream?: boolean;
    /**
     * - Optional model to use
     */
    model?: string;
    /**
     * - Temperature for randomness (0-2)
     */
    temperature?: number;
    /**
     * - Top-p sampling
     */
    top_p?: number;
    /**
     * - Maximum tokens to generate
     */
    max_tokens?: number;
    /**
     * - Presence penalty
     */
    presence_penalty?: number;
    /**
     * - Frequency penalty
     */
    frequency_penalty?: number;
};
/**
 * @typedef {object} FileMetadata
 * @property {string} name - File name
 * @property {string} mime - File MIME type
 */
/**
 * @typedef {object} ChatMessage
 * @property {string} role - Role of the message sender (e.g., 'system', 'user', 'assistant')
 * @property {string} content - Content of the message
 */
/**
 * @typedef {object} ChatCompletionMessage
 * @property {string} content - Message content
 * @property {string} role - Message role
 * @property {*} [tool_calls] - Tool calls (if any)
 * @property {*} [function_call] - Function call (if any)
 */
/**
 * @typedef {object} ChatCompletionChoice
 * @property {string} finish_reason - Reason for finishing
 * @property {number} index - Choice index
 * @property {ChatCompletionMessage} message - Message content
 */
/**
 * @typedef {object} ChatCompletionUsage
 * @property {number} completion_tokens - Number of tokens in completion
 * @property {number} prompt_tokens - Number of tokens in prompt
 * @property {number} total_tokens - Total tokens used
 * @property {*} [completion_tokens_details] - Completion tokens details
 * @property {*} [prompt_tokens_details] - Prompt tokens details
 */
/**
 * @typedef {object} ChatCompletionResponse
 * @property {string} id - Completion ID
 * @property {number} created - Creation timestamp
 * @property {string|null} model - Model used (may be null)
 * @property {string} object - Object type
 * @property {string|null} system_fingerprint - System fingerprint
 * @property {ChatCompletionChoice[]} choices - Array of completion choices
 * @property {ChatCompletionUsage} usage - Token usage statistics
 * @property {string|null} [service_tier] - Service tier
 * @property {*} [prompt_logprobs] - Prompt log probabilities
 * @property {string} [extra] - Extra data (e.g., sources)
 */
/**
 * @typedef {object} ChatCompletionOptions
 * @property {boolean} [stream=false] - Whether to stream the response
 * @property {string} [model] - Optional model to use
 * @property {number} [temperature] - Temperature for randomness (0-2)
 * @property {number} [top_p] - Top-p sampling
 * @property {number} [max_tokens] - Maximum tokens to generate
 * @property {number} [presence_penalty] - Presence penalty
 * @property {number} [frequency_penalty] - Frequency penalty
 */
/**
 * Extract text from a file using AI tools
 *
 * @param {CozyClient} client - Instance of CozyClient
 * @param {Blob} fileBlob - File content as Blob
 * @param {FileMetadata} fileMetadata - File metadata (name, mime)
 * @returns {Promise<string>} Extracted text content
 */
export declare const extractText: (client: CozyClient, fileBlob: Blob, fileMetadata: FileMetadata) => Promise<string>;
/**
 * Generate AI chat completion
 *
 * @param {CozyClient} client - Instance of CozyClient
 * @param {ChatMessage[]} messages - Array of message objects with role and content
 * @param {ChatCompletionOptions} [options={}] - Additional options
 * @returns {Promise<ChatCompletionResponse>} AI response following OpenAI chat completion format
 */
export declare const chatCompletion: (client: CozyClient, messages: ChatMessage[], options?: ChatCompletionOptions) => Promise<ChatCompletionResponse>;
