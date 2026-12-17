import { Component } from 'react';
import CozyClient from './CozyClient';
import PropTypes from 'prop-types';
import ObservableQuery from './ObservableQuery';
export declare const fetchQuery: (client: any, query: any) => any;
/**
 * Get attributes that will be assigned to the instance of a Query
 */
declare const getQueryAttributes: (client: any, props: any) => {
    client: any;
    observableQuery: any;
    queryDefinition: any;
    createDocument: any;
    saveDocument: any;
    deleteDocument: any;
    getAssociation: any;
    fetchMore: any;
    fetch: any;
    mutations: any;
};
declare const computeChildrenArgs: (queryAttributes: any) => any[];
/** @augments {Component<any, any, any>} */
declare class Query extends Component<any, any, any> {
    /**
     * Current client
     *
     * @type {CozyClient}
     */
    client: CozyClient;
    /**
     * Observable query to connect store to query
     *
     * @type {ObservableQuery}
     */
    observableQuery: ObservableQuery;
    /**
     * Callback to unsubscribe from observable query
     *
     * @type {Function}
     */
    queryUnsubscribe: Function;
    childrenArgs: any[];
    constructor(props: any, context: any);
    componentDidMount(): void;
    executeQueryRespectingFetchPolicy(): void;
    componentDidUpdate(prevProps: any): void;
    componentWillUnmount(): void;
    onQueryChange: () => void;
    recomputeChildrenArgs(): void;
    render(): any;
}
declare namespace Query {
    var contextTypes: {
        client: PropTypes.Requireable<object>;
        store: PropTypes.Requireable<object>;
    };
    var propTypes: {
        /** Query definition that will be executed and observed */
        query: PropTypes.Validator<object>;
        /** If set to false, query won't be executed */
        enabled: PropTypes.Requireable<boolean>;
        /** Name of the query */
        as: PropTypes.Requireable<string>;
        /** Function called with the data from the query */
        children: PropTypes.Validator<(...args: any[]) => any>;
        /**
         * Decides if the query is fetched at mount time. If not present
         * the query is always fetched at mount time. Receives the current
         * state of the query from the store as 1st argument.
         *
         * @example
         * If you want to only fetch queries that are older than 30 seconds:
         
         * ```js
         * const cache30s = ({ lastUpdate }) => {
         *   return !lastUpdate || (Date.now() - 30 * 1000 > lastUpdate)
         * }
         * <Query fetchPolicy={cache30s} ... />
         * ```
         */
        fetchPolicy: PropTypes.Requireable<(...args: any[]) => any>;
    };
    var defaultProps: {
        enabled: boolean;
    };
}
export default Query;
export { getQueryAttributes, computeChildrenArgs };
