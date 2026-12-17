import CozyLink from '../links/CozyLink';
import CozyClient from '../CozyClient';
export declare const queryResultFromData: (data: any, opts?: {}) => {
    data: any;
    meta: {
        count: any;
    };
    skip: number;
    next: boolean;
};
export declare const createTestAssets: () => {
    client: CozyClient;
    store: any;
    link: CozyLink;
};
