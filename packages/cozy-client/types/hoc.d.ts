import { Component } from 'react';
/**
 * @function
 * @description HOC to provide client from context as prop
 *
 * @param  {Component} WrappedComponent - wrapped component
 * @returns {Function} - Component that will receive client as prop
 */
export declare const withClient: (WrappedComponent: Component) => Function;
/**
 * @function
 * @description HOC creator to connect component to several queries in a declarative manner
 *
 * @param  {object} querySpecs - Definition of the queries
 * @returns {Function} - HOC to apply to a component
 */
export declare const queryConnect: (querySpecs: object) => Function;
/**
 * @function
 * @description HOC creator to connect component to several queries in a declarative manner
 * The only difference with queryConnect is that it does not wrap the component in N component
 * if there are N queries, only 1 extra level of nesting is introduced.
 *
 * @param  {object} querySpecs - Definition of the queries
 * @returns {Function} - HOC to apply to a component
 */
export declare const queryConnectFlat: (querySpecs: object) => Function;
