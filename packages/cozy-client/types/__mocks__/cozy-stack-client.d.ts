declare const StackClient: any, OriginalOAuthClient: any, normalizeDoc: any, FetchError: any;
declare class MockedStackClient extends StackClient {
    collection: jest.Mock<{
        all: jest.Mock<Promise<void>, []>;
        get: jest.Mock<Promise<{
            data: any[];
        }>, []>;
        find: jest.Mock<Promise<void>, []>;
        create: jest.Mock<Promise<void>, []>;
        update: jest.Mock<Promise<void>, []>;
        updateAll: jest.Mock<Promise<void>, []>;
        destroy: jest.Mock<Promise<void>, []>;
        findReferencedBy: jest.Mock<Promise<void>, []>;
        fetchEffectiveRecipients: jest.Mock<Promise<{
            data: object[];
            meta: {
                file_id: string;
            };
        }>, [fileId: string, options?: {
            driveId?: string | null;
        }]>;
    }, []>;
    constructor(opts: any);
}
export declare class OAuthClient extends OriginalOAuthClient {
    collection: jest.Mock<{
        all: jest.Mock<Promise<void>, []>;
        get: jest.Mock<Promise<{
            data: any[];
        }>, []>;
        find: jest.Mock<Promise<void>, []>;
        create: jest.Mock<Promise<void>, []>;
        update: jest.Mock<Promise<void>, []>;
        updateAll: jest.Mock<Promise<void>, []>;
        destroy: jest.Mock<Promise<void>, []>;
        findReferencedBy: jest.Mock<Promise<void>, []>;
        fetchEffectiveRecipients: jest.Mock<Promise<{
            data: object[];
            meta: {
                file_id: string;
            };
        }>, [fileId: string, options?: {
            driveId?: string | null;
        }]>;
    }, []>;
    constructor(opts: any);
}
export default MockedStackClient;
export { normalizeDoc, FetchError };
