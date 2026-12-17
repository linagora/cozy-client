/**
 * Perform an equality check to determine whether or not two query results are equal.
 *
 * This is typically called by a `useSelector`, to determine if a render should be made because
 * the query result has changed.
 * See https://react-redux.js.org/api/hooks#equality-comparisons-and-updates
 *
 * We cannot use the default strict reference comparison here, because a new reference for the query
 * result is made every time. However, the query result itself, in `storeData`, preserves references.
 *
 * Note we do not make a shallow equality check on documents, as it is much less efficient.
 * It is however different for relationships: because of their hydratation, the references change
 * even if the data is the same.
 *
 * @param {import("../types").QueryState} queryResA - A query result to compare
 * @param {import("../types").QueryState} queryResB - A query result to compare
 * @returns {boolean} whether or not the two query are equal
 */
export declare const equalityCheckForQuery: (queryResA: import("../types").QueryState, queryResB: import("../types").QueryState) => boolean;
