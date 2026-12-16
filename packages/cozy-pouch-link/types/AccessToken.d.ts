export default class AccessToken {
    tokenType: any;
    accessToken: any;
    refreshToken: any;
    scope: any;
    constructor(opts: any);
    toAuthHeader(): string;
    toBasicAuth(): string;
    static fromJSON(data: any): AccessToken;
    toJSON(): {
        tokenType: any;
        accessToken: any;
        refreshToken: any;
        scope: any;
    };
}
