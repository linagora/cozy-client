export namespace triggerStates {
    function getLastExecution(trigger: import("../types").IOCozyTrigger): string;
    function getLastSuccess(trigger: import("../types").IOCozyTrigger): string;
    function getLastsuccess(trigger: import("../types").IOCozyTrigger): string;
    function isErrored(trigger: import("../types").IOCozyTrigger): boolean;
    function getLastErrorType(trigger: import("../types").IOCozyTrigger): string;
}
export namespace triggers {
    export function isKonnectorWorker(trigger: import("../types").IOCozyTrigger): boolean;
    export function isKonnector(trigger: any): boolean;
    export function getKonnector(trigger: import("../types").IOCozyTrigger): string | void;
    export { getAccountId };
    export function isLatestErrorMuted(trigger: import("../types").IOCozyTrigger, account: import("../types").IOCozyAccount): boolean;
    export function hasActionableError(trigger: import("../types").IOCozyTrigger): boolean;
    export function buildTriggerAttributes({ account, cron, folder, konnector }: {
        konnector: import("../types").IOCozyKonnector;
        account: import("../types").IOCozyAccount;
        cron?: string;
        folder?: any;
    }): import("../types").IOCozyTrigger;
}
/**
 * getAccountId - Returns the account id for a trigger
 *
 * @param {import('../types').IOCozyTrigger} trigger io.cozy.triggers
 *
 * @returns {string | undefined} Id for an io.cozy.accounts
 */
declare function getAccountId(trigger: import('../types').IOCozyTrigger): string | undefined;
export {};
