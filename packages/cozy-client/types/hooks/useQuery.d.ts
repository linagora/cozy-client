import { QueryDefinition } from '../queries/dsl';
/**
 * Fetches a queryDefinition and returns the queryState
 *
 * @param {QueryDefinition|(() => QueryDefinition)} queryDefinition - Definition created with Q()
 * @param {import("../types").QueryOptions} options - Options created with Q()
 * @returns {import("../types").UseQueryReturnValue}
 */
declare const useQuery: (queryDefinition: QueryDefinition | (() => QueryDefinition), options: import("../types").QueryOptions) => import("../types").UseQueryReturnValue;
export declare const useQueries: (querySpecs: any) => {};
export default useQuery;
