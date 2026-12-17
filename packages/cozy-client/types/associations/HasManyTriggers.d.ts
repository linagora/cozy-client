import HasMany from './HasMany';
/**
 * Association used for konnectors to retrieve all their related triggers.
 *
 * @augments HasMany
 */
declare class HasManyTriggers extends HasMany {
    get data(): any;
    /**
     * In this association the query is special, we need to fetch all the triggers
     * having for the 'konnector' worker, and then filter them based on their
     * `message.konnector` attribute
     */
    static query(doc: any, client: any): import("..").QueryDefinition;
}
export default HasManyTriggers;
