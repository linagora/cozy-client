/**
 * Compute the speed from distance and duration
 *
 * @param {number} distance - The distance in meters
 * @param {number} duration - The duration in seconds
 * @returns {number} - The speed, in m/s, rounded to 2 decimals
 */
export declare const computeSpeed: (distance: number, duration: number) => number;
/**
 * Compute the distance between 2 geographic points, in meters.
 *
 * This is an implementation of the Haversine formula, that
 * supposes a perfect sphere. We know this is not exactly the case
 * for Earth, especially at the poles, but this approximation is good enough.
 * More complex methods do exist, such as Vincenty formula, but we prefer
 * simplicity over precision here.
 * See https://en.wikipedia.org/wiki/Geodesics_on_an_ellipsoid
 *
 * @param {import("../types").Coordinates} point1 - The first point coordinates, in decimal degrees
 * @param {import("../types").Coordinates} point2 - The second point coordinates, in decimal degrees
 * @returns {number} The distance between the points, in meters, rounded to 2 decimals
 */
export declare const geodesicDistance: (point1: import("../types").Coordinates, point2: import("../types").Coordinates) => number;
/**
 * Compute the geographical center of the given points
 *
 * This consists of finding the centroid of a set of points
 * in a sphere.
 * Note this assumes the Earth is a perfect sphere, which is not,
 * but the approximation should be good enough.
 *
 * @param {Array<import("../types").Coordinates>} coordinates - The geo points
 * @returns {import("../types").Coordinates} The center point
 */
export declare const computeSphericalCenter: (coordinates: Array<import("../types").Coordinates>) => import("../types").Coordinates;
/**
 * Compute the longitude delta from a distance, in meters.
 *
 * This requires the latitude: we want to compute the horizontal delta
 * on the Earth surface. As it is a sphere (kind of), this delta won't be
 * the same depending on whether it is on the equator (min variation)
 * or on the poles (max variation), for instance.
 *
 * @param {number} latitude - The latitude
 * @param {number} distance - The distance in meters
 * @returns {number} the longitude delta degrees
 */
export declare const deltaLongitude: (latitude: number, distance: number) => number;
/**
 * Compute the latitude delta from a distance, in meters.
 *
 * The reasoning is rather simple: there are 360° of latitudes of same distance.
 * Then, it consists of computing 1 degree distance, and divide the
 * given distance by this value.
 *
 * @param {number} distance - The distance in meters
 * @returns {number} The delta latitude degrees
 */
export declare const deltaLatitude: (distance: number) => number;
