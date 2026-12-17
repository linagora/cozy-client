import PropTypes from 'prop-types';
declare function useMutation({ onSuccess, onError }?: {
    onError?: any;
    onSuccess?: any;
}): import("../types").UseMutationReturnValue;
declare namespace useMutation {
    var propTypes: {
        /** This function is triggered when the save is successful */
        onSuccess: PropTypes.Requireable<(...args: any[]) => any>;
        /** This function is triggered when the save has failed */
        onError: PropTypes.Requireable<(...args: any[]) => any>;
    };
}
export { useMutation };
