import { Component } from 'react';
import PropTypes from 'prop-types';
/** @augments {Component<any, any, any>} */
export default class CozyProvider extends Component<any, any, any> {
    static propTypes: {
        store: PropTypes.Requireable<PropTypes.InferProps<{
            subscribe: PropTypes.Validator<(...args: any[]) => any>;
            dispatch: PropTypes.Validator<(...args: any[]) => any>;
            getState: PropTypes.Validator<(...args: any[]) => any>;
        }>>;
        client: PropTypes.Validator<object>;
        children: PropTypes.Validator<NonNullable<NonNullable<PropTypes.ReactElementLike[] | PropTypes.ReactElementLike>>>;
    };
    constructor(props: any, context: any);
    static childContextTypes: {
        store: PropTypes.Requireable<object>;
        client: PropTypes.Validator<object>;
    };
    static contextTypes: {
        store: PropTypes.Requireable<object>;
    };
    getChildContext(): {
        store: any;
        client: any;
    };
    render(): JSX.Element;
}
