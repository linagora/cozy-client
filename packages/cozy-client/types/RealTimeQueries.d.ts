/**
 * Component that subscribes to a doctype changes and keep the
 * internal store updated.
 *
 * @param {object} options - Options
 * @param {import("./types").Doctype} options.doctype - The doctype to watch
 * @returns {null} The component does not display anything.
 */
declare const RealTimeQueries: ({ doctype }: {
    doctype: import("./types").Doctype;
}) => null;
declare const _default: import("react").MemoExoticComponent<typeof RealTimeQueries>;
export default _default;
