export declare const isMutationAction: (action: any) => boolean;
export declare const isReceivingMutationResult: (action: any) => boolean;
export declare const initMutation: (mutationId: any, definition: any) => {
    type: string;
    mutationId: any;
    definition: any;
};
export declare const receiveMutationResult: (mutationId: any, response: any, options?: {}, definition?: {}) => {
    type: string;
    mutationId: any;
    response: any;
    definition: {};
};
export declare const receiveMutationError: (mutationId: any, error: any, definition?: {}) => {
    type: string;
    mutationId: any;
    error: any;
    definition: {};
};
