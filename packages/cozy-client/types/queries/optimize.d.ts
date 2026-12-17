import { QueryDefinition } from './dsl';
/**
 * Reduce the number of queries used to fetch documents.
 *
 * - Deduplication of queries
 * - Groups id queries
 *
 * @param  {QueryDefinition[]} queries - Queries to optimized
 * @returns {QueryDefinition[]} Optimized queries
 * @private
 */
declare const optimizeQueries: (queries: QueryDefinition[]) => QueryDefinition[];
export default optimizeQueries;
