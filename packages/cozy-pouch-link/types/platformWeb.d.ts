declare const getItem: (key: any) => Promise<string>;
declare const setItem: (key: any, value: any) => Promise<void>;
declare const removeItem: (key: any) => Promise<void>;
declare const destroy: () => Promise<void>;
declare const isOnline: () => Promise<boolean>;
export declare const platformWeb: {
    storage: {
        getItem: typeof getItem;
        setItem: typeof setItem;
        removeItem: typeof removeItem;
        destroy: typeof destroy;
    };
    events: {
        addEventListener: (eventName: any, handler: any) => void;
        removeEventListener: (eventName: any, handler: any) => void;
    };
    pouchAdapter: any;
    isOnline: typeof isOnline;
};
export {};
