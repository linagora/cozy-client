export declare const BANNERS_DOCTYPE = "io.cozy.banners";
export type BannerCta = {
    /**
     * - The label, plain text
     */
    label: string;
    /**
     * - Where the label points
     */
    url: string;
};
export type Banner = {
    /**
     * - Identifier of the document
     */
    _id?: string;
    /**
     * - Identifier of the banner itself
     */
    bannerId: string;
    /**
     * - What the banner is about
     */
    category: string;
    /**
     * - How loudly to render it
     */
    severity: 'info' | 'warning' | 'error';
    /**
     * - Where to render it
     */
    surface: 'banner' | 'modal';
    /**
     * - Optional heading, used on the modal surface
     */
    title?: string;
    /**
     * - The message, already localized
     */
    text: string;
    /**
     * - BCP 47 tag of the language `text` and `cta.label` are in
     */
    lang: string;
    /**
     * - Optional call to action
     */
    cta?: BannerCta;
    /**
     * - Optional lesser action, needs a cta
     */
    secondaryCta?: BannerCta;
    /**
     * - Whether the client offers a dismiss control
     */
    dismissible: boolean;
    /**
     * - When the user dismissed it
     */
    dismissedAt?: string;
    /**
     * - Sort order, highest first
     */
    priority: number;
    /**
     * - Start of the validity window, inclusive
     */
    startsAt: string;
    /**
     * - End of the validity window, exclusive
     */
    endsAt?: string;
};
/**
 * The banners to display, in order.
 *
 * @param {import('../CozyClient').default} client - A CozyClient instance
 * @param {object} [options] - Options
 * @param {Date} [options.now] - The current time
 * @returns {Promise<Banner[]>} The banners to render
 */
export declare const getActiveBanners: (client: import('../CozyClient').default, { now }?: {
    now?: Date;
}) => Promise<Banner[]>;
/**
 * The single banner to display, for a surface that shows one at a time.
 *
 * A native client rendering one slot reads this rather than taking the head of
 * the list itself, so the ordering rules stay in one place.
 *
 * @param {import('../CozyClient').default} client - A CozyClient instance
 * @param {object} [options] - Options
 * @param {Date} [options.now] - The current time
 * @returns {Promise<Banner|null>} The highest priority banner, or null
 */
export declare const getActiveBanner: (client: import('../CozyClient').default, options?: {
    now?: Date;
}) => Promise<Banner | null>;
/**
 * Records a dismissal on the stored document, retrying once on a conflict.
 *
 * The stored document is written back rather than the one the caller holds,
 * whose severity and surface have had the fallbacks applied.
 *
 * @param {import('../CozyClient').default} client - A CozyClient instance
 * @param {Banner} banner - The banner to dismiss
 * @param {object} [options] - Options
 * @param {string} [options.dismissedAt] - The timestamp to record
 * @returns {Promise<{data: Banner|null}>} The dismissed document, null when gone
 */
export declare const dismiss: (client: import('../CozyClient').default, banner: Banner, { dismissedAt }?: {
    dismissedAt?: string;
}) => Promise<{
    data: Banner | null;
}>;
