/** Trigger states come from /jobs/triggers */
declare const triggerStates: {
    /**
     * Returns when the trigger was last executed
     *
     * @param {import('../types').IOCozyTrigger} trigger - trigger object
     * @returns {String} last execution date of any job related to the given trigger
     */
    getLastExecution: (trigger: import('../types').IOCozyTrigger) => string;
    /**
     * Returns when the trigger was last executed with success
     *
     * @param {import('../types').IOCozyTrigger} trigger - trigger object
     * @returns {String} last execution date of any job related to the given trigger and with success
     */
    getLastSuccess: (trigger: import('../types').IOCozyTrigger) => string;
    /**
     * Returns when the trigger was last executed with success
     *
     * @param {import('../types').IOCozyTrigger} trigger - trigger object
     * @returns {String} last execution date of any job related to the given trigger and with success
     */
    getLastsuccess: (trigger: import('../types').IOCozyTrigger) => string;
    /**
     * Returns whether last job failed
     *
     * @param {import('../types').IOCozyTrigger} trigger - trigger object
     * @returns {Boolean}
     */
    isErrored: (trigger: import('../types').IOCozyTrigger) => boolean;
    /**
     * Returns the type of the last error to occur
     *
     * @param {import('../types').IOCozyTrigger} trigger - trigger object
     * @returns {String}
     */
    getLastErrorType: (trigger: import('../types').IOCozyTrigger) => string;
};
declare const triggers: {
    /**
     * Returns whether the given trigger is associated to a konnector or not
     *
     * @param {import('../types').IOCozyTrigger} trigger - trigger object
     * @returns {Boolean}
     */
    isKonnectorWorker: (trigger: import('../types').IOCozyTrigger) => boolean;
    isKonnector: (trigger: any) => boolean;
    /**
     * Returns the konnector slug that executed a trigger
     *
     * @param {import('../types').IOCozyTrigger} trigger - io.cozy.triggers
     *
     * @returns {string|void} A konnector slug
     */
    getKonnector: (trigger: import('../types').IOCozyTrigger) => string | void;
    /**
     * getAccountId - Returns the account id for a trigger
     *
     * @param {import('../types').IOCozyTrigger} trigger io.cozy.triggers
     *
     * @returns {String} Id for an io.cozy.accounts
     */
    getAccountId: (trigger: import('../types').IOCozyTrigger) => string;
    /**
     * Checks if the triggers current error has been muted in the corresponding io.cozy.accounts
     *
     * @param {import('../types').IOCozyTrigger} trigger      io.cozy.triggers
     * @param {import('../types').IOCozyAccount} account      io.cozy.accounts used by the trigger
     *
     * @returns {Boolean} Whether the error is muted or not
     */
    isLatestErrorMuted: (trigger: import('../types').IOCozyTrigger, account: import('../types').IOCozyAccount) => boolean;
    /**
     * Returns whether the error in trigger can be solved by the user
     *
     * @param {import('../types').IOCozyTrigger} trigger      io.cozy.triggers
     *
     * @returns {Boolean} Whether the error is muted or not
     */
    hasActionableError: (trigger: import('../types').IOCozyTrigger) => boolean;
    /**
     * Build trigger attributes given konnector and account
     *
     * @param  {Object} options - options object
     * @param  {import('../types').IOCozyKonnector} options.konnector - konnector object
     * @param  {import('../types').IOCozyAccount} options.account - account object
     * @param  {String} [options.cron] - cron string. Defaults to '0 0 0 * * 0'
     * @param  {Pick<import('../types').IOCozyFolder, '_id'>} [options.folder] - folder object
     * @returns {import('../types').IOCozyTrigger} created trigger
     */
    buildTriggerAttributes: ({ account, cron, folder, konnector }: {
        konnector: import('../types').IOCozyKonnector;
        account: import('../types').IOCozyAccount;
        cron?: string;
        folder?: Pick<import('../types').IOCozyFolder, '_id'>;
    }) => import('../types').IOCozyTrigger;
};
export { triggerStates, triggers };
